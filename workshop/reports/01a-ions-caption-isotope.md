# Report 01a: Every ion's atoms visible, the slide 11 caption on the atom frames only, a ring on carbon-13

Step: 01a · Lesson: 5.2 · Commit: none by the implementer (in-session agent; the orchestrator commits). Base: af63207, clean tree, `unit5/slides-5-2.html` md5 `2cfbb827916f2fac2000d8a749564eb9` before the step.

## Done
Only the three items of brief 01a, all in `tools/slides-kit/parts/lessons/5-2/`. Then `build.py 5 2` and the scratch bench were rebuilt. No shared part, audit, `build.py`, `suite.py`, `registry.json`, `css.css` or blueprint changed.

### F1: every atom of the polyatomic ions visible (slide 10)
- **`sims.html`.** OH⁻ keeps polyIons' view `PVIEW` (yaw 0.5, pitch 0.45), so `CaOH2/formula` draws exactly as before. The tetrahedral ions NH₄⁺ and SO₄²⁻ now use a new fixed view, **`TVIEW` = yaw 0, pitch 0.3** (`VIEW(k)`, used by `polyBox` and `polyIon`). Yaw 0 and pitch 0 look straight down one of the tetrahedron's two-fold axes, so the four outer atoms sit at the corners of a square around the central atom. Pitch 0.3 rad (about 17°) tilts the view slightly from above, so the group still reads as 3D. Nothing else of deviation 1 changed: 4.2's positions, radii and bond lengths, ball and stick, orthographic projection, the dashed rounded-rectangle outline per group, one badge per group ("+", "+", "2−"), and the same layout code for the three groups. How the view was chosen: I scanned yaw and pitch in 0.05 steps (scratchpad `search2.js`) for the largest gap between spheres at a tilt of at least 0.3 rad. Tilting about yaw alone or pitch alone gave the widest gap; tilting further pushes one pair of outer atoms together.
- **What the view gives, as measured on slide 10 frame 1** (`deck/crops/crops.log`, `meta()`): symbols N 2, H 8, S 1, O 4, none hidden. The smallest distance from a symbol's centre to a nearer sphere's disc is 41.2 px. The smallest gap between two spheres is 7.2 px (`deck/logs/chem.log`), so no sphere overlaps another. Smallest shape 60 px, smallest label 36 px, nothing cut at the edge. `CaOH2/formula`: Ca 1, O 2, H 2; clearance 68.4 px; gap 38.7 px.
- **`meta()` (molarBuilder) gains:**
  - `spheres`: each ion sphere as drawn (element, projected centre, radius, depth, symbol centre and box), recorded during the paint by the new `sphRec`;
  - `symbols`: the count per element of symbols whose box is clear of every nearer sphere (`symbolsSeen`);
  - `hiddenSymbols`, `symbolClearance`, `sphereGap` and `view`.
- **`facts.js`.** New `SYMBOLS` holds the expected counts: `NH4SO4/group` N 2, H 8, S 1, O 4; `CaOH2/formula` Ca 1, O 2, H 2; `CaOH2/add` none (see Deviation 1). `symbolCheck` recomputes the counts from the projected centres and radii. `paintedSymbols` counts from the painter's own record of label and disc boxes (the layout audit's `instrument()`). For each of the three stages there are three new facts:
  - the number of spheres drawn, and no symbol's centre inside the disc of a nearer sphere (the brief's test);
  - the drawn symbol counts, with each symbol's whole box clear of nearer discs, recomputed and matching `meta()`;
  - no two spheres overlap.
  `scratch-check.js` (bench) and `chem.js` (deck) both run these facts.
- **`scratch-check.js`.** A new explicit block for `NH4SO4/group`, `CaOH2/formula` and `CaOH2/add` checks the counts twice: from the projected spheres, and from the painter's record (no sphere symbol under a disc painted after it).
- **`chem.js`.** It now opens the deck with `instrument()` (test-time only; the deck is unchanged). A new per-frame block covers every slide 10 frame that shows the ions (frames 1, 2 and 7). On each, the symbol counts are checked from the projected spheres, from the painter's record and from `meta()`.
- **Negative test** (`bench/negative-oldview.log`). On a copy of the scratch build with the old view put back by `sed` (the parts unchanged), `NH4SO4/group` counts N 2, H 6, S 1, O 3. Two H and one O have their centre inside a nearer disc, and three `facts.js` lines fail. So the new assertions catch F1.

