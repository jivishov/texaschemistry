# Unit 8 deck 8.2: handoff

Deck `unit8/slides-8-2.html`, "Electrolytes and nonelectrolytes", Lesson 8.2, TEKS C.11(B). 26 slides, 180 frames, two periods (slides 1 to 13, 46.5 min; slides 14 to 26, 46.5 min), 11 checks, 7 animations with 42 stages. It follows `workshop/plan/8-2.md` revision 2, the reading inside `unit8/lesson-8-2.html`, and the slide items of `workshop/lessons/8-2.md`.

**State at the merge, 25 December 2026: built by the kit from `parts/lessons/8-2/`, rendered in Chromium, fixed in one round, accepted by the teacher, and tested in both themes with the zoom matrix** (numbers in `workshop/reports/01-deck-8-2.md` and `02-final-8-2.md`). Decks 8.3 to 8.6 start from 8.1's handoff and this one: read "Color additions" and "Layout lessons" before writing a slide.

## Slides

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question | |
| 2 | hook: a hair dryer's tag, "keep away from water"; then tap water against pure water | `hook` |
| 3 | launch: three clear waters on a meter, distilled, the river at Goliad, seawater | `meter` (three) |
| 4 | Predict now: three questions, answered on slide 24 | |
| 5 | targets, seven words with Spanish cognates, the color legend | |
| 6 | from the Unit 4 bulb tester to a conductivity meter; mS/cm to µS/cm | `meter` (bulb, probe) |
| 7 | electrolytes and nonelectrolytes: distilled water, sugar water, salt water | `meter` (dist, sugar, salt) |
| 8 | from pure water to seawater on a ten-times scale | `scale` |
| 9 | between the electrodes: cations and anions drift opposite ways; sugar does not | `cell` |
| 10 | solid salt (held in place), molten salt (conducts), pure water (very few ions) | `cell` |
| 11 | counting the ions: NaCl, CaCl₂, Na₂SO₄ (the sulfate group stays whole) | `dissoc` |
| 12 | check a dissociation equation two ways: atoms and charges | `dissoc` |
| 13 | period 1's summary: the chain in five steps beside the cell | `cell` (on) |
| 14 | warm-up | |
| 15 | moles of ions: 1 mol NaCl gives 2 mol, 1 mol CaCl₂ gives 3 mol | `dissoc` (moles) |
| 16 | strong and weak: HCl ionizes in water; hydrogen chloride against acetic acid | `acid` |
| 17 | comparing readings: number, charge and speed of the ions | `bars` |
| 18 | strong or concentrated: a dilute strong electrolyte against a concentrated weak one | `bars` |
| 19 | I do, we do, you do: moles of ions | `dissoc` (ex) |
| 20 to 26 | routine, three checkpoints, exit ticket, rating, next | |

Check letters: 6 B, 7 C, 8 A, 9 B, 10 C, 11 B, 12 A, 15 C, 16 B, 17 A, 18 C. Predict now: B, A, B.
Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.
Objectives: 8.2.1 slides 6 to 8; 8.2.2 slides 9, 10; 8.2.3 slides 11, 12, 15; 8.2.4 slides 16 to 18.
Each check is a slide item of the lesson sheet (6 r1, 7 s1, 8 s2, 9 s3, 10 s8, 11 s4, 12 r6, 15 s5, 16 s6, 17 r10, 18 s7); `chem.js` compares the stem and options with the sheet and names every difference.

## The animations, stage by stage

As in 8.1, no stage runs live: every stage is a still picture, and a change of stage is one eased tween of 500 to 1,000 ms (the walk shoots each frame 1,100 ms after the press; with reduced motion the new picture stands at once). Each `meta()` returns the facts that `facts.js` checks. The wrapper is `sim82`, 8.1's `sim81` renamed.

**`hook`** (slide 2, no caption)
- `sign`: a bathroom sink with water, a hair dryer on the counter, its cord to a wall outlet, a tag on the cord: "keep away from water". No reading.
- `glasses`: the sink fades back; two glasses of clear water in front, "tap water" and "pure water", each with a "?" chip.

**`meter`** (slides 3, 6 and 7; the band carries the captions)
- `three/still`: three beakers named, distilled water, the river at Goliad, seawater; every display "?" (the prediction stands).
- `three`: the displays read 1.1, 1,160 and 53,100 µS/cm, all at 25 °C.
- `bulb`: the Unit 4 tester: battery, bulb, a beaker of potassium chloride solution; "bright, dim or dark". No meter.
- `probe`: the meter in the check standard, 1,413 µS/cm; the probe and 25 °C named.
- `dist`: distilled water, open to the air, 1.1 µS/cm.
- `sugar`: sugar water, about 1 µS/cm.
- `salt`: 0.100 M sodium chloride, 10.7 mS/cm.

