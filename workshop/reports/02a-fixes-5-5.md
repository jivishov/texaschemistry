# Report 02a: Four fixes on slides 11 to 13, then the final suites again

Step: 02a · Lesson: 5.5 · Commit: none by the implementer. This is an in-session agent run. The orchestrator took a work-in-progress snapshot, `1db58d0`, while the suites ran. The final files are in the working tree over that snapshot.

## Done

Files changed, all allowed by the brief:
- in `tools/slides-kit/parts/lessons/5-5/`: `gen_slides.py`, `slides.html` (generated), `sims.html`, `css.css`, `facts.js` and `chem.js`;
- `unit5/slides-5-5.html`, built only with `build.py`;
- `tools/slides-kit/docs/handoff-5-5.md`;
- this report and `workshop/artifacts/02a/`.

Not changed:
- `scratch-check.js` needed no edit. It calls `facts.js` `barModel()`, so the new F11 and F12 rules run on every bench stage. No test there expected the old block text.
- `zoomchecks.js` was left alone: none of its rows names the old block text.
- No shared part, audit, `build.py`, `suite.py`, `registry.json`, README, blueprint or other deck changed.

**Item 1, F9: a blank keeps its punctuation (done).**
- New `gapkeep()` in `gen_slides.py`. Inside `slide()`, after `nb_html()`, it wraps every `<span class="gap"></span>` that is followed by `.` `,` `;` `:` `?` `!` or `)` together with that mark: `<span class="gapk"><span class="gap"></span>.</span>`.
- `css.css` adds `.gapk{white-space:nowrap}`.
- 18 blanks are wrapped, on slides 3, 13, 20, 21, 22 and 23. No word changed.
- Slide 13 f8 now moves the blank and its period to the next line together (`artifacts/02a/frames/s13f8-*.jpg`).
- Assertion in `chem.js` (section 12d). The check runs at 1600 × 900 with reduced motion. On every frame, for each visible blank followed by punctuation, the top of the mark's first character must lie above the blank's bottom. It reports 22 blank-and-frame pairs over 18 distinct blanks.

**Item 2, F10: a text-free icon in slide 13's header (done).**
- New symbol `ic-beadmix`, viewBox `0 0 172 100`. It draws four beads of radius 22 in a zigzag row: black, white, white, red.
- The fills are new classes in `css.css`: `.f-beadc`, `.f-beadh` and `.f-beado` (`var(--bead-c)`, `--bead-h`, `--bead-o`). The beads are outlined by `k-ink` at stroke 4. The icon has no text.
- `colh()` takes an optional viewBox. Slide 13's header SVG uses `0 0 172 100`, so the icon fills the 110 × 64 px box at scale 0.64, with beads about 28 px across.
- aria-label: "Icon: one black, two white and one red bead, a 1 : 2 : 1 mix".
- `ic-empirical` is unchanged and stays on slides 5 and 25 only.
- Assertion in `chem.js` (section 12c), widened to the whole deck:
  - Every frame, at 1600 × 900 with reduced motion.
  - Every visible `<use>` of an `ic-*` symbol: its box is non-empty and it and all its ancestors are shown.
  - Each `<text>` is measured as its font size times the icon's scale. The scale is the SVG viewBox fitted into its box, times the symbol viewBox fitted into the use box.
  - Result: 56 icon uses on 19 frames, 22 placed icons on 5 slides, 29 texts measured.
- The brief 02 icon check is kept and extended to `ic-beadmix`: its aria-label, and `ic-empirical` only on slides 5 and 25.
- One more check asserts the four bead fills against the tokens, the `--ink` stroke and no text.

**Item 3, F11: slide 12's label line 12 px clear (done).**
- On `CH/two`, the label line's centre moved from `R.y0+410` to `R.y0+418`. Its 36 px box now starts at `R.y0+400`.
- That is 12.0 px under benzene's blocks and 12.0 px under its "k = 6" chip, which ends at the blocks' bottom.
- The chip "13.02 g/mol" follows at `ey+52`, as before. The caption moved from `R.y0+556`/`604` to `R.y0+564`/`612`.
- The `CH/two` zoom units "empirical formula mass" and "the caption" moved down 8 px with their contents.
- Panel margin: 12 px or more on every frame (chem.js section 1 and the bench).
- Assertion in `facts.js` `barModel()`, on every frame with a label line:
  - its top, from the layout instrument's label box, lies 12 px (±1) under the lowest block;
  - it lies 12 px or more under every k chip whose horizontal span it shares.
