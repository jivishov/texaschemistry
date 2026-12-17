# Report 02: Final step for deck 6.4 (blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Lesson: 6.4 · Commit: none by the implementer (an in-session step: the orchestrator commits this work; no git state was changed here).

Base: f9aa6e8 (`[orchestrator] 02: brief 02 (final) for deck 6.4; blueprint edits verified on a scratch copy`), the workshop branch. Scratch work in the session's scratchpad (`<scratch>` below), outside the repo; `progress.md` kept there. `unit6/old-slides/` was not opened (its README was read). No shared part, audit, `build.py`, `suite.py`, registry, lesson part, deck or `unit6/index.html` changed.

## Done

### Item 1. Blueprint, numbers only: done
`unit6/blueprint.html`, seven lines, LF kept (no CR):
- a. `l64` objectives, Slides cells: 6.4.1 "5 to 7" → "6 to 9"; 6.4.2 "8 to 11" → "10 to 12, 15"; 6.4.3 "12 to 14" → "16 to 18" (file lines 257 to 259; the wording stays).
- b. `l64` "Slides and missions", first item (line 276): "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." The 6.5 and 6.6 cards (lines 306 and 336) keep the old line.
- c. `matrix`, "C.9(C) mass relationships" (line 366): "Deck 6.4, slides 6 to 12, 15 to 18; Deck 6.5, slides 11 to 13".
- d. `package`, Teach (line 109): "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3, 26 in Lesson 6.4)."
- e. `assess` (line 380): "(slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3, slide 4 in deck 6.4)" and "(slide 24 in deck 6.1, slide 24 in deck 6.2, slide 24 in deck 6.3, slide 24 in deck 6.4)"; the rest of the sentence stays.
- f. `git diff --numstat unit6/blueprint.html`: `7	7	unit6/blueprint.html`; **md5 1aaeaa3aacb9f3ca3a828aeb13f78a5c, 63,156 bytes** (was 5079a999, 63,080), as the orchestrator's scratch copy. `artifacts/02/blueprint-diff.txt` matches `xcheck-ref/blueprint-scratch-diff.txt` line for line apart from the two file-name header lines (`index 532a157..b33592b` in both).

### Item 2. xcheck: done
- `suite.py 6 4 --only walk,xcheck --out <scratch>/x2` (theme both): **xcheck 123 of 123 pass** (`== 6.4: 3 of 3 pass, 0 fail, 418.5 s`; walk light and dark 175 states each). Its `xcheck.json` is identical to `xcheck-ref/xcheck-scratch-blueprint.json` (0 differences). Saved in `artifacts/02/item2/` (`suite-walk-xcheck.txt`, `xcheck.log`, `xcheck.json`). The final run (item 4) gives 123 of 123 again.
- 6.4 dry run (the README example of item 6), `artifacts/02/xcheck-dry-6-4.txt`, exit 0; equal to `xcheck-ref/dry-64-scratch-blueprint.txt` apart from the blueprint path:
```
xcheck --dry: 6.4, ../../unit6/blueprint.html, form unit6, section l64 (to l65), no deck
  deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
  section l64: deck 26, checkpoints 20 to 23, predictions 24, exit 24, rating 25
  objectives: 6.4.1 "6 to 9", 6.4.2 "10 to 12, 15", 6.4.3 "16 to 18"
  matrix: C.9(C) "6 to 12, 15 to 18"
    C.9(C): row "C.9(C) mass relationships", objectives cell "§6.4.1 to §6.4.3, §6.5.3"; slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18; union of 6.4.1, 6.4.2, 6.4.3: 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18 (equal)
xcheck --dry: every item found; no assertion run against a deck
```
- 6.1 to 6.3 dry runs: `artifacts/02/xcheck-dry-61-63.txt`, exit 0, equal to `xcheck-ref/dry-61-63-before.txt` apart from the blueprint path (the 6.1, 6.2 and 6.3 sections and matrix cells read as before the edit).

