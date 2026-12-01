# Report 01d: One bench line on slide 12, clean guide lines on slide 2, padded group outlines on slide 10

Step: 01d · Lesson: 5.2 · Commit: none by the implementer (in-session agent; the orchestrator commits). Base: 4101ef1 (review 01c accepted). Before the step, `unit5/slides-5-2.html` was md5 `13078baafcb45b9b406203d366d275e8` (264,404 B). `build.py 5 2 --out` reproduced it byte-identical before any edit (`md5-before.txt`).

## Done
All source changes are in `tools/slides-kit/parts/lessons/5-2/sims.html` and `facts.js`. `chem.js`, `scratch-check.js` and `zoomchecks.js` are unchanged. Both of them get the new facts through `facts.js`. The "the ruler" unit keeps its label, so the zoom check that names it still holds.

I rebuilt the deck with `build.py 5 2`. I regenerated the scratch bench with `build.py 5 2 --scratch --out <scratchpad>`, and `scratch.html` and `slides.html` were rewritten with the same bytes (`bench/build-scratch.txt`). The scale bar's labels "0", "5" and "10 cm" are the only new words; "drawn at true relative size" is unchanged. I changed no other wording, no color, no timing and no stage.

Every px figure below comes from `measure/measure-after.log`, and the before values from `measure/measure-before.log`. Both were written by `tools/measure01d.js`, which reads the painter's record, `meta()` and `insideCheck` on the deck at 1920 × 1080 with reduced motion. Coordinates are canvas px of the host.

### F2: slide 12, one bench line (`moleBench`, every stage)
- **The room fits.** The panel is 3..448 (445 px), and the host is 1472 × 687 with a 236 band. Nothing moved vertically on the right side:
  - the bench line stays at y 384;
  - the names stay at `base + 24` = 408 (36 px), with their bottom at 426, 22 px from the border;
  - the chip rows stay at r1 49 and r2 109: chips' top 19.5 (16.5 px from the border), the rows' bottom 140.5;
  - the 6 cm sucrose cube's top stays at 148, 7.5 px under the chip rows (4.5 px when lit on `sugar`, as in 01c).
  
  So the 01c numbers hold, and the ruler's 52 px under the bench are simply freed.
- **One bench line.** Copper, aluminum and sodium chloride now stand on the bench line, like sucrose and water. All five drawn bases are y 384 (before: 332 for the left three, 384 for the right two). Their marks' bottoms are 385.5 for the cubes and 388.5 for the beaker.
  - New tops: copper 307.4, aluminum 298.3, sodium chloride 265.2 (before: 255.4, 246.3, 213.2, i.e. 52 px higher).
  - The five names are in one row under the line, centre line 408.
- **The ruler is removed.** That means its rrect, its 21 marks and its "0 cm", "5", "10", "15", "20" labels.
- **The scale bar** (`SBX` 270):
  - a 4 px line from x 100 to 440, i.e. 340 px = 10 cm at 34 px per cm, at y 169;
  - 11 marks pointing down, 9 px at each cm and 15 px at 0, 5 and 10;
  - labels "0" (87.4..112.6), "5" (259.7..280.3) and "10 cm" (421.6..519, with the "10" centred on its mark), 36 px, at y 192..228;
  - "drawn at true relative size" just under it: 58.2..481.8 × 236..272, 36 px.
- **Where the group sits** (x 58.2..519, y 167..272). It is centred vertically between the second chip row's bottom (140.5) and the aluminum cube's top:
  - 26.5 px under the chip rows (50 px on `count`, which has the particle words in place of the gram chips);
  - 26.3 px over the aluminum cube and 35.4 px over the copper cube;
  - 70.9 px left of the sodium chloride cube;
  - 55.2 px from the panel's left border.
  
  It is the same on every stage (`bench` to `sugar`). On `size` and `sugar` it sits below the "Volume = …" chips and to the left of the sucrose line.
