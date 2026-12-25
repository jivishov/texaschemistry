# Review 02: final step for deck 8.4

**Verdict: accepted. No fix brief.**

Report: `workshop/reports/02-final-8-4.md` (final commit 8d68924d). Deck md5 `87f9c922c64fdba694476e9df2d37bc7`, 319,108 bytes.

## Checked
- **Scope.** `git diff --name-only 9ab59ba5 8d68924d` outside `workshop/artifacts/02/` lists only allowed files:
  - `README.md` and `docs/handoff-8-4.md` in `tools/slides-kit/`;
  - `gen_slides.py`, `sims.html` and `slides.html` in 8.4's parts;
  - `unit8/blueprint.html` and `unit8/slides-8-4.html`;
  - the report.
  - None of these changed: `parts/shared`, the audits, `build.py`, `suite.py`, the registry, other lessons' parts, the pages, `unit.json`.
- **Blueprint.** The diff holds exactly edits a to f:
  - the Teach line, now naming 8.1, 8.2, 8.3 and 8.4;
  - the `l84` Slides header and its four cells (6 to 10 / 11, 12 / 15, 16 / 17, 18);
  - the deck line in the brief's words;
  - the matrix cell "Deck 8.4, slides 6 to 12, 15 to 18" on the rate of dissolution row;
  - the note under the matrix.
  - The 8.2 and 8.3 cells on the rows next to it are kept, and the line endings are still LF.
- **Final suite.** `final-suite.log`: 23 of 23, 0 fail, with `--theme both --matrix --strict-gaps --small-screens-warn`.
  - Each theme has 12 PASS matrix lines.
  - The final zoom logs have no FAIL and no WARN line.
  - Walk: 190 of 190 frames at rest in both themes. Layout: 0 overlaps.
  - xcheck: 117 of 117.
- **Screen rule.** The matrix has no phone cell, and the tablet cells (1024 × 768) pass. Nothing is waived.
- **Fixes at laptop and projector size.** There are three, all in 8.4's parts:
  1. Slide 12's Units equation uses `eqline` (gap B: 20 px out at 1920 × 1080 when zoomed).
  2. The light chip grounds, through `chipBg`: `--area` 4.14 to 4.58, `--temp` 4.39 to 4.52.
  3. Slide 2's sun rays: 2.39 to 3.26 in light.
  - The dark colors are unchanged.
  - Frame text equals the accepted deck's in all 190 frames; only s12f6 differs, and only in whitespace.
- **By eye.** Light frames 11.4 and 17.4 at 1920 × 1080: the chips still read as chips (dark outline, tinted words on a near-white ground). The 2 × 2 × 2 cut and the fair-test beakers are unchanged. Dark contact sheet 1, all 93 frames: no defect.
- **Rebuilds.** `build-all.txt`: 27 decks, 0 mismatches. The 24 reference md5s, 8.2 `7e523e22…` and 8.3 `27d7f5a5…` hold.
- **xcheck for the other Unit 8 decks, on the edited blueprint.** 8.1 107/107, 8.2 111/111, 8.3 106/106. Their dry-run blocks before and after are byte-identical.
- **README.** The seven additions and one change sit at the brief's places. The new dry-run example finds every item.
- **Handoff.** It has:
  - the state line;
  - contrast for both themes;
  - "The rate model and its tEnds";
  - "Blueprint lines this lesson added";
  - "What 8.5 and 8.6 copy";
  - the two old ice phrases corrected (no "inside the liquid" left);
  - layout lessons 16 to 18;
  - "For the kit's owner", covering the gap, the deck-local guard and the suggested fix.

## Kept as minor
- **Item 5 was tried and taken back.** Slide 19's row 3 answer at its sentence break overflowed the table by 3 px on 19.11 to 19.14. The accepted one-line answer stays.
- **Period 2 runs 46.75 min** (plan 46.25), as reported at step 01 and accepted at the gate.
- **Open questions for later decks, not for this merge:**
  - the white O on the Unit 8 oxygen red `#e3332a` is 4.40 : 1. It is large bold text and passes 3 : 1. It is the unit-wide element color, shared with 8.1 to 8.3;
  - the iced tea's cubes look dark-filled in the dark theme. They pass contrast.

## Next
Merge prep:
- the Slides links (6c89cd2a, opened in Chromium);
- artifacts removed;
- FINAL.md.

Then main is merged in again if it moved, every deck is rebuilt, and the branch is merged into main with `--no-ff`, as the managing session asked.
