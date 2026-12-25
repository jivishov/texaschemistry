# FINAL: Unit 8, Lesson 8.3 deck (Saturation and solubility curves)

**The workshop**
- Branch `claude/workshop-unit8-8-3`, based on `main` at `ec33533b` (after deck 8.1's merge).
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Decks 8.2 and 8.4 to 8.6 are built side by side on their own branches. 8.2's plan was read once: nothing in 8.3 repeats its hook, examples or checks.

**Status:** merged into `main` on 2026-12-25, merge commit **`3de1b219`** (`--no-ff`). The managing session authorized it at the gate (2026-12-25, 01:40 UTC): "After step 02, merge without a further gate". No pull request. The merge record is at the end of this file.

## What is on the branch

- **The deck, `unit8/slides-8-3.html`.** New: there was no earlier deck for 8.3, so nothing was moved to `unit8/old-slides/`.
  - 26 slides and 174 frames, with 7 animations and 46 stages (bus 3, pond 5, sat 5, seed 4, curves 19, warmer 5, gas 5).
  - 11 graded checks: slides 6 to 12 (B, C, A, C, B, A, C) and 15 to 18 (B, A, C, B).
  - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
  - Periods: slides 1 to 13 (46.0 min) and slides 14 to 26 (46.5 min).
  - Checkpoints on 20 to 23, predictions revisited and the CER exit ticket on 24, the self-rating on 25.
  - Built by `python3 tools/slides-kit/build.py 8 3`, never hand-edited.
  - **md5 `27d7f5a58bda9ee656e469aee07c72a5`** (308,260 bytes), reproduced by the orchestrator's own rebuilds.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `63c27e0d…` | first build |
    | 01a | `27d7f5a5…` | slide 15: "crystals" beside the crystals with a short leader (it read "100 g of water crystals"); accepted at the gate |
    | 02 | `27d7f5a5…` | no change |
- **The lesson parts, `tools/slides-kit/parts/lessons/8-3/`.**
  - `sims.html` holds the seven animations over the `sim83` wrapper on `D.canvasSim`, the solubility-graph painter `curves` with seven curve tints, and 8.1's `fitCrops` with the chip box marked as a label. Nothing moved to `parts/shared`.
  - `gen_slides.py` writes `slides.html`; `css.css` adds `--temp` and the curve tints in both themes.
  - The checks: `chem.js` (386 checks), `facts.js` (every number recomputed from the lesson sheet's data), `zoomchecks.js` (17 checks), the bench `gen_scratch.py` and `scratch-check.js` (460 checks).
- **The registry** has one new entry, 8.3, after 8.1's. It is a pure insertion.
- **The blueprint `unit8/blueprint.html`**: the Teach line and the note under the matrix name Lesson 8.3; the `l83` Slides column and its four cells; the deck line; the three 8.3 matrix cells.
- **`tools/slides-kit/README.md`** has additions only (and "as do 7.4, 8.1 and 8.3"). **`tools/slides-kit/docs/handoff-8-3.md`** is new.
- **The Slides links** are switched on: the Unit 8 page's 8.3 tile and the lesson page's top-bar button (both open `slides-8-3.html` in Chromium), and the `"8.3"` entry in the slides map of `mockups/ui2/units/8/unit.json`.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 8 3 --theme both --matrix` passes 23 of 23.
  - The zoom matrix: 12 cells (1024 x 768, 1366 x 768, 1536 x 864, 1920 x 1080, each at x1, x1.25, x1.5), 2,832 states a theme, 0 fails.
  - Layout: 0 overlaps and 0 clipped text in both themes, no baseline.
  - xcheck 106 of 106; 8.1 on the same blueprint 107 of 107. chem 386 checks.
- **Teacher's small-screen rule (note 7):** nothing is waived. The matrix has no phone cell, and its tablet-size cell, 1024 x 768, passes.
- **Teacher gate:** accepted ("Deck accepted, go on with step 02; leave 8.1 as is").
  - 8.1's own `fitCrops` copy is left as is.
  - **R1:** slide 19's we-do answer shows 22.9 g and about 11.5 g (half of 22.9): correct as built, no change.
- **Rebuilds:** 23 of 23 decks byte-identical before the merge.

## Record
- **Lesson sheet and plan:** `workshop/lessons/8-3.md` and `workshop/plan/8-3.md` (revision 2, after the orchestrator's fidelity review).
- **Briefs:** `workshop/briefs/01-deck-8-3.md`, `01a-fix-8-3.md`, `02-final-8-3.md`.
- **Reports:** `workshop/reports/01-deck-8-3.md`, `01a-fix-8-3.md`, `02-final-8-3.md`.
- **Reviews:** `workshop/reviews/01-deck-8-3.md` (accepted with one fix), `01a-fix-8-3.md`, `02-final-8-3.md`.
- **Artifacts:** `workshop/artifacts/01`, `01a` and `02` hold the contact, zoom and bench sheets, logs, the contrast and xcheck records. They were removed at merge prep and are kept in history at `5be88090`.
- **Step 02 was finished by the orchestrator:** the implementer agent stopped on a permission prompt (a heredoc inside a Bash command) and could not be resumed; no deck or part changed after that.

## Open items
- Lone cards with an empty upper third (for example s16f10, s18f5), under the 33% gate; kept, as in review 01.
- The crystals on the hand warmer pouch's seam (slide 16); kept as minor.
- 8.1's `fitCrops` can still shave a sliver off a chip's border at a crop edge; the teacher's word is to leave 8.1 as is.

## Merge record
1. **Merge prep on the branch:**
   - `da758365`: the 8.3 Slides links were switched on (the Unit 8 page's tile, the lesson page's top-bar button); both open `slides-8-3.html` in Chromium (26 slides). `workshop/artifacts` was removed (kept in history at `5be88090`), and FINAL.md was written.
   - `17bee4ff`: the `"8.3"` entry in the Unit 8 slides map (`mockups/ui2/units/8/unit.json`), next to main's `"8.1"`.
2. **Main merged into the branch first:** `d2fa3d8e`, main at `25c63220` (decks 7.5 and 7.6, the 7.5 tube fix, the Unit 7 slides map). Deck 8.2 and the fix to 8.1's slide 12 title were not on main yet.
   - The registry has 25 entries: main's 24 unchanged, plus 8.3 once.
   - The README keeps every line of both sides; the `gen_scratch.py` row names "7.4, 8.1 and 8.3, and so do 7.5 and 7.6".
   - The log keeps both sides' lines, interleaved by commit time. ASSIGNMENT, FINAL and status are ours.
   - `unit8/blueprint.html`, `unit8/index.html` and the Unit 8 slides map had no conflict: main had not touched them since the branch's base.
3. **Checks on the merged branch:**
   - Every registered deck built with `--out`: all 25 byte-identical to the tree; no deck file differs from main's except the new 8.3.
   - Walk and xcheck on every Unit 8 deck: 8.1 107/107, 8.3 106/106.
4. **Merge:** `3de1b219`, `git merge --no-ff claude/workshop-unit8-8-3` onto `main` at `25c63220`. Pushed.
5. **Rebuild on the merged `main`:** every registered deck built again: all 25 byte-identical, and the tree stays clean. The 25 md5s:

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

**For 8.2's merge:** keep 8.3's registry entry after 8.1's; on the blueprint's Teach line and the note under the matrix, join the lessons ("Lessons 8.1, 8.2 and 8.3"); keep 8.3's matrix cells next to 8.2's; keep both entries in the Unit 8 slides map.