### F2: slide 11 caption on frames 3 and 4 only
- **`gen_slides.py` → `slides.html`.** Frame 5 (hop) now hides `s11-cap` (`hide:["s11-pred","s11-cap"]`). Frame 8 no longer lists it, since it is already hidden. Frame 3 still shows it. Slide 10 is unchanged (caption on every frame). The caption is a `.blk`, so hiding it changes visibility only, not layout. No wording changed.
- **`chem.js`.** The caption check now tests on-screen visibility frame by frame: slide 10 on every frame ("9 of 9") and slide 11 on frames 3 and 4 only ("on: 3, 4"). The text check for both captions is kept.

### F3: carbon-13 ringed (slide 6, `isotopes`)
- **`sims.html` (tableCell).** The one darker atom (`ISO_DK`, column 10 of row 1) now has a ring. The ring has naclUnit's ring-light weight and colour (7 px, `--warm`) and sits 5 px outside the sphere: inner edge 31.5 px from the centre, exactly the sphere's outline; outer edge 38.5 px. It is drawn after the grid, so it shows whole.
  - The "C" is uncovered and the ring is inside the canvas (x 615 to 692 of 749).
  - The ring's top (y 61.5) is below the "carbon-13: about 1.1%" label's box (bottom y 56). The label's glyphs end at row 46 (pixel scan, scratchpad `glyph.js`).
  - The carbon-13 arrow keeps its label, x position and 14 px head, and now ends on the ring (tip at y 62.5) instead of crossing it (old tip y 66).
  - Unchanged: the darker shade, the 89 other atoms, the grid, the sizes and positions, the carbon-12 arrow and the average line.
- **`meta().isotopes`** gains `ringed` (1), `ringedIsDark` (true) and `ring` (geometry). **`facts.js`** asserts that one atom is ringed and it is the darker one, and that the ring lies outside the sphere and its outline, inside the canvas, below the label, with the arrow ending on it.

## Verification
### Bench (scratch build, `build.py 5 2 --scratch`: md5 `8089dc1521960422d30fbc5faa85a14c`, 193,962 B, 2,348 lines; `bench/build-scratch.txt`, light theme)
| Check | Result (from the log) |
|---|---|
| scratch-check.js | `scratch-check 5.2: PASS 570 assertions` (step 01: 554; +16 new) (`bench/scratch-check.log`, `scratch-check-52.json`) |
| walk | `walk light: 76 states, max empty 22% (s42f0), PASS` |
| fonts | `fonts: PASS` |
| layout | `layout light: 76 frames, … clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (2819 boxes (531 DOM boxes, 1107 canvas labels, 1181 canvas shapes), 4 covered canvas labels, 25 spheres scenes …, 76 of 76 canvas animations instrumented), live: 0 frames at two moments, PASS` |

Suite line `== 5.2: 3 of 3 pass, 0 fail, 185.7 s` (`bench/suite-bench.log`; `suite.py 5 2 --deck <scratch> --only walk,fonts,layout --theme light`). The 4 covered labels are the NaCl crystal's back-ion badges, as in step 01. Bench frames at 1920 × 1080: `bench/frames/bench-molarBuilder-NH4SO4-group.jpg`, `bench-molarBuilder-CaOH2-formula.jpg`, `bench-tableCell-isotopes.jpg`.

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
| chem | PASS | chem52 (deck): PASS 279 checks |
| timing | PASS | timing: period 1 41.5 min, period 2 45.75 min, PASS |
| supgap | PASS | supgap: 88 symbol+charge pairs checked, PASS |
| zoom | PASS | zoom light: 1031 zoomed states over 181 frames (re-flow 414, transform 617), … caption 11, …; min fill 71%; Back tests 26; PASS |
| click | PASS | click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout | PASS | layout light: 181 frames, 28 visible option lists (row 8, stacked 20), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5963 boxes (2408 DOM boxes, 1632 canvas labels, 1923 canvas shapes), 8 covered canvas labels, 43 spheres scenes (live moments included), 13 of 13 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | FAIL (expected) | xcheck: 35 of 49 pass, 14 FAIL |
| contact | PASS | contact sheets light: contact-light-1.png (101 shots, 3710 px tall), contact-light-2.png (80 shots, 3065 px tall) |
| zoomsheet | PASS | zoom sheet light: zoomsheet-light-1.png (100 shots, 3710 px tall) |