### Item 3. Dark theme: done, no lesson-part change
- `suite.py 6 4 --theme dark --out <scratch>/dark`, run first, on the accepted deck (6304c51d) and item 1's blueprint: **`== 6.4: 16 of 17 pass, 1 fail, 962.9 s`**. The one fail is xcheck, which stopped only because a dark-only run writes no `walk-light.json` (ENOENT at `audits/xcheck.js:136`), as the brief expected; item 4's `--theme both` run has the light walk and gives 123 of 123. Verdicts: walk dark 175 states, max empty 29% (s13f2); back 175/175; fonts; keys 48; readability; print 26 slides, 175 frame lines, 18 PDF pages; render3d; extras; chem 286 (`chem64 (deck)`, light: the suite runs it once with no theme); timing 45.75 and 44.25 min; supgap 170 pairs; zoom dark 1196 zoomed states, min fill 63%, Back tests 25; click 11 checks, 3 Predict-now, 56 assertions; layout dark overlap 0 on 6393 boxes, 28 option lists (21 stacked, 7 row), clipped 0, no baseline; contact and zoom sheets. Log: `artifacts/02/dark-first-suite-run.txt`.
- No audit failed in the dark, so **no lesson part changed** and the deck stays 6304c51d (item 5 not needed).
- By eye, on the dark contact sheets (`contact-dark-1`, `-2`), the dark zoom sheets (`zoomsheet-dark-1`, `-2`) and 22 dark frames at 1600 × 900 (`artifacts/02/frames/`):
  - `snacks` (slide 2, `dark-s02-f8`): the apple, grape and cup tokens (`--apple` `#9c3b2b`, `--grape` `#4f7a2a`, `--cup` `#3b5468`) each with its `--ink` outline; the recipe line "1 apple + 2 grapes → 1 snack cup" with its `--e` counts; the pan balance in `--muted` lines over its tinted pans; the three end pictures under "count the pieces", "pieces differ in mass", "the grapes add mass". All read.
  - `gallon` (slide 3 `x3` `dark-s03-f3`; slide 17 `prod` `dark-s17-f4` and the answer frame `dark-s17-f7`; slide 18 `dark-s18-f6`): the axis and its ticks and the labels "0" to "12 kg" in `--ink`; the Reactants and Products rows (row names beside the rows in the band room, name lines above them in the side room); the totals "11.98 kg" in `--warm`; EPA's dashed `--ink` outline and its label "EPA, gasoline: 8.887 kg CO₂" (two lines in the side room), clear of the ticks; the x3 bracket "×1" to "×3" with "about 3 times"; the dashed `--ok` equal line and the "=" mark; slide 18's "about 8% lower" with its bracket; the badge "Calculations only: gasoline and octane are flammable." (a dashed `--muted` tag with its gauge icon) and the `--muted` caption "A drawn scale: masses calculated for pure octane.". All read; the bar tints are told apart by their labels and 3 px edges.
  - `stoichMap` (slide 7 `m2/wrong` `dark-s07-f3`, slide 10 `dark-s10-f9`, slide 12 `wp/upside` `dark-s12-f3` and `wp/asmoles` `dark-s12-f8`, slide 13 `dark-s13-f4`, slide 15 `dark-s15-f7`, slide 16 `dark-s16-f7`, slide 19 `dark-s19-f9`): the stations with their 4 px outlines and tints, names and values in `--warm` (grams) and `--accent` (moles); the arrows and the factor on each in `--muted`; the setup line's fractions in quantity colors with the bold `--e` coefficients and `--ink` bars, "×" and "="; the 3 px `--bad` strike on each cancelled unit and the ring on the unit left; slide 12's wrong factor outlined 3 px in `--bad` with its word ("upside down", "grams as moles") and the struck result (0.0482 g CO₂, 352 g CO₂); slide 7's "upside down: nothing cancels" over the struck 0.0400; slide 13's bare chain with words on its arrows; slide 19's loop with the setup line wrapped after a "×". All read.
  - The methane scene (slide 8, `dark-s08-f0` start and `dark-s08-f5` count): the H, C and O spheres and their symbols on the dark panel; every symbol reads; carbon's edge fades into the panel (the named limitation; its lit side and white symbol read); the `--e` "3 | 3" count chip under "Molecules (left | right)", the tally chips and their "=" marks; the caption band and the safety badge. Slide 9 has no scene (its stages are `stoichMap` `m3/*`), so the scene was checked on slide 8 only (deviation 2).
  - `molView` (slide 11, `oct` `dark-s11-f1`, `mm` `dark-s11-f3`): octane across the band, the CPK spheres and their 44 px symbols, "C₈H₁₈: 8 C + 18 H = 26 atoms"; the `--muted` molar-mass chips "114.23 g/mol", "32.00 g/mol", "44.01 g/mol", "18.02 g/mol" beside the formulas, never on a sphere. In the view a front H covers part of a few C symbols (the view with the fewest covered symbols; layout counts 12 covered H labels at the live moments, in both themes, as in step 01).
  - Slide 8's card on frame 6: "Methane and octane", "Methane: 3 molecules in, 3 out.", "Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out." (contact sheet, press 049).
  - The safety badges: slide 8's HTML badge in the caption band on every scene frame, the gallon's canvas badge on slides 3, 17 and 18 and the `gal/*` stages, slide 16's cover-card badge.
  - The picked-option style, slide 6's check: a wrong pick (`dark-s06-f9-wrong-picked`: A filled `--bad`-tinted with ✗ and the `--bad` feedback line) and the right pick in a fresh load (`dark-s06-f9-right-picked`: B green with ✓ and the `--ok` feedback line); on answer frames the unpicked options dim to 0.4 (the shared style).
  - Slide 5's legend (`dark-s05-f3`).
  - The zoom sheets: every unit reads at its zoomed size. A zoomed station (`s9f0` "Moles of CH₄", `s13f0` "Grams of A", `s19f0` "Grams of N₂") shows the end of its neighbouring arc at the edge; step 01's light zoom sheet shows the same, so it is not a dark-theme matter (noted in the handoff).
