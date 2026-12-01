# FINAL: Unit 5, Lesson 5.2 deck (Molar mass)

Workshop `claude/blissful-faraday-u7wex6` over `main` (a2a7414), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. Pull request: https://github.com/jivishov/texaschemistry/pull/3 (to `main`). The teacher said "no remarks" on round 01d and "make it live", so the orchestrator publishes: the merge instruction below is carried out in this same turn.

## What is on the branch
- `unit5/slides-5-2.html`: 26 slides, 181 frames, 11 graded checks (slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18), period 1 slides 1 to 13 (41.5 min), period 2 slides 14 to 26 (45.75 min). Built by `python3 tools/slides-kit/build.py 5 2`, never hand-edited. **md5 `6e65af0fa5ac3dd4cd087b23cb0120f8` (269,268 bytes, 2,544 lines)**, reproduced by the orchestrator's own rebuild.
- `tools/slides-kit/parts/lessons/5-2/`: seven animations (76 stages) in `sims.html`, the deck generator `gen_slides.py`, `budget.json`, `facts.js`, `chem.js` (318 checks), `zoomchecks.js`, `css.css` (`css-52`, with the dark-theme particle violet and the fruit colors), the bench `gen_scratch.py` and `scratch-check.js` (671 assertions).
- `unit5/blueprint.html`: the 5.2 numbers only (deck line, three Slides cells, one matrix row; 5 lines). md5 `273899bcd9818a43023f6fb3e17616fa`.
- `unit5/old-slides/slides-5-2.html`: the rejected deck, byte for byte, named in the folder's README; never read.
- `unit5/index.html`: the 5.2 Slides link is switched on (the publish commit), as 5.1's was.
- Reference decks unchanged throughout: `unit4/slides-4-1.html` `ebd342f1ee0e11c47157141cf3b2a59b`, `unit4/slides-4-2.html` `c3fa219a806963f9a66c3baf643153f4`, `unit5/slides-5-1.html` `f5bdd830591d8d23583af5409ad4dc98`. No shared part changed.
- Kit: `registry.json` with 5.2 built, the README, `docs/handoff-5-2.md` (stages, color code, the inside-the-borders check, limitations, blueprint form).
- Workshop record: `ASSIGNMENT.md`, `lessons/5-2.md`, `plan/5-2.md`, briefs 01, 01a, 01b, 01c, 01d, 02 with their reports and reviews, `log.md`.

## Suite summary (final deck `6e65af0f…`, both themes, matrix on)
`suite.py 5 2 --theme both --matrix`: **23 of 23 PASS** (walk 181 states; back 181 forward and 181 back; fonts in both themes; keys 48; readability; print 26 slides, 12 pages; render3d; extras; chem 318; timing 41.5 and 45.75 min; supgap 88; zoom 1,031 zoomed states per theme, min fill 71%; click 11 checks, 3 Predict-now, 55 assertions; layout 0 intersections in both themes with no baseline, 5,886 boxes, 13 of 13 canvases instrumented, no live frames; xcheck 53 of 53; contact and zoom sheets in both themes). Zoom matrix: 12 of 12 viewport and scale combinations per theme, 375 zoomed states each, 0 fails. Bench: scratch-check 671 of 671, walk, fonts and layout in both themes with 0 overlaps. 5.1 after the blueprint change: xcheck 60 of 60. The orchestrator re-ran walk, chem and xcheck on 5.2 and walk and xcheck on 5.1: identical.

## Judgment calls for the teacher (all made; say the word to change any)
1. **Dark-theme particle violet and atomic masses stay in the lesson's parts** (ASSIGNMENT judgment calls 3 and 4), so no shared part changed. A later kit round can move both to the shared head and re-audit every deck.
2. **Slide 10, Ca(OH)₂.** Ca²⁺ is drawn as a cation sphere beside CPK red oxygen atoms, under the caption "Atom colors show the element, not the charge" (review 01 F6, 5.1's convention).
3. **Slide 10, (NH₄)₂SO₄.** The two NH₄⁺ ions stand in a column with SO₄²⁻ beside them, so the padded outlines do not touch (review 01d deviation 1). The panel's lower right is lighter, within the emptiness gate.
4. **Slide 12, the bench.** All five samples stand on one bench line, drawn to one scale, with a 10 cm scale bar ("drawn at true relative size"). Sucrose is one solid crystal; the bench has no gas.
5. **Slide 13** zooms by columns, not rows (review 01 decision 1); rows would need a runtime option.
6. **Wording tightenings** from step 01 (review 01 F4), each to pass the 35-word, reading-level or fit gates.

## Left for later (not in this branch)
- Slide 11 frame 2's speaker note does not say the six-neighbor drawing is pulled apart (review 01b F3); the slide itself says so.
- The kit README's `gen_scratch.py` row still says "4.2 and 5.1 have one"; 5.2 has one too.
- Slide 2 frame 4 shows its sentence twice (canvas caption and the row below), as planned. Slide 5's word cards sit close to their bottom edges in three places, inside the layout gate.
- Pull request https://github.com/jivishov/texaschemistry/pull/1 (the 4.5 workshop) touches the same kit files; whichever merges after the other needs them reconciled by hand.
- 5.3 to 5.5: the blueprint sentences for those decks still carry the old numbers; each workshop writes its own.

## Merge instruction
1. The teacher said "make it live" (2026-12-01).
2. The orchestrator makes one last commit on the branch: remove `workshop/artifacts/` and the brief images in `briefs/01b/` and `briefs/01c/`, switch on the 5.2 Slides link in `unit5/index.html`, set the turn to the teacher. Nothing else changes.
3. Pull request 3 is merged into `main`; GitHub Pages deploys the site from `main`.
