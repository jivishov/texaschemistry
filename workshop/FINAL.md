# FINAL: Unit 8, Lesson 8.4 deck (How fast a solid dissolves)

## The workshop
- **Branch:** `claude/workshop-unit8-8-4`, based on `main` at `25c6322`.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session, lean mode.
  - The orchestrator wrote the lesson sheet, the plan and its fidelity review, the briefs, the reviews and the merge prep.
  - Implementer agents built the bench and the deck, ran fix round 01a, and ran the final step 02.
- **The teacher's word:** the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran the workshop on the teacher's behalf, and its replies counted as the teacher's word.
- **No repeats:** the deck was built alongside 8.2, 8.3, 8.5 and 8.6. Its hooks, examples and checks repeat none of 8.1's, 8.2's or 8.3's.

**Status:** merged into `main` on 2026-12-25 as merge commit **`d3b45073`** (`--no-ff`). The managing session accepted the deck at the gate on 2026-12-25: "Gate for deck 8.4: ACCEPTED, no changes (md5 7bb4fdbbf16f91492cb0210b8accff9c)… Run the final step and merge without a further gate". There is no pull request. The merge record is at the end of this file.

## What is on the branch

### The deck, `unit8/slides-8-4.html`
It is new: there was no earlier 8.4 deck.
- **Size:** 26 slides and 190 frames, with 7 animations and 41 stages. Every play is 1,000 ms or less.
- **Checks:** 12 graded checks on slides 6 to 12 and 15 to 18. These are the eight slide items `u84-s1` to `s8`, plus the reading items `r1`, `r2`, `r4` and `r10`. There are also 3 Predict-now questions on slide 4, revisited on slide 24.
- **Periods:** slides 1 to 13 run 44.25 min, and slides 14 to 26 run 46.75 min.
- **Closing slides:** checkpoints on 20 to 23, the predictions revisited and the CER exit ticket on 24, the self-rating on 25, and "Next" on 26 (Lesson 8.5).
- **Hook and launch:**
  - The hook is two wet towels on a line, one folded and one open.
  - The launch is sugar in a mug of hot tea and a pitcher of iced tea.
  - The model traces come from the page's own rate model, in model time units.
  - Stirred traces are solid; unstirred traces are dashed.
- **Build:** made by `python3 tools/slides-kit/build.py 8 4` and never hand-edited.
- **md5 `87f9c922c64fdba694476e9df2d37bc7`** (319,108 bytes, 2,770 lines). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `e6d64397…` | first build |
  | 01a | `7bb4fdbb…` | review 01's three fixes: slide 3's captions no longer print on top of each other; the ice floats; slide 19 keeps "225 g per 100 g" and each unit with its blank. A guard was also added in `chem.js`. Accepted at the gate. |
  | 02 | `87f9c922…` | Three fixes at laptop and projector size, with the words unchanged: slide 12's Units equation can break after "=" when zoomed; the light chip grounds reach 4.5 : 1; slide 2's sun rays reach 3 : 1 in the light theme. |

### The lesson parts, `tools/slides-kit/parts/lessons/8-4/`
- **`sims.html`:** the `sim84` wrapper and seven animations: `towel`, `tea`, `surface`, `pieces`, `cube`, `trace` and `fair`.
- **`gen_slides.py`:** writes `slides.html`, with 8.1's helpers copied in.
- **The checks:**
  - `chem.js`: 385 checks, including the stack, overlap and break guard;
  - `facts.js`: the page's rate model, recomputed;
  - `zoomchecks.js`;
  - the bench, `gen_scratch.py` and `scratch-check.js`: 708 assertions, the geometry included.
- **Nothing else changed:** not `parts/shared`, not any other lesson's parts, not the audits.

### Other files
- **The registry:** one new entry, 8.4 (`"form": "unit6"`, `"checks": 11`, counting the slides that hold checks). It is a pure insertion.
- **The blueprint, `unit8/blueprint.html`:**
  - `l84`'s Slides column and its deck line;
  - the C.11(C) rate of dissolution row's Slides cell;
  - 8.4 added to the Teach line and to the note under the matrix.
