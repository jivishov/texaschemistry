# Handoff: deck 7.2 (Gas pressure)

The second rebuilt Unit 7 deck. Read `handoff-7-1.md` first. It defines the particle engine (`pbox`), the Unit 7 color code, the bench and its clock, and the blueprint form; 7.2 reuses all of them unchanged. This file names what 7.2 adds and what decks 7.3 to 7.6 can take from it.

## Deck facts

- **Size and periods.** `unit7/slides-7-2.html`: 23 slides, 144 presses, 1.5 periods. Period 1 is slides 1 to 14 (46.25 min); period 2 is slides 15 to 23 (26.75 min). The per-slide minutes are in `parts/lessons/7-2/budget.json`.
- **Checks.** 8 graded checks: slides 6 to 13, one each, letters C A B C A B A C. 3 Predict-now questions on slide 4 (answers B C A), revisited on slide 21.
- **Option layouts.** One row on slides 6, 10, 11 and 13; stacked on 4, 7, 8, 9 and 12.
- **Timers.** s03 60 s, s14 90 s, s15 90 s, s16 180 s, checkpoints 30/60/90 s, s21 180 s.
- **Blueprint (form `unit6`).**
  - 7.2.1 → slides 6 to 8; 7.2.2 → 9 to 11; 7.2.3 → 12, 13.
  - C.10(A) is the row "pressure from collisions"; C.10(B) is "measuring pressure".
  - Deck line: "Deck: 23 slides. Checkpoint 17 to 20, predictions revisited 21, CER exit ticket 21, self-rating 22."
- **Registry.** The 7.2 entry has markers `01-head-72`, `02-runtime`, `02b-shared`, `sims-72` and `slides-72`, plus CSS `css-72`. `keys_cfg` uses cr `s16` and tm `s15`; `extras_cfg` uses the `s07-rule` block; there are 59 `mentions`.

## Files (`parts/lessons/7-2/`)

| File | What it is |
|---|---|
| `sims.html` | **The source of the seven animations.** It was assembled from pieces during the build, but this file is the one to edit. `/*PBOX-BEGIN*/` to `/*PBOX-END*/` is 7.1's engine byte for byte: keep it so, and check with `cmp` against 7.1's block. |
| `gen_slides.py` → `slides.html` | The 23 slides. `build.py 7 2` runs the generator. |
| `gen_scratch.py` → `scratch.html` | The 39-slide bench: 38 stages and a cover. |
| `scratch-check.js` | The bench gate, 386 assertions. Run it as `DECK=<scratch build> OUT=<dir> node parts/lessons/7-2/scratch-check.js`. Its `PLAYS` table holds every scripted play's window in ms: change it only when the plan changes a duration. |
| `facts.js` | Recomputes every printed number independently: 29 values, plus the reading's `U2.gas` and `U2.U7.atm` run in its page (17 cases). |
| `chem.js` | Deck facts: 184 checks covering every built check, rule card and canvas number, and the crop rule. |
| `zoomchecks.js` | Lesson zoom checks (18). |
| `css.css`, `budget.json` | Styles and per-slide minutes. |

## The animations (all `D.canvasSim`, projector-first; the stage durations in ms)

| Sim | Stages | Slides | What it draws |
|---|---|---|---|
| `pin` | still 700, push 1200, area 700 | 2, 6 | A pushpin side-on: the thumb's push and the point's tiny area. |
| `card` | side, both (700) | 6 | A 10.0 cm card in perspective, with 3 push arrows a side and 1,013 N. |
| `can` | scene: start 700, heat 3000, flip 1500, crush 300; cutaway: bal 700, steam 1500, cond 1000, cool | 3, 8 | The collapsing can, plus a cutaway with inside and outside push arrows (length ∝ pressure, 100 px at 101.325 kPa) and two pressure bars from 0 to 120 kPa. |
| `wall` | n10/still, n10, hot, n20/still, n20, vac, sum/still, sum | 7, 14 | The reading's `wallBox` on 7.1's engine: 12 × 6.2 nm = 792 × 409 px, N₂ drawn 2.5×, wall-hit marks, and a hits-per-second chip that appears 2.0 s after the press. |
| `baro` | fill 700, flip 1500, push 700; galv, hou, mcd, guad (800 each) | 9, 13 | Torricelli's tube and dish at 0.38 px per mm. For the four places, a pressure-against-elevation plot from 0 kPa; Galveston and Houston share one point. |
| `mano` | start 700, A, B, C (1000 each) | 11 | A mercury U-tube at 1.6 px per mm: the flask's gas against the air at 745 mm Hg. |
| `gauge` | full 700, bar 700, flat 800, ball 700, ball/abs 700, peak 800 | 12, 16 | A tire gauge dial in psi, with an absolute bar beside it (gauge segment plus air segment). |