- **The bench line** runs from x 38 to W − 22 (mark 36..W − 20). That is 33 px from the left border and 17 px from the right, as before.
- **Size floors** (from the chem lines): labels 36 px; the copper cube 65.3 px (64 or more). The drawn-to-scale check within 2% passes. M closest 16.5 px, P closest 11 px.
- **`units()`:** "the ruler" is now x 40, y 155, 460 × 130. It frames the bar, the labels and the caption (the 01c unit was 36, 322, 708 × 130). The sample units take their tops from the common base on the non-chip stages; for example, copper's unit moves from y 233.6 to 285.6.
- **`meta()`:**
  - `ruler` is replaced by `bench:{base, nameY}` and `scaleBar:{cm:10, marks:11, labels, x0, x1, y, lengthPx}`;
  - each `drawn` entry now carries `base` and `nameY`.
- **`facts.js`:** the ruler fact is replaced by two facts, on every stage:
  - "one bench line: all five samples stand on it (y 384), the five names in one row under it (y 408)";
  - "a 10 cm scale bar with 1 cm marks, "0", "5", "10 cm": 340 px, 10 cm at the drawing's scale (within 1%)". The scale is taken from the copper cube as drawn (its px edge over the edge from molar mass ÷ density), not from the constant.

### F3: slide 2, `dozenScale` `one` (frame 4)
- **Which fruit is lifted.** Each pile's lifted fruit is now the top-row fruit nearest its lifted place.
  - The grape is the right one of the top row, as before.
  - The orange is now the left one of the top row (before: the right one). That is why the old line had to cross the remaining top orange.
  - The lifted places are unchanged: `cx ± 170`, y 70.
- **Each guide line** runs along the fruit's own path, from the centre of the empty top-row place to 10 px short of the lifted fruit's edge:
  - grape: (369.2, 120.1) → (526.3, 80.1), 162.1 px;
  - orange: (1122.8, 63.5) → (958, 68.4), 164.9 px.
- **Clearances**, measured from the line's edge (4 px line):
  - from the piles: 24.8 px (grape) and 25.4 px (orange);
  - from every fruit including the lifted one: 6.5 px;
  - from the caption and the "12" chips: 65.6 and 79.9 px.
- **Inside the panel.** Each line is a `mark()`, so `insideCheck` holds it to M: 75.1 px (grape) and 58.5 px (orange) from the panel's top.
- **`meta().guides`** reports each line. One new fact checks it: "two guide lines, the grape's and the orange's, each from the top of its own pile to its lifted fruit; clear of every fruit (closest 6.5 and 6.5 px; of the piles 24.8 and 25.4 px) and of the caption and the "12" chips (closest 65.6 and 79.9 px)".
- The line style is unchanged: `--muted`, 4 px, dash [10, 9], fading in with the lift.

### F4: slide 10, the dashed group outlines (`NH4SO4/group`, `CaOH2/formula`)
- **`PPAD` 10 → 12.** Each outline's path is now 12 px from its spheres' discs, which is 10.5 px from their 1.5 px outline strokes (before: 8.5). The painter's record confirms 10.5 px for all five ion outlines.
- **Declared boxes.** `polyIon` declares each outline as a box (`kind:'outline'`), so `insideCheck` applies P to everything inside it. `fDraw` also declares the formula's dashed parenthesis box. That box already met P: on CaOH2/formula the closest drawing inside it is 10 px away, the top of "(OH)". No drawing changed for it.
- **The NH₄⁺/SO₄²⁻ arrangement had to change** (Deviation 1). With PPAD 12, an NH₄⁺ outline over the SO₄²⁻ outline takes 264.5 + 331.5 px of paths plus 3 px of strokes. That is 599 px before any gap between them, and the 640 px host leaves 602 px inside M. So the two outlines' paths could be at most 2.9 px apart, and their 3 px dashed strokes would touch.
  - Now the two NH₄⁺ stand in a column on the left, 16 px apart (the old gap between them), each badge on its left as before. The SO₄²⁻ is beside them on the right, 32 px away, its badge on its right as before. The whole group is centred in the panel.
  - Margins from the panel border: badges 23.6 px left and right; NH₄⁺ outlines 43 px top and bottom; SO₄²⁻ outline 149.7 px top and bottom. The closest M is 23.6 (before 16.5).
  - Scale (sc 100, so H spheres 60 px), the view (TVIEW) and the badges are unchanged. The 01a symbol checks pass: N 2, H 8, S 1, O 4 drawn, none hidden.