- **`tools/slides-kit/README.md`:** additions only.
- **`tools/slides-kit/docs/handoff-8-4.md`:** new. It has a section "For the kit's owner".
- **The Slides links are on:**
  - the Unit 8 page's 8.4 tile;
  - the lesson page's top-bar button;
  - the `"8.4"` entry in `mockups/ui2/units/8/unit.json`.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 8 4 --theme both --matrix --strict-gaps --small-screens-warn` passes 23 of 23.
  - The zoom matrix passes 2,688 states per theme (12 cells of 224), with 0 fails and 0 gap warnings.
  - The walk shoots 190 of 190 frames at rest in both themes.
  - Layout finds 0 overlaps and 0 clipped text in both themes.
  - xcheck passes 117 of 117 on the repo blueprint. On the same blueprint, 8.1 still passes 107 of 107, 8.2 111 of 111, and 8.3 106 of 106.
- **The teacher's small-screen rule:** nothing is waived. The matrix has no phone cell, and its tablet cells (1024 × 768) pass in both themes.
- **The teacher's gate:** accepted with no changes, and judgment calls 1 to 7 stand.

## Record
- **Lesson sheet and plan:** `workshop/lessons/8-4.md` and `workshop/plan/8-4.md` (revision 2, with its fidelity review as call 14 in section 6).
- **Briefs:** `workshop/briefs/01-deck-8-4.md`, `01a-fix-8-4.md` and `02-final-8-4.md`.
- **Reports:** `workshop/reports/01-deck-8-4.md`, `01a-fix-8-4.md` and `02-final-8-4.md`.
- **Reviews:** `workshop/reviews/01-deck-8-4.md` (fix round 01a), `01a-fix-8-4.md` (accepted) and `02-final-8-4.md` (accepted).
- **Artifacts:** `workshop/artifacts/01`, `01a` and `02` held the contact and zoom sheets, the bench sheets, the logs and the run sheet. They were removed at merge prep and are kept in history at `6c89cd2a`.

## Open items
- **For the kit's owner (the layout audit):** two text boxes of equal size on top of each other are not flagged. Two equal boxes count as containing each other, so the pair is skipped.
  - Deck 8.4's frame 3.2 had two captions in one `.stack` box and still reported 0 overlaps.
  - 8.4's `chem.js` guard protects this deck only. The handoff suggests the fix.
  - No audit was changed in this workshop.
- **The Unit 8 oxygen red** `#e3332a` under a white "O" is 4.40 : 1. It is large bold text, so it passes 3 : 1, but it is under 4.5. It is the unit-wide element color of 8.1 to 8.4, left as it is.
- **The iced tea's cubes in the dark theme** read as dark squares with light edges. They pass contrast. Later decks could give ice a light fill in both themes.
- **Slide 19's row 3 answer** stays on one line. Setting it at its sentence break overflowed the table by 3 px.

## Merge record
1. **Main merged into the branch first.**
   - `313f4abd`: main at `b2faae0e`, with decks 8.2 and 8.3 and the kit's audit change.
   - The registry has 27 entries: main's 26 unchanged, plus 8.4 added once, at the end.
   - ASSIGNMENT and status are ours. The log keeps main's lines, then ours.
   - Main was fetched again before the merge and had not moved.
2. **Merge prep on the branch:**
   - `8d68924d`: step 02, covering the blueprint, README and handoff lines and the three fixes at laptop and projector size.
   - `6c89cd2a`: the 8.4 Slides links and the `"8.4"` entry in the Unit 8 slides map. Both links open `slides-8-4.html` in Chromium.
   - `a8102487`: review 02, `workshop/artifacts` removed, and this file.
3. **Checks on the branch:** `build.py --all` rebuilt 27 decks, and the tree stayed clean. The 26 others are byte-identical to main's files.
4. **Merge:** `d3b45073`, from `git merge --no-ff claude/workshop-unit8-8-4` onto `main` at `b2faae0e`. Pushed.
5. **Rebuild on the merged `main`:** `build.py --all` exits 0, and the tree stays clean. The 27 md5s:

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
| 8.4 | `unit8/slides-8-4.html` | `87f9c922c64fdba694476e9df2d37bc7` |
