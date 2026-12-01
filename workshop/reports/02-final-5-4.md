# Report 02: final step for deck 5.4 (blueprint numbers, both themes, zoom matrix, README, handoff)

Step: 02 (last) · Lesson: 5.4 · Commit: none (in-session implementer; no git state changed; the orchestrator commits)

## Done
0. **Review 01a's two text items** (lesson parts only, then `build.py 5 4`):
   - G1, slide 13 `ore`: the in-animation caption ("Real ore has rock in it too: less iron than the pure mineral.") is gone; the veined ore rock and its "illustration" badge stay, now centred in the third column (the space the three caption lines took is free), and the caption line below the animation stays: "Real ore has rock in it too. It holds less iron than the pure mineral." The `real ore` zoom unit follows the rock and badge.
   - G2, slide 25 evidence starter: "So 1 kg gives ____ and ____ of iron." → "So 1 kg holds ____ and ____ of iron."
   - `chem.js` (192 checks, was 191): slide 13 `ore` draws no caption in the animation; slide 25's starter reads "So 1 kg holds … of iron." with no "gives". `scratch-check.js` (389): `ironOres` `ore` draws no caption. Deck after item 0: md5 adb1eab7fade3e6f2f0b30fe42d89e43, 272,338 bytes, 2,554 lines.
1. **Blueprint numbers** (`unit5/blueprint.html`, four places, numbers only, nothing in `l52`):
   - `l54` objectives table, Slides cells: 5.4.1 "5 to 7" → "6 to 8"; 5.4.2 "8 to 10" → "9 to 13"; 5.4.3 "11 to 14" → "16 to 19".
   - `l54` card "Slides and missions (`percent`)", first item: "Deck: 21 slides, with the Honors hydrate at 14. Checkpoints 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21." → "Deck: 27 slides, with the Honors hydrate at 16. Checkpoints 21 to 24, predictions revisited 25, CER exit ticket 25, self-rating 26." (the four mission items and the item-bank line unchanged).
   - `matrix`, row C.8(C): "Deck 5.4, slides 5 to 14" → "Deck 5.4, slides 6 to 13, 16 to 19" (other cells unchanged).
   - `git diff --stat unit5/blueprint.html`: `1 file changed, 5 insertions(+), 5 deletions(-)` (the three objective cells are on three table rows; deviation 1). New md5 aac7d72ce0b18346d9c154b2b5834a75 (57,954 bytes; was 5975fb9cdfa6f57cef0cdb26a5f623be). The diff is `artifacts/02/blueprint-diff.txt`.
2. **xcheck**: `suite.py 5 4 --only walk,xcheck` (xcheck reads `walk-light.json`): `xcheck: 70 of 70 pass` (the total grew from 66: the objective cells and the matrix row now list 12 slides, not 10). Dry run (`artifacts/02/xcheck-dry.txt`): deck 27, checkpoints 21 to 24, predictions 25, exit 25, rating 26; objectives 5.4.1 "6 to 8", 5.4.2 "9 to 13", 5.4.3 "16 to 19"; matrix C.8(C) "6 to 13, 16 to 19", equal to the union of the three objectives.
3. **Dark theme first**: `suite.py 5 4 --theme dark`: `== 5.4: 17 of 17 pass, 0 fail, 812.6 s` (walk, back, fonts dark; layout dark 0 overlaps; zoom dark min fill 64%; xcheck 70 of 70). Nothing failed, so no part changed for the dark theme. By eye on the dark shots (slides 2, 5, 7, 8, 9, 10, 12, 13, 16, 18, 20): the particle violet `#cc99ff` (`css-54`, copied from `css-51`) on "Share of the balls", the legend, "Percent of atoms" and the ratio chip; the element colors on the dark panel; the label ink on each segment (dark on Ca and Cu, white on C, O, Na, Fe); the "lab compound" chip and the porcelain dish with its black powder; the crucible, tripod, tongs and UV badge; all read clearly. Dark ratios in `artifacts/02/contrast-dark.txt` (the rows of `artifacts/01/contrast.txt`, plus rows marked `[02]`: every element color on the dark panel, the "lab compound" chip, the porcelain, the ink, the powder on the dish).
4. **Final suite**: below.
5. **README** (`tools/slides-kit/README.md`, 10 insertions, 4 deletions, additions only): 5.4 in the opening deck list and the handoff sentence; a Layout row `docs/handoff-5-4.md`; "4.2, 5.1 and 5.4 have one" in the `gen_scratch.py` row; `python3 build.py 5 4` in the Build examples; the marker sentence "Lesson 5.4 (built, `unit5/slides-5-4.html`): `01-head-54`, `02-runtime`, `02b-shared`, `sims-54`, `slides-54`, and the CSS marker `css-54`."; a 5.4 xcheck dry-run command next to 5.1's. The suite examples use 4.2 only, so none was added. The README has no list of known limitations, so report 01's open question 3 is in the handoff, not the README.
6. **Handoff** `tools/slides-kit/docs/handoff-5-4.md`, in the structure of `handoff-5-1.md`: deck facts and commands, the timers, the seven animations with stages and slides, live stages and reduced motion, the Unit 5 color code with 5.4's additions in light and dark, slide 13's science in one paragraph, the known limitations accepted in review 01, the blueprint form.
7. **Registry**: unchanged (`built` true since step 01; no test needed a change).