**`scale`** (slide 8; caption "Each gridline is ten times the one before. The tap water range has no stated temperature."; the axis title "reading in µS/cm, at 25 °C" stands right-aligned 48 px clear of the "0.01" label)
- `low`: rows for pure water (calculated) 0.055 and distilled water 1.1 on a ten-times axis.
- `natural`: and tap water 50 to 800 (a range bar), the river at Goliad 1,160.
- `high`: and 0.100 M sodium chloride 10,700, seawater (computed) 53,100.

**`cell`** (slides 9, 10 and 13; captions by stage: "A model. Water molecules are left out, and the voltage is held steady." and "Atom colors show the element, not the charge."; for sugar and pure water their own lines)
- `off`: a battery and switch, two plates in a tank, 4 Na⁺ and 4 Cl⁻ spread in the water; switched off, nothing moves, no electrons.
- `on`: switched on: each Na⁺ moves 60 px toward the negative plate, each Cl⁻ toward the positive; electrons in the wires only, from the battery's − terminal to the negative electrode and from the positive electrode to +.
- `sugar`: switched on, five sugar molecules with no charge; nothing moves, no electrons.
- `solid/still`, `solid`: a slab of 4 × 2 ions; switched on, no ion moves, "solid salt: each ion held in place".
- `molten`: molten salt at 807 °C, 3.60 S/cm; each ion toward its plate, the electrons in the wires.
- `pure`: pure water switched on, eight water molecules four by two, each a bent O with its two H and a clear gap (24 px or more) to the next molecule, no ions; "about 2 in a billion molecules form ions".

**`dissoc`** (slides 11, 12, 15 and 19, in a water pool; caption "A sketch, not to scale. Water molecules are left out." and "Atom colors show the element, not the charge.")
- `nacl/unit`, `nacl/apart`: one Na⁺ and one Cl⁻ touching, "one formula unit, NaCl"; then apart, "2 ions".
- `cacl2/unit`, `cacl2/apart`: Ca²⁺ between two Cl⁻; then apart, "3 ions".
- `na2so4/unit`, `na2so4/apart`: two Na⁺ against one sulfate group, "Na₂SO₄: 7 atoms"; then the Na⁺ move off, the sulfate group stays whole with its label, "3 ions, not 7".
- `cacl2/check`: the two checks under the ions: atoms 1 Ca and 2 Cl on each side; charges (+2) + 2(−1) = 0.
- `moles/nacl`, `moles`: 1 mol NaCl with 1 mol under each ion, 2 mol of ions; then 1 mol CaCl₂ beside it, 3 mol of ions.
- `ex/ido`: 0.500 mol CaCl₂ and its ions, a "? mol" chip under each kind.
- `ex/wedo`: 0.200 mol Na₂SO₄ and its ions, "? mol Na⁺".

**`acid`** (slide 16)
- `ionize/still`, `ionize`: one HCl molecule beside one water molecule; then the H moves to the water's O: one H₃O⁺ and one Cl⁻, each ringed and labeled.
- `pair/still`, `pair`: two beakers at 20 °C, 0.5% by mass (about 0.14 M and 0.083 M), meters "?"; then 45.1 and 0.3 mS/cm.
- `inside`: two close-ups beside the readings: hydrogen chloride all H₃O⁺ and Cl⁻, no molecule; acetic acid nine molecules, one H₃O⁺ and one CH₃COO⁻. Caption: "In 0.10 M acetic acid only about 1 molecule in 77 forms ions."

**`bars`** (slides 17 and 18; a ticked axis; the caption names the source and the conditions)
- `ions/still`, `ions`: at 0.010 M and 25 °C: NaCl 1.18, CaCl₂ "?"; then CaCl₂ 2.31 and Na₂SO₄ 2.13.
- `kcl`: KCl 1.41 under NaCl.
- `speed`: at 0.100 M: NaCl 10.7 and HCl 39.1.
- `conc/still`, `conc`: at 20 °C by mass: acetic acid about 0.83 M and sodium chloride about 0.086 M, "?"; then 1.2 and 8.2 mS/cm.
- `trap`: potassium chloride 0.010 M 1.28 (USGS) against acetic acid about 1.7 M 1.5 (CRC).

## Color additions

