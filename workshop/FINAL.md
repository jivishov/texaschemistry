# FINAL: Unit 8, Lesson 8.4 deck (How fast a solid dissolves)

## The workshop
- **Branch:** `claude/workshop-unit8-8-4`, based on `main` at `25c6322`.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session, lean mode.
  - The orchestrator wrote the lesson sheet, the plan and its fidelity review, the briefs, the reviews and the merge prep.
  - Implementer agents built the bench and the deck, ran fix round 01a, and ran the final step 02.
- **The teacher's word:** the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran the workshop on the teacher's behalf, and its replies counted as the teacher's word.
- **No repeats:** the deck was built alongside 8.2, 8.3, 8.5 and 8.6. Its hooks, examples and checks repeat none of 8.1's, 8.2's or 8.3's.

**Status:** ready to merge. The managing session accepted the deck at the gate on 2026-12-25: "Gate for deck 8.4: ACCEPTED, no changes (md5 7bb4fdbbf16f91492cb0210b8accff9c)… Run the final step and merge without a further gate". There is no pull request. The merge record is at the end of this file.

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
To be written on `main` after the merge.
