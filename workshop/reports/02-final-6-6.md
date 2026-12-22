# Report 02: Final 6.6 (F1, F2, blueprint numbers, dark theme, zoom matrix, README, handoff)

Step: 02 · Lesson: 6.6 · Commit: none (in-session step: no git state change; the orchestrator commits after review)

## Done
1. **F1 and F2** (`tools/slides-kit/parts/lessons/6-6/gen_slides.py` only; rebuilt with `python3 tools/slides-kit/build.py 6 6`):
   - F1, slide 10's answer line: "A. 24.5 L/mol at 25 °C, 1 atm; 22.71 L/mol at 0 °C, 100 kPa." (was "… at 25 °C and 1 atm; 22.71 at
     0 °C and 100 kPa."); the `&nbsp;` joins kept (`nb_text`). The click feedback and notes keep the full sentence with "and".
   - F2, slide 2's footer reference: "Reading §6.6 opener" (was "Reading §6.6 opener (an everyday model)"); the card "An everyday model"
     keeps its words. `#sec` is one line (29 px, line height 29 px) on all six frames of slide 2 in both themes (frames probe).
   - `chem.js`: the answer-cut table `ANSCUT.s10` holds the new line; the molar-volume rule accepts the pair written as the reading's
     table columns write it, "25 °C, 1 atm", in the same line (deviation 1). `zoomchecks.js` names neither string.
2. **Blueprint**, the nine edits on eight lines, numbers only, LF kept: `git diff --numstat` 8 8; `diff <(git show HEAD:unit6/blueprint.html)
   unit6/blueprint.html` is byte-identical to `xcheck-ref/blueprint-scratch-diff.txt`; md5 10f67a996e6a55a5a14fed9a360421a8, 63,271 bytes,
   equal to the reference scratch copy. Diff: `artifacts/02/blueprint-diff.txt`.
3. **xcheck unchanged**: dry run 6.1 to 6.6 byte-identical to `xcheck-ref/dry-after-scratch-blueprint.txt` (`artifacts/02/xcheck-dry-61-66.txt`);
   `suite.py 6 6 --only walk,xcheck --theme light` 117 of 117 (its log byte-identical to `xcheck-ref/xcheck-66-scratch-blueprint.txt`);
   `suite.py 6 5 --only walk,xcheck --theme light` 131 of 131.