8.1's Unit 8 code holds unchanged: `css.css` lines 6 and 7 are 8.1's byte for byte. 8.2 adds uses, no new token.

| meaning | token or fill | light | dark | always with |
|---|---|---|---|---|
| calcium atom or ion | `EL.Ca` #c9a227 | same | same | the symbol in #10201c (6.97:1), the charge and a ring for the ion |
| sulfur atom | `EL.S` #f2c400 | same | same | the symbol in #10201c (10.17:1) |
| moles of ions (chips) | `--accent` | #0b5951 | #73c7b4 | the unit mol; on a card 8.20 and 7.85, slide text on it 8.04 and 8.91 |
| concentration (chips) | `--e` | #7a2fc0 | #cc99ff | the unit M; on a card 7.01 and 7.11, on the slide 6.88 and 8.08 |
| electrode signs | "+" and "−" in `--ink` on a `--card` tag on the plate | 13.92 | 13.46 | the words "positive electrode", "negative electrode" in the zoom labels |

The plates are `--metal`, which is too close to `--ink` for a sign drawn on it (2.78 and 1.87): the sign stands on its own card tag. Atom labels are fixed colors, not themed: #10201c where the fill's luminance is over 0.3, else white (O 4.40, H 15.33, C 7.43, Na 4.20, Cl 7.45, Ca 6.97, S 10.17; all at 36 px or more, so 3:1 applies). Contrast of the shared tokens, light and dark: --ink on solvent 11.24 and 9.61, on solute 11.05 and 8.23; on the slide --cat 5.36 and 7.68, --an 6.66 and 8.49, --dplus 4.50 and 9.94, --dminus 5.25 and 10.0, --warm 6.11 and 10.01, --muted 6.94 and 8.75. `chem.js` measures every row in both themes (`contrast-light.json`, `contrast-dark.json` in its output; the table is in `workshop/artifacts/01/`).

## Data

Every number is the page's: `facts.js` reads `unit8/lesson-8-2.html`, its text and its `COND` object, and recomputes each value from `COND` (the 20 °C rows of the CRC Handbook, the 0.010 M and 0.100 M rows at 25 °C, the USGS KCl row, the molten salt, pure water, Goliad, seawater) and the page's `kappa`. `chem.js` looks up 33 of the page's own sentences behind the slides and 59 slide lines with their recomputation. The molarities 0.14, 0.083, 1.7, 0.34 and 3.3 M are the page's printed values (it gives no formula for them); 0.83 and 0.086 M come from `COND`.

## Bench and checks

- `build.py 8 2 --scratch --out <path>` makes the bench (one slide per stage); `DECK=<path> OUT=<dir> node parts/lessons/8-2/scratch-check.js` checks it: 278 checks (facts, labels 36 px or more, shapes 60 px or more, no text cut, the 12 px panel margin, a zoom sub-unit per stage, tweens of 500 to 1,000 ms, the overlap rule during every change).
- `chem.js` (336 checks) has 8.1's shape, and adds: the checks against the lesson sheet's items (stem and options equal, or a difference named as "plan" or "cut", a cut always shorter), contrast tables written for both themes, and the atoms' label colors on their fills.
- `zoomchecks.js` (19 checks) is written from the measured zoom records, not before them.

## Blueprint lines (added at step 02)

8.2 added the three things of `handoff-8-1.md`, "Blueprint form", to `unit8/blueprint.html`: the Slides column of `l82`'s objectives (6 to 8; 9, 10; 11, 12, 15; 16 to 18), the deck line after the item bank, and the last cell of the C.11(B) electrolytes row, "Deck 8.2, slides 6 to 12, 15 to 18". The Teach line now reads "Teacher decks of 26 slides in Lessons 8.1 and 8.2; …" and the note under the matrix "(Lessons 8.1 and 8.2 so far)". A later lesson adds itself to both sentences and keeps the earlier lessons' words; at a merge, adjacent rows that each gained a cell meet as one conflict: keep every cell. xcheck: 111 of 111.

## Layout lessons, for 8.3 to 8.6

