# Report 01c: Drawings sit inside the borders of their boxes

Step: 01c · Lesson: 5.2 · Commit: none by the implementer (in-session agent; the orchestrator commits). Base: 56ff9f3 (01b accepted), `unit5/slides-5-2.html` md5 `bf4c9e7ea83f85e924a23258f672fd3a` before the step. While the work was paused, the orchestrator committed two checkpoints of it (cee4624, f68de76). The working tree now differs from HEAD only by the last edits; this report covers the whole step against 56ff9f3.

## Done
This step covers brief 01c items 1 to 6 and nothing else. Every source change is in `tools/slides-kit/parts/lessons/5-2/`: `sims.html`, `facts.js`, `chem.js` and `scratch-check.js`. I rebuilt the deck with `build.py 5 2` and regenerated the bench with `build.py 5 2 --scratch --out <scratchpad>`. That rewrote `scratch.html` and `slides.html` with identical bytes (`bench/build-scratch.txt`). `zoomchecks.js` is unchanged, because every unit label it names is still there. I changed no wording, color, timing or stage, and changed no shared part, audit, `build.py`, `suite.py`, `registry.json`, `gen_slides.py`, `css.css` or the blueprint.

How the numbers were measured: every margin below comes from `artifacts/01c/measure/measure-before.log` and `measure-after.log`. The script that writes them (`tools/measure.js`) runs `insideCheck` and reads the painter's record of the before build and the final deck. **M** is the distance from the panel's border path (at 3 px) to a drawing's box, with its stroke included. **P** is the distance from a box's border path to a drawing inside that box.

### Item 6: the check (built first, then run on the deck as it was)
- **`sims.html`: what each paint records.** No drawing changes.
  - `panel()` starts the record with the panel's border.
  - `declare()` adds each box a drawing belongs in, with its line width:
    - the stations and the glucose card;
    - every chip (called from inside `chip()`);
    - the table boxes (`cellBox` and the three metal boxes);
    - the seven formula boxes on `O2/seven` and the dozen-atom tray.
  - `row()` adds each station's icon box and word box.
  - `mark()` adds the drawings the painter's record misses. These are the two bridge arcs and the arrowhead, each naming the stations it must stay clear of, and the bench's cubes, beaker and bench line.
  - Every `meta()` returns this record as `inside`. A call at alpha 0.01 or less declares nothing, as in the painter's record.
