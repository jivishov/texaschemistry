# FINAL: Unit 7, Lesson 7.4 deck (Charles's and Gay-Lussac's laws)

**The workshop**
- Branch `claude/workshop-unit7-7-4`, based on `main` at `c7cb138`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- The 7.2 and 7.3 workshops ran side by side on their own branches. 7.1 was the reference, already merged.

**Status:** ready to merge. The managing session accepted the deck at the gate (2026-12-24, `8a28a0c`) with one remark, R1. It released step 02 and the merge with no further gate. The merge record is at the end of this file.

## What is on the branch

- **The deck, `unit7/slides-7-4.html`.** It replaces the pre-rebuild deck.
  - 25 slides and 179 frames, with 7 animations and 35 stages.
  - 8 graded checks on slides 6, 7, 9 to 12, 16 and 17, answers B, C, A, B, C, A, C, B.
  - 3 Predict-now questions on slide 4 (C, A, B), revisited on slide 23.
  - Periods: slides 1 to 14 (43.75 min) and slides 15 to 25 (37.5 min).
  - Checkpoints on 19 to 22, predictions revisited and the CER exit ticket on 23, the self-rating on 24, and "Next" on 25.
  - Built by `python3 tools/slides-kit/build.py 7 4`, never hand-edited.
  - **md5 `9acd0f50167c1a662c060628022ab23a`** (337,862 bytes, 2,945 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `a548ed58…` | first build |
    | 01a | `f4644ee1…` | the cover title break; slide 14's one piston label; slide 16's sealed chip bag; slide 18's we-do steps accumulate; "Ask first" kept; the bag at 600 × 444 |
    | 02 | `9acd0f50…` | R1: slide 18's I-do night filled at the exact threshold, so its 6 AM badge reads "gauge: 26.25 psi"; slide 22's zoomed prompt wraps inside the screen |
- **The rejected pre-rebuild deck** (md5 `4b0d2067d7b66bc566679dcc65112e52`) was moved unread to `unit7/old-slides/slides-7-4.html`, with one line in `unit7/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/7-4/`.**
  - `sims.html` holds seven animations: `bottle`, `norther`, `heat`, `bath`, `plot`, `soft` and `tire`. The `pbox` engine is copied byte for byte from 7.1 between `/*PBOX-BEGIN*/` and `/*PBOX-END*/`; nothing moved to `parts/shared`.
  - `gen_slides.py` is the generator, and writes `slides.html`.
  - `css.css` (`css-74`) uses 7.1's Unit 7 color code, with no new legend entry.
  - `chem.js` (207 checks, light and dark) with `facts.js` (recomputed from `unit7/reading-7-4.html`, and checked against the reading's own `U2.bathSim` and `tireAt`), `zoomchecks.js` and `budget.json`.
  - The bench is `gen_scratch.py` with `scratch-check.js` (396 assertions).
- **`unit7/blueprint.html`:** the 7.4 numbers only, eight edits on eight lines, md5 `90f0d02cbf502135a97c9a442f91d49b` (LF).
  - The objectives' Slides cells: 6, 7; 8 to 11; 12, 13, 16, 17.
  - The `l74` deck line: "Deck: 25 slides. Checkpoint 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24."
  - The matrix rows C.10(A) "Deck 7.4, slides 6, 7" and C.10(B) "Deck 7.4, slides 6 to 13, 16, 17".
  - The "Teach" line "(26 in Lesson 7.1, 25 in Lesson 7.4)" and the checkpoint paragraph "(slide 4 in decks 7.1 and 7.4) … (slide 24 in deck 7.1, slide 23 in deck 7.4)".
- **Kit records.**
  - `tools/slides-kit/registry.json` has the 7.4 entry, built, with `blueprint.form` `"unit6"`.
  - `tools/slides-kit/audits/xcheck.js` is unchanged.
  - `tools/slides-kit/README.md` lists 7.4 after 7.1 in seven places, as additions only: the deck list, the handoff sentence, the docs row, the `gen_scratch.py` row, the build example, the markers, and the xcheck dry run.
  - `tools/slides-kit/docs/handoff-7-4.md` is for Lesson 7.5. It covers the engine copy, the heat box's push ratios and why it prints no pressure, the bath, plot and tire models, the color code with its contrast ratios, and the limitations.
- **Unit 7 pages:** the 7.4 Slides links are switched on, on `unit7/index.html` (the tile) and on `unit7/lesson-7-4.html` (the top bar). They take 7.1's forms: one line each, LF kept. A click on each opens `unit7/slides-7-4.html`, 25 slides.
- **Unchanged:** the shared parts, the 7.1 parts, every audit, `build.py` and `suite.py`; the readings, missions and other decks. The 16 reference decks are byte-identical.

## Suites (final deck)

- `suite.py 7 4 --theme both --matrix`: 23 of 23 pass (2,477.9 s).
  - Zoom matrix: 12 cells and 2,700 states per theme, 0 fails in each.
  - Layout: 0 overlaps and 0 clipped text in both themes, no baseline.
  - xcheck: 103 of 103.
  - chem: 207 checks in each theme.
- Readability: every frame at 35 words or fewer.
- Contrast (`reports/02-final-7-4.md`): lowest text 5.07 (light) and 6.96 (dark); every stroke 3 : 1 or more.

## The teacher's decisions (through the managing session)

- **Deck gate:** deck accepted, with every number recomputed. The six judgment calls stand, among them 25 slides, the period split, and the heat box printing no pressure.
- **R1:** slide 18's I-do night must show one value. Its badge reads "gauge: 26.25 psi", as the worked answer says.
- Step 02 released, then the merge into `main` with no further gate.

## Records

- `workshop/ASSIGNMENT.md`, `lessons/7-4.md` and `plan/7-4.md` (revision 2), with the fidelity review `reviews/00-plan-7-4.md`.
- Briefs 01, 01a and 02; reports 01, 01a and 02; reviews 01, 01a and 02; `status.md` and `log.md`.
- The artifacts (sheets, bench, logs, contrast, xcheck dry runs) were removed in the merge-prep commit. They stay in the branch history at `cde78288`.

## Merge record

(Written at the merge.)

## Open after the merge

- None blocking.
- Kit notes for the managing session; no kit change was made here:
  1. The zoom audit catches clipped text, but not text that runs past the screen in the re-flowed clone. Slide 22's prompt passed every audit and was found by eye. Decks whose equations `nb_text` joins with no-break spaces may have the same blind spot.
  2. A dark-only `suite.py` run fails xcheck with ENOENT because it writes no light walk file (7.1 met the same). The both-theme run passes.