- **CaOH2/formula:** the arrangement is unchanged. The OH⁻ outlines grow 2 px a side; the `gap` formula keeps their centres. Closest M is 25.5 px (unchanged), and the badges sit 116 px from the top.
- **Badges stay outside every outline**, 8.5 px from the nearest outline's stroke on both stages.
- **`meta().outlines`** reports each ion outline's padding and its badge's clearance. A new fact checks both stages, with the same text on each: "2 dashed ion outlines, each 10 px or more from its spheres (closest 10.5 px); every charge badge outside every outline (closest 8.5 px)" on CaOH2/formula, and "3 dashed ion outlines, …" on NH4SO4/group.

## Verification
### Bench (scratch build: md5 `12823550c9038c4c53745d75e504e6dc`, 207,999 B, 2,442 lines; light theme)
| Check | Verdict line |
|---|---|
| scratch-check.js | `scratch-check 5.2: PASS 671 assertions` (01c: 663; +8 new facts: dozenScale one 1, the two ion stages 2, moleBench 5 stages × (2 new − 1 ruler fact) = 5). This includes the 76 inside-the-borders lines, all PASS (`bench/scratch-check.log`). |
| walk | `walk light: 76 states, max empty 22% (s42f0), PASS` |
| fonts | `fonts: PASS` |
| layout | `layout light: 76 frames, 0 visible option lists (), max empty 22% (s42f0), gate 100%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (2756 boxes (531 DOM boxes, 1078 canvas labels, 1147 canvas shapes), 6 covered canvas labels, 25 spheres scenes (live moments included), 76 of 76 canvas animations instrumented), live: 0 frames at two moments, PASS` |

- The bench suite line is `== 5.2: 3 of 3 pass, 0 fail, 183.3 s` (`bench/suite-bench.log`).
- Canvas labels went from 1088 to 1078: 5 ruler labels became 3 scale-bar labels on 5 stages.
- Canvas shapes went from 1152 to 1147: the ruler's rrect is gone on 5 stages.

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
| chem | PASS | chem52 (deck): PASS 318 checks |
| timing | PASS | timing: period 1 41.5 min, period 2 45.75 min, PASS |
| supgap | PASS | supgap: 88 symbol+charge pairs checked, PASS |
| zoom | PASS | zoom light: 1031 zoomed states over 181 frames (re-flow 414, transform 617), …; min fill 71%; Back tests 26; PASS |
| click | PASS | click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout | PASS | layout light: 181 frames, 28 visible option lists (row 8, stacked 20), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5886 boxes (2408 DOM boxes, 1595 canvas labels, 1883 canvas shapes), 14 covered canvas labels, 43 spheres scenes (live moments included), 13 of 13 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | FAIL (expected) | xcheck: 35 of 49 pass, 14 FAIL |
| contact | PASS | contact sheets light: contact-light-1.png (101 shots, 3710 px tall), contact-light-2.png (80 shots, 3065 px tall) |
| zoomsheet | PASS | zoom sheet light: zoomsheet-light-1.png (100 shots, 3710 px tall) |

The summary line is `== 5.2: 16 of 17 pass, 1 fail, 802.0 s`.

- **chem: 318 checks** (01c: 310; the same +8). All 13 per-slide inside-the-borders lines pass, plus `inside the borders: 120 frames with a canvas checked on 13 slides` (`deck/logs/chem.log`).
  - Slide 2: closest M 16.5, P 11.
  - Slide 10: M 17, P 10 (the parenthesis box, now declared).
  - Slide 12: M 16.5, P 11.
- **Layout:** 0 intersections and no baseline. Canvas labels went from 1613 to 1595: the ruler's labels on slide 12's 9 frames, 5 down to 3. Canvas shapes went from 1892 to 1883.
- **Zoom:** passes, minimum fill 71% as before. The explicit check "slide 12: each bench sample with its chips, and the ruler, are units" passes.
- **xcheck:** its 14 FAIL lines are identical to 01c's (`deck/xcheck-vs-01c.txt`). They are all the blueprint's old 5.2 numbers.

