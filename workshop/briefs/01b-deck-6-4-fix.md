# Brief 01b: Deck 6.4, slide 19 step 5 (the teacher's wording)

Step: 01b · Kind: fix · Lesson: 6.4 · Effort: high · Time box: this one item only; no other change

## Goal

`unit6/slides-6-4.html` is rebuilt through the kit with step 5 of slide 19's steps card reading "Check the unit left." (the teacher's choice, 2026-12-16, replacing "Only wanted unit left?").

Everything else stays exactly as built in 01a.

When done, the light suite passes every audit except xcheck's same 15 old-blueprint lines.

## Read first

- `workshop/reviews/01a-deck-6-4-fix.md`, deviation 1.
- Your report `workshop/reports/01a-deck-6-4-fix.md`.
- In `tools/slides-kit/parts/lessons/6-4/`:
  - `gen_slides.py` line 573 (`STEPS5`) and its comment above;
  - `chem.js` lines 292 and 293.

## Build

1. In `STEPS5`, the fifth step becomes "Check the unit left.". Update the comment above it to say this is the teacher's wording.
2. Update `chem.js` lines 292 and 293 (the slide 19 steps check) to expect the new text.
3. Grep the lesson parts for "Only wanted unit left" and leave none.
4. Rebuild and run the suites:
   - `python3 tools/slides-kit/build.py 6 4`
   - `python3 tools/slides-kit/suite.py 6 4 --theme light --out <scratch>/kit-out-64b` (matrix off). Every audit passes except xcheck's same 15 lines.
   - `python3 tools/slides-kit/build.py --all`: the ten other decks keep their md5s (the table in brief 01).
5. `sims.html` does not change, so the bench does not run.

## Verify and artifacts

Put these under `workshop/artifacts/01b/`:
- the suite summary, and every audit's log and JSON;
- full frames s19 f0 and f1 as JPEG, each 400 KB or less;
- new contact sheets and zoom sheets: light theme, JPEG, split so each file is 800 KB or less.

No PNGs.

## Constraints

- **Files you may change:**
  - `tools/slides-kit/parts/lessons/6-4/gen_slides.py`, `slides.html` (generated) and `chem.js`;
  - `unit6/slides-6-4.html`, by `build.py` only;
  - `workshop/reports/01b-deck-6-4-fix.md` and `workshop/artifacts/01b/**`.
- **Nothing else changes.** Do not loosen a gate.
- **In-session step:**
  - no git state changes at all;
  - never open any deck in `unit6/old-slides/`;
  - do not run `playwright install`;
  - no model names in any file.
- **Scratch:** `<scratch>` is `/tmp/claude-0/s/856134918292/scratchpad/impl01b`; keep `progress.md` there.

## Report

Write `workshop/reports/01b-deck-6-4-fix.md` from `workshop/templates/report.md`. It must give:
- the change;
- the suite table;
- the deck's md5, size and line count;
- the ten other md5s;
- `git status --short`;
- any deviation.

Then stop.
