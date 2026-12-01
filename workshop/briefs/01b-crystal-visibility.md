# Brief 01b: The NaCl crystal stages that pick out ions: solid, shaded, readable

Step: 01b · Kind: fix (teacher review round) · Lesson: 5.2 · Effort: high · Time box: this one remark only (items 1 to 3 below), no refactoring

## Goal
The teacher's remark on slide 11, with a screenshot of frame 2 (`naclUnit` `six`), is in `briefs/01b/teacher-s11-six.jpg`: "Improve the visibility of the particles, shading, etc. Too vague now." Done means: on every slide 11 frame that picks out ions (`pair` on frames 1, 8 and 9; `six` on frame 2), every ion is drawn solid and shaded like the plain crystal on frame 0, and the picked-out ions can be seen whole with their "+" and "−". On `six`, the central Na⁺ and all six Cl⁻ can be seen at once. Nothing else in the deck changes; 4.1, 4.2 and 5.1 stay byte-identical.

## Read first
1. `briefs/01b/teacher-s11-six.jpg` (the teacher's screenshot) and `reviews/01a-ions-caption-isotope.md`.
2. In `tools/slides-kit/parts/lessons/5-2/sims.html`: `naclUnit` (the `ions` list, `params`, the `lit`, `alpha` and `ring` per ion in `draw`, `meta`), and the F1 symbol check of step 01a (`sphRec`, `symbolsSeen`), which this step reuses. The `D.spheres` comment in `parts/shared/02-runtime.html` (scene fields `alpha`, `ring`, `ringColor`, and `lines`: guide lines drawn behind every sphere). Do not change the runtime.
3. Frame 0 of slide 11 as it is now (the plain crystal, solid red "+" and blue "−"): it is the look the other crystal frames should keep.

## What is wrong now
- `pair` (frames 1, 8, 9): the 25 ions that are not picked out are drawn at alpha 0.14. They read as a pale haze of overlapping ghost circles, not as a lattice. The teacher calls this "too vague".
- `six` (frame 2): the central Na⁺ sits inside the 3 × 3 × 3 block, behind the front Cl⁻. Only a smear of red and a faint "+" show through. The six Cl⁻ (alpha 0.7) overlap one another and their rings overlap. The other 20 ions are the same ghost haze.

## Build
1. **`pair`: a solid, shaded lattice with one formula unit picked out.** Draw every ion opaque (alpha 1), with the renderer's normal shading. The 25 ions that are not picked out stay in their ion colors, lightened toward the panel color (about 45 to 55%, so they still read as red "+" and blue "−" spheres in both themes). Their "+" and "−" stay readable, and their outlines stay. The picked-out Na⁺ and Cl⁻ keep their full colors, their rings and white "+" and "−". They must stay a front pair that no other sphere covers; change the yaw or the pair's position if needed. The chip "one formula unit: one Na⁺ and one Cl⁻" is unchanged.
2. **`six`: the central Na⁺ and its six Cl⁻ neighbors, pulled apart.** The 20 other ions fade out completely. The central Na⁺ and its six Cl⁻ stay opaque in full color, with true radii (Na⁺ 102 pm, Cl⁻ 181 pm, same scale as the lattice). Their positions are spread out from the center by one factor (about 1.6 to 1.9), so that from a fixed view no Cl⁻ covers the Na⁺ or another Cl⁻. Choose the view (yaw and pitch) for this too. Draw a thin `--muted` line from the Na⁺ to each Cl⁻, using the scene's `lines`. Ring the Na⁺ only (the ring tells the eye where to look); the six Cl⁻ need no rings. Keep the caption "six neighbors of the other kind". Add one muted label of at most 5 words, at 36 px or more, saying the drawing is spread apart, for example "pulled apart to show the middle". Drop the label and say so in the report if it breaks the 35-word gate or the fit.
3. **Checks (bench `scratch-check.js` and deck `chem.js`, with the facts in `facts.js` and `meta()`).** Reuse the 01a machinery:
   - On `pair` and `six`, every drawn ion has alpha 1, apart from ions fading out mid-tween. At rest no ion is drawn with alpha between 0.01 and 0.99.
   - On `pair`, the two picked-out ions' symbols are clear of every nearer sphere.
   - On `six`, 7 spheres are drawn: Na⁺ 1 and Cl⁻ 6. Every symbol is clear of every nearer sphere, no two spheres overlap, and there are six Na⁺–Cl⁻ lines.
   - `meta()` keeps its current facts (six neighbors, all anions, center is a cation, the pair is one cation and one anion) and adds the spread factor and the view.

Tweens: `crystal` → `pair` → `six` → `atoms` keep 700 to 900 ms. The spread grows during the tween into `six` and the other ions fade there. Under reduced motion every stage is a still frame.

Then rebuild with `python3 tools/slides-kit/build.py 5 2` and regenerate the scratch bench.

## Verify
1. Bench: `scratch-check.js` passes with the new checks. Walk, fonts and layout on the scratch build (light) pass with 0 overlaps. Under reduced motion, the walk passes.
2. Deck: `python3 tools/slides-kit/suite.py 5 2 --theme light` (matrix off). Every audit passes except xcheck, which still fails only on the blueprint's old 5.2 numbers. Layout: 0 intersections, no baseline.
3. Also render slide 11 frames 0, 1, 2 and 8 in the dark theme (any way that does not change the kit, e.g. the suite with `--theme dark --only walk,fonts,layout`, or a Playwright shot with the theme set). This shows the lighter lattice still reads there. Step 02 runs the full dark suite.
4. `python3 tools/slides-kit/build.py --all`: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98` unchanged.
5. Artifacts under `workshop/artifacts/01b/`: JPEG only, each at most 800 KB, no PNG, no per-press folder.
   - The deck's contact sheets and zoom sheet from this suite run, in JPEG parts.
   - Full-frame JPEG crops at 1920 × 1080 of slide 11 frames 0, 1, 2, 8 and 9 in the light theme, and frames 1 and 2 in the dark theme.
   - The bench frames of `naclUnit` `pair` and `six`.
   - Every log of this run.

## Constraints
Files allowed to change: in `tools/slides-kit/parts/lessons/5-2/`, `sims.html`, `facts.js`, `chem.js` and `scratch-check.js`; `gen_slides.py` and `slides.html` only for the new label if it goes in HTML rather than on the canvas; `css.css` only if a token is needed. Also `unit5/slides-5-2.html` (by `build.py` only), `workshop/artifacts/01b/` and `workshop/reports/01b-crystal-visibility.md`. No shared part, audit, `build.py`, `suite.py`, `registry.json` or blueprint change. No git state changes: the orchestrator commits. Never open `unit5/old-slides/slides-*.html` or `unit4/old-slides/*`. The `atoms`, `hop` and `mass` stages and every other slide stay as they are. Anything else you notice goes under open questions.

## Report
Write `workshop/reports/01b-crystal-visibility.md` per `workshop/templates/report.md`. Include:
- what changed per item: the lightening amount, the spread factor, the views (yaw and pitch) and the label text;
- the verdict line of every audit;
- the new md5 and size of `unit5/slides-5-2.html`;
- the three reference md5s;
- `git status --short`.

Stop and report.