4. **Dark theme**: `suite.py 6 6 --theme dark` (matrix off) 16 of 17 pass; the one fail is xcheck, which found no `walk-light.json` in a
   dark-only out folder, as the brief expected. No dark fix was needed; no lesson part changed for item 4. Read by eye on the dark walk
   shots and the 17 dark full frames: the pump (2), the Hofmann tubes (3, 6), the 3D scenes (9, 10; H #f4f4f4 with its `--ink` outline),
   the boxes (7 to 10, 13), the map (11, 12, 15, 16, 19), the yield lab (15 to 18; the readout #7cf29a on #1d2a22), the DOM and canvas
   badges, and a picked wrong then right option (slide 6). Contrast table: `artifacts/02/contrast.txt` (below).
5. **Final suite**: `suite.py 6 6 --theme both --matrix --out <scratch>/final` (below); `chem.js` alone in dark: PASS 218 checks.
6. **Rebuild check**: the text of every frame (DOM, footer, notes, canvas `fillText`) of the new deck against the 01 deck (85216687…):
   only slide 2's footer on its 6 frames and slide 10's answer line (f8) differ (`artifacts/02/frame-text-diff.txt`). `sims.html` is
   unchanged, so the bench was not re-run.
7. **README** (`tools/slides-kit/README.md`, 9 lines in, 3 out): 6.6 in the deck list, the handoff list, the `gen_scratch.py` row, the
   docs table (a `handoff-6-6.md` row), the build example, the markers paragraph and a 6.6 xcheck dry-run example (run: exit 0).
8. **Handoff** `tools/slides-kit/docs/handoff-6-6.md` (new, the structure and length of `handoff-6-5.md`, 35.6 KB against 33.5 KB).

## Verification
Final suite, `python3 tools/slides-kit/suite.py 6 6 --theme both --matrix --out <scratch>/final` (`artifacts/02/suite-run.txt`; the zoom
and layout lines are cut here, in full in the run file and the logs):
```
== 6.6: unit6/slides-6-6.html
   out <scratch>/final/6-6, theme both, matrix on
  PASS  walk light          212.4 s  walk light: 176 states, max empty 26% (s19f7), PASS
  PASS  walk dark           213.5 s  walk dark: 176 states, max empty 26% (s19f7), PASS
  PASS  back light           89.0 s  back: 176 forward, 176 back, PASS
  PASS  back dark            89.9 s  back: 176 forward, 176 back, PASS
  PASS  fonts light          52.4 s  fonts: PASS
  PASS  keys                 39.4 s  keys: PASS 48 checks
  PASS  readability           4.5 s  readability: PASS
  PASS  print                 2.5 s  print: PASS stage hidden=true, 26 slides, 176 frame lines, 21 PDF page(s)
  PASS  render3d              2.5 s  render3d: PASS
  PASS  extras                5.7 s  extras: PASS
  PASS  chem                122.0 s  chem66 (deck): PASS 218 checks
  PASS  timing                1.4 s  timing: period 1 46.25 min, period 2 46.5 min, PASS
  PASS  supgap                4.5 s  supgap: 112 symbol+charge pairs checked, PASS
  PASS  zoom light         1039.9 s  zoom light: 866 zoomed states over 176 frames (re-flow 347, transform 519), prompt 36, r800 1, animation 70, part 449, card 84, frames 2, check 28, wcard 8, legend 1, caprow 47, caption 1, r […]
  PASS  zoom dark          1029.2 s  zoom dark: 866 zoomed states over 176 frames (re-flow 347, transform 519), prompt 36, r800 1, animation 70, part 449, card 84, frames 2, check 28, wcard 8, legend 1, caprow 47, caption 1, ru […]
  PASS  click                32.7 s  click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS
  PASS  layout light         26.4 s  layout light: 176 frames, 28 visible option lists (stacked 15, row 13), max empty 26% (s19f7), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (478 […]
  PASS  layout dark          26.1 s  layout dark: 176 frames, 28 visible option lists (stacked 15, row 13), max empty 26% (s19f7), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (4784 […]
  PASS  xcheck                1.3 s  xcheck: 117 of 117 pass
  PASS  contact light         3.4 s  contact sheets light: contact-light-1.png (102 shots, 3710 px tall), contact-light-2.png (74 shots, 2850 px tall)
  PASS  contact dark          3.5 s  contact sheets dark: contact-dark-1.png (102 shots, 3710 px tall), contact-dark-2.png (74 shots, 2850 px tall)
  PASS  zoomsheet light       3.1 s  zoom sheet light: zoomsheet-light-1.png (102 shots, 3710 px tall), zoomsheet-light-2.png (11 shots, 1000 px tall)
  PASS  zoomsheet dark        3.1 s  zoom sheet dark: zoomsheet-dark-1.png (102 shots, 3710 px tall), zoomsheet-dark-2.png (11 shots, 1000 px tall)
== 6.6: 23 of 23 pass, 0 fail, 3008.3 s
```

Zoom matrix (12 runs per theme: 1366 × 768, 1536 × 864, 1920 × 1080 and 1024 × 768, each at x1, x1.25 and x1.5):
- light: 12 of 12 runs PASS, 287 zoomed states each (3,444), 0 fails;
- dark: 12 of 12 runs PASS, 287 zoomed states each (3,444), 0 fails (`artifacts/02/zoom-matrix.txt`).
- Layout overlap, no baseline: 0 intersections on 0 frames in both themes (4,784 boxes each).

- **chem**: light (the suite) PASS 218 checks; dark (alone, `DECK=… OUT=… node parts/lessons/6-6/chem.js dark`) PASS 218 checks.
- **xcheck**: 6.6 117 of 117 in the final suite and 117 of 117 in item 3; 6.5 131 of 131; the dry run equal to the reference.
- **Contrast** (`artifacts/02/contrast.txt`, measured on the final deck, light / dark): text on the panel `--ink` 13.80 / 14.38, `--muted`
  7.02 / 8.23, `--e` 6.95 / 7.60, `--warm` 6.18 / 9.42, `--accent` 8.13 / 8.38; gram station 5.12 / 6.50, mole station 6.55 / 5.85;
  liters station, box labels and chips `--ink` on `--card2` 12.65 / 14.25, chip counts `--e` on `--card2` 6.37 / 7.53; count chip
  5.60 / 5.48, mass chip 5.12 / 6.50, molar-mass chip 5.75 / 5.77; canvas badge 6.13 / 6.30, DOM `.sbadge` 6.94 / 7.70; "6 V DC" 13.92 /
  13.46; balance digits 10.68; picked options wrong 11.55 / 13.12 (letter 5.99 / 8.14), right 11.60 / 12.19 (letter 6.17 / 9.13),
  Predict now 8.04 / 8.91. Disc symbols H 15.33, O 4.40, Cl 7.45. Marks: `--bad` strike 6.05 / 7.66 (on station fills 5.01 / 5.28 and
  4.88 / 5.34); rings 6.18 to 13.80 / 8.38 to 14.38; level edges on `--h2gas` 13.38 / 9.76, `--o2gas` 11.90 / 10.57, `--sol` 10.94 /
  10.35; outlines on `--ppt` 12.61 / 5.38, `--paper2` 12.33 / 8.13, `--balloon` 8.44 / 6.03; pump `--metal` 4.97 / 7.69; electrode on
  `--sol` 3.94 / 5.53; bar edge 7.74 / 6.83; 100% mark on the panel 13.80 / 14.38 and on the bar tint 6.88 / 5.23. Discs on the dark
  panel: H 15.16, O 3.79, Cl 7.37 (all 3:1 or more; on the light panel H 1.09 and Cl 2.24 carried by their `--ink` outlines, 13.80).
  DOM sweep: 2,007 visible text elements per theme on 176 frames, none under 4.5:1 (lowest 5.61 / 6.96). Verdict: PASS.
- **Frames** (1600 × 900 JPEG, `artifacts/02/frames/`): dark, the last frames of slides 2, 3, 6, 13 and 19; slide 7 `hcl/end` (f2);
  slide 9 `split/count` (f2) and `avo/water` (f4); slide 10 `mols` (f0) and `mol/cold` (f4); slide 12 `w2o/s3` (f4); slide 15 `ty/s3`
  (f8); slide 16 `pct/result` (f5); slide 17 `wet/why` (f4); slide 18 `torn/bars` (f3); slide 6's check with a wrong pick (C) and with
  the right pick (B). Light: slide 2 f5 (footer on one line) and slide 10 f8 (F1).
- **Sheets and logs** (`artifacts/02/`): the final contact and zoom sheets of both themes as JPEG in `sheets/` (14 files, 145 to 713 KB:
  `contact-{light,dark}-1-a/b`, `-2-a/b`, `zoomsheet-{light,dark}-1-a/b`, `-2`); `suite-run.txt`; `zoom-matrix.txt`; every audit's JSON in
  `audits/` and its log in `audits/logs/` (chem dark: `chem-dark.log`, `chem66-deck-dark.json`); the dark pre-check run
  `dark-precheck-run.txt`; the item 3 runs `xcheck-66-run.txt`, `xcheck-65-run.txt` and logs; `build-all.txt`. No PNG, no per-press folder.
- `grep -c "…" unit6/slides-6-6.html`: 0.

## Repo state
- `unit6/slides-6-6.html`: md5 7c1a9eeca3c888e57d3ca073a5368748, 416,223 bytes, 3,446 lines (01: 85216687…, 416,238 bytes).
- `unit6/blueprint.html`: md5 10f67a996e6a55a5a14fed9a360421a8, 63,271 bytes (reference: the same md5 and size).
- `build.py --all` (`artifacts/02/build-all.txt`): the twelve reference decks byte-identical to the brief's md5s:
  4.1 ebd342f1ee0e11c47157141cf3b2a59b; 4.2 c3fa219a806963f9a66c3baf643153f4; 5.1 f5bdd830591d8d23583af5409ad4dc98; 5.2 6e65af0fa5ac3dd4cd087b23cb0120f8;
  5.3 44876806ce72dfde1cc9639f00d621d2; 5.4 adb1eab7fade3e6f2f0b30fe42d89e43; 5.5 4c00c2f2362c353084281678d3145498; 6.1 be282a45170bddce53d8933fc9af9d36;
  6.2 d6bab391e43f70dd5f4ff86cb0fa5896; 6.3 5a2509cce625d89cd171bbe7ccbf23be; 6.4 6304c51deec914c3d57f4e020f518264; 6.5 2b86fe65751b120c8b1b521bdfc587e0.
  6.6: 7c1a9eeca3c888e57d3ca073a5368748.
- `git status --short`:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/6-6/chem.js
 M tools/slides-kit/parts/lessons/6-6/gen_slides.py
 M tools/slides-kit/parts/lessons/6-6/slides.html
 M unit6/blueprint.html
 M unit6/slides-6-6.html
?? tools/slides-kit/docs/handoff-6-6.md
?? workshop/artifacts/02/audits/
?? workshop/artifacts/02/blueprint-diff.txt
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/dark-precheck-run.txt
?? workshop/artifacts/02/frame-text-diff.txt
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-run.txt
?? workshop/artifacts/02/xcheck-65-run.txt
?? workshop/artifacts/02/xcheck-65.log
?? workshop/artifacts/02/xcheck-66-run.txt
?? workshop/artifacts/02/xcheck-66.log
?? workshop/artifacts/02/xcheck-dry-61-66.txt
?? workshop/artifacts/02/zoom-matrix.txt
?? workshop/reports/02-final-6-6.md
```

## Deviations
1. **`chem.js`'s molar-volume rule, not only its string.** F1 writes the conditions as "25 °C, 1 atm" and "0 °C, 100 kPa"; the rule
   looked for "25 °C and 1 atm" in the line, so chem failed 1 of 218 on s10 f8. The rule now also accepts the comma form in the same
   line (the reading's table writes temperature and pressure as two columns). Every molar volume still needs its own conditions in its
   line, card or picture: 102 found, as in step 01. The brief allowed updating assertions of either string; this one is a rule edit, in
   a lesson part, and does not loosen what is required.

## Open questions
1. **Dimmed options.** On answer frames the other options are at opacity 0.4 (the shared rule in `parts/shared/01-head.html`), and in
   Predict now after a click (`css-66`, copied from `css-65`): their text reads 2.41:1 light and 3.30:1 dark. It is the intended
   de-emphasis and the same in every deck; changing it is a shared-part decision, outside this step. Not acted on.
