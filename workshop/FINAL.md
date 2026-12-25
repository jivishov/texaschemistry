# FINAL: Unit 7, Lesson 7.6 deck (Dalton's law of partial pressures)

**The workshop**
- Branch `claude/workshop-unit7-7-6`, based on `main` at `0861055`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- This is the last Unit 7 deck. Its closing slide points to Unit 8.

**Status:** merged into `main` on 2026-12-25, merge commit **`f7b9f022`** (`--no-ff`). The managing session authorized it at gate 01 (2026-12-24): "After step 02, merge without a further gate". No pull request. The merge record is at the end of this file.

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
1. **Merge prep on the branch:**
   - `3acde9ee`: the 7.6 Slides links were switched on; both open `slides-7-6.html` in Chromium. `workshop/artifacts` was removed (kept in history at `88832310`), and FINAL.md was written.
   - `f8ef8dc6`: the `"7.6"` entry in the Unit 7 slides map.
2. **Main merged into the branch first:** `0ee09e38`, main at `05f6b851` (decks 7.5, 8.1 and 2.2, and the 7.5 tube fix).
   - The registry has 24 entries: main's 23 unchanged, plus 7.6 added once.
   - The README and the old-slides README keep every line.
   - The blueprint keeps 7.5's entries on the shared lines and adds 7.6's eight edits.
   - ASSIGNMENT, FINAL and status are ours.
   - The log is interleaved by commit time.
3. **Checks on the merged branch:**
   - `build.py --all`: all 24 decks are byte-identical to the tree.
   - Walk and xcheck pass on every Unit 7 deck: 7.1 127/127, 7.2 95/95, 7.3 104/104, 7.4 103/103, 7.5 113/113, 7.6 90/90.
4. **Merge:** `f7b9f022`, `git merge --no-ff claude/workshop-unit7-7-6` onto `main` at `05f6b851`. Pushed.
5. **Rebuild on the merged `main`:** `build.py --all` exits 0, and the tree stays clean. The 24 md5s:

| Deck | File | md5 |
|---|---|---|
| 1.1 | `unit1/slides-1-1.html` | `d14ff7e50b65f6c48fafa9e6b369e2a5` |
| 2.1 | `unit2/slides-2-1.html` | `3e47e582a69e0e44e89ef4b2a9e762f8` |
| 4.1 | `unit4/slides-4-1.html` | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `unit4/slides-4-2.html` | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `unit5/slides-5-1.html` | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `unit5/slides-5-2.html` | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `unit5/slides-5-3.html` | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `unit5/slides-5-4.html` | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `unit5/slides-5-5.html` | `4c00c2f2362c353084281678d3145498` |
| 6.1 | `unit6/slides-6-1.html` | `be282a45170bddce53d8933fc9af9d36` |
| 6.2 | `unit6/slides-6-2.html` | `d6bab391e43f70dd5f4ff86cb0fa5896` |
| 6.3 | `unit6/slides-6-3.html` | `5a2509cce625d89cd171bbe7ccbf23be` |
| 6.4 | `unit6/slides-6-4.html` | `6304c51deec914c3d57f4e020f518264` |
| 6.5 | `unit6/slides-6-5.html` | `c447f0ac53818b335719ec7ec65df645` |
| 6.6 | `unit6/slides-6-6.html` | `0b10674de0ee21a70fd5026821398223` |
| 7.1 | `unit7/slides-7-1.html` | `5cce4e8e802a15ef79aaeb615c79b0d4` |
| 3.1 | `unit3/slides-3-1.html` | `fc71d7c28273a4482df585531946a64c` |
| 2.2 | `unit2/slides-2-2.html` | `aecc460e5d5383ed31a5e8ee85fe8108` |
| 7.3 | `unit7/slides-7-3.html` | `dc327a29a4d8611327a7ff659e15eb22` |
| 7.2 | `unit7/slides-7-2.html` | `150d619dead870595509d0059b792b80` |
| 7.4 | `unit7/slides-7-4.html` | `9acd0f50167c1a662c060628022ab23a` |
| 8.1 | `unit8/slides-8-1.html` | `7ccd1888dba3ba83c9701b7324a06627` |
| 7.5 | `unit7/slides-7-5.html` | `e9fea0b8700cb8a59d2344d22d318b84` |
| 7.6 | `unit7/slides-7-6.html` | `c0ae62169b880bb80a89c7ba9aa79f77` |
