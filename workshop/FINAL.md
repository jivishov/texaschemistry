# FINAL: Unit 8, Lesson 8.2 deck (Electrolytes and nonelectrolytes)

**The workshop**
- Branch `claude/workshop-unit8-8-2`, based on `main` at `ec33533`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode. The orchestrator wrote the lesson sheet, the plan and its fidelity review, the brief, the reviews and the final step; one implementer agent built the bench and the deck and ran fix round 01a.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Built side by side with 8.3 to 8.6 on their own branches; 8.2's hooks, examples and checks repeat neither theirs nor 8.1's.

**Status:** merged into `main` on 2026-12-25, merge commit **`26e65da3`** (`--no-ff`). The managing session authorized it at gate 01 (2026-12-25 02:41 UTC): "After step 02, merge without a further gate". No pull request. The merge record is at the end of this file.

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
1. **Merge prep on the branch:**
   - `2a2d8800`: the 8.2 Slides links were switched on (the Unit 8 page's tile, the lesson page's top bar); both open `slides-8-2.html` in Chromium. The handoff gained "Blueprint lines".
   - `a577124d`: the `"8.2"` entry in the Unit 8 slides map, with the blueprint and README lines of step 02.
   - `63717d24`: `workshop/artifacts` was removed (kept in history at `e29d2d3d`), and FINAL.md was written.
2. **Main merged into the branch first, twice**, since deck 8.3 landed on main while the first round's checks ran:
   - `b9de3c14`: main at `25c63220` (decks 7.5 and 7.6, the 7.5 tube fix). Registry 25 entries, README lines of both sides, the Unit 8 slides map with 8.1 and 8.2. Checks: `build.py --all` 25 decks byte-identical; walk and xcheck 8.1 107/107, 8.2 111/111.
   - `8cd42d89`: main at `1949b132` (deck 8.3). The registry has 26 entries: main's 25 unchanged, plus 8.2 added once, after 8.3. The blueprint keeps the 8.2 and 8.3 cells on adjacent matrix rows, and the Teach line and the matrix note name Lessons 8.1, 8.2 and 8.3. The README keeps every line of both sides. The slides map holds 8.1, 8.2 and 8.3. ASSIGNMENT, FINAL and status are ours; the log is interleaved by commit time.
3. **Checks on the merged branch:**
   - `build.py --all`: all 26 decks are byte-identical to the tree; main's 25 equal main's files.
   - Walk and xcheck pass on every Unit 8 deck: 8.1 107/107, 8.2 111/111, 8.3 106/106.
4. **Merge:** `26e65da3`, `git merge --no-ff claude/workshop-unit8-8-2` onto `main` at `1949b132`. Pushed.
5. **Rebuild on the merged `main`:** `build.py --all` exits 0, and the tree stays clean. The 26 md5s:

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
| 8.3 | `unit8/slides-8-3.html` | `27d7f5a58bda9ee656e469aee07c72a5` |
| 8.2 | `unit8/slides-8-2.html` | `7e523e22767aa6b6101fd5a4452e458a` |
