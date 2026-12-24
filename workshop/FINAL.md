# FINAL: Unit 2, Lesson 2.2 deck (Inside the atom: particles, isotopes, ions)

**The workshop**
- Branch `workshop/unit2-2-2`, based on `main` at `4063183`; `main` at `0861055` merged into it at `5775561` before the final step.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session (session `01QHCxin`).
- The managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf; its replies were the teacher's word here.
- Deck 2.1 (merged at `e8db8ed`) was the reference. The 1.1, 3.1 and 7.2 to 7.4 workshops ran on their own branches and merged first.

**Status:** merged into `main` on 2026-12-24, merge commit **`ffa35c02`** (`--no-ff`), on the managing session's word at the deck gate (17:28 UTC: "Step 02 is released ... Then merge without a further gate"). No pull request.

## What is on the branch
- **The deck, `unit2/slides-2-2.html`.** It replaces the pre-rebuild deck.
  - 22 slides and 140 frames, with 6 animations and 35 stages.
  - 8 graded checks on slides 6, 7, 8, 9, 10, 11, 12 and 15, answers B, C, A, B, C, A, C, B.
  - 3 Predict-now questions on slide 4 (B, A, C), revisited on slide 20.
  - 1.5 periods: slides 1 to 13 (43.75 min, all five objectives and the summary) and slides 14 to 22 (25.75 min: warm-up, ions practice, three checkpoints, exit ticket, rating, missions).
  - Built by `python3 tools/slides-kit/build.py 2 2`, never hand-edited.
  - **md5 `aecc460e5d5383ed31a5e8ee85fe8108`** (292,721 bytes, 2,611 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 P2 | `d6c08913…` | first build (139 frames) |
    | 01 P3 | `df3e83fe…` | readability and keys fixes; slides 5 and 21 in two frames; checks on 7 and 11 shortened; three rule cards to FK 8; slide 10's symbols larger; zoomed caption rows wrap |
    | 02 | `aecc460e…` | R1: every play 1000 ms so the walk captures them at rest (chem check 16); slide 20's sample sentence |
- **The rejected pre-rebuild deck** (md5 `54c52e642e6c5eb401b773478a8e3879`) moved unread to `unit2/old-slides/slides-2-2.html`; two lines in `unit2/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/2-2/`**: `sims.html` (iodinePair, atomScale, chadwick, buildAtom, isoSymbol, ionMeter), `css.css`, `content22.py`, `gen_slides.py`, `slides.html`, `budget.json`, `chem.js` (16 checks), `facts.js`, `zoomchecks.js`, `gen_scratch.py`, `scratch-check.js` (the bench, 780 assertions).
- **The Unit 2 form for the shared section `l25`**: `tools/slides-kit/audits/xcheck-unit2.js` only (`xcheck.js` unchanged). It reads the lesson block, the "Deck: N slides" line, fractional map periods and the chapter cell "§2.2". 2.1's xcheck log and json are byte-identical (137 of 137); 2.3, 2.4 and 2.5 register with no further change.
- **The blueprint**: `unit2/blueprint.html`, one number ("Deck: 22 slides"), md5 `58756f0c96519266b38db0afc0e76bdd`.
- **Kit records**: the 2.2 registry entry (appended), `tools/slides-kit/README.md` (11 inserted lines), `tools/slides-kit/docs/handoff-2-2.md` (what 2.3 to 2.5 reuse).
- **The site**: `mockups/ui2/units/2/unit.json` gains `"2.2": "slides-2-2.html"`; `build.sh 2` switched on the 2.2 Slides link on `unit2/index.html` and `unit2/lesson-2-2.html` (one line each).

## Suites (final deck)
- `suite.py 2 2 --theme both --matrix`: 23 of 23 PASS (walk 140 states, back, zoom 557 states min fill 61%, zoom matrix 12 runs per theme with 0 fails, layout 0 overlaps and 0 clipped, sheets; fonts, keys 48, readability, print, render3d, extras, chem 128, timing 43.75 + 25.75, supgap, click, xcheck 92 of 92).
- `suite.py 2 1 --only xcheck`: 137 of 137, json byte-identical to step 00's reference.
- `build.py --all` on the branch: the 20 other decks byte-identical to `main` 0861055.

## The teacher's decisions (through the managing session)
- Deck gate (17:28 UTC): ACCEPTED; facts and counts checked there; R1 (slide 12 frame 7) fixed in step 02.
- No send_message or send_later in this session after 17:28; messages under "GATE MESSAGE" in `status.md`.

## Records
`workshop/ASSIGNMENT.md`, `lessons/2-2.md`, `plan/2-2.md` (revision 2), `briefs/01-deck-2-2.md`, `briefs/02-final-2-2.md`, `reports/01-deck-2-2.md`, `reports/02-final-2-2.md`, `reviews/01-deck-2-2.md`, `reviews/02-final-2-2.md`, `log.md`. `workshop/artifacts/` removed in the merge prep; kept in history at `31c77ed`.

## Merge record
1. `main` 0861055 (decks 1.1, 3.1, 7.2 to 7.4) merged into the branch at `5775561`, before step 02. Registry: 21 entries, each once (main's 20 unchanged, 2.2 appended). Log: every line kept. Status and ASSIGNMENT: this workshop's.
2. Merge prep `02130917`: `workshop/artifacts/` removed (history at `31c77ed`); the 2.2 Slides links already on (step 02, F4).
3. Before the merge `main` was still `0861055`. On the branch, `build.py --all` kept the 20 other decks byte-identical; xcheck 2.2 92 of 92; 2.1 137 of 137 with `xcheck.json` byte-identical to step 00's reference.
4. `git merge --no-ff workshop/unit2-2-2` into `main`: **`ffa35c02`**, pushed.
5. `build.py --all` on `main` after the merge: all 21 registered decks reproduce their md5s (the table in `status.md`); `workshop/artifacts/` absent.

## Open after the merge
1. **Play speed (teacher).** Every play is 1 s (was 1.6 to 2.4 s). If Chadwick's `fire` is too fast on the projector, split it into two pressed stages.
2. **Slide 20's starter** still reads "…, but never when ____." with the bank chip "its protons change"; the two-sentence sample no longer mirrors it word for word.
3. **Kit, walk audit.** It captures every frame a fixed 1100 ms after the press, so any longer play in any deck is captured mid-play. A fix would make the walk wait for the sim to be idle (an audit change, for the managing session).
4. **Kit, re-flow zoom.** The shared re-flow zoom checks child elements but not bare text, so `nowrap` text in a zoom unit can run off screen while the zoom audit passes. 2.2 uses a lesson CSS rule; other decks are unchecked.
5. **2.3 to 2.5**: each sets its own "Deck: N slides" in the `l25` block in its last step; the handoff names what they reuse.