- Contrast: `artifacts/02/contrast.txt` and `contrast.json`, measured on the final deck (6304c51d) in both themes by `artifacts/02/tools/contrast.js` (the deck's own tokens, derived as `scratch-check.js` derives them, and computed DOM styles after clicks). Every row the brief lists is there; no text under 4.5 : 1, no symbol under 3 : 1, no mark under 3 : 1, apart from the named items (dark carbon; tints carried by outlines; dimmed options). Table in Verification. No sphere other than carbon fails 3 : 1 on the dark panel with its outline: O reads by its fill (3.15 or more), H by fill and outline, so the brief's open question on another sphere does not arise.

### Item 4. Final suite: done
`python3 tools/slides-kit/suite.py 6 4 --theme both --matrix --out <scratch>/final`, run in the background with nothing else running, on the final deck (6304c51d) and blueprint (1aaeaa3a): **`== 6.4: 23 of 23 pass, 0 fail, 3243.6 s`** (exit 0; `artifacts/02/suite-run.txt`).
- Every audit passes in both themes (table in Verification); **xcheck 123 of 123**, its JSON identical to `xcheck-ref/xcheck-scratch-blueprint.json`.
- **Zoom matrix: 12 of 12 combinations, 349 zoomed states each (4,188 states), 0 fails, light; the same, dark** (`artifacts/02/matrix-summary.txt`).
- **Layout overlap 0 in both themes, no baseline**: 0 intersections on 0 frames, 6393 boxes, clipped or ellipsized text 0, 17 of 17 canvas animations instrumented, live 2 frames at two moments; 12 covered canvas labels (informational: octane's back H at the live moments), the same in both themes.
- **`chem.js`: light PASS 286** (in the suite: `chem64 (deck): PASS 286 checks`); **dark PASS 286**, run on its own as the brief gives it, `DECK=<deck> OUT=<scratch>/chem-dark node parts/lessons/6-4/chem.js dark` from `tools/slides-kit` (`artifacts/02/item4/chem-dark.log`, `chem64-deck-dark.json`; 1 min 46 s). Both deck pages `chem.js` opens pass its theme to `L.open` (lines 29 and 375); `artifacts/02/item4/theme-check.txt` (tool `artifacts/02/tools/themecheck.js`) shows `L.open` with "dark" gives `data-theme="dark"`, `--slide #111a18`. The dark log's 286 lines equal the light run's line for line (the checks measure geometry and facts, not colors).
- **`build.py --all`** (run before the final suite, between browser runs): the ten reference decks byte-identical to the brief's md5s and 6.4 still 6304c51d; `git status` unchanged by it (`artifacts/02/build-all.txt`; Repo state).

### Item 5. Rebuild check: not needed
Item 3 changed no lesson part, so the deck is the accepted 01b build: **md5 6304c51deec914c3d57f4e020f518264, 357,618 bytes**, 26 slides, 175 frames. No rebuild, bench run or frame-text diff was needed.

### Item 6. README: done
`tools/slides-kit/README.md`, `git diff --numstat`: `9	3` (3 lines changed, 6 added), LF, every other line kept:
- the opening deck list ("… `unit6/slides-6-2.html`, `unit6/slides-6-3.html` and `unit6/slides-6-4.html`") and the handoff sentence ("… `docs/handoff-6-2.md` for 6.2, `docs/handoff-6-3.md` for 6.3 and `docs/handoff-6-4.md` for 6.4.");
- the docs table row: "| `docs/handoff-6-4.md` | the 6.4 handoff (deck facts, timers, animations and stages, the methane scene and its scale, the conversion map and its colors, the gallon scale and EPA's bar, the octane view, the wrong paths, safety badges, limitations, blueprint form) |";
- the `gen_scratch.py` row: "(4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3 and 6.4 have one; …)";
- the build example `python3 build.py 6 4                                   # 6.4 -> unit6/slides-6-4.html`;
- the markers paragraph: "Lesson 6.4 (built, `unit6/slides-6-4.html`): `01-head-64`, `02-runtime`, `02b-shared`, `sims-64`, `slides-64`, and the CSS marker `css-64` (it has a `css.css`)." The registry entry gives the same markers (`01-head-64`, `02-runtime`, `02b-shared`, `sims-64`, `slides-64`) and `css` `css-64`: no difference;
- the xcheck dry-run example for 6.4 after 6.3's: `"lesson": "6.4"`, `"blueprint": "../../unit6/blueprint.html"`, `"section": "l64"`, `"next": "l65"`, `"form": "unit6"`, `"teks_rows": {"C.9(C)": ["6.4.1", "6.4.2", "6.4.3"]}`, `"objectives": ["6.4.1", "6.4.2", "6.4.3"]`; item 2's dry run is that example.
- No other table or list names 6.3's lesson files ("Add a lesson" names 5.1 and 5.3 only). `grep -rnE '/(home|tmp)/' tools/slides-kit` finds only `docs/handoff-4-1-4-2.md`, as before.

### Item 7. Handoff: done
`tools/slides-kit/docs/handoff-6-4.md` (new, 34,752 bytes, 294 lines, LF; 6.3's is 36,040 bytes), in 6.3's structure:
- **Deck**: 26 slides, 175 frames, 11 checks (slides 6 to 12 and 15 to 18; B, C, A, C, B, A, C, A, B, C, A), 3 Predict-now questions (A, C, B; revisited on slide 24); periods 1 to 13 (45.75 min) and 14 to 26 (44.25 min) with every slide's minutes from `budget.json`; `build.py 6 4`, `suite.py 6 4 --theme both` (and `--matrix`), the markers; the rejected `unit6/old-slides/slides-6-4.html`, never read, and the old-slides README's active-deck line, quoted.
- **Running it and the clicker map**: timers read from the deck (slides 3, 9, 13, 14, 19, 21 to 23, 24).
- **Animations**: the five animations with their stages (snacks 8, gallon 8, rxnScenes 5, molView 3, stoichMap 40: 64) and slides; the bench (65 scratch slides, 80 frames, `scratch-check.js` 645 assertions); `chem.js` 286 and how to run it dark; the computed chemistry and `facts.js`; one equation per frame.
- **Live stage, reduced motion and the motion rules**: `molView` `oct`, one turn in 24 s, its view; at rest on entry (20 entries); tween times; report 01's regroup numbers (break 1000 ms, 91.8 px/s; move 1550 ms, 377.4 px/s; form 1000 ms, 67 px/s; rests 272 to 288 ms).
- **The methane scene**: 6.2's scene as accepted, 0.968 px per pm and the 717 × 511 px room, extents, gaps, discs; `methane/count`; the captions and the safety line (plan call 9).
- **The conversion map**: stations, arrows and factors (only the factor on an arrow `--muted`), the setup line (fractions in quantity colors, coefficients bold `--e`, 3 px `--bad` strikes, the ring), the wrap rule (40 px, 36 px, then after a "×"), the row and loop layouts and `mapDropped`, the bare chain; the wrong paths with their words and numbers (calls 7 and 20; 3.08, 0.0482, 0.385, 8.00, 49.3, 352 g) and `m2/wrong`.
- **The gallon scale**: the masses from 2661 g; bars, totals, equal line; EPA's dashed bar, `EGAP` 22 and its 14.5 px clearance, `chem.js`'s 12 px and four-stage assertions, never on `o2` or `prod` (review 01 F3, F4, call 21); the x3 bracket at 21.5 px; the check subjects; the badge and the caption.
- **The octane view**: the full-width band (call 10), the 60 px hydrogen floor, `four`, `oct`, `mm`, and `cmp` over the band.
- **Safety badges**; **Unit 6 color code as 6.4 uses it**, light and dark, with item 3's ratios; **Moles and Unit 5** ("Unit 5 comes first"); **Answer letters**; **Readability** (the 35-word gate and slide 19's step 5 history, review 01a deviation 1 and the teacher's "Check the unit left.").
- **Known limitations**: judgment calls 1 to 23 where they shape the deck (21 to 23 included); dark CPK carbon (2.24, 2.11, 2.00; lit side 9.04, symbol 7.43 or more); the layout motion-on pass that samples the live stage only; the walk's 1100 ms; the wording cuts; slide 6 frame 0's `data-zoom="none"`; the ✓ badge; the footer cues; and what item 3 adds (no dark failure; 12 covered H labels at the live moments; the arc end at a zoomed station's edge).
- **For 6.5**: slide 26's line "Next: Lesson 6.5 asks what happens when one reactant runs out first.", the cover notes' line on 6.5 and 6.6, the 6.5 and 6.6 decks and their blueprint cards.
- **Blueprint form**: `unit6`, the seven places of item 1, xcheck 123 of 123, the README's dry run.

No absolute path and no model name in it.

### Item 8. Registry: no change
`built` stays true; no test needed a change to the 6.4 entry (`tools/slides-kit/registry.json` unchanged).

## Verification

Suite summary line: **`== 6.4: 23 of 23 pass, 0 fail, 3243.6 s`** (`artifacts/02/suite-run.txt`; logs `artifacts/02/deck/logs/`, JSON `artifacts/02/deck/json/`, `deck/runsheet.pdf`).

| Audit | Verdict | Time | Line |
|---|---|---|---|
| walk light | PASS | 209.6 s | walk light: 175 states, max empty 29% (s13f2), PASS |
| walk dark | PASS | 209.3 s | walk dark: 175 states, max empty 29% (s13f2), PASS |
| back light | PASS | 86.0 s | back: 175 forward, 175 back, PASS |
| back dark | PASS | 86.0 s | back: 175 forward, 175 back, PASS |
| fonts light | PASS | 51.4 s | fonts: PASS |
| keys | PASS | 40.6 s | keys: PASS 48 checks |
| readability | PASS | 2.6 s | readability: PASS |
| print | PASS | 1.7 s | print: PASS stage hidden=true, 26 slides, 175 frame lines, 18 PDF page(s) |
| render3d | PASS | 2.0 s | render3d: PASS |
| extras | PASS | 5.1 s | extras: PASS |
| chem | PASS | 104.8 s | chem64 (deck): PASS 286 checks |
| timing | PASS | 1.5 s | timing: period 1 45.75 min, period 2 44.25 min, PASS |
| supgap | PASS | 4.3 s | supgap: 170 symbol+charge pairs checked, PASS |
| zoom light | PASS | 1164.3 s | zoom light: 1196 zoomed states over 175 frames (re-flow 350, transform 846), prompt 37, r800 1, animation 111, part 735, card 95, frames 2, check 28, wcard 10, legend 1, caprow 51, rule 11, strip 3, line 1, bank 1, row 30, rail 30, li 42, handsup 3, scale 4; min fill 63%; Back tests 25; PASS |
| zoom dark | PASS | 1168.4 s | zoom dark: 1196 zoomed states over 175 frames (re-flow 350, transform 846), prompt 37, r800 1, animation 111, part 735, card 95, frames 2, check 28, wcard 10, legend 1, caprow 51, rule 11, strip 3, line 1, bank 1, row 30, rail 30, li 42, handsup 3, scale 4; min fill 63%; Back tests 25; PASS |
| click | PASS | 31.8 s | click: 11 graded checks, 3 Predict-now questions, 56 assertions, PASS |
| layout light | PASS | 30.8 s | layout light: 175 frames, 28 visible option lists (stacked 21, row 7), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (6393 boxes (2040 DOM boxes, 3677 canvas labels, 676 canvas shapes), 12 covered canvas labels, 23 spheres scenes (live moments included), 17 of 17 canvas animations instrumented), live: 2 frames at two moments, PASS |
| layout dark | PASS | 30.3 s | layout dark: 175 frames, 28 visible option lists (stacked 21, row 7), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (6393 boxes (2040 DOM boxes, 3677 canvas labels, 676 canvas shapes), 12 covered canvas labels, 23 spheres scenes (live moments included), 17 of 17 canvas animations instrumented), live: 2 frames at two moments, PASS |
| xcheck | PASS | 1.3 s | xcheck: 123 of 123 pass |
| contact light | PASS | 3.1 s | contact sheets light: contact-light-1.png (96 shots, 3495 px tall), contact-light-2.png (79 shots, 3065 px tall) |
| contact dark | PASS | 3.1 s | contact sheets dark: contact-dark-1.png (96 shots, 3495 px tall), contact-dark-2.png (79 shots, 3065 px tall) |
| zoomsheet light | PASS | 2.8 s | zoom sheet light: zoomsheet-light-1.png (102 shots, 3710 px tall), zoomsheet-light-2.png (6 shots, 1000 px tall) |
| zoomsheet dark | PASS | 2.7 s | zoom sheet dark: zoomsheet-dark-1.png (102 shots, 3710 px tall), zoomsheet-dark-2.png (6 shots, 1000 px tall) |
| chem, dark theme (on its own, item 4) | PASS | about 106 s | chem64 (deck): PASS 286 checks (`item4/chem-dark.log`) |

The dark-first run (item 3, `artifacts/02/dark-first-suite-run.txt`): `== 6.4: 16 of 17 pass, 1 fail, 962.9 s`, the fail being xcheck's missing `walk-light.json` in a dark-only run; every other audit as in the table above.

Zoom viewport matrix (`artifacts/02/matrix-summary.txt`), per theme: 1024 × 768, 1366 × 768, 1536 × 864 and 1920 × 1080, each at ×1, ×1.25 and ×1.5, each loaded at another size first: **light 12 of 12 PASS, 349 zoomed states each, 4,188 states, 0 fails; dark 12 of 12 PASS, 349 each, 4,188 states, 0 fails**.

Contrast (`artifacts/02/contrast.txt` and `contrast.json`, the final deck in both themes; WCAG ratio; gates: text 4.5, sphere symbols 3 as large bold text, shapes and strokes 3 or an outline that does). Light / dark:

| Pair | Light | Dark |
|---|---|---|
| bench rows (`artifacts/01/bench/contrast-and-scene-measurements.txt`), canvas texts, stations, chips, badge, bar label: 15 pairs, lowest | 5.12 (a gram station's text on its fill) | 5.23 (a bar label `--ink` on the `--warm` bar) |
| bench rows, marks: 8 pairs, lowest | 6.05 (`--bad` strike, wrong-factor outline) | 4.36 (grape `--ink` outline on its tint) |
| bench rows, sphere symbols at fog 0, 0.06, 0.12, lowest | 3.85 (O at fog 0.12) | 4.40 (O) |
| spheres by fill or outline on the panel, lowest | 4.20 (H at fog 0.12) | C 2.24 / 2.11 / 2.00 (named limitation); O 3.79 / 3.45 / 3.15; H 11.90 or more |
| dark carbon: lit side; symbol | 1.83 lit (C reads by fill 12.20 or more); 5.46 or more | 9.04 (8.73 at fog 0.12); 7.43 or more |
| station text on its fill: grams `--warm` / moles `--accent` | 5.12 / 6.55 | 6.50 / 5.85 |
| the factor on each arrow (`--muted` on the panel; no chip in 6.4, revision 2a) | 7.02 | 8.23 |
| coefficients bold `--e` in the setup line and equations | 6.95 | 7.60 |
| 3 px `--bad` strike on a cancelled unit; a wrong factor's outline; a struck result | 6.05 | 7.66 |
| 4 px ring on the unit left, `--warm` / `--accent` | 6.18 / 8.13 | 9.42 / 8.38 |
| the mistake's word `--bad` | 6.05 | 7.66 |
| gallon: totals `--warm`; EPA's dashed outline and label `--ink`; axis labels and ticks `--ink` | 6.18; 13.80 and 13.80; 13.80 | 9.42; 14.38 and 14.38; 14.38 |
| gallon: bar label on the bar; bar edge; bar tint (a background the edge carries) | 6.88; 7.74; 2.01 | 5.23; 6.83; 2.75 |
| gallon: dashed `--ok` line and "="; x3 labels and caption `--muted`; canvas badge on its fill | 6.12; 7.02; 6.13 | 9.19; 8.23; 6.30 |
| snack tokens: `--ink` outline on the panel; on their tints (apple, grape, cup) | 13.80; 8.15, 10.55, 10.75 | 14.38; 5.89, 4.36, 6.82 |
| snack balance `--muted` lines; pan tint (a background the lines carry) | 7.02; 1.34 | 8.23; 1.64 |
| molar-mass chip text `--muted` on its fill | 5.75 | 5.77 |
| count chip "3 \| 3" `--e` on its fill (and the tally chips) | 5.60 | 5.48 |
| picked option, slide 6, wrong: text on its fill; letter; feedback line 36 px | 11.55; 5.99; 6.11 | 13.12; 8.14; 7.17 |
| picked option, slide 6, right: text on its fill; letter; feedback line 36 px | 11.60; 6.17; 6.17 | 12.19; 9.13; 8.60 |
| Predict now picked: text on `--accent`; an unpicked one at 0.4 (not a gate) | 8.04; 2.28 | 8.91; 3.42 |
| safety badge text on its fill, every visible one on every frame, lowest | 6.94 (methane, s08 f0) | 7.70 (gallon card, s16 f0) |
| slide 5's legend text; the legend's atom icon "O" (34 px bold, sphere symbol, 3:1) | 13.65; 4.40 | 15.28; 4.40 |
| slide 8's methane-and-octane card (label; lines) | 8.20; 13.92 | 7.85; 13.46 |
| every other text block at full opacity on every frame (1570 block-frames), lowest | 5.61 (slide 19's you-do answers) | 6.96 (slide 25's "Review: slides …") |
| text dimmed to 0.4 on answer frames (shared style; not a gate), range | 2.28 to 3.49 | 2.48 to 3.42 |

Frames (`artifacts/02/frames/`, 1600 × 900 JPEG, 22 JPEG files, 2.6 MB; `frames.txt` lists each with its stages and cue; tool `artifacts/02/tools/frames.js`): the brief's list, dark: last frames `dark-s02-f8`, `-s03-f6`, `-s10-f9`, `-s13-f4`, `-s15-f7`, `-s16-f7`, `-s17-f7`, `-s18-f6`; slide 8's count frame `dark-s08-f5` and last frame `-s08-f10`; slide 11's octane frame `-s11-f1`; a slide 12 wrong path `-s12-f3` (`wp/upside`); slide 19's last you-do frame `-s19-f9`; a picked wrong option `-s06-f9-wrong-picked` and the right one `-s06-f9-right-picked`. Extra (deviation 1): `-s03-f3` (`x3`), `-s17-f4` (`prod`), `-s11-f3` (`mm`), `-s05-f3` (legend), `-s08-f0` (`methane/start`), `-s12-f8` (`wp/asmoles`), `-s07-f3` (`m2/wrong`).

Sheets (`artifacts/02/sheets/`, JPEG, each 800 KB or less, the largest 685,849 bytes): `contact-light-1a`, `-1b`, `-2a`, `-2b`; `contact-dark-1a`, `-1b`, `-2a`, `-2b`; `zoomsheet-light-1a`, `-1b`, `-2`; `zoomsheet-dark-1a`, `-1b`, `-2` (tool `artifacts/02/tools/sheets.py`). No PNG anywhere under `artifacts/02/`, no per-press folders.

Searches on the built deck:
- `grep -c "…" unit6/slides-6-4.html`: **0**.

## Repo state

- `unit6/slides-6-4.html`: **md5 6304c51deec914c3d57f4e020f518264, 357,618 bytes**, 3223 lines, 26 slides, 175 frames: unchanged (the accepted 01b build; no lesson part changed).
- `unit6/blueprint.html`: **md5 1aaeaa3aacb9f3ca3a828aeb13f78a5c, 63,156 bytes** (was 5079a999, 63,080); `git diff --numstat`: `7	7`.
- `python3 tools/slides-kit/build.py --all` (`artifacts/02/build-all.txt`): every deck byte-identical to the brief's md5s, `git status` unchanged by it:

| Deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 6.4 | 6304c51deec914c3d57f4e020f518264 (unchanged) |

- Unchanged: `tools/slides-kit/registry.json`, every lesson part, shared part, audit, `build.py`, `suite.py`, `unit6/index.html`, the readings and every other deck.
- `git status --short` (only the brief's list; the orchestrator's brief, `xcheck-ref/`, `status.md` and `log.md` were already committed in f9aa6e8):
```
 M tools/slides-kit/README.md
 M unit6/blueprint.html
?? tools/slides-kit/docs/handoff-6-4.md
?? workshop/artifacts/02/blueprint-diff.txt
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/contrast.json
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/dark-first-suite-run.txt
?? workshop/artifacts/02/deck/
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/item2/
?? workshop/artifacts/02/item4/
?? workshop/artifacts/02/matrix-summary.txt
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-run.txt
?? workshop/artifacts/02/tools/
?? workshop/artifacts/02/xcheck-dry-6-4.txt
?? workshop/artifacts/02/xcheck-dry-61-63.txt
?? workshop/reports/02-final-6-4.md
```
- `workshop/artifacts/02/` (new, outside `xcheck-ref/`): 101 files, 12MB: JPEG frames and sheets, text logs, JSON, `deck/runsheet.pdf` (the print audit's run sheet), the scratch tools; no PNG.

## Deviations

1. **Extra dark frames** beside the brief's list (seven: `dark-s03-f3` `x3`, `dark-s17-f4` `prod`, `dark-s11-f3` `mm`, `dark-s05-f3` the legend, `dark-s08-f0` `methane/start`, `dark-s12-f8` `wp/asmoles`, `dark-s07-f3` `m2/wrong`), for item 3's by-eye points the listed frames do not show: slide 3's last frame is the driving question with its timer (the gallon is on frames 0 to 5), and the listed frames show neither the molar-mass chips, the legend, the scene's start, the "grams as moles" word nor slide 7's wrong ratio.
2. **The methane scene on slide 8 only.** Item 3 names "the methane scene (slides 8 and 9)"; slide 9 shows no scene (its stages are `stoichMap` `m3/given` and `m3/result`), so the scene was checked on slide 8 and slide 9's map with the other `stoichMap` slides (contact sheet presses 054 to 057).
3. **The contrast sweep reads the legend's atom icon as a sphere symbol.** `contrast.js` sweeps every visible text block at 4.5 : 1; the legend's "O" icon (white on the CPK O `#e3332a`, 34 px, weight 700, the shared legend style of Unit 5 and 6.1 to 6.3) reads 4.40, so the tool lists it apart under the 3 : 1 rule for sphere symbols (large bold text), like the canvas O at fog 0 (also 4.40). Reported, no change (open question 1).
4. **Scratch tools in the artifacts.** The contrast measurement, the frame shots, the sheet conversion and the theme check are scratch scripts (`artifacts/02/tools/`: `contrast.js`, adapted from 6.3's step 02 tool; `frames.js`; `sheets.py`; `themecheck.js`), not kit audits, so the orchestrator can re-run them; they read the deck and write outside the repo (the theme check writes nothing).
5. **No commit.** The step ran in-session: no git state was changed; the "Commit" line of the template names none.

## Open questions

1. **The legend's atom icon "O"** (slide 5; white on the CPK O red, 34 px bold): 4.40 : 1 in both themes. It passes as large bold text and as a sphere symbol (3 : 1), not as body text (4.5 : 1). It is the legend of Unit 5 and decks 6.1 to 6.3 (the same `.i-atom` rule is in the `css.css` of every lesson from 5.1 to 6.4, over the shared `.legend i` style), so no change was made; noted in the handoff.
2. **Dimmed options at 0.4** (the shared answer-frame style, and the Predict-now picked-option style of `css-61` copied into `css-64`): the unpicked options read 2.28 to 3.49 light and 2.48 to 3.42 dark while dimmed. This is as accepted in 6.1 to 6.3 and 6.3's open question 2. Recorded as information, no change.
3. **Dark CPK carbon** (6.1's and 6.2's named limitation): C 2.24, 2.11 and 2.00 by fill or outline at fog 0, 0.06 and 0.12; lit side 9.04 (8.73); symbol 7.43 or more. It stays, as the brief says. No other sphere fails 3 : 1 on the dark panel (O 3.15 or more by fill, H 11.90 or more), so the brief's question on another sphere does not arise.
4. **`chem` in a `--theme both` run.** `suite.py` runs `chem` once with no theme (light), so a suite run never checks it dark; 6.4's `chem.js` takes the theme argument, and the separate dark run gives 286 of 286, its log equal to the light one line for line. Listing `chem` among the themed audits in `suite.py` would run it in both themes (about 105 s more); that is a shared change and was not made.
