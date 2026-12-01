# Review 01b: The NaCl crystal stages that pick out ions: solid, shaded, readable

Step: 01b · Report: `reports/01b-crystal-visibility.md` (in-session agent run of brief 01b, one run) · Verdict: **accepted**. The teacher's remark on slide 11 is met: on `pair` the lattice is solid and shaded with the formula unit picked out, and on `six` the central Na⁺ and its six Cl⁻ all show at once. Nothing else in the deck changed. Brief 01c (the teacher's second remark) is released.

## Verified by the orchestrator (not from the report)
1. `git status --short` over 130424b: `chem.js`, `facts.js`, `scratch-check.js` and `sims.html` under `parts/lessons/5-2/`, and `unit5/slides-5-2.html`. New: `workshop/artifacts/01b/` (JPEG only, no PNG) and the report. No shared part, audit, `build.py`, `suite.py`, `registry.json`, `gen_slides.py`, `css.css` or blueprint change; no process left running.
2. `build.py --out` run here for all four decks. 5.2 is `bf4c9e7ea83f85e924a23258f672fd3a` (258,265 B, 2,473 lines), as reported. 4.1 `ebd342f1…`, 4.2 `c3fa219a…` and 5.1 `f5bdd830…` are byte-identical.
3. Crops opened: slide 11 frames 1 and 2 in both themes.
   - **Frame 1 (light):** the 25 other ions are opaque and lightened, with shading and readable "+" and "−". The picked-out Na⁺ and Cl⁻ are in full color with rings, at the front.
   - **Frame 2 (light):** the Na⁺ sits in the middle, ringed, with six Cl⁻ around it and six thin lines, nothing overlapping. The caption reads "six neighbors of the other kind", with "pulled apart to see inside" under it.
   - **Dark theme:** the same frames read, with the lattice darker rather than lighter (open question 1).
4. chem (296 checks) and readability re-run here: PASS. The new chem lines for `pair` and `six` are read in the log: alpha 1 at rest, 50% lightening, the front pair uncovered, seven spheres on `six` with the spread and view, six lines, one ring. A negative test fails the old picture (7 facts on the ghost alphas, 4 with no spread).

## Findings
- **F1 (fixed).** The remark, as above.
- **F2 (accepted).** Deviations 1 to 4:
  - The label "pulled apart to see inside" has 5 words. The brief's own example had 6, which was the orchestrator's slip.
  - The view is slightly off the cube's diagonal, so the six Cl⁻ keep depth rather than lying flat in a hexagon.
  - The dark-theme "+" and "−" on the picked-out ions are dark: the runtime picks the symbol color from the sphere's lightness, and they read.
  - The extra checks.
- **F3 (step 02).** Open question 1: step 02's dark-theme suite and zoom matrix look at the dark lattice. Open question 3: step 02 adds to slide 11's frame 2 note that the drawing is pulled apart (notes only).
- **F4 (accepted).** Open question 2: on `pair` the picked-out Cl⁻ overlaps the edge of its Na⁺ because the two touch in the lattice. Both symbols and rings are clear, and the overlap is true to the crystal.

## Next
The slide 11 crops go to the teacher. Brief 01c (drawings inside the borders of their boxes) is released to the implementer; it builds on this deck.