- `chem.js` adds a summary line over all bar model frames.

**Item 4, F12: the blocks hold only the formula (done).**
- `blocks()` lost its `mass` argument. It writes only the empirical formula, e.g. "CH₃O", or nothing if the block is too narrow.
- A new `massRow()` draws the label line and the chip "E g/mol" under it on every stage with a label line, glycol and `CH/two` included.
- Slide 11 f3 to f5 now match slide 10's acetic acid: "CH₃O" in each block, then the chip "31.03 g/mol" under the label line, inside the unit "the bar and the blocks" (`frames/s11f3-*.jpg`, `s11f3z2-*.jpg`).
- `meta()`: the block records lose the `inside` flag. `barModel` gains `echips`, the mass chips as drawn.
- `last.chips` gets "E g/mol" only where the chip is drawn. That is now every stage with a label line, so meta no longer lists a chip it did not draw.
- Assertion in `barModel()`:
  - no block text contains "g/mol";
  - every label line has the chip text "E g/mol" directly under it, recorded by the layout instrument: its top 0 to 40 px under the line's bottom, within the line's span;
  - where `meta()` has `echips`, it records the chip too.

  E is the stage's empirical formula mass, recomputed from the formula. `chem.js` adds a summary line. No assertion was dropped: chem 347 → 352 (the icon check was rewritten, and 5 lines were added); bench 506 → 506.

**Item 5, handoff (done).** `tools/slides-kit/docs/handoff-5-5.md`, the bar model paragraph only:
- A block holds only the empirical formula, never its mass; the mass is always the chip "E g/mol" under the label line.
- The line sits 12 px under the blocks on every stage, `CH/two` included.
- The icon list adds `ic-beadmix` on slide 13's header, with `ic-empirical` kept on slides 5 and 25, and every icon's text at 34 px or more on every frame.
- 6 lines added, 3 removed; nothing else changed.

**Item 6, report:** this file.

**Text unchanged.** The tag-stripped text of `slides.html` (symbols removed) is identical between the step 02 parts and the new ones. The only attribute change is slide 13's aria-label, "Icon: the CH2O tiles" → the new one (`artifacts/02a/logs/slide-text-diff.txt`). Notes, cues, timing and frame counts are unchanged.

## Verification

**New assertions, fail then pass** (the final `chem.js` on both decks):
- Fail run: `logs/new-assertions-on-step02-deck.log`, on the step 02 deck. It was saved with `git show HEAD:unit5/slides-5-5.html` before the orchestrator's snapshot; md5 `5c8b55927b54468ff28aafa9c5d2f88a`.
- Pass run: `logs/new-assertions-on-02a-deck.log`, the suite's chem log.

| Assertion | Step 02 deck | 02a deck |
|---|---|---|
| F9: blank keeps its punctuation (22 blank-frame pairs, 18 distinct blanks) | FAIL, 1: slide 13 f8, "." top 595 px, blank bottom 586 px | PASS, 0 |
| F10: icon text 34 px or more (56 uses, 19 frames, whole deck) | FAIL, 42 texts under 34 px: slide 13 f2 to f8, `ic-empirical` "C H O 1 2 1" at 21.8 px | PASS, 0; smallest 36 px (slide 25 ladder, crucible) |
| F10: the new icons and aria-labels (`ic-beadmix` on slide 13, `ic-empirical` on 5 and 25 only) | FAIL | PASS |
| F10: `ic-beadmix` fills, `--ink` outline, no text | FAIL (not drawn) | PASS |
| F11: label line 12 ±1 px under the blocks, 12 px or more under a k chip (23 frames) | FAIL, 4 frames: slide 12 f1 to f4, 4.0 px under the blocks and under "k = 6" | PASS, 0: 12 px on all 23 frames, 12 px under 8 k chips |
| F12: no "g/mol" in a block; the chip under every label line (25 frames, 80 block texts, 23 label lines) | FAIL, 3 frames: slide 11 f3 to f5, "CH₃O  ·  31.03 g/mol" in both blocks and no chip | PASS, 0: 23 chips |
| `barModel` per frame (F11 and F12 inside it) | FAIL, 7 frames (slide 11 f3 to f5, slide 12 f1 to f4) | PASS, 25 frames |