- **`facts.js`: the rules (`INSIDE = {M:16, P:10, ROW:4, TOL:0.1}`) and `insideCheck(inside, host.__boxes)`.** TOL only absorbs the records' 0.1 px rounding.
  - **M:** every recorded label and shape (the panel's own frame aside) and every mark lies M or more inside the panel.
  - **P:** a recorded drawing whose centre lies in a declared box lies P or more inside the innermost such box. The box's own frame is exempt.
  - **ROW:** a station's icon and word have centre lines within 4 px, the icon sits beside the word, and both are P inside the station.
  - **Marks:** a mark that names boxes stays clear of them.
- **`scratch-check.js`:** one assertion per bench stage (76).
- **`chem.js`:** in a second page with reduced motion, it checks every deck frame that draws a canvas (120 frames on 13 slides). It writes one line per slide with its frames, the closest margin, padding and row gap, plus one line for the frame count.
- **The check on the deck as it was:** I built the 01b drawing code plus only these records (deck md5 `0af3a44fda33252f6eceddfae3663285`). Its canvases are pixel-identical to the 01b deck on all 120 frames (`before/canvases-01b-vs-before.log`).
  - **Deck:** 13 of 14 lines FAIL, with 856 findings (M 475, P 282, ROW 99).
  - **Bench:** 70 of 76 lines FAIL, with 555 findings (M 298, P 182, ROW 75).
  - The output is in `artifacts/01c/before.log`, with the full logs in `before/`.
- **After the fixes:** deck 0 of 14 lines fail, bench 0 of 76.

### The chip (shared by every animation, so it is listed first)
- `chip()` box: `px + 22` tall (was `px + 20`), centred on its text. The text was already drawn 1 px low, so the box's top is unchanged and its bottom is 2 px lower.
- Text padding: 11 px above and below (was 10 and 9). This cleared the 1 px P finding on all 9 px chips in the before log.
- New option `pad`: the side padding (default 18 px, unchanged). Only the station chips use 12 (see item 1).

### Item 1: `massMap` stations (slides 17, 18, 19; every stage)
- **Stations:**
  - Path at x 22, top 22 (was 12 and 8; the grams path started at 12, i.e. 7 px from the panel's border with its stroke).
  - The outer edge is now 17 px from the panel on the left, top and right (was 7, 3 and 7).
  - Even 12 px gaps between them (unchanged).
  - Width 227 (was 233.7) and height 196 (unchanged). Slide 19's host is 749 × 687 as on 17 and 18, so the same numbers hold there (`measure-after.log`).
- **Header rows:** icon, 10 px, word, as one row centred in the station on the word's centre line. Before, the icon sat 7.5 to 24 px from the word, with centre lines up to 8 px apart.
  - Icons now inside the station: balance 15.2 px (was −6.5, across the left border), mol badge 32.2 (10.5), particle dots 11.8 (−7.8).
  - Centre lines now 0 px apart (were 8, 2 and 1).
  - Each icon now draws centred on its point. Only the balance's offset and the dots' offset moved; the shapes are unchanged.
- **Chip and substance line:** still centred under the header. "36.0 g" sits 43.8 px from the station's sides, 74.5 from its top and 56.5 from its bottom.
  - Side padding 12 px. A value at the 36 px floor ("0.9991 mol", "0.500 mol") now fits the moles station by P: 11 px, was 5.1 and 7.6.
- **Arcs:**
  - Each arc starts and ends at the stations' outer bottom edge (y 220); its round cap touches the border and does not cross it. Before, there was a 3 px gap below the edge at 206.
  - The arrowhead's tip stops at the edge (y 220).
  - The "molar mass (g/mol)" label and the molar mass chip keep their old y.
- **Labels:** "molar mass (g/mol)" and "6.022 × 10²³" are 19 px from the panel's sides (were 13).
- **Result:** the result chip is at 585 (was 592) and the check line at 648 (was 654). The check line was 12 px from the bottom.
- **Units:** the stations and "the bridge" now follow the new rects. "the result" is 546 to 676.

### Item 2: `molarBuilder` glucose card (slide 9, `glu/*`)
- **Card:** at 21, 21, size W − 42 × 172 (was 16, 20, W − 32 × 184). Its outer edge is 16.5 px from the panel (was 11.5).
- **Contents:**
  - "glucose, a sugar": y 60 → 56, now 15 px inside the card (was 20).
  - Formula: y 138 → 120 (18 px up).
  - Rings inside the card: 15.2, 11.2 and 15.2 px at the bottom (were 8.2, 4.2 and 8.2).
- **Table:** `ty` 250 → 244. The header's top is 11.5 px below the card (was 6.5).
- **Units:** "the formula" follows the card.

### Item 3: `moleBench` (slide 12, every stage)
- **The constraint:** the chips need two rows of 58 px above the 6 cm sucrose cube (234.6 px with its top face). Under the bench, the hanging ruler needs 52 px and the names 36 px. The panel is 445 px tall, so with M on both edges this is about 30 px too much. The copper cube's 64 px floor allows only a 1.9% scale cut, about 4.5 px. Deviation 1 has the details.
- **What I changed** (positions only; scale 34 px per cm and every size unchanged):
  - **The ruler lies on the bench.** The bench line runs under it from the ruler's left end to W − 22. Copper, aluminum and sodium chloride stand on the ruler (52 px up); sucrose and water stand on the bench line.
  - **Names:** the five names are one row under the bench line, at `base + 24`. They end 22 px above the panel's bottom (was 5).
  - **"drawn at true relative size":** moved from under the bench line to over the ruler, centred between the chips and the cubes. It is now 155.9 px from the panel's top.
  - **Chips:** count chips at y 49, gram chips and particle words at 109 (were 30 and 88). The chips' top is now 16.5 px from the panel (was −2.5, across the border).
  - **Bench line:** right end 17 px from the panel (was 15).
- **The scale check still passes.** chem has "slide 12: moleBench …: drawn to one scale: sizes proportional to the edges within 2% …; the copper cube 64 px or more" on every stage, and the facts are unchanged.
- **Units:** the sample units start at 14 in the chip stages (was 6), and from the raised base on the left in the other stages. "the ruler" follows the ruler.

### Item 4: `naclUnit` inset (slide 11, frames 3 to 7: `atoms`, `hop`, `mass`)
- **The inner card is removed.** The `g.rrect(12, 12, …)` frame was 7.5 px inside the panel on all four sides; the panel's border is now the only frame.
- **Centring:** one offset for the three stages, so the electron dots and the hop are drawn exactly as before.
  - Across: the union of what the three stages draw is centred. Its left extreme is the Na atom's disc; its right extreme is the Cl⁻ badge. This moves the pair 9.2 px left.
  - Down: the Cl⁻ badge's top and the bottom of the caption lines are 65 px from the panel.
  - Pair centre: y 196 → 239.1.
  - Sum line and "per formula unit" chip: H − 160 / H − 80 → H − 184 / H − 104.
  - Caption lines: unchanged (H − 150 and H − 90).
- **Result**, everything drawn, from the panel's border:
  - `hop`: left 64, top 65, right 37.3, bottom 65 (was 73.1, 21.9, 28.2 and 65).
  - `mass`: left 36.4, top 65, right 34.9, bottom 67.5 (was 36.4, 21.9, 28.2 and 45.5).
  - `atoms` has no caption or sum, so its stack ends 170.1 px above the bottom (Open question 2).
- **Units:** the pair's unit is `cy − 175` with height 340 (ions) or 420 (atoms, with their labels). "the sum" is at H − 224 and "per formula unit" at H − 144.

### Item 5: everything else the check found (crops in `crops/item5/`)
- **`dozenScale` (slide 2):**
  - The beam is 18 px lower (`py` H − 150 → H − 132). The oranges pile's top is now 16.5 px from the panel (was −1 on the deck).
  - The stand's base is 5 px higher (H − 46 → H − 51): 16.5 px from the bottom (was 11.5).
  - Crops `s02-f3`, `s02-f4`.
- **`tableCell` (slide 6):**
  - Carbon's box goes to x 24 (was 20): 18.5 px (was 14.5). The struck chips on `wrong` are at 21.5 (was 20): 17 px.
  - `isotopes`:
    - grid pitch 61 (was 62; the spheres stay 60 px);
    - labels at y 40 (was 36): 16 px (was 13);
    - "The table gives the average" 8 px higher: 16 px from the bottom (was 0);
    - "carbon-13: about 1.1%" 4.5 px further left, so its arrow stays in the gap before "1.1%" as in 01b.
  - Crops `s06-f2`, `-f4`, `-f5`.
- **`molarBuilder`:**
  - The builder table moved 10 px in (columns from 30 to W − 30, was 20 to W − 16). The "most of the mass" row band therefore sits 17 px inside the panel (was 7).
  - Four-row tables: rows 54 apart (was 56). The result chip is 68 under the sum (was 76).
  - `NH4SO4/add`: the result chip is 17.5 px from the bottom (was 3.5).
  - `H2O/*`: water 22 px lower; its O is 16.8 px from the top (was −2.4).
  - `CO2/*`: the molecule moved 7 px right: 17.4 (was 10.4).
  - `O2/molecule`: 1 px right: 16.5 (was 15.5).
  - `O2/seven`:
    - the periodic table laid out in W − 24 from x 12 (was W − 8 from 4);
    - the seven formula boxes from x 22, each (W − 104)/7 wide (was from 12, (W − 84)/7);
    - their text fitted to the box width minus 24 (was minus 14);
    - result: 17 px (was 7), padding 16.3.
  - `NH4SO4/group`: the sulfate is 10 px below the ammonium ions (was 16): 16.5 px (was 13.5).
  - The H₂O and (NH₄)₂SO₄ `wrong` chips are at 21.5 (was 20).
  - Crops `s07-f2`, `s07-f3`, `s08-f0`, `s08-f5`, `s09-f4`, `s09-f6`, `s10-f1`, `-f4`, `-f5`.
- **`naclUnit` `six` (slide 11 frame 2):**
  - "pulled apart to see inside" at H − 38 (was H − 36): 17 px (was 15).
  - The view's centre is at y 265 (was 262). Yaw, pitch, spread and radii are unchanged, and the 01b facts pass.
  - Crop `item5/s11-f2`.
- **`atomToMole` (slides 15, 16):** only the chip padding (9 → 11). The flask, readouts and tray already met M and P.
- **Not changed:**
  - **`pair`:** the only finding was the chip.
  - **The dashed group outlines:** the (NH₄)₂SO₄ and Ca(OH)₂ outlines and the parenthesis box are not declared boxes (Open question 3).

**Every scale change:**
- `tableCell` `isotopes` grid pitch 62 → 61, about 1.6%; the sphere size is unchanged.
- `molarBuilder` four-row pitch 56 → 54.
- `molarBuilder` `O2/seven` table cell 40.3 → 39.4 px (computed from `ptLayout`) and formula boxes 95.0 → 92.1 px wide. Both stay above the 60 px floor (the boxes are the primary shape: 92.1 × 96).
- The bench scale and every sample size are unchanged.

Per-stage table (`measure/`): first frame of each placed stage, before → after. The 4 stages that had no finding and kept the same margin are left out (`crystal`, `cell`, `metals`, `NH4SO4/formula`).

| slide | animation | stage (frame) | closest to the panel, px | closest padding in a box, px | station row gap, px | findings |
|---|---|---|---|---|---|---|
| 2 | dozenScale | pans (0) | 11.5 → 16.5 | none → none | – → – | 1 → 0 |
| 2 | dozenScale | grapes (1) | 11.5 → 16.5 | 9 → 11 | – → – | 2 → 0 |
| 2 | dozenScale | oranges (3) | -1 → 16.5 | 9 → 11 | – → – | 7 → 0 |
| 2 | dozenScale | one (4) | -1 → 16.5 | 9 → 11 | – → – | 5 → 0 |
| 6 | tableCell | labels (2) | 14.5 → 18.5 | 9 → 11 | – → – | 2 → 0 |
| 6 | tableCell | mole (3) | 14.5 → 18.5 | 9 → 11 | – → – | 3 → 0 |
| 6 | tableCell | wrong (4) | 14.5 → 17 | 9 → 11 | – → – | 5 → 0 |
| 6 | tableCell | isotopes (5) | 0 → 16 | none → none | – → – | 3 → 0 |
| 7 | molarBuilder | O2/atom (0) | 62.5 → 62.5 | 9 → 11 | – → – | 2 → 0 |
| 7 | molarBuilder | O2/molecule (2) | 15.5 → 16.5 | 9 → 11 | – → – | 3 → 0 |
| 7 | molarBuilder | O2/seven (3) | 7 → 17 | 17.7 → 16.3 | – → – | 16 → 0 |
| 7 | molarBuilder | O2/name (4) | 38.9 → 38.9 | 9 → 11 | – → – | 2 → 0 |
| 8 | molarBuilder | H2O/formula (0) | -2.4 → 16.8 | none → none | – → – | 1 → 0 |
| 8 | molarBuilder | H2O/count (2) | -2.4 → 16.8 | none → none | – → – | 1 → 0 |
| 8 | molarBuilder | H2O/mult (3) | -2.4 → 16.8 | none → none | – → – | 1 → 0 |
| 8 | molarBuilder | H2O/add (4) | -2.4 → 16.8 | 9 → 11 | – → – | 3 → 0 |
| 8 | molarBuilder | H2O/wrong (5) | -2.4 → 16.8 | 9 → 11 | – → – | 5 → 0 |
| 9 | molarBuilder | glu/formula (0) | 11.5 → 16.5 | 4.2 → 11.2 | – → – | 4 → 0 |
| 9 | molarBuilder | glu/count (2) | 11.5 → 16.5 | 4.2 → 11.2 | – → – | 4 → 0 |
| 9 | molarBuilder | glu/mult (3) | 11.5 → 16.5 | 4.2 → 11.2 | – → – | 4 → 0 |
| 9 | molarBuilder | glu/add (4) | 4 → 16.5 | 4.2 → 11 | – → – | 9 → 0 |
| 9 | molarBuilder | CO2/formula (6) | 10.4 → 17.4 | none → none | – → – | 1 → 0 |
| 9 | molarBuilder | CO2/add (7) | 10.4 → 17.4 | 9 → 11 | – → – | 3 → 0 |
| 10 | molarBuilder | NH4SO4/group (1) | 13.5 → 16.5 | none → none | – → – | 5 → 0 |
| 10 | molarBuilder | NH4SO4/count (3) | 17 → 27 | none → none | – → – | 0 → 0 |
| 10 | molarBuilder | NH4SO4/add (4) | 3.5 → 17.5 | 9 → 11 | – → – | 3 → 0 |
| 10 | molarBuilder | NH4SO4/wrong (5) | 15.5 → 17 | 9 → 11 | – → – | 6 → 0 |
| 10 | molarBuilder | CaOH2/formula (7) | 17 → 25.5 | none → none | – → – | 0 → 0 |
| 10 | molarBuilder | CaOH2/add (8) | 15.5 → 25.5 | 9 → 11 | – → – | 2 → 0 |
| 11 | naclUnit | pair (1) | 20.1 → 20.1 | 9 → 11 | – → – | 1 → 0 |
| 11 | naclUnit | six (2) | 14.2 → 17 | none → none | – → – | 2 → 0 |
| 11 | naclUnit | atoms (3) | 7.5 → 37.3 | none → none | – → – | 1 → 0 |
| 11 | naclUnit | hop (5) | 7.5 → 37.3 | none → none | – → – | 1 → 0 |
| 11 | naclUnit | mass (6) | 7.5 → 34.9 | 9 → 11 | – → – | 3 → 0 |
| 12 | moleBench | bench (0) | 5 → 17 | none → none | – → – | 6 → 0 |
| 12 | moleBench | count (1) | -2.5 → 16.5 | 9 → 11 | – → – | 21 → 0 |
| 12 | moleBench | mass (3) | -2.5 → 16.5 | 9 → 11 | – → – | 26 → 0 |
| 12 | moleBench | size (4) | 5 → 17 | 9 → 11 | – → – | 9 → 0 |
| 12 | moleBench | sugar (5) | 5 → 17 | 9 → 11 | – → – | 8 → 0 |
| 15–16 | atomToMole | all 12 placed stages | unchanged (25.5 to 27) | 9 → 11 | – → – | 1 or 2 each → 0 |
| 17–19 | massMap | all 25 placed stages | 2.5 → 17 | −7.8 → 11 (map, factors: 11.8) | 8 → 0 | 11 to 18 each → 0 |

## Verification
### Bench (scratch build: md5 `b9ad5f9ed1903f76a1579c184d6b4024`, 203,151 B, 2,406 lines; `bench/build-scratch.txt`; light theme)
| Check | Result (from the log) |
|---|---|
| scratch-check.js | `scratch-check 5.2: PASS 663 assertions` (01b: 587; +76, one inside-the-borders line per stage) (`bench/scratch-check.log`, `scratch-check-52.json`) |
| walk | `walk light: 76 states, max empty 22% (s42f0), PASS` |
| fonts | `fonts: PASS` |
| layout | `layout light: 76 frames, … clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (2771 boxes (531 DOM boxes, 1088 canvas labels, 1152 canvas shapes), 6 covered canvas labels, 25 spheres scenes …, 76 of 76 canvas animations instrumented), live: 0 frames at two moments, PASS` |
| walk, reduced motion | `walk (reduced motion) light: 76 states, max empty 22% (s42f0), PASS` (`bench/walk-reduced-bench.log`; Deviation 3) |

The bench suite line is `== 5.2: 3 of 3 pass, 0 fail, 183.5 s` (`bench/suite-bench.log`). Canvas shapes went from 1155 to 1152, because the inset card is gone on the three inset stages.

### Deck (`unit5/slides-5-2.html`, light theme, matrix off: `MATRIX=0 suite.py 5 2 --theme light`; `deck/suite-deck.log`)
| Audit | Result | Verdict line |
|---|---|---|
| walk | PASS | walk light: 181 states, max empty 21% (s1f0), PASS |
| back | PASS | back: 181 forward, 181 back, PASS |
| fonts | PASS | fonts: PASS |
| keys | PASS | keys: PASS 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | print: PASS stage hidden=true, 26 slides, 181 frame lines, 12 PDF page(s) |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem52 (deck): PASS 310 checks |
| timing | PASS | timing: period 1 41.5 min, period 2 45.75 min, PASS |
| supgap | PASS | supgap: 88 symbol+charge pairs checked, PASS |
| zoom | PASS | zoom light: 1031 zoomed states over 181 frames (re-flow 414, transform 617), … caption 11, …; min fill 71%; Back tests 26; PASS |
| click | PASS | click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout | PASS | layout light: 181 frames, 28 visible option lists (row 8, stacked 20), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5913 boxes (2408 DOM boxes, 1613 canvas labels, 1892 canvas shapes), 14 covered canvas labels, 43 spheres scenes (live moments included), 13 of 13 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | FAIL (expected) | xcheck: 35 of 49 pass, 14 FAIL |
| contact | PASS | contact sheets light: contact-light-1.png (101 shots, 3710 px tall), contact-light-2.png (80 shots, 3065 px tall) |
| zoomsheet | PASS | zoom sheet light: zoomsheet-light-1.png (100 shots, 3710 px tall) |

`== 5.2: 16 of 17 pass, 1 fail, 809.9 s`.

- **chem: 310 checks** (01b: 296; +14). These are the 13 per-slide inside-the-borders lines and the frame-count line `inside the borders: 120 frames with a canvas checked on 13 slides`.
  - Closest margins per slide: 16 to 27 px. Closest paddings: 11 px. Station rows: "within 0 px" on slides 17 to 19 (`deck/logs/chem.log`).
  - Every earlier fact still passes. This includes slide 12's "drawn to one scale … within 2% … the copper cube 64 px or more", the 01b crystal facts and the 01a symbol facts.
- **Layout:** 0 intersections. Canvas shapes went from 1897 (01b) to 1892, the inset card on frames 3 to 7. The 14 covered labels and 1613 canvas labels are unchanged.
- **Zoom:** passes with the moved units, at a minimum fill of 71% (as in 01b).
- **xcheck:** the 14 FAIL lines are identical to 01b's, all from the blueprint's old 5.2 numbers (`deck/xcheck-vs-01b.txt`).

### Artifacts (`workshop/artifacts/01c/`)
- `before.log`, and `before/` (the before build's chem and scratch-check logs and the canvas comparison).
- `crops/`: the brief's nine full frames at 1920 × 1080 JPEG (slide 9 f0, 11 f3 and f6, 12 f3 and f7, 17 f2 and f6, 18 f7, 19 f10). Also `crops/before/` (the same nine frames before the fixes, for comparison), `crops/item5/` (19 crops of item 5 fixes) and `crops.log` (0 page errors).
- `deck/sheets/`: contact sheets 1 and 2 and the zoom sheet, each in two JPEG parts.
- Every log and JSON of the bench and deck runs: `bench/`, `deck/`, `kitcheck.txt`, `measure/`.
- `tools/`: the scratchpad scripts used (crops, measurements, canvas comparison, reduced-motion walk, counts).
- 43 JPEGs, no PNG, no per-press folder, no PDF. The largest file is 751,852 B; 10,978,437 B in all.

## Repo state
- **`unit5/slides-5-2.html`:** md5 `13078baafcb45b9b406203d366d275e8`, 264,404 bytes, 2,508 lines (`deck/build-deck.txt`, `kitcheck.txt`). The final suite audited this file, and `build.py --all` rebuilt it byte-identical.
- **Reference decks before and after `build.py --all`** (`kitcheck.txt`): 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, all unchanged.
- **Against 56ff9f3:** `chem.js`, `facts.js`, `scratch-check.js` and `sims.html` under `parts/lessons/5-2/` and `unit5/slides-5-2.html` changed. New: `workshop/artifacts/01c/` and this report. The orchestrator's checkpoints already hold most of it.
- **`git status --short` (against HEAD f68de76):**
```
 M tools/slides-kit/parts/lessons/5-2/facts.js
 M tools/slides-kit/parts/lessons/5-2/sims.html
 M unit5/slides-5-2.html
 M workshop/artifacts/01c/before.log
?? workshop/artifacts/01c/before/
?? workshop/artifacts/01c/bench/
?? workshop/artifacts/01c/crops/
?? workshop/artifacts/01c/deck/
?? workshop/artifacts/01c/kitcheck.txt
?? workshop/artifacts/01c/measure/
?? workshop/artifacts/01c/tools/
?? workshop/reports/01c-drawings-inside-boxes.md
```
No process of mine is left running.

## Deviations
1. **The bench layout changed shape, not only position (item 3).** The brief expected a slight scale cut to make room. The copper cube's 64 px floor allows at most 1.9% (about 4.5 px), and about 30 px were missing. The cause is that the chip rows above the 6 cm sucrose cube and the ruler with names under the shared bench line cannot all sit inside M at once.
   - What I did instead:
     - the ruler lies on the bench line, so copper, aluminum and sodium chloride stand 52 px higher on it;
     - the five names share one row under the bench line;
     - "drawn at true relative size" moved from under the bench line to over the ruler, between the chips and the cubes.
   - Sizes, the scale and the wording are unchanged. The brief's "keep the labels under the bench" holds for the five names but not for "drawn at true relative size" (Open question 1).
2. **Chips everywhere are 2 px taller** (`px + 22`, centred on their text), and station chips have 12 px side padding. This is the smallest change that gives every chip's text 10 px or more of padding on the recorder's boxes. The layout audit is still at 0 intersections.
3. **Reduced-motion walk:** step 01's `walk-rm.js` is not in the repo. I recreated it in the scratchpad as `audits/walk.js` with `reduced:true` and its own output names, and nothing else changed (`tools/walk-rm.js`).
4. **Checks beyond the brief:**
   - the marks: the arcs, arrowhead, cubes, beaker and bench line are lines and paths the painter's record misses, and they now get M and "never across a border";
   - the "icon beside its word" test in ROW;
   - the frame-count line in chem.

   During the step I also tightened TOL from 0.5 to 0.1 px when O₂ sat at exactly 15.5 px, and moved O₂ 1 px. `before.log` and the counts above come from the final check.
5. **A small fix the brief did not list:** "carbon-13: about 1.1%" moved 4.5 px left. The pitch change had put its arrowhead on the "t" of "about".

## Open questions
1. **Slide 12 (`crops/s12-f3.jpg`, `s12-f7.jpg`):** is "drawn at true relative size" over the ruler acceptable to the teacher, and the left samples standing on a ruler that lies on the bench? The other options are names above the samples, or a smaller band for the row below. The band would need a `gen_slides.py` change (`data-band="236"`), and frame 6's three rule cards use all of it.
2. **Slide 11 `atoms` (frames 3 and 4):** with one offset for the three inset stages, the atoms stage has no caption or sum and ends 170 px above the panel's bottom. Its margin from the top is 83 px. Centring each stage on its own would make the pair slide during the hop. Should it?
3. **The dashed group outlines** (slide 10's ion outlines and the parenthesis box) are not declared boxes. Their spheres sit 8.5 px inside the dashed line (`PPAD` 10 minus the 1.5 px stroke), as 4.2's polyIons draws them. Should P apply to them in a later step?
4. **Pre-existing, not changed:** on slide 2's `one` stage, the dashed guide line from the lifted orange crosses the top orange of the pile (`crops/item5/s02-f4.jpg`). Lines are outside the painter's record and the brief.