## Verification

### Final suite: `suite.py 5 4 --theme both --matrix --out <scratch>/kit-final`
| Audit | Verdict | Time | Line |
|---|---|---|---|
| walk light | PASS | 219.3 s | walk light: 183 states, max empty 21% (s14f8), PASS |
| walk dark | PASS | 219.3 s | walk dark: 183 states, max empty 21% (s14f8), PASS |
| back light | PASS | 89.6 s | back: 183 forward, 183 back, PASS |
| back dark | PASS | 89.8 s | back: 183 forward, 183 back, PASS |
| fonts light | PASS | 53.5 s | fonts: PASS |
| keys | PASS | 37.0 s | keys: PASS 48 checks |
| readability | PASS | 2.8 s | readability: PASS |
| print | PASS | 1.8 s | print: PASS stage hidden=true, 27 slides, 183 frame lines, 13 PDF page(s) |
| render3d | PASS | 2.0 s | render3d: PASS |
| extras | PASS | 5.2 s | extras: PASS |
| chem | PASS | 2.5 s | chem54 (deck): PASS 192 checks |
| timing | PASS | 1.2 s | timing: period 1 45.75 min, period 2 42.5 min, PASS |
| supgap | PASS | 4.8 s | supgap: 30 symbol+charge pairs checked, PASS |
| zoom light | PASS | 1153.2 s | zoom light: 1021 zoomed states over 183 frames (re-flow 412, transform 609), prompt 35, r800 1, animation 119, part 468, card 183, frames 2, check 30, wcard 12, legend 1, rule 12, caption 18, caprow 8, table 1, column 21, line 1, bank 1, row 30, rail 29, li 42, handsup 3, scale 4; min fill 64%; Back tests 27; PASS |
| zoom dark | PASS | 1146.4 s | zoom dark: 1021 zoomed states over 183 frames (re-flow 412, transform 609), prompt 35, r800 1, animation 119, part 468, card 183, frames 2, check 30, wcard 12, legend 1, rule 12, caption 18, caprow 8, table 1, column 21, line 1, bank 1, row 30, rail 29, li 42, handsup 3, scale 4; min fill 64%; Back tests 27; PASS |
| click | PASS | 33.1 s | click: 12 graded checks, 3 Predict-now questions, 59 assertions, PASS |
| layout light | PASS | 25.9 s | layout light: 183 frames, 30 visible option lists (stacked 18, row 12), max empty 21% (s14f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (4960 boxes (2382 DOM boxes, 1448 canvas labels, 1130 canvas shapes), 0 covered canvas labels, 28 spheres scenes (live moments included), 15 of 15 canvas animations instrumented), live: 0 frames at two moments, PASS |
| layout dark | PASS | 25.3 s | layout dark: 183 frames, 30 visible option lists (stacked 18, row 12), max empty 21% (s14f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (4960 boxes (2382 DOM boxes, 1448 canvas labels, 1130 canvas shapes), 0 covered canvas labels, 28 spheres scenes (live moments included), 15 of 15 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | PASS | 1.5 s | xcheck: 70 of 70 pass |
| contact light | PASS | 3.5 s | contact sheets light: contact-light-1.png (99 shots, 3710 px tall), contact-light-2.png (84 shots, 3065 px tall) |
| contact dark | PASS | 3.4 s | contact sheets dark: contact-dark-1.png (99 shots, 3710 px tall), contact-dark-2.png (84 shots, 3065 px tall) |
| zoomsheet light | PASS | 2.9 s | zoom sheet light: zoomsheet-light-1.png (102 shots, 3710 px tall), zoomsheet-light-2.png (4 shots, 1000 px tall) |
| zoomsheet dark | PASS | 3.0 s | zoom sheet dark: zoomsheet-dark-1.png (102 shots, 3710 px tall), zoomsheet-dark-2.png (4 shots, 1000 px tall) |

Summary line: `== 5.4: 23 of 23 pass, 0 fail, 3126.8 s` (`artifacts/02/suite-run.txt`; every log in `artifacts/02/logs/`, every JSON in `artifacts/02/json/`). fonts runs once with `--theme both` (light); the dark-only run before it (item 3) gave `fonts: PASS` in dark. Layout in both themes: 0 intersections on 0 frames, 0 clipped or ellipsized text, no baseline, no 2 + 1 option list.

### Zoom matrix
`artifacts/02/matrix-summary.txt`:

```
zoom light: matrix 12 of 12 viewport and scale combinations pass, 0 fails; 4500 zoomed states measured
  PASS  1024x768 at x1 (loaded at 1366x768): 375 zoomed states, 0 fails
  PASS  1024x768 at x1.25 (loaded at 1366x768): 375 zoomed states, 0 fails
  PASS  1024x768 at x1.5 (loaded at 1366x768): 375 zoomed states, 0 fails
  PASS  1366x768 at x1 (loaded at 1536x864): 375 zoomed states, 0 fails
  PASS  1366x768 at x1.25 (loaded at 1536x864): 375 zoomed states, 0 fails
  PASS  1366x768 at x1.5 (loaded at 1536x864): 375 zoomed states, 0 fails
  PASS  1536x864 at x1 (loaded at 1920x1080): 375 zoomed states, 0 fails
  PASS  1536x864 at x1.25 (loaded at 1920x1080): 375 zoomed states, 0 fails
  PASS  1536x864 at x1.5 (loaded at 1920x1080): 375 zoomed states, 0 fails
  PASS  1920x1080 at x1 (loaded at 1024x768): 375 zoomed states, 0 fails
  PASS  1920x1080 at x1.25 (loaded at 1024x768): 375 zoomed states, 0 fails
  PASS  1920x1080 at x1.5 (loaded at 1024x768): 375 zoomed states, 0 fails
zoom dark: matrix 12 of 12 viewport and scale combinations pass, 0 fails; 4500 zoomed states measured
  PASS  1024x768 at x1 (loaded at 1366x768): 375 zoomed states, 0 fails
  PASS  1024x768 at x1.25 (loaded at 1366x768): 375 zoomed states, 0 fails
  PASS  1024x768 at x1.5 (loaded at 1366x768): 375 zoomed states, 0 fails
  PASS  1366x768 at x1 (loaded at 1536x864): 375 zoomed states, 0 fails
  PASS  1366x768 at x1.25 (loaded at 1536x864): 375 zoomed states, 0 fails
  PASS  1366x768 at x1.5 (loaded at 1536x864): 375 zoomed states, 0 fails
  PASS  1536x864 at x1 (loaded at 1920x1080): 375 zoomed states, 0 fails
  PASS  1536x864 at x1.25 (loaded at 1920x1080): 375 zoomed states, 0 fails
  PASS  1536x864 at x1.5 (loaded at 1920x1080): 375 zoomed states, 0 fails
  PASS  1920x1080 at x1 (loaded at 1024x768): 375 zoomed states, 0 fails
  PASS  1920x1080 at x1.25 (loaded at 1024x768): 375 zoomed states, 0 fails
  PASS  1920x1080 at x1.5 (loaded at 1024x768): 375 zoomed states, 0 fails
```

Both themes: 12 of 12 viewport and scale combinations, 0 fails (the lesson's explicit zoom checks pass in both themes; min fill 64%).

### Deck, blueprint, references
- `unit5/slides-5-4.html`: md5 adb1eab7fade3e6f2f0b30fe42d89e43, 272,338 bytes, 2,554 lines (after item 0; item 3 changed nothing); 27 slides, 183 frames, 12 checks. `grep -c "…"`: 0.
- `unit5/blueprint.html`: md5 aac7d72ce0b18346d9c154b2b5834a75, 57,954 bytes; 5 changed lines.
- `python3 tools/slides-kit/build.py --all`: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98 (unchanged; no shared part changed), 5.4 adb1eab7fade3e6f2f0b30fe42d89e43.
- Frames at 1920 × 1080 (`artifacts/02/frames/`, JPEG quality 80, light and dark): `s13f07-*` (slide 13 `ore`: rock and badge, no caption in the animation, the caption line below) and `s25f04-*` (slide 25 evidence: "So 1 kg holds ____ and ____ of iron."). No console errors.

### Artifacts (`workshop/artifacts/02/`)
82 files, 8.2 MB, no PNG, no per-press folder:
- `sheets/`: contact sheets light and dark (`contact-<theme>-1a.jpg`, `-1b.jpg`, `-2.jpg`) and zoom sheets light and dark (`zoomsheet-<theme>-1.jpg`, `-2.jpg`), each at most 797 KB.
- `matrix-summary.txt`, `suite-run.txt`, `logs/` (every audit's log, both themes, the overlap reports), `json/` (every audit's JSON, including `zoom-light.json` and `zoom-dark.json` with the matrix rows).
- `dark-first/`: item 2 and 3's runs (walk and xcheck in light, then the full dark suite) and their logs.
- `contrast-dark.txt`, `blueprint-diff.txt`, `xcheck-dry.txt`, `frames/` (the four frames above).

## Repo state
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/5-4/chem.js
 M tools/slides-kit/parts/lessons/5-4/gen_slides.py
 M tools/slides-kit/parts/lessons/5-4/scratch-check.js
 M tools/slides-kit/parts/lessons/5-4/sims.html
 M tools/slides-kit/parts/lessons/5-4/slides.html
 M unit5/blueprint.html
 M unit5/slides-5-4.html
?? tools/slides-kit/docs/handoff-5-4.md
?? workshop/artifacts/02/
?? workshop/reports/02-final-5-4.md
```

## Deviations
1. **The blueprint diff has 5 changed lines, not 4.** The brief's four places are four edits, but the first place (the objectives table's Slides cells) spans three table rows (one line each), so the diff is 5 insertions and 5 deletions. Nothing else in the file changed; nothing in `l52`.
2. **Slide 13 `ore`: the ore rock moved down** to the middle of the third column once the three caption lines were gone (the `real ore` zoom unit moved with it). The rock, its veins and its badge are unchanged.
3. **README**: besides the places the brief lists, "4.2, 5.1 and 5.4 have one" in the `gen_scratch.py` row and a 5.4 dry-run command beside 5.1's (both are places where 5.1 is listed). No suite example was added (none names 5.1).
4. **`contrast-dark.txt`** has the rows of step 01's table plus rows marked `[02]` (the brief's by-eye list: every element color on the dark panel, the "lab compound" chip, the crucible porcelain, the ink, the powder on the dish).
5. **The handoff is 72 lines** against `handoff-5-1.md`'s 58: the same sections, with the longer stage lists of 5.4's animations, the color-code additions and the science paragraph the brief asks for.

## Open questions
1. **Carbon on the dark animation panel**: the CPK carbon #50565c reads 2.24:1 against the dark panel (3:1 is the usual threshold for graphics). Every carbon shape in 5.4 has a light outline in the dark theme and its symbol or segment label (white on carbon, 7.43:1), so it reads on the sheets; the color is the shared CPK table, as in 5.1. A lighter dark-theme carbon would be a shared change.
2. **The bench was not re-run as a suite in step 02**: item 0 changed only `ironOres` `ore`; `scratch-check.js` passes 389 on the new scratch build, and slide 13 `ore` is covered in both themes by the deck's walk, layout and zoom (with the matrix).
