# FINAL: Unit 7, Lesson 7.6 deck (Dalton's law of partial pressures)

**The workshop**
- Branch `claude/workshop-unit7-7-6`, based on `main` at `0861055`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- This is the last Unit 7 deck. Its closing slide points to Unit 8.

**Status:** merge prepared. The managing session authorized the merge at gate 01 (2026-12-24): "After step 02, merge without a further gate". No pull request. The merge record is at the end of this file.

## What is on the branch

- **The deck, `unit7/slides-7-6.html`.** It replaces the pre-rebuild deck.
  - 24 slides and 156 frames, with 8 animations and 33 stages.
  - 9 graded checks on slides 6 to 11 and 14 to 16, answers B, C, A, C, B, A, C, A, B.
  - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 22.
  - Periods: slides 1 to 12 (40.5 min) and slides 13 to 24 (41.75 min).
  - Checkpoints on 18 to 21, predictions revisited and the CER exit ticket on 22, the self-rating on 23, and "Next" on 24 (the case file, then Unit 8, Solutions and Solubility).
  - Built by `python3 tools/slides-kit/build.py 7 6`, never hand-edited.
  - **md5 `c0ae62169b880bb80a89c7ba9aa79f77`** (338,565 bytes, 2,872 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `9fd729f6…` | first build, accepted at gate 01 |
    | 02 | `c0ae6216…` | dark-theme ring (`--vring`) on water vapor and the hydrogen band; slide 2's footer on one line; R2: the delivery tube rises through the stopper, the tube's water kept inside its outline |
- **The rejected pre-rebuild deck** (md5 `4e78e4a45ffd7cbc66f2b3be45de9251`) was moved unread to `unit7/old-slides/slides-7-6.html`, with one line in `unit7/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/7-6/`.**
  - `sims.html` holds eight animations: `throw`, `tube` (wide and narrow layouts), `mix`, `alone`, `share`, `mass`, `air` and `vapor`. The `pbox` engine is copied byte for byte from 7.1 between the markers; nothing moved to `parts/shared`.
  - `gen_slides.py` writes `slides.html`.
  - The checks: `chem.js` (195 checks), `facts.js` (the reading's numbers recomputed), `zoomchecks.js`, the bench `gen_scratch.py` and `scratch-check.js` (405 assertions).
- **The registry** has one new entry, 7.6. It is a pure insertion.
- **The blueprint `unit7/blueprint.html`** has eight number edits: `l76`'s deck line and three objective cells, the C.10(C) and C.9(C) matrix rows, and the shared package line and unit-wide sentence.
- **`tools/slides-kit/README.md`** has additions only. **`tools/slides-kit/docs/handoff-7-6.md`** is new.
- **The Slides links** are switched on: the Unit 7 page's 7.6 tile, the lesson page's top-bar button, and the `"7.6"` entry in the slides map of `mockups/ui2/units/7/unit.json`.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 7 6 --theme both --matrix` passes 23 of 23.
  - The zoom matrix passes 2,652 states a theme with 0 fails.
  - Layout has 0 overlaps in both themes.
  - xcheck passes 90 of 90 and chem 195 checks in each theme.
- **Teacher's small-screen rule:** nothing is waived. The matrix has no phone cell, and its tablet cell, 1024 × 768, passes.
- **Teacher gate 01:** accepted. Both remarks were folded into step 02:
  - **R1:** the you-do moles read 0.002059 mol everywhere; this was confirmed, with no change.
  - **R2:** the apparatus drawings were checked at full size and fixed: the tube now goes through the stopper and the tube's water stays inside its outline. 72 geometry assertions were added.

## Record
- **Lesson sheet and plan:** `workshop/lessons/7-6.md` and `workshop/plan/7-6.md` (revision 2).
- **Briefs:** `workshop/briefs/01-deck-7-6.md` and `02-final-7-6.md`.
- **Reports:** `workshop/reports/01-deck-7-6.md` and `02-final-7-6.md`.
- **Reviews:** `workshop/reviews/00-plan-7-6.md` (O1 to O19, R1 to R28), `01-deck-7-6.md` and `02-final-7-6.md`.
- **Artifacts:** `workshop/artifacts/01` and `02` hold the contact and zoom sheets, logs and JSON. They were removed at merge prep and are kept in history at `88832310`.

## Open items
- **Tables** zoom row by row: the open kit question, as in 7.4.
- **Slide 7's dashed empty outlines** (`--line`, under 3 : 1) and the water's surface edge are kept, as recorded in the handoff's known limitations.
- **The zoom audit's text-overflow check** is with the separate kit session (branch `kit/audit-gaps`).

## Merge record
(Written after the merge.)
