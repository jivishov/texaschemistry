# FINAL: Unit 7, Lesson 7.5 deck (The ideal gas law)

**The workshop**
- Branch `claude/workshop-unit7-7-5`, based on `main` at `b116e5c`. `main` was merged into it twice before the final step: `0861055` (decks 7.2, 7.3, 7.4) at `6b2b23c`, and `b985b35` (deck 2.2) at `d8fe554`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session (session `01QHCxim`), with one implementer agent resumed across steps 01, 01a and 02.
- The managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf; its replies were the teacher's word here.
- Deck 7.1 (`docs/handoff-7-1.md`) was the reference; `pbox` is copied byte for byte into `parts/lessons/7-5/sims.html`. The 7.2, 7.3, 7.4 and 2.2 workshops merged first.

**Status:** merged into `main` on 2026-12-24, merge commit **`aa4d14c`** (`--no-ff`), on the managing session's word at the deck gate (19:48 UTC: "Step 02 is released ... Then merge without a further gate"). No pull request.

## What is on the branch
- **The deck, `unit7/slides-7-5.html`.** It replaces the pre-rebuild deck.
  - 26 slides and 174 frames, with 8 animations and 34 stages on 13 hosts (`avo` on 7.1's `pbox`; party, launch, tiles, cube, flight, rxn and realWall scripted).
  - 12 graded checks on 10 slides: 6 B, 7 C, 8 A, 9 C, 10 B, 11 A, 15 C, 16 A, 16 B, 17 C, 18 A, 18 B.
  - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24.
  - 2 periods: slides 1 to 13 (44.75 min: Avogadro's law, the four laws joined, R, PV = nRT, molar volumes, the summary) and slides 14 to 26 (46.75 min: warm-up, the weather balloon to 30 km, gas from a reaction, real gases, I do, we do, you do, three checkpoints, the CER exit ticket, the rating, missions).
  - Built by `python3 tools/slides-kit/build.py 7 5`, never hand-edited.
  - **md5 `a13faa8efd6605713ce56fb0f7738c3a`** (348,098 bytes, 2,980 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `38dc24f0…` | first build: the bench (34 stages, 400 assertions) and the 26-slide deck |
    | 01a | `6a6b2808…` | review 01's four fixes: every equation on one line (`eqline`, `eqsteps`, `eqwrap`; chem section 14), the flight's height axis at the radiosonde's foot, the flight's sky, realWall's crowd and pull lines. Accepted at the teacher gate |
    | 02 | `a13faa8e…` | R1: 20 one-word last lines joined by a non-breaking space, no word changed (chem section 14 now covers every visible block); slide 4's finger chips one pill each (01a had nested a styled span) |
- **The rejected pre-rebuild deck** (md5 `a20ca74990e9cadb4314ae2c1a88c5fb`, 1,000,482 bytes) moved unread with `git mv` to `unit7/old-slides/slides-7-5.html`; one line in `unit7/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/7-5/`**: `sims.html` (7.1's `pbox` between its markers, byte for byte, then the lesson's `gl` module and the eight animations), `css.css`, `gen_slides.py`, `slides.html`, `budget.json`, `chem.js` (216 checks), `facts.js`, `zoomchecks.js`, `gen_scratch.py`, `scratch.html`, `scratch-check.js` (the bench, 400 assertions).
- **The blueprint**, `unit7/blueprint.html`: nine number edits (the `l75` deck line with "Honors: the van der Waals equation, in slide 18's notes.", the three objective slide cells, the C.10(B) and C.9(C) matrix rows, the package line, the unit-wide sentence, the misconception row's 0.082057 × 101.325 = 8.314), md5 `eec0a89dd6dfee2409ddaec7d7e1d9df` on the branch before the main merge.
- **Kit records**: the 7.5 registry entry (appended), `tools/slides-kit/README.md` (seven lines and two in-line additions beside 7.4's), `tools/slides-kit/docs/handoff-7-5.md` (what 7.6 reuses). No change to `parts/shared`, another lesson's parts, `build.py`, `suite.py` or any audit (`xcheck.js` included).
- **The site**: the 7.5 Slides links switched on in `unit7/index.html` (the tile) and `unit7/lesson-7-5.html` (the top bar), one segment each, clicked and checked to open the 26-slide deck; `mockups/ui2/units/7/unit.json` gains `"7.5": "slides-7-5.html"` so a site rebuild keeps it.

## Suites (final deck)
- `suite.py 7 5 --theme both --matrix` (implementer, step 02): 23 of 23 PASS in 2,583.6 s. Walk 174 states and back in each theme; zoom 687 states, min fill 61%; zoom matrix 12 of 12 per theme, 3,108 states, 0 fails; layout overlap 0 with no baseline, clipped 0; contact and zoom sheets; fonts, keys 48, readability (35-word gate), print 26 slides, render3d, extras, chem 216, timing 44.75 + 46.75, supgap, click 12 checks and 3 Predict-now (59 assertions), xcheck 113 of 113.
- `suite.py 7 5 --theme both --only walk,back,layout,chem,click,keys,xcheck,timing` (orchestrator, review 02): 11 of 11 PASS (layout overlap 0 in both themes, chem 216, click 59 assertions, xcheck 113 of 113).
- The orchestrator's one-word-line scan over every frame: 0 (19 on the 01a deck).
- Unit 7 xchecks on the branch after the last main merge (`suite.py 7 <L> --only walk,xcheck --theme light`): 7.1 127 of 127, 7.2 95 of 95, 7.3 104 of 104, 7.4 103 of 103, 7.5 113 of 113.
- `build.py --all` on the branch after the last main merge and on `main` after the merge: all 23 registered decks byte-identical to their committed files (the md5s in `status.md`).

## The teacher's decisions (through the managing session)
- Plan: no confirmation asked (the start message); the orchestrator reviewed it for fidelity itself (plan revisions 1 and 2).
- 18:02 UTC: resume after the usage limit; no send_message or send_later from then on, messages under "GATE MESSAGE" in `status.md`.
- Deck gate (19:48 UTC, deck `475f81b`, md5 `6a6b2808`): ACCEPTED, no remarks; every number on the four 01a contact sheets recomputed there. Both blueprint proposals approved (the Honors sentence; 0.082057 × 101.325 = 8.314). R1 into step 02. Step 02 and the merge released without a further gate.

## Records
`workshop/ASSIGNMENT.md`, `lessons/7-5.md`, `plan/7-5.md` (revision 2), `briefs/01-deck-7-5.md`, `briefs/01a-fix-7-5.md`, `briefs/02-final-7-5.md`, `reports/01-deck-7-5.md`, `reports/01a-fix-7-5.md`, `reports/02-final-7-5.md`, `reviews/01-deck-7-5.md`, `reviews/01a-fix-7-5.md`, `reviews/02-final-7-5.md`, `log.md`. `workshop/artifacts/` (`01-7-5`, `01a-7-5`, `02-7-5`) removed in the merge prep; kept in history at `ad3f7f1`.

## Merge record
1. `main` 0861055 (decks 7.2, 7.3, 7.4) merged into the branch at `6b2b23c`, before review 01: registry 21 entries, each once; old-slides README lines of every deck kept; 21 decks byte-identical.
2. `main` b985b35 (deck 2.2, Unit 1 pages) merged at `d8fe554`, before step 02: registry 22 entries, each once; 22 decks byte-identical.
3. Merge prep `adf2417`: `workshop/artifacts/` removed (history at `ad3f7f1`); FINAL.md; `mockups/ui2/units/7/unit.json` gains the 7.5 entry. The 7.5 Slides links were switched on at `cba474f` and clicked in Chromium: both open the 26-slide deck.
4. `main` ec33533 (deck 8.1) merged at `a4fb436`: registry 23 entries, each once (main's 22 in their order, 7.5 appended); README lines of both kept (the `gen_scratch.py` row names 8.1 and 7.5); log interleaved in time order; ASSIGNMENT, FINAL and status are 7.5's. `build.py --all`: 23 decks byte-identical; the Unit 7 xchecks as above; both Slides links clicked again.
5. `git merge --no-ff claude/workshop-unit7-7-5` into `main` at ec33533: **`aa4d14c`**, pushed. Only 7.5's files and the listed shared lines change (36 files).
6. `build.py --all` on `main` after the merge: all 23 registered decks reproduce their md5s, `git status` clean, `workshop/artifacts/` absent.

## Open after the merge
1. **Slide 4's chips (teacher, for information).** The one change from the accepted deck beyond R1: the three finger chips are each one pill again (01a's equation wrapping had drawn a pill inside each). No word changed; before and after shots in history at `ad3f7f1`, `workshop/artifacts/02-7-5/picked/`.
2. **The launch balloon** (slide 3, `up`) leaves the top of the picture and passes the 10 to 20 km labels' height on its way; kept as built (review 01a).
3. **Kit, shared checks.** The one-line-equation check, the one-word-last-line check and the nested-chip check live in 7.5's `chem.js` only. Every deck could use them: a kit task for the managing session (a shared audit change).
4. **Kit, zoomed one-word lines.** R1's check reads the frames, not the zoom audit's re-flowed clones; zoomed, slide 10's rule card still ends "… n and / T.". A rule in the zoom audit would cover every deck.
5. **Site, the slides maps.** `mockups/ui2/units/7/unit.json` named no deck before this workshop, so `build.sh 7` would switch the 7.1 to 7.4 Slides links off (they were switched on by hand); 7.5 is in the map now. `units/8/unit.json` has the same gap for 8.1. Their entries are the managing session's call.
6. **Known values kept:** the dark helium outline `--ink` on the fill at 2.13:1 (the outline is the boundary, review 01); the measured hit ratio 2.48 against 3.16 (nothing on screen states it).
7. **The md5 glob incident** (step 01, report 01 and review 01): an `md5sum unit*/slides-*.html` read the then pre-rebuild 7.2, 7.3, 7.4 and 7.6 decks to hash them; the values were deleted unused and no content was viewed. While `unit7/slides-7-6.html` is a pre-rebuild deck, hash only the registry's decks, never a glob.
8. **7.6**: sets the C.9(C) row's 7.6 entry and adds its own entries to the package line and the unit-wide sentence; `docs/handoff-7-5.md` names what it can copy.