Totals: step 02 deck "chem55 (deck): FAIL (13) 352 checks"; 02a deck "chem55 (deck): PASS 352 checks".

**Bench:** `build.py 5 5 --scratch` to the scratchpad, then `scratch-check.js`: "scratch-check 5.5: PASS 506 assertions" (`logs/bench-scratch-check.log`). It has the same 506 as step 02, none dropped; F11 and F12 run inside each stage's `barModel` assertion.

**Deck:** `suite.py 5 5 --theme both`, no matrix (`artifacts/02a/suite-run.txt`, logs in `artifacts/02a/logs/`). Summary: **"== 5.5: 23 of 23 pass, 0 fail, 1992.3 s"**.

| Audit | Verdict line |
|---|---|
| walk light / dark | 179 states, max empty 25% (s13f8), PASS (both) |
| back light / dark | 179 forward, 179 back, PASS (both) |
| fonts light | fonts: PASS |
| keys | PASS 48 checks |
| readability, print, render3d, extras | PASS; print: 25 slides, 179 frame lines, 14 PDF pages |
| chem | chem55 (deck): PASS 352 checks |
| timing | period 1 43.25 min, period 2 41.5 min, PASS |
| supgap | 150 symbol+charge pairs checked, PASS |
| zoom light / dark | 979 zoomed states over 179 frames (re-flow 422, transform 557), min fill 62%, Back tests 25, PASS (both). Every `zoomchecks.js` row passes in both themes, 25 of 25 rows, the same rows as step 02. zoomparts: (a) 421 sub-units, 3,622 painter boxes, 0 cut; (b) 0 outside, sliced neighbours 916 boxes, 186 distinct; (c) 434 sliced text boxes, 0 sharing a line; (d) 979 zoomed states, 0 footers on two lines |
| click | 10 graded checks, 3 Predict-now questions, 51 assertions, PASS |
| layout light / dark | 179 frames, 26 option lists (stacked 11, row 15), clipped or ellipsized 0, **overlap: 0 intersections on 0 frames, no baseline**, 5,581 boxes (2,331 DOM, 1,822 canvas labels, 1,428 canvas shapes), 12 of 12 animations instrumented, PASS (both) |
| xcheck | 56 of 56 pass |
| contact light / dark | contact-*-1 (99 shots), contact-*-2 (80 shots) |
| zoomsheet light / dark | zoomsheet-*-1 (99 shots) |

Small count changes against step 02, all from F12's glycol chip on slide 11 f3 to f5, which adds a chip rectangle and its text on three frames:
- canvas labels 1,819 → 1,822 and shapes 1,425 → 1,428;
- painter boxes 3,616 → 3,622;
- sliced neighbours 941/188 → 916/186 and zoomparts (c) 462 → 434, because the ladder/glycol neighbourhoods change slightly.

**Artifacts** (`workshop/artifacts/02a/`, 9.3 MB, JPEG and text only, no PNG, the largest file 767 KB):
- `sheets/`: the contact and zoom sheets of both themes. Each PNG is converted to JPEG and split into halves `-a` and `-b`.
- `logs/`: every audit log of the final run in both themes (plus `zoomparts-light.log` and `zoomparts-dark.log`), `bench-scratch-check.log`, the two fail-then-pass logs and `slide-text-diff.txt`.
- `frames/`, 1600 × 900, light and dark:
  - `s11f3`, `s12f1`, `s13f8`;
  - `s10f3`, unchanged in look: acetic acid's blocks "CH₂O" and the chip "30.03 g/mol";
  - `s11f3z2`: slide 11 f3 zoomed on "the bar and the blocks", unit 2 of 6.
- `suite-run.txt`.

## Repo state