### Artifacts (`workshop/artifacts/01d/`, 6.2 MB, JPEG only, no PNG or PDF, largest file 751,329 B)
- **`crops/`:** 1920 × 1080 full frames: `s12-f0`, `-f3`, `-f4`, `-f5`, `-f7`, `s02-f4`, `s10-f1`, `-f7`. `crops.log` records 0 page errors.
- **`deck/sheets/`:** contact sheets 1 and 2 and the zoom sheet, each in two JPEG parts.
- **`deck/` and `bench/`:** every log and JSON of both runs, `build-deck.txt` and `build-scratch.txt`, and the scratch-check log and JSON.
- **Records:** `measure/` (before and after), `kitcheck.txt`, `md5-before.txt`, `progress.txt`.
- **`tools/`:** the scratchpad scripts used (`measure01d.js`, `dump.js`, `hosts.js`, `shot.js`, `sheets.py`).

## Repo state
- **`unit5/slides-5-2.html`:** md5 `5870cca625b9fa18358047d4f7993a1f`, 269,252 bytes, 2,544 lines. The suite audited this file, and `build.py --all` rebuilt it byte-identical.
- **Reference decks before and after `build.py --all`** (`kitcheck.txt`), all unchanged:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
- **`git status --short`:**
```
 M tools/slides-kit/parts/lessons/5-2/facts.js
 M tools/slides-kit/parts/lessons/5-2/sims.html
 M unit5/slides-5-2.html
?? workshop/artifacts/01d/
?? workshop/reports/01d-bench-line-and-guides.md
```
(Plus `workshop/log.md` and `workshop/status.md` once this turn ends.) No process of mine is left running.

## Deviations
1. **F4: the NH₄⁺/SO₄²⁻ group is rearranged, not just padded.** The brief asked only for the padding, and the old two-over-one layout cannot hold it inside M with any visible gap: 599 px of outlines in 602 px.
   - New layout: the two NH₄⁺ in a column on the left, the SO₄²⁻ on the right. Badges, scale, view and the order in `meta()` are unchanged.
   - The other way would keep two-over-one with the NH₄⁺ row's and the SO₄²⁻ outline's paths 2.9 px apart at most, so their dashed strokes would touch. I judged that a new alignment fault. Open question 1.
2. **F3: the orange lifted is now the top row's left one** (it was the right one). From the right one, no straight line to the lifted orange can miss the other top orange: the lifted place (y 70) is level with the pile's top row (y 63.5), and the remaining orange sits between them. The lifted places are unchanged.
3. **Checks beyond the brief:**
   - `meta().guides` and one fact on slide 2;
   - `meta().outlines` and one fact on slide 10 (padding and badges outside the outlines);
   - the formula's dashed parenthesis box declared to `insideCheck` as well, since it is a dashed group outline too. It already met P at 10 px, so no drawing changed for it.

## Open questions
1. **Slide 10 `NH4SO4/group` (`crops/s10-f1.jpg`):** is the column arrangement acceptable to the teacher? The other option is two-over-one with the outlines' strokes touching (paths 2.9 px apart at most).
2. **Words that still name the ruler.** `gen_slides.py` (off limits in this step) still says "on a 20 cm ruler" in two places:
   - slide 12's aria-label, "drawn to one scale on a 20 cm ruler";
   - the speaker notes: the slide's note "the bench is drawn to one scale with a 20 cm ruler", and frame 0's note "drawn to one scale on a 20 cm ruler".
   
   Both should now say a 10 cm scale bar. The zoom unit is still labelled "the ruler" because `zoomchecks.js` names it; renaming it to "the scale bar" would change both files.
3. **Slide 12 `sugar`:** the lit sucrose cube's top is 4.5 px under the "342.30 g" chip row. This is unchanged from 01c, and the layout audit has no overlap. The brief keeps the chips where 01c put them.
