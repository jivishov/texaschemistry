# Review 01d: One bench line on slide 12, clean guide lines on slide 2, padded group outlines on slide 10

Step: 01d · Report: `reports/01d-bench-line-and-guides.md` (in-session agent, one run, started fresh from 4101ef1 by a new orchestrator session after the previous one stopped at the account's spend limit) · Verdict: **accepted**. F2 to F4 of review 01c are fixed, the inside-the-borders check still passes everywhere, and no wording changed. Two items go to step 02: the stale "20 cm ruler" texts in `gen_slides.py` and the slide 11 note from review 01a.

## Verified by the orchestrator (not from the report)
1. `git status --short`: `facts.js` and `sims.html` under `parts/lessons/5-2/`, `unit5/slides-5-2.html`, `workshop/log.md`, `workshop/status.md`, and the new `workshop/artifacts/01d/` and report. No shared part, audit, `build.py`, `suite.py`, `registry.json`, `gen_slides.py`, `css.css`, `zoomchecks.js` or blueprint change. No browser process left running.
2. `build.py --out` run here for all four decks:
   - 5.2 is `5870cca625b9fa18358047d4f7993a1f` (269,252 B), as reported, and equal to the repo file.
   - 4.1 `ebd342f1…`, 4.2 `c3fa219a…` and 5.1 `f5bdd830…` are byte-identical.
3. Re-run here with `suite.py 5 2 --theme light --only chem,layout,readability,walk`: 4 of 4 PASS.
   - chem: 318 checks.
   - walk: 181 states, max empty 21%.
   - layout: 0 intersections on 0 frames, no baseline, 13 of 13 canvas animations instrumented.
   - readability: PASS.
4. Artifacts: 6.2 MB, JPEG only, none over 800 KB, no PNG or PDF.
5. The diff read in full:
   - **Captions:** the caption strings are unchanged. `cap()` only records their boxes for the guide-line clearance.
   - **New facts:** the bench line, the scale bar and the guide lines each get one. The outline padding gets one on `NH4SO4/group` and `CaOH2/formula`.
   - **Scale bar fact:** it measures the bar against the copper cube's own px per cm, so it cannot pass on a bar drawn at the wrong scale.
6. Crops opened: slide 12, frames 4 and 7; slide 2, frame 4; slide 10, frames 1 and 7.
7. Slide 12's scale was checked by hand on the frame 7 crop. The 340 px bar gives 34 px per cm. The cube faces measure 65 px for copper (1.92 cm), 73 px for aluminum (2.15 cm), 102 px for sodium chloride (3.00 cm) and 204 px for sucrose (5.99 cm), each at the 1600 px canvas.

## Findings
- **F1 (fixed): slide 12.**
  - All five samples stand on one bench line, with the five names in one row under it. Their tops can now be compared by eye.
  - The 10 cm scale bar sits above copper and aluminum, under the chip rows, with "0", "5", "10 cm" and "drawn at true relative size".
  - The chips and the `size` and `sugar` lines are where 01c put them.
- **F2 (fixed): slide 2, frame 4.** Each dashed line runs from the empty top-row place of its pile to its lifted fruit. Neither crosses a fruit, the caption or a "12" chip.
  - **Deviation 2 (accepted):** the lifted orange is now the top row's left one, because from the right one no straight line misses the other top orange. Where the lifted fruits end up is unchanged.
- **F3 (fixed): slide 10.** The outlines sit 10.5 px from their spheres (was 8.5), and the badges stay outside them.
  - **Deviation 1 (accepted):** with the padding, the old layout (two NH₄⁺ above one SO₄²⁻) leaves the outline strokes touching, which RULES §3 forbids. The two NH₄⁺ now stand in a column on the left with SO₄²⁻ on the right. The atoms, badges, scale and view are unchanged.
  - **Teacher's call (open question 1):** the column arrangement leaves the panel's lower right lighter, within the one-third emptiness gate. The teacher sees it in this round's slides.
- **F4 (step 02): stale wording, open question 2.** `gen_slides.py` still says "20 cm ruler" in three places on slide 12:
  - the screen-reader label (line 326);
  - the slide note (line 341);
  - the `bench` frame note (line 342).
  The drawing now shows a 10 cm scale bar. Step 02 changes these to "a 10 cm scale bar". The zoom unit's name "the ruler" can stay, since `zoomchecks.js` names it and students never see it.
- **F5 (no change): open question 3.** On the `sugar` stage the lit sucrose cube sits 4.5 px under the chip row. It is unchanged from 01c, and there is no overlap.

## Next
The slides changed in 01c and 01d (2, 9, 10, 11, 12, 17, 18, 19) go to the teacher with the contact sheets and zoom sheet in `artifacts/01d/deck/sheets/`. Turn to the teacher. When the teacher has no more remarks, brief 02 (final) covers:
- F4;
- the slide 11 speaker note from review 01a;
- the blueprint's 5.2 numbers;
- both themes with the zoom matrix;
- README and docs handoff;
- FINAL.md.
