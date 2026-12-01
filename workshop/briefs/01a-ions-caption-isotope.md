# Brief 01a: Every ion's atoms visible, the slide 11 caption on the atom frames only, a ring on carbon-13

Step: 01a · Kind: fix · Lesson: 5.2 · Effort: high · Time box: these 3 items only, no refactoring

## Goal
Three lesson-part fixes from review 01 (`workshop/reviews/01-animations-and-deck.md`, findings F1 to F3), then a rebuild and the light-theme suite. Done means: on slide 10 every atom of both NH₄⁺ ions and of SO₄²⁻ can be seen and counted with its symbol; the slide 11 caption shows only while neutral atoms are drawn; the carbon-13 atom on slide 6 is ringed. Nothing else in the deck changes. 4.1, 4.2 and 5.1 stay byte-identical.

## Read first
1. `workshop/reviews/01-animations-and-deck.md` (findings F1 to F3 and the decisions on your open questions).
2. Your own `workshop/reports/01-animations-and-deck.md` (deviations 1 and 9, open question 3).
3. In `tools/slides-kit/parts/lessons/5-2/`: `sims.html` (`PVIEW`, `polyAtoms`, `polyBox`, `balls`; `tableCell` `isotopes`; the `naclUnit` ring-light for the lit pair), `gen_slides.py` (slide 10 and slide 11 frame lists, the caption element), `chem.js` and `facts.js` (the caption assertion and the `NH4SO4/group` facts), `scratch-check.js`.

## Build
1. **F1: every atom of the polyatomic ions visible (slide 10, stage `NH4SO4/group`; also `CaOH2/formula` and `CaOH2/add`).** With the fixed view `PVIEW` (yaw 0.5, pitch 0.45) one H of each NH₄⁺ and one O of SO₄²⁻ sit almost straight behind the central atom: only a sliver shows, its symbol cannot be read, and each ion reads as NH₃ and SO₃. The predict on the next frame asks "How many H atoms are in one formula unit?", so the picture must show 8 H. Choose one fixed view for the tetrahedral ions (for example a view near one of the tetrahedron's two-fold axes, tilted a little so it still reads as 3D) in which no atom is hidden behind another: every sphere's symbol is drawn and readable, 4 H around each N and 4 O around the S. Keep everything else of deviation 1: 4.2's positions, radii and bond lengths, ball and stick, orthographic, the dashed rounded-rectangle outline per group, one badge per group ("+", "+", "2−"), every H at 60 px or more, the three groups and their badges inside the host with no overlap. OH⁻ stays as it is if your new view leaves it unchanged; if the view changes OH⁻, it must still show O and H side by side with both symbols.
   - Add to `scratch-check.js` (bench, `NH4SO4/group`, `CaOH2/formula`, `CaOH2/add`) and to `chem.js` (deck, slide 10's frames that show the ions): from the projected sphere centers and radii, no sphere's label center lies inside the disc of a nearer sphere, and the drawn symbol count on `NH4SO4/group` is N 2, H 8, S 1, O 4 (on the `CaOH2` stages Ca 1, O 2, H 2). Put the counts in `facts.js` and in `meta()`.
2. **F2: the slide 11 caption only while neutral atoms are on screen.** "Atom colors show the element, not the charge" stays on slide 11 frames 3 and 4 (the gray Na atom and the green Cl atom: element colors) and is hidden on every other frame, including frames 5 to 7: there only Na⁺ and Cl⁻ are drawn, in the ion colors red "+" and blue "−" of the Unit 5 legend, so the caption contradicts the picture. Slide 10's caption is unchanged (every frame). Update the caption assertion in `chem.js` to slide 10 every frame, slide 11 frames 3 and 4 only.
3. **F3: carbon-13 ringed (slide 6, stage `isotopes`).** Keep the darker shade and the arrow with "carbon-13: about 1.1%", and add a ring around that one atom: the same ring-light `naclUnit` draws around the lit pair (or an `--accent` ring of the same weight), drawn outside the sphere, not covering its "C", inside the canvas, no overlap with the labels above it. The 89 other atoms, the grid, sizes and positions stay. `meta()` and `facts.js`: one atom ringed, it is the darker one.

Then rebuild with `python3 tools/slides-kit/build.py 5 2` and regenerate the scratch bench.

## Verify
1. Bench: `scratch-check.js` passes with the new assertions; walk, fonts and layout on the scratch build (light), 0 overlaps.
2. Deck: `python3 tools/slides-kit/suite.py 5 2 --theme light` (matrix off). Expected: every audit PASS except xcheck, which still fails only on the blueprint's old 5.2 numbers (step 02 changes them); layout 0 intersections, no baseline; chem with the new assertions.
3. `python3 tools/slides-kit/build.py --all`: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98` unchanged.
4. Artifacts under `workshop/artifacts/01a/` (JPEG only, each at most 800 KB, no PNG, no per-press folder): the deck's contact sheets and zoom sheet from this suite run (in JPEG parts as in step 01); full-frame JPEG crops at 1920 × 1080 of slide 6 frame 5, slide 10 frames 1 and 7, slide 11 frames 2, 3, 5 and 7; the bench frames of `NH4SO4/group`, `CaOH2/formula` and `tableCell` `isotopes`; every log of this run.

## Constraints
Files allowed to change: `tools/slides-kit/parts/lessons/5-2/` (`sims.html`, `gen_slides.py`, `slides.html` by its generator, `css.css` only if the ring needs a token, `chem.js`, `facts.js`, `scratch-check.js`, `gen_scratch.py` and `scratch.html` only if the bench needs it), `unit5/slides-5-2.html` (by `build.py` only), `workshop/artifacts/01a/`, `workshop/reports/01a-ions-caption-isotope.md`. No shared part, audit, `build.py`, `suite.py`, `registry.json` or blueprint change. No git state changes (no commit, branch or push; the orchestrator commits). Never open `unit5/old-slides/slides-*.html` or `unit4/old-slides/*`. No other wording, slide, timing or layout change; anything else you notice goes under open questions.

## Report
`workshop/reports/01a-ions-caption-isotope.md` per `workshop/templates/report.md`: what changed per item (with the new view's yaw and pitch), the verdict line of every audit, the new md5 of `unit5/slides-5-2.html` and its size, the three reference md5s, `git status --short`. Stop and report.
