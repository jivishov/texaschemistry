# Report 01a: The teacher's four remarks and review 01's four fixes

Step: 01a · Lesson: 5.3 · Commit: uncommitted (in-session; the orchestrator commits). The orchestrator took three work-in-progress snapshots while this agent worked (2e97a9b, e968257, cd054dc); the working tree described here is HEAD plus the final deck, the final logs and sheets, and this report.

## Done

Files changed since the brief's commit 84deb8c: `tools/slides-kit/parts/lessons/5-3/` `sims.html`, `gen_slides.py` (→ `slides.html`), `css.css`, `scratch-check.js`, `chem.js`, `zoomchecks.js`; `unit5/slides-5-3.html` (by `build.py 5 3` only); `workshop/artifacts/01a/**`; this report. No shared part, audit, registry entry, blueprint or other deck changed.

**Item 1, map labels inside their panel** (`sims.html`, `convMap`, every stage). The stations now start at y 92 or lower (`geo`: `sy=92+…`, was 72) and 20 px from the panel's sides (`P=20`, was 10), so every forward label, its raised exponent included, keeps 12.6 px or more to the panel's top border (the smallest margin of any box) (glyph extents; was −7.1 px on the result stages: the exponent above the canvas). The room this takes is found below the stations: the calculation keeps its 10 px side margin (`R`), its gap below the stations narrows from 82 px to as little as 74 px only when the rows need it, text lines in the calculation are 40 px apart (were 44), and a row of tokens narrows its gaps from 16 px to as little as 10 px before it would cross the margin (slide 7's 662 px column: the C/result row's chip "0.01665 mol" had run to the canvas edge; now inside). The forward-label zoom units start at sy − 80 so they hold the exponent. All stages on slides 6, 7, 8, 9 and 18: smallest margin 12.6 px. Crops: `crops/item1-s06-top.jpg` (NH3/given, the teacher's "÷ 17.03 g/mol × 6.022 × 10²³"), `item1-s06-top-result.jpg`, `item1-s09-top.jpg`, `item1-s18-top.jpg`.

**Item 2, slide 9's water molecule** (`sims.html`, `convMap` one/ask, one/H2O). On one/ask the label "One mole of water" now leads the first row of chips (a `lead` on the chips row) instead of a row of its own, and the molecule's row is as tall as the molecule (202 + 8 px, was 214 + 8; centre 120 px down). The H atoms end 12 px or more above the panel's bottom border (were 8 px below it); the spheres are unchanged (1.7 px per pm: H 63 px, O 135 px across). Crops: `item2-s09-molecule-ask.jpg`, `item2-s09-molecule-h2o.jpg`.

**Item 3, no ghost atoms** (`sims.html`, `diamondStone` four, cell, across). The faded second shell of `four` (SHELL2, alpha 0.24) and the faded block of `cell`/`across` (alpha 0.13) and their bond stubs are gone; `crystal` still draws the whole 2 × 2 × 2 block (95 atoms). Slide 10's teacher notes for frames 4 and 5 now say "One atom and its four neighbors (thin rings): four bonds." and "The 18 atoms drawn are those that touch the cell." (they said "ringed").

**Item 4, clearer diamond atoms** (`sims.html`, `diamondStone`).
- `four`: the lit atom and its four bonded neighbors only, all CPK carbon with "C" (36 px), spheres at the ball-and-stick factor (0.6 × 76 pm = 45.6 pm; 360 px per cell edge, 92 px across), C–C 154.5 pm from the lattice positions, the four bonds drawn between the spheres (0.075 of the edge). The view (yaw 0.15, pitch 0.10 off a two-fold axis) was found numerically: no sphere overlaps another at all, no sphere or bond is in front of any part of another sphere's "C" (11 px clearance), and the central atom and its "C" are fully visible. The neighbors carry a 3 px warm ring drawn after the spheres, 5 px outside each sphere, clear of every other sphere and label. The chip "4 bonds" stays.
- `cell` and `across`: the 18 atoms that touch the cell (8 corners, 6 faces, 4 inside), the 16 bonds between them and the 12 cube edges, no rings, spheres at the ball-and-stick factor, 250 px per cell edge (64 px across; the block view is 143 px per edge). Off-axis three-quarter views all hide part of some "C" behind a nearer sphere (searched over yaw and pitch), so the cell is seen 0.04 rad off a cube axis from 0.3 rad above (9 px clearance for every label from every nearer sphere and bond). The cell is placed so its spheres and the edge bar (46 px below the front lower edge, as before) share the panel's height. Chips "the cell", "edge 356.7 pm", "8 atoms per cell", the lines "corner and face atoms / are shared" unchanged; `across` keeps the stone's top view beside the cell.
- `meta()` reports `close: {atoms, ghosts, radiusPm, radiusPx, covered, ring, bonds, edges}`: four `{5, 0, 45.6, 46.0, 0, 3}`, cell and across `{18, 0, 45.6, 31.9, 0, 0, 16, 12}`. `covered` is computed in the animation from the projected spheres: a "C" (its em box) counts when a nearer sphere, a nearer bond or another atom's ring touches it.
- To keep the new panel margin (below) the block view is tilted 0.15 rad (was 0.25) at 143 px per edge (was 144; spheres 60.4 px), and the scale stage is drawn at 19 px per mm (was 20; the nickel 403 px fits the panel). Crops: `item3-4-s10-four.jpg`, `item3-4-s10-cell.jpg`, `item3-4-s10-across.jpg`.

**Item 5, F1** (`gen_slides.py`, slide 12's note): "…the printed values: 1.002747481E22, 72.11590834; 2.99E-23." (was "72.11573..."). No "..." remains in the note.

**Item 6, F2** (`css.css`, lesson CSS in `css-53`): `.zflow .checkrow .opts{flex-direction:column;align-items:stretch;gap:8px}`, `.zflow .checkrow .opt{white-space:normal;padding-right:14px}` and the mark beside each option as in a stacked list. Slide 10's band check now re-flows with the stem above and the options stacked: zoom 1.95 on s10f9 (was 1.0, width only), filling the zoom area. Crops: `item6-s10-check-zoomed.jpg`, `item6-s10-answer-zoomed.jpg`.

**Item 7, F3** (`sims.html`, units; `zoomchecks.js`).
- `sizeLine` "the line" now ends 26 px below the one-mole label (was 22 px above it), so slides 15 and 17 zoom the line with "one mole: 6.022 × 10²³" whole (`item7-s15-line-zoomed.jpg`, `item7-s17-line-zoomed.jpg`).
- The zones: one unit "the zones" (the brief's alternative) from the panel's top to 13 px above the decade labels' exponents, holding the bands' tags, the sample and, on stage `zones`, the whole label block; the three band units, which cut every label crossing a band, are gone. `zoomchecks.js` (lesson file) asks for "the zones" on s17f0 instead of the three band units; its other zone check (the three label units) is unchanged. To fit, the tags sit at y 34 and the label block's lines 40 px apart from y 70 (`item7-s17-zones-zoomed.jpg`, `item7-s17-zones-clip-zoomed.jpg`).
- Every other part unit, checked on every stage with a probe (`logs/probe-panel-and-unit-cuts-deck.txt`): each pin's unit now holds its label lines (they were wider than the chip) and the one-mole label when no other pin's chip is beside it; the one-mole unit sits above the pins' chips; the paper clip's unit starts at y 10; nickelChain's bag unit starts below the readout line, and the readout is a unit of its own ("the readout"); the nickel's unit holds "drawn to the same scale"; atomCount's molecule, ion pair and formula card units end above the sample line. After these, no unit cuts a label of its own. What remains are fragments of a neighbor at a unit's edge, all from the 250 × 130 px minimum unit size in `unit()` (Open question 1).

**Item 8, F4** (`css.css`; `gen_slides.py`). `.bank span:has(sup),.s3 .qrow .bank span:has(sup){padding-top:14px}`: the exponent now clears the chip border by 4 px on slide 12's "6.022 × 10²³" (was 0 px) and on the three checkpoint banks (were −8 px, through the border); `.t-routine .rt-main .bank{row-gap:4px}` keeps checkpoint 1's write card inside its column (walk had failed on a 5 px overflow at s20f3 without it). `data-ref` of slide 13 "Reading §5.3.1, §5.3.2" (was "… and §5.3.2"), of slide 15 "§5.3.2" (was "Reading §5.3.2"; the label still wrapped on s15f6 with "Reading"); both footers stay on one line on every frame (measured). Crops: `item8-s12-bank.jpg`, `item8-s20-bank.jpg`, `item8-s13-footer.jpg`, `item8-s15-footer.jpg`.

**The panel-margin assertion** (`scratch-check.js`, `chem.js`; one shared page function `PANEL53`, copied into both). It uses the layout audit's `instrument()` (`require('../../../audits/layout')`) unchanged: on each stage it reads `host.__boxes`, takes the panel as the first shape painted, and asserts that every recorded label, at its glyph extents (each run measured with `measureText`'s actual bounding box at the painter's sizes and offsets: raised runs 0.7 of the size and 0.36 of it up, lowered 0.28 down) and every recorded shape box (half its stroke included) lies 12 px or more inside the inner edge of the panel's 2 px border. `scratch-check.js` runs it on every bench stage (74), `chem.js` on every placed stage of the deck (77), in a reduced-motion page so each stage is at its end state. The diamond's close-up meta is asserted in both (atoms, no ghosts, 45.6 pm and 30 px or more, no covered label, ring width), replacing "18 ringed".

## Verification

**Bench** (`build.py 5 3 --scratch --out <scratch>/scratch53a.html`, 206,156 B, md5 4bb65e6774a15a23c09cb32cc3755e21): suite `--only walk,back,fonts,layout,render3d,zoom --theme light` 6 of 6 PASS; extras run by hand with the bench's crystal in `EXTRAS_CFG` (`#40.0`, `#x40-sim canvas`, `x41-lab`, 74; the registry is not touched) PASS; `scratch-check.js` PASS 555 of 555 (478 in step 01, + 74 panel margins + 3 close-up checks), the panel margin passing on all 74 stages (smallest 12.6 px; the deck's 77 placed stages also 12.6 px). Logs `logs/bench-*`.

| Bench audit | Verdict | Line |
|---|---|---|
| walk | PASS | walk light: 74 states, max empty 22% (s42f0), PASS |
| back | PASS | back: 74 forward, 74 back, PASS |
| fonts | PASS | fonts: PASS |
| render3d | PASS | render3d: PASS |
| zoom | PASS | 583 zoomed states over 74 frames (re-flow 9, transform 574), min fill 63%, PASS |
| layout | PASS | 0 intersections, 2975 boxes, 74 of 74 canvases instrumented, 1 live frame at two moments, PASS |
| extras (by hand) | PASS | extras: PASS |
| scratch-check | PASS | scratch-check 5.3: PASS 555 assertions |

**Deck** (`suite.py 5 3 --theme light --out <scratch>/kit-out-53a`, matrix off, 839 s): **16 of 17 PASS**; xcheck fails on the same 15 old-number lines as step 01 (diffed with `artifacts/01/logs/xcheck.log`: identical, except that line 9 now quotes slide 13's new footer "Reading §5.3.1, §5.3.2").

| Audit | Verdict | Verdict line |
|---|---|---|
| walk | PASS | walk light: 179 states, max empty 22% (s12f8), PASS |
| back | PASS | back: 179 forward, 179 back, PASS |
| fonts | PASS | fonts: PASS |
| keys | PASS | keys: PASS 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | print: PASS stage hidden=true, 25 slides, 179 frame lines, 13 PDF page(s) |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem53 (deck): PASS 344 checks (264 + 77 panel margins + 3 close-ups) |
| timing | PASS | timing: period 1 39.5 min, period 2 46.75 min, PASS |
| supgap | PASS | supgap: 141 symbol+charge pairs checked, PASS |
| zoom | PASS | 1257 zoomed states over 179 frames (re-flow 401, transform 856); min fill 63%; Back tests 25; PASS |
| click | PASS | click: 10 graded checks, 3 Predict-now questions, 51 assertions, PASS |
| layout | PASS | 179 frames, overlap 0 intersections, 5927 boxes, 11 covered canvas labels (the turning block's back atoms; 107 in step 01), 12 of 12 canvases instrumented, live 1 frame at two moments, PASS |
| xcheck | FAIL | xcheck: 55 of 70 pass, 15 FAIL (the blueprint's old 5.3 numbers; step 02) |
| contact | PASS | contact-light-1.png (99 shots), contact-light-2.png (80 shots) |
| zoomsheet | PASS | zoomsheet-light-1.png (95 shots) |

Artifacts (`workshop/artifacts/01a/`, 4 MB, JPEG only): `crops/` (19 crops named by item), `sheets/contact-light-s06-s18-1..3.jpg` (walk shots of slides 6 to 18, 216 to 724 KB), `sheets/zoomsheet-light-s06-s18-1..2.jpg` (one zoomed state per unit type per slide, plus every part of s15f0, s17f0, s17f3 and the checks of s10f9 and s10f10; 274 and 615 KB); `logs/` every audit log of the final run, `suite-light-final.txt`, `overlap-light.txt`, the bench logs, and the probe's per-stage panel margins and unit cuts.

## Repo state
- `unit5/slides-5-3.html`: 275,446 bytes, 2,516 lines, md5 **60cbc58edc70c72f21207270d2c4c6cd** (was 50387fca930af97386f2905915ad3b36), built by `build.py 5 3`; `build.py --all` reproduces it.
- Reference decks after `build.py --all`, unchanged: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98.
- `git status --short` (over HEAD cd054dc, the orchestrator's last snapshot, which holds the lesson parts and the crops):
```
 M unit5/slides-5-3.html
?? workshop/artifacts/01a/logs/back-light.log … zoomsheet-light.log (the final run's 20 logs and texts)
?? workshop/artifacts/01a/sheets/
?? workshop/reports/01a-teacher-fixes.md
```
(the deck differs from the snapshot by the checkpoint-bank `row-gap` rule only, which the snapshot's `css.css` already holds).

## Deviations
1. **Beyond the two convMap labels, the margin assertion moved other drawings** (it applies to every stage of every animation, and step 01's drawings sat 3 to 4 px from the border almost everywhere): nickelChain stations 20 px from the sides and 28 px above the bottom, the bag 10 px right, the pile 4 px left; diamondStone 19 px per mm, the block 0.15 rad tilt and 143 px per edge; calcKeys' task line 2 px down and the fix stage's ringed screens 8 px narrower; sizeLine's decade labels and pin chips 20 and 30 px from the sides, the zone tags 10 px down, the diamond sample 8 px down; atomCount's methane 20 px down and, on CH4/H only, its sample line and chain 30 px lower (the methane would otherwise meet its sample line). Each was needed for the assertion; no label is below 36 px and no shape below 60 px.
2. **convMap's calculation is a little tighter**: the gap under the stations may narrow to 74 px, text lines are 40 px apart, a row's token gaps may narrow to 10 px, and a row that still does not fit is split before its last "=" (no deck stage needs the split). Needed to give the forward labels their 20 px without pushing the results off the panel.
3. **The cell is seen almost face-on** (0.04 rad off a cube axis, 0.3 rad from above), not in a three-quarter view: every three-quarter view of the 18 atoms at 64 px hides part of some "C" (numeric search), and the brief asks for every "C" fully readable.
4. **`four` keeps thin rings** (3 px) rather than none, so "four others" stays marked; drawn by the lesson after `Deck.spheres` (the shared renderer's ring is 7 px and cannot be changed here).
5. **`zoomchecks.js` changed one condition** (s17f0: "the zones" instead of the three band units), following the brief's alternative for item 7; it is a lesson file, no audit changed.
6. **Slide 15's `data-ref` is "§5.3.2"**, without "Reading": with "Reading" the label still wrapped on s15f6. xcheck reads the objective the same way.
7. **Checkpoint banks: `row-gap:4px`** added with the F4 padding, since the taller chip pushed checkpoint 1's write card 5 px out of its column.

## Open questions
1. **Neighbor fragments in zoomed part units.** Own labels are now whole in every unit, but `unit()` in `sims-53` makes every part unit at least 250 × 130 px, growing right and down, so a small unit (a forward label, "the given", a zone label line, the left pin of two) shows a cut piece of the neighbor beside or below it when zoomed (listed per stage in `logs/probe-panel-and-unit-cuts-deck.txt`, "nbr" and the remaining "OWN" lines, which are neighbors whose centre falls inside the grown rectangle). Removing them needs units that may be smaller than that minimum, or a runtime clip to the unit's own rectangle: shared or zoom-audit questions, not made here.
2. **Raised exponents in options.** The same exponent-at-the-border defect as F4 shows on check options (slide 15's option A "divided by 6.022 × 10²³", −3 px; options on slides 4, 6, 8 to 11, 16, 17, 23 at about 1 px). Not in the eight items; a padding rule for `.opt:has(sup)` would move every check card.
3. **Slide 2's footer** "Hook · Reading §5.3 opener (Lesson 5.1's nickels)" wraps to two lines on s02f4 and s02f6 (measured; not in F4's list). Shorten its `data-ref` in a later step?
4. **The cell's near face-on view** (Deviation 3) against "a three-quarter view": accept, or allow smaller spheres or fewer labels in a 3/4 view?
