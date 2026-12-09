# Review 01a: Fixes to deck 6.1 from review 01

Step: 01a · Report: `reports/01a-fixes-6-1.md` (in-session agent run of brief 01a, high effort) · Verdict: **accepted**.

All seven items of brief 01a are done as briefed. F1 to F5 are fixed. The answer letters now vary (the teacher's answer to Q1): the checks have A three times, B four times and C four times, and Predict now is answered B, C, A. Step 01 and fix round 01a are accepted together. Step 02 is next.

## Verified by the orchestrator (not from the report)
1. **No stray processes.** None of the agent's background work was still running at review time.
2. **Working tree.** `git status --short` matched the report exactly:
   - seven lesson parts changed (`chem.js`, `facts.js`, `gen_slides.py`, `scratch-check.js`, `sims.html`, `slides.html`, `zoomchecks.js`), plus `unit6/slides-6-1.html`;
   - new: the report and `workshop/artifacts/01a/` (8.0 MB, 85 files, no JPEG over 800 KB).
   - Every file is inside the brief's allowed list. `registry.json` is unchanged.
3. **Rebuild and md5s.** `build.py U L --out` for all eight registered decks:
   - 6.1 rebuilds to the report's `2070798295f305064033e0a58a7f184a` (307,988 B);
   - the seven others keep their md5s (4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`, 5.5 `4c00c2f2…`).
4. **Text diff against step 01.** I dumped every frame's visible DOM text (blocks, checks, check rows), the canvas `meta()` texts and the notes from both decks and diffed them. The only changes are the ones in the report's item 7 table:
   - option orders, answer lines and notes;
   - the removed canvas sentence on slide 12 f2 to f4;
   - the "Safety" tag;
   - the "hydrogen: a gas" chip;
   - slide 24's letters.
5. **Options read one by one.** All 33 options: `data-ok` marks one right option per check at the brief's letter (slides 6 to 18: B, C, C, B, A, C, B, A, C, B, A). Each `data-fb` line sits with its own option. Slide 4: Q2 is right at C, Q3 at A ("O₂ / O / 2O"). Slide 24 shows B, C, A with matching notes.
6. **Audits re-run here** (light theme), identical to the report:

   | Audit | Result |
   |---|---|
   | walk | 189 states, max empty 25% (s13f8) |
   | fonts | PASS |
   | keys | 48 checks |
   | readability | PASS |
   | chem | 289 checks |
   | timing | 44.5 / 45.0 min |
   | supgap | 185 pairs |
   | click | 11 checks, 3 Predict-now questions, 55 assertions |
   | layout | 0 overlaps, 28 visible option lists (20 stacked, 8 in one row), none 2 + 1 |
   | xcheck | 64 of 81. The same 17 rows as step 01 (diff of the sorted FAIL lines is empty) |
7. **Negative test.** `artifacts/01a/chem-on-step01-deck.txt` shows the new assertions failing on step 01's deck, each on the defect it targets. There is one exception: the icon-geometry assertion passes there too, because the squeezed O still fit the box and the size floor. The `textLength` assertion is the one that catches F3. So "every new assertion fails" overstates by one. No change is needed.
8. **No ellipsis character** in the deck.
9. **Sheets opened:**
   - contact sheets 1 to 4 and zoom sheets 1 to 3;
   - `bench/bench-changed-stages.jpg`;
   - the frames: s5f1 (the icon reads 2H₂O with a letter O), s12f1 to f6 (one copy of the sentence; "Safety"), s17f2 to f4 (the chip "hydrogen: a gas"; no H₂ on screen at f3, the prediction frame; f4's step line gives it), the eleven answer frames, s4f0 to f2 and s24f0 to f2.

## Findings
None.

## Deviations
1. The duplicate rule also counts whole text items of six words or more: accepted. Read literally, the brief's per-sentence rule would have missed F1 itself.
2. The `zoomchecks.js` slide 12 row rewritten: accepted. It asserted the removed unit, and it is a lesson part.
3. The slide 8 animation's `aria-label` changed to "2H₂O": accepted. The item's own search found it.

## Open questions, decided
1. The bench label `count/2H2O`: left as is. It names a stage id, it is bench only, and it never reaches the deck.
2. The prediction lists in `chem.js`: accepted as built. They guard against the F2 class of error. Adding guessed phrasings would only add false failures. Revisit them if a later change touches those slides.

## Next
1. Send the deck, the four contact sheets and the three zoom sheets to the teacher.
2. Any remarks from the teacher become fix brief 01b. Without remarks, step 02 is the final step:
   - the blueprint numbers, including judgment call 9's unit-wide sentences;
   - the dark theme and the zoom matrix;
   - the final suites;
   - the kit README, the handoff and `FINAL.md`;
   - the 6.1 Slides link on the Unit 6 page.
   It needs the teacher's go.