- `unit5/slides-5-5.html`: md5 `c0eb99ba0cf0ec612eb0560161c9f210`, 284,479 bytes, 2,614 lines. Step 02 was `5c8b55927b54468ff28aafa9c5d2f88a`, 282,870 bytes.
- `build.py --all`: the six other decks are byte-identical:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`

  5.5 rebuilds to the same `c0eb99ba…`.
- `git status --short`, over the orchestrator's snapshot `1db58d0`. That snapshot already holds the lesson parts, the deck, the handoff, the frames and four logs; the files below are what changed or were added after it:
```
 M workshop/artifacts/02a/logs/new-assertions-on-02a-deck.log
?? workshop/artifacts/02a/logs/back-dark.log
?? workshop/artifacts/02a/logs/back-light.log
?? workshop/artifacts/02a/logs/chem.log
?? workshop/artifacts/02a/logs/click.log
?? workshop/artifacts/02a/logs/contact-dark.log
?? workshop/artifacts/02a/logs/contact-light.log
?? workshop/artifacts/02a/logs/extras.log
?? workshop/artifacts/02a/logs/fonts-light.log
?? workshop/artifacts/02a/logs/keys.log
?? workshop/artifacts/02a/logs/layout-dark.log
?? workshop/artifacts/02a/logs/layout-light.log
?? workshop/artifacts/02a/logs/print.log
?? workshop/artifacts/02a/logs/readability.log
?? workshop/artifacts/02a/logs/render3d.log
?? workshop/artifacts/02a/logs/supgap.log
?? workshop/artifacts/02a/logs/timing.log
?? workshop/artifacts/02a/logs/walk-dark.log
?? workshop/artifacts/02a/logs/walk-light.log
?? workshop/artifacts/02a/logs/xcheck.log
?? workshop/artifacts/02a/logs/zoom-dark.log
?? workshop/artifacts/02a/logs/zoom-light.log
?? workshop/artifacts/02a/logs/zoomparts-dark.log
?? workshop/artifacts/02a/logs/zoomparts-light.log
?? workshop/artifacts/02a/logs/zoomsheet-dark.log
?? workshop/artifacts/02a/logs/zoomsheet-light.log
?? workshop/artifacts/02a/sheets/
?? workshop/artifacts/02a/suite-run.txt
?? workshop/reports/02a-fixes-5-5.md
```
- Against `a49ecd1`, the base of this step, the changed tracked files are:
  - the six lesson parts listed under Done;
  - `unit5/slides-5-5.html`;
  - `tools/slides-kit/docs/handoff-5-5.md`.
- No background process is left running.

## Deviations

1. **The `gapk` wrapper is applied in `slide()` by a regular expression** on the built body (`gapkeep()`), not by hand at each blank. Every blank followed by punctuation is covered, as the rule asks, and future blanks will be too.
2. **`ic-beadmix` uses its own viewBox, `0 0 172 100`.** Slide 13's header SVG passes the same viewBox through `colh()`'s new optional argument, so the beads fill the 110 × 64 px header. A 100 × 100 viewBox would leave them about 18 px across.
3. **The `CH/two` caption also moved 8 px** (`R.y0+556`/`604` → `564`/`612`), with its zoom unit, as the brief's "reflow what follows" allows. The chip "13.02 g/mol" keeps its 52 px offset under the label line.
4. **The fail-then-pass proof is for the deck** (`chem.js` on both decks), as the brief asks. The bench was run only on the new scratch build (506 PASS).
5. **The step 02 deck was saved before the orchestrator's snapshot `1db58d0`**, when `HEAD` was `a49ecd1`. Its md5 is checked (`5c8b5592…`). `git show HEAD:unit5/slides-5-5.html` now returns the 02a deck.

## Open questions

1. **Slide 13's note for frame 2** still reads "The empirical formula: the CH₂O tiles, 1, 2 and 1." The header now shows the beads, not the tiles. The brief forbids note changes, so it is unchanged. A possible wording for a later step: "The empirical formula: one black, two white, one red bead, the 1 : 2 : 1 mix."
2. **Slide 13 f8:** the blank and its period now wrap together onto their own line, after "because". That is what F9 asks: no lone period. But the blank still sits alone on the second line, and the walk's emptiness on that frame is unchanged at 25%.