`== 5.2: 16 of 17 pass, 1 fail, 830.8 s`.
- **chem: 279 checks (step 01: 263; +16).** Ten new facts on placed stages: slide 6 `isotopes` 2, `NH4SO4/group` 3, `CaOH2/formula` 3, `CaOH2/add` 2. Then "slide 10: the ions drawn on frames 1, 2, 7", the three per-frame symbol lines, and the two caption-visibility lines. "placed instances: 77 slide-stage pairs, 162 meta() facts" (`deck/logs/chem.log`).
- **Small count differences from step 01:** zoom "caption 11" (was 14), and layout 2408 DOM boxes (was 2411) and 1923 canvas shapes (was 1922). They follow from the caption now showing on 3 fewer slide 11 frames and from the one new ring.
- **Layout.** The 8 covered labels are the NaCl crystal's back-ion badges on slide 11 frames 0, 1, 8 and 9, as in review 01 (`deck/overlap-light.txt`).
- **xcheck.** The 14 FAIL lines are identical to step 01's, all from the blueprint's old 5.2 numbers (`deck/xcheck-vs-01.txt`; `deck/logs/xcheck.log`).

Sheets and crops, all JPEG, the largest 663,763 B:
- `deck/sheets/`: contact 1 and 2 and the zoom sheet, each in two parts.
- `deck/crops/`: full-frame 1920 × 1080 crops of slide 6 frame 5; slide 10 frames 1 and 7; slide 11 frames 2, 3, 5 and 7 (`crops.log` has each frame's `meta()` subset, 0 page errors).

Every audit log and JSON is under `deck/logs/` and `deck/`. No PNG, no per-press folder, no PDF; 6.0 MB in all.

## Repo state
- **`unit5/slides-5-2.html`:** md5 `5e75ba5c2d03e384723a57590b8b5221`, 255,215 bytes, 2,450 lines (`deck/build-deck.txt`, `kitcheck.txt`). It is the file the final suite audited, and `build.py --all` rebuilt it byte-identical.
- **Reference decks after `build.py --all`** (`kitcheck.txt`, before and after): 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, unchanged.
- **`git status --short`:**
```
 M tools/slides-kit/parts/lessons/5-2/chem.js
 M tools/slides-kit/parts/lessons/5-2/facts.js
 M tools/slides-kit/parts/lessons/5-2/gen_slides.py
 M tools/slides-kit/parts/lessons/5-2/scratch-check.js
 M tools/slides-kit/parts/lessons/5-2/sims.html
 M tools/slides-kit/parts/lessons/5-2/slides.html
 M unit5/slides-5-2.html
?? workshop/artifacts/01a/
?? workshop/reports/01a-ions-caption-isotope.md
```
`scratch.html` was regenerated by `gen_scratch.py` with identical bytes, so it is not listed.

## Deviations
1. **`CaOH2/add` draws no ions.** The brief asks for the symbol count "Ca 1, O 2, H 2" on the `CaOH2` stages, but `CaOH2/add` (slide 10 frame 8, the answer frame) shows only the formula with its arrows and the builder table. That is step 01's design, unchanged here, and the bench frame of that stage confirms it. On that stage the assertions therefore check that no sphere and no symbol is drawn; Ca 1, O 2, H 2 are checked there as the table rows (the existing fact). `CaOH2/formula` (frame 7) carries the Ca 1, O 2, H 2 symbol count.
2. **Ring size.** The ring has naclUnit's ring-light weight and colour (7 px, `--warm`) but sits 5 px outside the sphere, not naclUnit's 9 px. At 9 px its top (y 57.5) would leave no room for the carbon-13 arrow between the label's glyphs (row 46) and the ring. The arrow now ends on the ring, 3.5 px higher than before. Because the grid is 2 px apart, the ring is drawn over the edges of the two neighbors it crosses (left and below); their "C"s stay clear (layout: 0 intersections).
3. **`chem.js` opens the deck with the layout audit's `instrument()`** (test-time painter record), so the deck check can count the symbols as painted. The audit file itself is unchanged.
4. **One extra assertion beyond the brief per ion stage:** no two spheres overlap (smallest gap 7.2 px on `NH4SO4/group`).

## Open questions
1. **Slide 11's slide notes are now slightly off.** They still read "The caption shows while the inset draws neutral atoms beside the ions." (`gen_slides.py`, the slide's notes text). The caption now shows only on frames 3 and 4, where the inset draws only the neutral atoms. The brief allowed no other wording change, so the sentence is unchanged. Should it read, for example, "The caption shows while the inset draws the neutral Na and Cl atoms (frames 3 and 4)."?
2. **Should `CaOH2/add` also show the ions?** Deviation 1 asserts that this stage draws none, as built. The brief's wording suggests it was expected to show them; drawing them would be a layout change and is not done here.