Model numbers for `wall`:
- **Temperatures and counts:** n10 is 10 N₂ at 200 K; hot is 10 N₂ at 400 K; n20 is 20 N₂ at 400 K; sum is 15 N₂ at 300 K.
- **Slowdowns:** 130 billion, and 110 billion on `sum`.
- **Hits per on-screen second** (mean of the first 20 s): 5.55, 8.85, 20.8 and 14.85. The bench gates only the order.

## Reusable for 7.3 to 7.6

- **The pressure helpers** in `sims.html`:
  - the pressure-values block: a number, a unit and a kind (absolute or gauge), with one table of factors;
  - `kPaT`, `psiT` and `mmT`;
  - `ATM` (the 1976 U.S. Standard Atmosphere, the reading's `U2.U7.atm`) and `PLACES` (Galveston, Houston, McDonald Observatory, Guadalupe Peak).
- **The `wall` box and its model `WB`/`WBM`.** The hit tally is kept in the model, outside the engine. For Boyle's law (7.3), a moving wall can be added to the model. The engine itself stays unchanged.
- **The `can` cutaway's arrows and bars.** They fit any inside-against-outside comparison: Gay-Lussac's cooled can (79.6 kPa) is already the `cool` stage, for 7.4.
- **`mano` and `gauge`** serve any lesson that reads a pressure (7.3 data, 7.4 tire warnings).
- **The push arrow `push()`** (an `--ink` arrow) and the legend entry "push (force, N)". The deck's legend is 7.1's four entries plus that one.
- **The `facts.js` and `chem.js` pattern.** Every printed number is recomputed independently and checked against the reading's own functions run in its page.

## Lessons from this build (rules for the next decks)

1. **Number labels.** A glide that changes a printed number must end within 1,000 ms, because the walk shoots each press at 1,100 ms. `cond` was 1.5 s, and the contact sheet showed the bar at 7.48 kPa mid-glide.
2. **Rounding.** A drawn number rounds as the answer line does. The can's bars show one decimal (101.3, 79.6, 2.3 kPa), matching "Inside falls to about 2.3 kPa" (teacher review R1).
3. **Rate-your-learning rows.** Use 7.1's slide 25 pattern: the targets as fragments under the tag "I can", all shown from frame 0, with the highlight moving row by row (teacher review R2). In 7.2 the three targets read at FK 8.2 as prose. Whole "I can …" sentences pass FK but exceed the 35-word budget. The rows therefore drop the end period: they are checklist rows, and the words are unchanged.
4. **Prediction frames hide their outcomes.** `chem.js` scans canvases and DOM for each answer's words and numbers before the answer frame.
5. **Scene stages and particle stages.** On scene stages (the demonstration) `meta.scene` is true: no particles, arrows or pressures, and the caption is "A drawing of a teacher demonstration." Particle stages carry the not-to-scale caption.

## Known limitations and open items

- **The mercury's glass edge** (`--ink` on `--metal`) has a contrast of 2.78 in the light theme and 1.87 in the dark. It is reported, not gated: the outline meets the panel.
- **The layout audit does not see overlaps inside a `.stack` band.** Slide 3 was fixed by giving each line its own press; the audit was not changed.
- **The gauge bar's "0"** has em-box-only crop cuts on 6 frames, with the ink whole. They are reported, not redrawn.
- **`wall sum` (slide 14) has no hits chip.** The 880 px column is full.
- **Rebuilds and the blueprint.** Rebuilds that change the deck's numbering must update `unit7/blueprint.html` section `l72`, the matrix rows C.10(A) and C.10(B), and the shared Teach and predictions lines.