1. **Ion sizes.** 8.1's ion discs (Na⁺ and Ca²⁺ 85 px, Cl⁻ 151 px across, Shannon's 102 : 181) keep the unit's picture of an ion, and a smaller disc cannot hold a 36 px "Na⁺". The cell holds 8 ions and two plates only by scaling every disc down, to 0.81 at the least, when its room is short. Shrink the picture, never the ions' ratio.
2. **Signs on metal.** A sign drawn straight on a gray plate fails contrast in one theme or the other; put it on a card tag.
3. **Check stems.** A check frame counts its stem, three options and their letters against the 35-word budget. A stem of about 17 words with short options fits; the lesson sheet's longer stems were cut (the report lists each). Write a check's numbers into the stem, short, and put the sources in the notes.
4. **Rule cards.** The `.reg` register needs Flesch-Kincaid grade 8 or less: two short sentences pass where one long one fails ("A strong electrolyte is all, or almost all, ions in water.").
5. **Sentences across frames.** Text that one frame adds to another is read as one block: end each part with its own period, or the audit reads a 20-word sentence.
6. **Sub- and superscripts** split a formula into tokens for the word counts ("K 2 CO 3"): a frame dense with formulas counts more words than it shows.
7. **Footer tags.** The section tag stands in the footer beside the objective; a tag of three words wrapped it ("Strong or concentrated" became "Concentration").
8. **Narrow tables.** A table in a side column beside a picture overflows its column at the walk's sizes with 8 px row spacing; 4 px fits (slides 13 and 14).
9. **Joined zoom units.** A label that belongs to a drawn particle joins its box (`uni`), or the zoom counts it as a separate part.
10. **Pools near the limit.** The water pool and the electrodes zoom at 0.62 and 0.63 fill, just over the 0.6 rule: do not shrink them.
11. **"about 1".** A number after "about" is joined to it (`about&nbsp;1`), or "1." can end a line alone.
12. **The keys audit** drives the I do, we do, you do animation from slide 19's frames 1 and 2: state their stage on those frames even where it does not change.
13. **No ellipsis character** anywhere (code comments included), and no "..." in text; the runtime's spread syntax is code, not text.
14. **Equations at zoom.** A dissociation equation in one no-wrap span ran past its card and its option box at zoom (slide 12's "Finish it" card and option C), and the zoom audit does not see it. `EQ()` now makes each side of the arrow its own no-wrap span: at full size the equation stands on one line; on a narrow zoom the products go to the next line, right after "→". Look at every equation on the zoom sheets.
15. **Tags on predict frames.** The footer's section tag shows on every frame, predict frames included: keep it neutral where the slide asks a prediction ("Conduction" on slides 9 and 10, not "Ions carry the current", plan call 5).
16. **No last line of one word.** `css.css` sets `text-wrap-style: pretty` on the slide and `balance` on the captions and the rule cards (Chromium 159 supports both); where a block still ends on one word, its last words are joined with `&nbsp;` (`TAILS` in `gen_slides.py`). The review's scan of every frame (a block's last line of one word, or two words of 8 characters at most) then finds only table cells and the rating row. Never smaller type.
17. **Axis titles.** A two-line axis title right-aligned beside the tick labels reads as one line with the first label ("at 25 °C 0.01"): keep it 24 px or more clear (48 px here); `facts.js` checks the gap on all three stages.
18. **Packed molecules.** A greedy fill of twelve flat waters in the tank put H atoms against other molecules' O; eight molecules on a 4 x 2 grid, each centered in its cell and turned in turn down and up, keep 24 px or more between molecules (`facts.js` checks the gap and that each atom is in the tank).

## Rendered (step 01) and final (step 02)

- Final, step 02: `suite.py 8 2 --theme both --matrix` passes 23 of 23. The zoom matrix has 12 cells of 256 states, 3,072 states a theme, 0 fails; layout 0 overlaps in both themes; xcheck 111 of 111 on the repo blueprint. Nothing waived under the small-screen rule (no phone cell; the 1024 × 768 cell passes).

- Bench (after fix round 01a): `scratch-check.js` PASS, 278 checks (bench md5 7cd2afc74e333095517a25134e4f9d9b); the bench suite (walk, back, fonts, zoom, layout, contact) 6 of 6 PASS: 42 stages, 0 overlaps.
- Deck md5 7e523e22767aa6b6101fd5a4452e458a (after fix round 01a; before it 0c30474f59c7aa9d4b17dbac932268e1, with the same results): the light suite with the matrix off passes 16 of 17 audits (walk 180 states, max empty 32%; keys 48; chem 336; timing 46.5 + 46.5 min; supgap 135 pairs; zoom 717 states, min fill 63%; click 11 checks; layout 0 overlaps, no baseline). xcheck waits for the blueprint's `l82` lines; on a scratch copy of the blueprint with them it passes 111 of 111. The review's scan for one-word last lines finds only slide 16's two table cells and slide 25's rating row. Numbers in `workshop/reports/01-deck-8-2.md`; sheets and logs in `workshop/artifacts/01/`.
