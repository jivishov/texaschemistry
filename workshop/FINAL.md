# FINAL: Unit 8, Lesson 8.2 deck (Electrolytes and nonelectrolytes)

**The workshop**
- Branch `claude/workshop-unit8-8-2`, based on `main` at `ec33533`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode. The orchestrator wrote the lesson sheet, the plan and its fidelity review, the brief, the reviews and the final step; one implementer agent built the bench and the deck and ran fix round 01a.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Built side by side with 8.3 to 8.6 on their own branches; 8.2's hooks, examples and checks repeat neither theirs nor 8.1's.

**Status:** ready to merge. The managing session authorized the merge at gate 01 (2026-12-25 02:41 UTC): "After step 02, merge without a further gate". No pull request. The merge record is at the end of this file.

## What is on the branch

- **The deck, `unit8/slides-8-2.html`.** New; there was no earlier 8.2 deck.
  - 26 slides and 180 frames, with 7 animations and 42 stages.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers B, C, A, B, C, B, A, C, B, A, C.
  - 3 Predict-now questions on slide 4 (B, A, B), revisited on slide 24.
  - Periods: slides 1 to 13 (46.5 min) and slides 14 to 26 (46.5 min).
  - Checkpoints on 20 to 23, predictions revisited and the CER exit ticket on 24, the self-rating on 25, and "Next" on 26 (Lesson 8.3).
  - Built by `python3 tools/slides-kit/build.py 8 2`, never hand-edited.
  - **md5 `7e523e22767aa6b6101fd5a4452e458a`** (308,458 bytes, 2,611 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `0c30474f…` | first build |
    | 01a | `7e523e22…` | review 01's R1 to R7: one-word last lines (text-wrap and no-break spaces, never smaller type), slide 8's axis title clear of "0.01" and its limit line, slide 10's pure water as eight molecules with gaps, slide 24's "is calculated to read", curly quotes on slide 23, the word bank's gap; accepted at gate 01 |
    | 02 | `7e523e22…` | unchanged |
- **The lesson parts, `tools/slides-kit/parts/lessons/8-2/`.**
  - `sims.html` holds the `sim82` wrapper (8.1's `sim81` renamed) over `D.canvasSim` and seven animations: `hook`, `meter`, `scale`, `cell`, `dissoc`, `acid` and `bars`. Every stage change is one tween of 500 to 1,000 ms.
  - `gen_slides.py` writes `slides.html`, with 8.1's helpers copied in.
  - The checks: `chem.js` (336 checks), `facts.js` (the page's numbers recomputed from its `COND`), `zoomchecks.js` (19), the bench `gen_scratch.py` and `scratch-check.js` (278 assertions).
  - Nothing in `parts/shared`, another lesson's parts or the audits changed.
- **The registry** has one new entry, 8.2 (`"form": "unit6"`). It is a pure insertion.
- **The blueprint `unit8/blueprint.html`:** `l82`'s Slides column and deck line, the C.11(B) electrolytes row's Slides cell, and 8.2 added to the Teach line and the note under the matrix.
- **`tools/slides-kit/README.md`** has additions only. **`tools/slides-kit/docs/handoff-8-2.md`** is new.
- **The Slides links** are switched on: the Unit 8 page's 8.2 tile, the lesson page's top-bar button, and the `"8.2"` entry in the slides map of `mockups/ui2/units/8/unit.json`.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 8 2 --theme both --matrix` passes 23 of 23.
  - The zoom matrix passes 3,072 states a theme (12 cells of 256) with 0 fails.
  - Layout has 0 overlaps and 0 clipped text in both themes.
  - xcheck passes 111 of 111 on the repo blueprint; 8.1's still passes 107 of 107. chem 336 checks.
- **Teacher's small-screen rule:** nothing is waived. The matrix has no phone cell, and its tablet cell, 1024 × 768, passes.
- **Teacher gate 01:** accepted, with the data on both contact sheets confirmed against the sources and the seven judgment calls kept.
  - **R1:** slide 15's keyed option is C, "0.20 mol"; its feedback, the answer line, the press note and the lesson sheet's `u82-s5` agree. Confirmed in Chromium, no change.
  - Open items: the teacher notes keep their straight double quotes, as 8.1's do; the shared δ+ color (4.4965:1), 8.1's O and Na label colors (large text) and the bench's extras check by hand stay as they are.

## Record
- **Lesson sheet and plan:** `workshop/lessons/8-2.md` and `workshop/plan/8-2.md` (revision 2, with its fidelity review in section 6a).
- **Brief:** `workshop/briefs/01-deck-8-2.md`.
- **Reports:** `workshop/reports/01-deck-8-2.md` (with its "Fix round 01a" section) and `02-final-8-2.md`.
- **Review:** `workshop/reviews/01-deck-8-2.md` (R1 to R7, accepted after fix round 01a).
- **Artifacts:** `workshop/artifacts/01` and `02` hold the contact and zoom sheets, the bench sheets, logs and the run sheet. They were removed at merge prep and are kept in history at `e29d2d3d`.

## Open items
- **Teacher notes** keep straight double quotes in 8.1 and 8.2 alike (the teacher's call, 2026-12-25).
- **Bench extras:** the extras audit cannot run on a bench deck, since `extras_cfg` names deck ids; 8.2's was checked by hand. A kit question, left.
- **Zoom-only line ends:** a blank and one word end a line only at zoom in slide 14's warm-up and slide 24's claim card, where the blank is the student's writing place; kept.

## Merge record
(written after the merge)
