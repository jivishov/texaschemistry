# Brief 01a: Deck 6.4 fix round (slide 8 counts, slide 10 one-line setup, EPA's bar, two notes, step 5)

Step: 01a · Kind: fix · Lesson: 6.4 · Effort: high · Time box: the seven items below only, about one hour; no refactoring, no other change

## Goal

**What changes:** `unit6/slides-6-4.html` is rebuilt through the kit with review 01's findings F1 to F6 fixed.

**What done means:** the light suite passes every audit except xcheck's 15 old-blueprint lines. Those are the same 15 as step 01 (the blueprint's old 6.4 numbers, step 02's work).

**What stays as built in step 01:** everything else, namely:
- stages, scenes and scales;
- wording, minutes and frames;
- answer letters, mentions and footer cues.

The one exception is slide 10. It keeps its 10 frames, but frame 7 moves from the side column to the caption band.

## Read first

1. `workshop/reviews/01-deck-6-4.md` (findings F1 to F6, and the rulings on your open questions).
2. Your report `workshop/reports/01-deck-6-4.md`.
3. Your parts in `tools/slides-kit/parts/lessons/6-4/`:
   - `gen_slides.py` line 342 (`s08-c1`), lines 380 to 400 (slide 10), lines 540 and 546 (slide 17 notes), line 569 (`STEPS5`);
   - `sims.html` around line 750 (`GS`) and line 816 (EPA's bar).

## Build

1. **Slide 8, the octane card (F1).** `s08-c1` gets the label "Methane and octane". Its text is two lines, each a block of its own:
   - "Methane: 3 molecules in, 3 out."
   - "Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out."

   The second line may break only after "in," (use a non-breaking space inside each sum, for example). No line may start with "=" or a number that belongs to the sum before it.

   The collapsed label on frames 7 and 8 reads "✓ Methane and octane". The scene itself is unchanged: every atom, no tally beside the side column, as 6.2.

   Update the frame 6 note to name both counts, and update any `chem.js` or `zoomchecks.js` line that quotes the old card text.

2. **Slide 10, frame 7 (F2).** The dimensional-analysis sentence becomes a seventh caption in `s10-row`:
   - the sentence: "Factors in one line let units cancel. This is dimensional analysis, as in Unit 5.";
   - its cue: "dimensional analysis".

   On frame 7 the panel keeps the wide room and `g1/check` (the one-line setup, as frame 6), and the new caption replaces "Only g CO₂ is left…".

   Remove `s10-c1` from the side column. On frame 8 the side column comes in holding the check alone, which stands beside the narrow room as now. The answer frame (9) is unchanged.

   The frame count stays at 10. Keep `budget.json`'s minutes. Re-check the walk's empty-area and zoom fills for slide 10.

3. **Slide 17, `gallon` `o2` and `prod` (F3).** Remove EPA's bar from these two stages (`GS['o2']` and `GS['prod']`: no `epa` key) in every room, as the side room already does.

   Update every expectation that lists EPA's bar or the `dim` flag on these stages: `facts.js`, `chem.js`, `zoomchecks.js` and `scratch-check.js`.

4. **`gallon`, EPA's bar against the axis (F4).** In every room (wide, band, side) and every stage that draws EPA's bar (`epa`, `x3`, `vsepa`, `s18/ask`), the bar's bottom edge, dashes included, ends 12 px or more above the top of the axis ticks.

   Today it is 2 px: s3f3 shows the edge at y 601 to 603 with the ticks from 606, and s18f5 the edge at 648 to 650 with the ticks from 653.

   - **Levers, in this order:** the gap between the rows, the axis position, the bar height. Fonts stay at 36 px or more, and the `x3` bracket keeps its clearance from both the fuel bar and EPA's bar.
   - **New `chem.js` check:** it reads each stage's laid-out boxes from `meta()` or `facts` and asserts the 12 px on every frame that shows EPA's bar.
   - **Negative test:** show the check failing on the step 01 build (s3 f2 to f5, s18), then passing.

5. **Slide 17 notes (F5).** Replace the two stale phrases:
   - "The full cup of slide 2: the added grapes are the oxygen." becomes "The last scale of slide 2: the added grapes are the oxygen."
   - "Recall the full cup of slide 2: the grapes added mass." becomes "Recall the last scale of slide 2: the grapes added mass."

   Then grep all of `gen_slides.py` for "full cup" and "cup recipe". "cup recipe" stays wherever it means the recipe line of slide 2.

6. **Slide 19, step 5 (F6).** In `STEPS5`, "Check the units." becomes "Check that only the wanted unit is left." It may take two lines.

   Re-check slide 19's layout, overlap and line-height (B12) on every frame where the steps card shows.

7. **Build, bench and suite.**
   - If `sims.html` changed, re-run `scratch-check.js` and the bench suite as in step 01 (walk, back, fonts, render3d, layout, zoom) and regenerate the bench sheets.
   - `python3 tools/slides-kit/build.py 6 4`
   - `python3 tools/slides-kit/suite.py 6 4 --theme light --out <scratch>/kit-out-64a` (matrix off). Every audit passes except xcheck's same 15 lines.
   - `python3 tools/slides-kit/build.py --all`: the ten other decks keep their md5s (the table in brief 01).

## Verify and artifacts

Put these under `workshop/artifacts/01a/`:
- the suite summary, and every audit's log and JSON;
- the `chem.js` output with the new check and its negative test (log lines);
- the bench logs, if the bench ran;
- full frames as JPEG, each 400 KB or less: s8 f6 to f8, s10 f6 to f8, s17 f3 and f4, s3 f3, s18 f2 and f5, and the s19 frames that show the steps card;
- new contact sheets and zoom sheets: light theme, JPEG, split so each file is 800 KB or less.

No PNGs, and no per-press folders.

## Constraints

- **Files you may change:**
  - `tools/slides-kit/parts/lessons/6-4/**`;
  - `unit6/slides-6-4.html`, by `build.py` only;
  - `workshop/reports/01a-deck-6-4-fix.md` and `workshop/artifacts/01a/**`.
- **Files you may not change:** any shared part, audit, `build.py` or `suite.py`; the registry (unless a mention or cue changes, which it should not); the blueprint, index or reading; any other deck or other lesson's parts. Do not edit `workshop/briefs/`, `reviews/`, `plan/`, `lessons/`, `status.md` or `log.md`. Do not loosen a gate.
- **In-session step:**
  - no git state changes: no add, commit, stash, checkout or reset (the orchestrator commits);
  - never open `unit6/old-slides/slides-6-4.html` or any deck in `unit6/old-slides/`;
  - do not run `playwright install`;
  - no model names in any file.
- **Scratch:** `<scratch>` is `/tmp/claude-0/s/856134918292/scratchpad/impl01a`, outside the repo. Keep `<scratch>/progress.md` current at each item.
- **If an item cannot be built as written:** build the nearest form that keeps RULES, and list it under deviations with the frame and the measurement.

## Report

Write `workshop/reports/01a-deck-6-4-fix.md` from `workshop/templates/report.md`. For each item give:
- what changed;
- the EPA bar's clearance before and after, per room and stage;
- the new check and its negative test;
- the suite table with its verdict lines;
- the deck's md5, size and line count;
- the ten other md5s;
- `git status --short`;
- deviations and open questions.

Then stop.
