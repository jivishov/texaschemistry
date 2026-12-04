# Review 02a: Four fixes on slides 11 to 13

Step: 02a · Report: `reports/02a-fixes-5-5.md` (in-session agent run of brief 02a, high effort, about 42 min; snapshot `1db58d0` taken while its suites ran) · Verdict: **accepted**.
- F9 to F12 of review 02 are fixed and verified here.
- The deck goes to the teacher as final, with `FINAL.md`.
- One teacher note is now out of date. It is listed under the open questions and in `FINAL.md`; no fix round is needed, and the teacher can ask for it.

## Verified by the orchestrator (not from the report)
1. **No stray processes.** None of the agent's background work was running at review time.
2. **Working tree.**
   - Since step 02 (`83ffce2`), the only changed files are the six lesson parts the brief allows, the deck, the handoff, the report and `workshop/artifacts/02a/` (9.3 MB; JPEG and text only, no PNG, nothing over 800 KB).
   - `scratch-check.js`, `zoomchecks.js`, the registry, the README and the blueprint are unchanged. No shared part, audit, `build.py` or `suite.py` changed in the workshop.
3. **Rebuild.**
   - `gen_slides.py` re-run here: `slides.html` keeps its md5 (`daf81a34…`).
   - `build.py <U> <L> --out` to the scratchpad, for all seven decks. 5.5 rebuilds to the report's `c0eb99ba0cf0ec612eb0560161c9f210`.
   - The six others are byte-identical: 4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`.
4. **Text.**
   - The tag-stripped text of the generated markup is identical to step 02: 0 changed lines.
   - All 161 frame notes are identical.
   - The markup changes are the `gapk` wrappers on slides 3, 13 and 20 to 23, and slide 13's header icon with its aria-label.
5. **Measured here with my own step 02 scripts**, on the new deck:
   - **F9:** no punctuation wraps alone under a blank. Slide 13 f8 now moves the blank and its period to the next line together.
   - **F10:** every icon text renders at 34 px or more (slide 5 at 41 px; slide 25 at 36 and 61 px). Slide 13's header holds no icon text.
   - **F11:** the label line sits 12.0 px under the blocks on all 23 frames that have one. On `CH/two` it is also 12.0 px under the "k = 6" chip.
   - **F12:** glycol's blocks read "CH₃O", and the chip "31.03 g/mol" sits under the label line, as on acetic acid's frames.
6. **Frames opened at 1600 × 900:**
   - slide 11 f3, slide 12 f1 and slide 13 f8, in light;
   - slide 13's header crops in light and dark.

   The bead icon reads as one black, two white and one red bead in both themes; the white beads keep their outline on the light card.
7. **Audits re-run here** (light theme): see the table under "Audit re-run" below.

## Findings
- **F9 to F12 of review 02: fixed.**
  - F9: 18 blanks are kept with their punctuation.
  - F10: `ic-beadmix` in slide 13's header.
  - F11: 12 px on `CH/two`.
  - F12: the blocks show the formula only, and the chip carries the mass on all 23 frames with a label line.
- **The new assertions fail on the step 02 deck and pass on this one**, logged in `artifacts/02a/logs/`:
  - F9: 1 failure (slide 13 f8);
  - F10: 42 icon texts at 21.8 px (slide 13 f2 to f8);
  - F11: 4 frames at 4.0 px;
  - F12: 3 frames.

  `chem.js` now has 352 checks (was 347). The bench still has 506, none dropped.

## Deviations (report 02a)
1. **The `gapk()` regex in `slide()`.** Accepted: it covers every blank followed by punctuation, now and in later edits.
2. **`ic-beadmix` uses its own `0 0 172 100` viewBox**, through an optional argument of `colh()`. Accepted: the beads fill the 110 × 64 px header at about 28 px each.
3. **Slide 12's caption and its zoom unit moved 8 px.** Accepted: they follow the label line, and the caption stays 12 px inside the panel.
4. **Fail-then-pass on the deck; the bench ran on the new build only.** Accepted: the brief asks for the proof on the deck.
5. **The step 02 deck was saved before the snapshot commit.** Accepted: its md5 was checked against step 02's.

## Decisions on the open questions
1. **Slide 13's frame 2 note** still reads "The empirical formula: the CH₂O tiles, 1, 2 and 1." The header now shows the beads, so the note names a picture that is gone.
   - Brief 02a forbade note changes. Not foreseeing this was the orchestrator's miss.
   - The fix is one note line, e.g. "The empirical formula: the bead mix, 1 black, 2 white, 1 red, as in CH₂O."
   - It goes to the teacher in `FINAL.md` as an offer, not a fix round. Nothing on screen is wrong.
2. **Slide 13 f8's blank now starts the second line, with its period.** Accepted: it is a fill-in line, and nothing stands alone.

## Audit re-run
Light theme, the orchestrator's run of the audits these fixes touch:

7 of 7 PASS (270 s), identical to the report:

| Audit | Result |
|---|---|
| walk | 179 states, max empty 25% (s13f8) |
| readability, extras | PASS |
| chem | 352 checks |
| timing | 43.25 / 41.5 min |
| layout | 179 frames, 26 option lists (11 stacked, 15 in a row), 0 clipped, **overlap: 0 intersections on 0 frames, no baseline**, 5,581 boxes |
| xcheck | 56 of 56 |

xcheck's parser was also dry-run on the blueprint for 5.1 to 5.5, to cover step 01's `parse5` change: every item is found.

The dark theme, the zoom audit and the sheets were not re-run here. The report's suite (23 of 23 in both themes) was checked against the dark header crop and the four measurements above.

## Next
Commit the implementer's 02a files and this review, write `FINAL.md`, set turn: teacher and push. On the teacher's word: the slide 13 note if wanted, then the merge steps in `FINAL.md`.
