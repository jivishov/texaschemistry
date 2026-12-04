# Review 01a: Fixes to deck 5.5

Step: 01a · Report: `reports/01a-fixes-5-5.md` (in-session agent run of brief 01a, high effort, about 62 min; snapshot `847aa75` taken while its suites ran) · Verdict: **accepted**. Findings F1 to F5 of review 01 are fixed and verified here. The deck goes to the teacher for the review round. Two small zoom refinements and the zoomed-footer wrap go to brief 02, with the blueprint numbers and the dark theme; none of them is a RULES failure.

## Verified by the orchestrator (not from the report)
1. **Working tree.** `git status --short` over `847aa75`: `sims.html`, `zoomchecks.js`, the deck, the report and `workshop/artifacts/01a/` (8.9 MB, JPEG and text, no PNG). Only files brief 01a allows were changed; the registry is unchanged.
2. **Rebuild.** `build.py --out` for all seven decks. 5.5 rebuilds to the report's `5d2292a8c1f7d27f4590896961b37e82` (276,441 B, 179 frames). The other six keep their md5s (4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`).
3. **Text.** Every student-facing line and note was extracted again and diffed against step 01. The only changes are brief 01a's items and the two reported deviations:
   - slide 9's six frames;
   - slide 10's two cards and slide 11's unit;
   - slide 18's card and notes;
   - checkpoint 1's frames, bank and sample (the ratio dropped, the item's own fallback);
   - checkpoint 2's "2.00";
   - checkpoint 3's "empirical formula" and its notes' 8.01;
   - slide 25's colon and added sentence;
   - the cover notes' "every atom shows";
   - five shortened cues.
4. **The new slide 25 sentence.** "It uses every lesson in this unit." is the reading's own clause ("Then open the case file, which uses every lesson in this unit.").
5. **Frames.** Opened at 1600 × 900:
   - slide 9 f3 (rule card over the molecules, beside the ethanol card) and f5 (picked pair, "formula unit 1 Na⁺ : 1 Cl⁻", A marked);
   - slide 18 f5 ("1.33 × 3 = 3.99 ≈ 4" on the canvas, the card "× 3 gives 3 : 3.99, which is 3 : 4 within rounding.");
   - the contact sheet of slides 15 to 18: every footer on one line.
6. **Zoom, regenerated here.** Slide 7's "the formula with its tiles" now holds its whole label. Slide 15's carbon column on frame 7 holds its full ladder. Slide 16's "the elements" row holds the two discs. Zoomparts sheet 6 opened (slides 17 and 18): no sub-unit cuts its own content.
7. **Audits re-run here** (light theme): see the table under "Audit re-run" below.

## Findings
- **F1 to F5 of review 01: fixed.**
  - F1: slide 9's check is the lattice's first appearance, after the rule card. No earlier frame names salt's ions.
  - F2: every printed product now reproduces from its printed factors; `chem.js` asserts 7 products and the one sum.
  - F3: 461 sub-units, 3,711 own boxes, 0 cut, 0 outside the visible area after the zoom. Step 01's deck failed 232 of 473 on the same measure.
  - F4: footers on one line on all 179 frames, asserted.
  - F5: all seven repairs.
- **F7 (zoom grouping; brief 02).** The brief allowed neighbors sliced at a zoomed view's edge (209 distinct, in 77 sub-units, listed). Most are clearly fragments: half a line at the top or bottom. Two kinds read as content:
  - In a three-column ladder (slide 18's glucose I do, `C6H12O6/formula` and `/k`), a zoomed column shows the start of the next column's equation on its own line. Example: the carbon column shows "40.00 ÷ 12.011 = 6.7…", which can be read as a wrong result.
  - `Fe2O3/round`'s unit "round to 1 : 2?" leaves out its own explanation, "a different compound", which then shows sliced below it.

  Brief 02 fixes both:
  - In a ladder whose columns are not separable (a neighbor's text box shares a line with the unit's own text), the columns give way to row units, as 01a already does on five stages.
  - The struck badge and its explanation form one unit.
  - A new assertion: no sliced neighbor text box overlaps a line of the unit's own text by more than half its height.
- **F8 (zoomed footer; brief 02).** While zoomed, the runtime's longer zoom cue wraps the footer to two lines on slides 14 to 17 (report open question 1). Brief 02 shortens those slides' section labels or references in the lesson parts so the footer fits one line when zoomed as well. The section label of 15 to 17 must still say "Extension". No shared change.
- **F6 of review 01 stands.** xcheck's 13 rows are the blueprint's old 5.5 numbers; brief 02 writes the new ones.

## Deviations (report 01a)
1. Slide 25's added sentence, to meet the grade-8 gate: accepted (the reading's clause).
2. Checkpoint 3's prompt, "gives the ratio 1 C : 2.67 H", to stay within 35 words: accepted.
3. Rows instead of columns on five `pctToFormula` stages, with a new row "the elements": accepted. Brief 02 extends the rule (F7).
4. Five last-frame cues shortened to "slide N: first title word": accepted. xcheck's "slide N: title" rows still pass.
5. 36 px chips on magnetite's times row: accepted (36 px is the canvas floor).
6. `zoomchecks.js` runs `zoomparts.js` with `spawnSync`: accepted (lesson-local; the zoom audit is unchanged).

## Decisions on the open questions
1. The zoomed footer wrap: brief 02 (F8).
2. Slide 9 f3 shows the ethanol card beside the rule card: accepted. The two do not touch, the layout audit passes, and the check frame clears both.

## Audit re-run
Light theme, the orchestrator's run (337 s), identical to the report:

| Audit | Result |
|---|---|
| walk | 179 states, max empty 25% |
| keys | 48 checks |
| readability | PASS |
| extras | PASS |
| chem | 319 checks |
| timing | 43.25 / 41.5 min |
| supgap | 150 pairs |
| click | 51 assertions |
| layout | 179 frames, 26 option lists (11 stacked, 15 in a row), 0 clipped, **overlap: 0 intersections on 0 frames, no baseline**, 5,627 boxes, 44 spheres scenes, 12 of 12 animations instrumented |
| xcheck | 45 of 58; the same 13 old-blueprint rows as review 01 (F6) |

The zoom audit with the new zoomparts assertions was not re-run here. The report's numbers (1,019 zoomed states, min fill 62%; 461 sub-units, 0 cut, 0 outside) were checked against zoomparts sheet 6 and three zoomed frames regenerated here.

## Next
Commit the implementer's 01a files and this review, push, and send the deck and its sheets to the teacher for the review round. Brief 02 (final) carries:
- F6: the blueprint numbers;
- F7 and F8: zoom grouping and the zoomed footer;
- the dark theme (the black bead and CPK carbon on the dark panel);
- the zoom matrix once;
- the README line and `docs/handoff-5-5.md`;
- the full suites in both themes;
- FINAL.md;
- the teacher's remarks.
