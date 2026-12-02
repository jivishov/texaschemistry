# Brief 01a: The teacher's four remarks and review 01's four fixes

Step: 01a · Kind: fix · Lesson: 5.3 · Effort: high · Time box: the eight items below only; no refactoring, no other change

## Goal
Deck 5.3 (`unit5/slides-5-3.html`, now 50387fca…) gets the teacher's four remarks of 2026-12-01 (screenshots in `workshop/briefs/01a/`) and the four fixes of `workshop/reviews/01-animations-and-deck.md` (F1 to F4), rebuilt by the kit, with the light-theme suite passing as in step 01 (xcheck still fails only on the blueprint's old 5.3 numbers). 4.1, 4.2 and 5.1 stay byte-identical.

## Read first
`workshop/reviews/01-animations-and-deck.md` (F1 to F4), `workshop/reports/01-animations-and-deck.md` (what you built), the four images in `workshop/briefs/01a/`, `workshop/RULES.md` sections 3, 4 and 8, the 5.3 parts in `tools/slides-kit/parts/lessons/5-3/`.

## Items

### The teacher's remarks
1. **Map labels inside their panel** (`briefs/01a/1-map-label-edge.png`, `2-water-bottom-edge.png`). In `convMap` the forward labels above the stations ("÷ 17.03 g/mol  × 6.022 × 10²³", "÷ molar mass  × 6.022 × 10²³") sit on the panel's top border: the line runs through the text on slide 6 and the exponent "23" touches it on slide 9. Move them down so every label, superscripts included, clears the panel's border by at least 12 px, on every `convMap` stage (slides 6, 7, 8, 9, 18).
2. **Slide 9's water molecule inside its panel** (`2-water-bottom-edge.png`). On `one/ask` and `one/H2O` the two H atoms touch the panel's bottom border. Keep the whole molecule inside with the same 12 px margin (re-flow the column or scale the drawing; the spheres stay at 60 px or more).
3. **No ghost atoms on the diamond's close-ups** (`3-diamond-four.png`, `4-diamond-cell.png`). In `diamondStone` `four`, `cell` and `across`, remove the faded "shadow" atoms and their bond stubs. The `crystal` stage keeps the whole block.
4. **Clearer diamond atoms** (the teacher's "refine the visor of the diamond atoms", read as the atoms' look: the thick brown rings overlap each other and some "C" labels are hidden).
   - `four`: only the central atom and its four bonded neighbors, all five in CPK carbon with "C"; a fixed view in which no sphere hides any part of another sphere's label and the central atom and its "C" are fully visible; the four bonds clearly visible between the spheres (C–C 154.5 pm from the lattice, spheres at 5.1's ball-and-stick factor); the neighbors marked with a thin ring (3 px or less) or no ring, never a ring that crosses another sphere or label; the chip "4 bonds" stays.
   - `cell` and `across`: only the 18 atoms that touch the cell, with the bonds inside the cell and the cube edges, drawn larger than in the block view now that the ghosts are gone (spheres at the ball-and-stick factor, 60 px or more across), every "C" fully readable (no label covered by a sphere in front), no thick rings; the edge bar and the chips "the cell", "edge 356.7 pm", "8 atoms per cell" and the line "corner and face atoms are shared" stay as they are; `across` keeps the stone's top view beside the cell.
   - `meta()` reports for `four`, `cell` and `across`: atoms drawn (5, 18, 18), no ghost atoms, the sphere radius used, and no covered label.

### Review 01's fixes
5. **F1**: slide 12's note: "72.11573..." becomes "72.11590834" (the screen value of 2.41 EE 24 ÷ 6.022 EE 23 × 18.02 =), with no dots after it.
6. **F2**: slide 10's band check grows when zoomed: the zoomed copy re-flows (stem above, options stacked) and fills the zoom area at up to 2.2x like the other checks, with the lesson-CSS approach you used for the warm-up rows (`.zflow` in `css-53`). No shared part.
7. **F3**: zoomed canvas parts keep their labels: each `units()` box contains the labels that belong to its part. At least `sizeLine` "the line" (with the "one mole: 6.022 × 10²³" mark) on slides 15 and 17, and each zone with its own label on slide 17 (or one unit "the zones" holding the bands and their label block). Check every other part unit of the six animations for the same cut while you are there.
8. **F4**: chips holding a superscript (slide 12's "6.022 × 10²³" bank chip, the checkpoint banks) get enough top padding that the exponent no longer touches the border; shorten the `data-ref` of slide 13 and of slide 15's frames so the footer section label stays on one line (for example "Reading §5.3.1, §5.3.2").

### A check that keeps items 1 and 2 fixed
Add to `scratch-check.js` and `chem.js` (lesson files only) an assertion run on every stage of every animation: every recorded canvas label box (its glyph extents, superscripts included) and every shape box lies inside the animation's panel with at least 12 px to the panel's border. Use the painter instrumentation the layout audit already uses; do not change any audit.

## Verify
- Bench: `build.py 5 3 --scratch --out <scratch>/scratch53a.html`, the bench suite (walk, back, fonts, layout, render3d, extras, zoom; light) and `scratch-check.js`: all PASS, 0 overlaps, the new panel-margin assertion passing on every stage.
- Deck: `build.py 5 3`; `suite.py 5 3 --theme light --out <scratch>/kit-out-53a` (matrix off): every audit PASS except xcheck's old-number lines (the same 15 as step 01); `chem.js` with the new assertion PASS.
- `build.py --all`: 4.1, 4.2, 5.1 md5s unchanged.
- Crops under `workshop/artifacts/01a/crops/` (JPEG): slide 6 and slide 9 tops (item 1), slide 9's molecule (item 2), `four`, `cell` and `across` (items 3 and 4), slide 10's zoomed check (item 6), the zoomed "the line" and the zoomed zones (item 7), slide 12's bank chip and the slide 13 and 15 footers (item 8). New contact and zoom sheets for slides 6 to 18 only (JPEG, at most 800 KB each) under `workshop/artifacts/01a/sheets/`; the text logs of the suite under `workshop/artifacts/01a/logs/`.

## Constraints
- Files allowed to change: `tools/slides-kit/parts/lessons/5-3/**`, `unit5/slides-5-3.html` (by `build.py` only), `workshop/reports/01a-teacher-fixes.md`, `workshop/artifacts/01a/**`. No shared part, no audit, no registry change, no blueprint, no other deck.
- No git state changes (the orchestrator commits). Never read the rejected decks. Nothing beyond the eight items; if an item cannot be done within the rules, say so in the report instead of working around it.
- Playwright and Chromium are present; never run "playwright install". Scratch output in `/tmp/claude-0/-home-user-texaschemistry/689191ef-4543-53f1-a29e-f72925446fc7/scratchpad/impl01a`.

## Report
`workshop/templates/report.md` → `workshop/reports/01a-teacher-fixes.md`: per item what changed (file and stage) and the crop that shows it; the suite table; the deck's new md5, size and line count; the md5s of 4.1, 4.2 and 5.1; `git status --short`; deviations; open questions. Stop and report.
