bench done (step 02, both themes): the suite's walk, back, zoom and layout in light and dark and fonts in light, 9 of 9 PASS; extras PASS; scratch-check PASS, 405 assertions.

# Report 02: Lesson 7.6, the final step

Step: 02 · Lesson: 7.6 · Brief: `workshop/briefs/02-final-7-6.md` · Commit: (orchestrator)

Status: **done.** Items 1 to 9 done; R1 confirmed (nothing to change); R2: two faults of the apparatus drawing fixed and 72 geometry assertions added. The final suite (`suite.py 7 6 --theme both --matrix`): **23 of 23 audit runs PASS** in both themes; xcheck **90 of 90**; the zoom matrix **0 fails** in 2,652 measured states a theme (12 cells × 221); layout overlap 0 in both themes with no baseline; chem 195 checks in the suite (light) and 195 run alone in dark. `build.py --all`: the 20 other decks keep their md5s. Deck md5 `c0ae62169b880bb80a89c7ba9aa79f77` (338,565 bytes, 2,872 lines).

## Done

### 1. Dark theme, two rings
- **The token.** `css.css` adds the lesson token `--vring`: `:root{--vring:var(--ink)}` and `:root[data-theme="dark"]{--vring:var(--slide)}` (the dark `--slide`, `#111a18`), and the class `.k-vring{stroke:var(--vring)}`. No shared part changed.
- **The strokes in it.** The water vapor's inner ring: in the canvas `disc()` (every vapor disc on slide 15) and in slide 5's SVG icon `#ic-vp` (`gen_slides.py`, its two rings `class="k-vring"`). The hydrogen band's edges: the tube bar's two stroked rectangles (`bar`, slide 16), which also draw the one edge between the hydrogen band and the vapor band.
- **Ratios.** Light (`--vring` = `--ink` `#1b302e`, unchanged): ring on `#4fc3dc` 6.74, edges on `#e8e8e8` 11.36. Dark (`#111a18`): 8.59 and 14.47 (were 1.78 and 1.06 with the dark `--ink`). The edge between the bands: dark 14.47 on the hydrogen side and 8.59 on the vapor side; it separates them (`scratch-check.js` samples it, and the dark sheet shows it: `artifacts/02/r2/tube-every-stage-dark.jpg`, s16 bar).
- **Light unchanged.** A frame-by-frame screenshot compare of the step-01 deck (`9fd729f6`) against the build with items 1 and 2 only (light, reduced motion, 1920 × 1080, dsf 1): 156 frames, 5 differ, all on slide 2's footer band. Slides 5, 15 and 16 are pixel-identical in light. (R2's fixes, made after, change slide 3 and the tube's top on slides 16 and 17 in light: see R2.)
- **Assertions updated.** `scratch-check.js`: the bar test now runs in light and dark and samples the vapor band, the hydrogen band and the top, between, bottom and side edges, each equal to `--vring` (light `--ink`, dark `--slide`); a new ring test on vapor v22 samples 4 points on each of the 5 discs' rings (`--vring`) and the cyan between ring and outline, in both themes; the contrast block asserts the ring and the edges 3 : 1 or more in both themes and reports the step-01 `--ink` pairs. `chem.js`: a new check reads `--vring`, `--ink` and `--slide` in the page's theme and asserts `--vring` is `--ink` (light) or the dark `--slide` (dark), 3 : 1 or more on both fills, and slide 5's icon draws its 2 rings in it (`chem.js` 194 → 195 checks).
- **The bench in both themes** (`suite.py 7 6 --deck <bench> --only walk,back,fonts,layout,zoom --theme both`, then extras by hand and `scratch-check.js`; bench md5 `93f8d2ab810950db381bcbd1f0e37b39`): walk light and dark 34 states (max empty 29%, s14f0), back 34/34 in each, fonts PASS, zoom light and dark 124 zoomed states (min fill 64%), layout light and dark 34 frames, overlap 0 with no baseline: 9 of 9 PASS; extras PASS; `scratch-check.js` PASS 405 assertions (step 01: 330; added: the dark bar and ring tests, the `--vring` contrast rows and R2's 72 geometry assertions).

### 2. Slide 2's footer
`gen_slides.py`: the reference is "Hook · Reading §7.6.1" (was "Hook · Reading §7.6.1 (an everyday puzzle)"); `chem.js`'s expected footer updated. Footer lines on every frame (`impl01/tools/footlines.js`: each footer span's line boxes, 1920 × 1080), light and dark identical:

| Slide | Footer reference | Lines |
|---|---|---|
| 1 | Lesson 7.6 · Reading §7.6 | 1 |
| 2 | Hook · Reading §7.6.1 | 1 (the step-01 deck: 2, on frame 4) |
| 3 | Launch · Reading §7.6 opener | 1 |
| 4 | Predict · Reading §7.6 Before you read | 1 |
| 5 | Targets · Reading §7.6 Vocabulary | 1 |
| 6 | Partial pressure · Reading §7.6.1 | 1 |
| 7, 8 | Dalton's law · Reading §7.6.1 | 1 |
| 9, 10 | Mole fraction · Reading §7.6.2 | 1 |
| 11 | Air · Reading §7.6.1, §7.6.2 | 1 |
| 12 | Summary · Reading Review | 1 |
| 13 | Warm-up · Reading §7.6.1, §7.6.2 | 1 |
| 14 | Air · Reading §7.6.2 | 1 |
| 15, 16 | Over water · Reading §7.6.3 | 1 |
| 17 | Practice · Reading §7.6.3 | 1 |
| 18 | Checkpoint · Objectives 7.6.1 to 7.6.3 | 1 |
| 19, 20, 21 | Checkpoint · Objective 7.6.1 / 7.6.2 / 7.6.3 | 1 |
| 22 | Exit ticket · Objectives 7.6.1 to 7.6.3 | 1 |
| 23 | Reflect · All objectives | 1 |
| 24 | Next · Missions 7.6 | 1 |

Every footer is one line on all 156 frames in both themes (the cue and the count too; the footer 77 px tall everywhere).

### 3. Blueprint, numbers only
`unit7/blueprint.html`: exactly the eight edits, on eight lines (`git diff --numstat` 8 8; LF kept, 0 CR; md5 `8170ff2f8e2f0ad6f8e040f50fd27ff2` → `6f1572e162695a6028881e37340dc61b`; `workshop/artifacts/02/blueprint-edits.diff`):
- a. line 335, the `l76` card: "Deck: 24 slides. Checkpoint 18 to 21, predictions revisited 22, CER exit ticket 22, self-rating 23." (line 305 left as it is);
- b, c, d. the objective rows' last cells: 7.6.1 "6 to 8, 11"; 7.6.2 "9 to 11, 14"; 7.6.3 "15 to 17";
- e. line 369, C.10(C): "Deck 7.6, slides 6 to 11, 14 to 17";
- f. line 368, C.9(C), the 7.6 entry only: "Deck 7.6, slide 17";
- g. line 109, the package line: "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in Lesson 7.4, 24 in Lesson 7.6)";
- h. line 380: "(slide 4 in decks 7.1, 7.2, 7.3, 7.4 and 7.6) are revisited on slide 19 (slide 24 in deck 7.1, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4, slide 22 in deck 7.6)".
The 7.5 entries stay. A word diff shows nothing else changed.

### 4. xcheck
- `suite.py 7 6 --only walk,xcheck --theme light`: walk light 156 states PASS, **xcheck 90 of 90 pass**, 0 fail (`suite-final.txt`; the both-theme final run also gives 90 of 90). The 16 lines that failed in step 01 (the blueprint's old 7.6 numbers) now pass.
- The dry run of every registered deck (`workshop/artifacts/02/xcheck-dry-all.txt`; the per-deck compare `xcheck-dry-compare.txt`): the 20 other decks' sections are byte-identical to `workshop/artifacts/01/xcheck/xcheck-dry-before.txt` (7.4's section differs only by the file's trailing blank line, since it is no longer the last section); `l76` reads the new numbers: deck 24, checkpoints 18 to 21, predictions 22, exit 22, rating 23; objectives 7.6.1 "6 to 8, 11", 7.6.2 "9 to 11, 14", 7.6.3 "15 to 17"; C.10(C) "6 to 11, 14 to 17", union equal; exit 0, "every item found".

### 5. Dark theme
- **The dark suite first** (`suite.py 7 6 --theme dark` on the deck `c0ae6216`): 16 of 17 PASS: walk (156 states, max empty 31%, s15f4), back, fonts, keys (48), readability, print, render3d, extras, chem (195), timing, supgap (70), zoom dark (553 zoomed states, min fill 63%, Back tests 17), click (47 assertions), layout dark (156 frames, overlap 0, no baseline, 2,940 boxes), contact dark, zoomsheet dark. xcheck fails only with `ENOENT` on `<out>/walk-light.json` (the dark-only run has no light walk; 7.1's and 7.4's known limitation); in the both-theme run it passes. Nothing failed in dark, so nothing was fixed.
- **By eye** on the dark walk shots, contact and zoom sheets (and dsf 2 shots for the tube): throw (still, one, two); tube wide (start, fizz, level) and narrow (full, matched, bar, w30, y18), the chips, the bar with its new dark edges (the edge between the two bands shows); mix (the box, the marks, the bars, the legend), alone, share, mass, air (bars, chip, axis), vapor (the new dark ring on every disc; slide 5's icon shows both rings), slide 5's legend, slide 11's table, slide 12's review table and Write card, slide 15's vapor-pressure table, the Write cards of slides 12, 13, 17, 19 to 21 and 22, the timers. Nothing unreadable, cut or misplaced. The picked-option style, clicked (slide 6's check: A, the wrong one, then B, the right one; slide 4's Predict now): A gets the red border, ✗ and its feedback; after B, A's mark clears and B gets the green border, ✓ and "Right."; the Predict-now pick fills solid `--accent` with the others at 0.4.
- **Ratios in both themes** (`workshop/artifacts/02/contrast.txt`; every row of `artifacts/01/tables/contrast-76.txt`, plus the strokes, the DOM sweep and the picked options). Light / dark:
  - text tokens on `--slide` / `--card` / `--card2` / `--water`: `--temp` 4.97 / 5.07 / 4.60 / 4.02 and 8.44 / 7.43 / 7.87 / 5.15; `--an` 6.66 / 6.79 / 6.17 / 5.38 and 8.49 / 7.48 / 7.92 / 5.18; `--e` 6.88 / 7.01 / 6.37 / 5.56 and 8.08 / 7.11 / 7.53 / 4.93; `--accent` 8.04 / 8.20 / 7.45 / 6.50 and 8.91 / 7.85 / 8.31 / 5.44; `--warm` 6.11 / 6.23 / 5.66 / 4.94 and 10.01 / 8.82 / 9.34 / 6.11 (light `--temp` on `--water` 4.02: no `--temp` text is drawn on the water; the water's chip has its own fill);
  - the DOM text of every frame (1,711 items a theme): none under 4.5; lowest 5.07 (light, slide 5's "T" badge) and 6.96 (dark, slide 23's "Review:" lines);
  - canvas labels and chips (bench): lowest the `--temp` chip 4.60 (light) and the `--an` chip 6.55 (dark); outlines, marks, rings and lines lowest 6.73 / 7.99 (the wall-hit marks);
  - the two strokes: 6.74 / 8.59 and 11.36 / 14.47 (above);
  - picked options: wrong text 11.55 / 13.12, border 6.11 / 7.17; right 11.60 / 12.19, border 6.17 / 8.60; Predict now 8.04 / 8.91;
  - species fills, carried by their 3 px `--ink` outline (13.80 / 14.38 on the panel): N₂ 5.74 / 2.88, O₂ 3.66 / 4.52, Ar 4.28 / 3.86, He 2.44 / 6.76, water vapor 2.05 / 8.08, hydrogen 1.21 / 13.61; CIEDE2000 of `#4fc3dc`: light 40.4, 40.7, 38.6 against `--an`, `--accent`, nitrogen; dark 19.9, 16.2, 38.6;
  - **one stroke under 3 : 1 that no outline carries**: `--line` on the panel, 1.54 / 1.78, as slide 7's dashed outlines of the boxes not yet filled (plan section 4: "a dashed --line outline"). Not changed (Open questions 1). The other `--line` uses are the panel's border and fills inside `--ink` outlines.

### 6. Final suite
`python3 tools/slides-kit/suite.py 7 6 --theme both --matrix --out <scratch>/final`, run in the background to its end (2,310 s, exit 0; `workshop/artifacts/02/suite-final.txt`), on the deck `c0ae6216`:

| Audit | Light | Dark |
|---|---|---|
| walk | PASS: 156 states, max empty 31% (s15f4) | PASS: 156 states, max empty 31% (s15f4) |
| back | PASS: 156 forward, 156 back | PASS: 156 forward, 156 back |
| fonts | PASS | (the both-theme suite runs fonts once; the dark-only run: PASS) |
| zoom | PASS: 553 zoomed states over 156 frames (re-flow 343, transform 210), min fill 63%, Back tests 17; matrix 12 cells, 2,652 states, **0 fails** | PASS: the same; matrix 12 cells, 2,652 states, **0 fails** |
| layout | PASS: 156 frames, 24 option lists (13 stacked, 11 in a row), max empty 31%, clipped or ellipsized text 0, **overlap 0** intersections on 0 frames, **no baseline**, 2,940 boxes | PASS: the same, **overlap 0**, **no baseline** |
| contact | PASS: 100 + 56 shots | PASS: 100 + 56 shots |
| zoomsheet | PASS: 101 shots | PASS: 101 shots |
| chem | PASS: 195 checks (the suite runs it without a theme, so light) | PASS: 195 checks (`chem.js dark`, run alone; its `--vring` check reads the dark `--slide`, 8.59 and 14.47) |
| keys, readability, print, render3d, extras, timing, supgap, click, xcheck (theme-free) | PASS: keys 48 checks; readability; print 24 slides, 156 frame lines, 19 PDF pages; render3d; extras; timing period 1 40.5 min, period 2 41.75 min; supgap 70 pairs; click 9 graded checks, 3 Predict-now questions, 47 assertions; **xcheck 90 of 90** | |

23 of 23 pass, 0 fail. The zoom matrix per theme (`workshop/artifacts/02/zoom-matrix.txt`): 1024 × 768, 1366 × 768, 1536 × 864 and 1920 × 1080, each at × 1, × 1.25 and × 1.5, 221 zoomed states a cell: light 2,652 states, 0 fails; dark 2,652 states, 0 fails. The sheets of this run are in `workshop/artifacts/02/deck/` (JPEG, split at the gutters between rows to stay under 800 KB).

### 7. Rebuild check
- **Frame texts** (`workshop/artifacts/02/frame-text-diff.txt`): every frame's visible DOM text, footer (reference, cue, count), label, note, canvas texts and each slide's notes block, step-01 deck against the final deck: 5 of 804 lines differ, all the footer reference of slide 2, frames 0 to 4. The walk audit's JSON records each frame's cue (identical in both runs) but not its text, so the texts were read by a scratch script (`impl01/tools/textwalk.js`) the same way from both decks.
- **Pixels, light** (for the record; the same compare as item 1, on the final deck): slide 2's footer (frames 0 to 4); slide 3 frames 0 to 5 (R2: the flask, the delivery tube, the clipped tube; 18,562 to 18,648 px in [152, 176, 906, 632]); slides 16 and 17, 282 to 331 px of one level (255 → 254) at the tube's chamfered top (R2's clip); slides 19 to 21, 11 px in one row of a running timer bar (the same deck against itself gives the same 11 px). Nothing else.
- `build.py --all`: exit 0; the 20 other decks keep the reference md5s (Verification), 7.6 rebuilds to the same `c0ae6216`, and `git status` shows no deck changed.

### 8. README
`tools/slides-kit/README.md`, additions only, no line reflowed (`git diff --numstat` 9 2: two lines extended, seven added): line 3's deck list ("`unit7/slides-7-3.html`, `unit7/slides-7-4.html` and `unit7/slides-7-6.html`)"); the handoff sentence after 7.4's (the brief's words); the docs table row for `docs/handoff-7-6.md` after 7.4's; the `gen_scratch.py` row (", as does 7.4, and so does 7.6;"); the build example `python3 build.py 7 6  # 7.6 -> unit7/slides-7-6.html`; the Build markers line "Lesson 7.6 (built, `unit7/slides-7-6.html`): `01-head-76`, `02-runtime`, `02b-shared`, `sims-76`, `slides-76`, and the CSS marker `css-76` (it has a `css.css`)."; the xcheck dry-run example for 7.6 after 7.4's (`"lesson": "7.6"`, `"section": "l76"`, `"next": "case"`, `"form": "unit6"`, `"teks_rows": {"C.10(C)": ["7.6.1", "7.6.2", "7.6.3"]}`, the three objectives).

### 9. Handoff
`tools/slides-kit/docs/handoff-7-6.md` (new), in the structure of `handoff-7-4.md`: deck facts (24 slides, 156 frames, the 9 checks and their letters, the 3 Predict-now answers, the periods and minutes, the build and suite commands and markers, the step-02 run, the rejected deck never read); the 15 timers, read from the deck; the eight animations and 33 stages with slides and hosts; the engine (the `pbox` slice md5, the two- and three-gas box at 7.1's gasBox geometry, tau 0.03 s and why, the speeds, cap and slowdown); the models and numbers (the tube in both layouts and its R2 geometry, `TUBE.at` against `U2.overWaterSim.at`, the vapor pressures and the vapor sketch's disc counts, air with the Standard Atmosphere and the depth, the sketches; `facts.js` and its agreement with the reading); the color code in light and dark with item 5's ratios, `#4fc3dc` and its ring (light `--ink`, dark `--vring`) with its CIEDE2000 distances, the thin bands to scale; the bench (405 assertions) and the end-state sheets; readability (the 35-word gate and report 01's cuts); known limitations (the zoom exclusions, tables row by row, the zoom audit's boxes, the thin bands, the `--line` dashes, the water's surface, the 26 °C model, the bench extras, the dark-only xcheck); the next work (slide 24's Next line, the models to copy, the blueprint's shared lines g and h); the blueprint form (`unit6`, the eight edits, no xcheck change).

## R1: slide 17's you-do answer (18 °C, 51.3 mL, 2.065 kPa)
- **The arithmetic.** P_H₂ = 99.2 − 2.065 = 97.135 kPa (97.13527 from the unrounded 2.06473); n = 97.135 × 0.0513 ÷ (8.314 × 291.15) = 0.0020586 mol, which rounds to 0.002059; m = 0.002059 × 24.305 = 0.0500 g. `facts.js` gives 0.0020585788 (with 97.13527 kPa) and 0.0020586791 (with the printed 97.14); the mass 0.050034 g.
- **The rendered frames** (deviceScaleFactor 2, light; `workshop/artifacts/02/r1/`): frame 10 shows the you do's Write card (frames, the units bank, the 3 min timer) and no answer; frame 11 reads "P_H₂ = 97.14 kPa; n = 0.002059 mol H₂; 0.0500 g Mg" (`s17-f11-answer-dsf2.jpg`).
- **Every place that quotes the you do's moles** says 0.002059 mol: the answer line `s17-ya` (frame 11), slide 17's notes block and frame 11's note ("P_H₂ = 99.2 − 2.065 = 97.14 kPa; n = (97.14)(0.0513) ÷ [(8.314)(291.15)] = 0.002059 mol H₂; × 24.305 g/mol = 0.0500 g Mg"), and `chem.js`'s `['you do n', nYD, ['0.002059']]` (with nYD = 97.14 × 0.0513 ÷ (R × 291.15)); the mass stays 0.0500 g. No checkpoint or exit text quotes the you do. The other values are other cases and are right: 0.002058 is the I do (22 °C, 52.3 mL; slide 17 frames 2 to 4 and its notes, slide 21's frame-5 note, slide 22's notes and its frame-6 sample, all the 22 °C case), 0.002057 the we do (30 °C), 0.002114 the I do with 99.2 kPa uncorrected. In the built deck: 0.002059 three times, 0.002058 twelve, 0.002057 twice, 0.002114 four, 0.002102 twice (the you do worked with 99.2 kPa uncorrected, 0.05110 g, the notes' "wrong numbers to expect").
- **Changed:** nothing.

## R2: the apparatus drawings
**What I checked.** `tube` on slides 3 (wide: start, fizz, level), 16 (narrow: full, matched, bar) and 17 (narrow: matched, w30, y18), and the bench's nine tube slides (x04 to x12, the same stages, `matched` in two rooms), at deviceScaleFactor 2, in light and dark, reduced motion (each stage's end state), on every frame where a tube host shows (the shots of each distinct state: `impl01/tubeshots/` before, `impl01/tubeshots2/` after, `impl01/tubeshots-bench/`), plus slide 3's fizz moving at 0.9, 1.5 and 2.2 s with motion on. For each: the delivery tube leaves through the stopper and bends outside the flask; nothing passes through glass (the flask wall, the trough wall, the inverted tube's wall); the tube passes over the trough's rim; its far end opens under the inverted tube's mouth, below the water line; the inverted tube's mouth is below the water surface; its scale grows downward (20, 40, 60 mL from the closed end); in the narrow layout the tube comes in from the edge above the trough's rim.

**What was wrong (step 01), on slide 3's three stages and the bench's three wide slides, in both themes:**
1. The delivery tube started at the stopper's top and bent 7 to 9 px above it: it did not pass through the stopper, and its bend lay almost on it.
2. The inverted tube's gas and water were filled as rectangles, so the water showed outside its chamfered top corners (clearly on slide 3's start in light; faintly in dark; on slides 16 and 17 by a pixel's antialiasing).

Everything else held on every stage before the fix: the wide run 245 px above the rim, the narrow entry 22 px above it from the room's left edge; down inside the trough 24 px (wide) or 20 px (narrow) from the wall; along the floor 18 px above it, passing 12 px or more under the mouth; the end 24 px under the outside water line, inside the tube (15.5 px above the mouth on start and full, 75 to 105 px on the lowered stages) and under both water lines; the mouth 39.5 to 108.7 px under the water surface; the scale 20, 40, 60 mL downward at 4.2 (wide) or 4.4 (narrow) px a mL.

**What I changed** (`sims.html`, the `tube` drawing only; the light pixels change on slide 3 and, by antialiasing, at the tube's top on slides 16 and 17):
1. The flask is a little smaller (body 190 → 165 px, neck 60 → 52 px), so the delivery tube can rise 40 px out of the stopper before it bends within the same room.
2. The delivery tube starts 22 px inside the neck (below the stopper), rises through the stopper and bends 40.4 px above its top; the fizz's bubbles start at the ribbon and follow it.
3. The tube's gas and water are clipped to its outline (the chamfered top), the same polygon that strokes it.
4. `meta().cur.geo` exposes the geometry (the delivery tube's path and width, the glass width, the rim, the trough, the tube's walls, top, mouth, inner level, scale and marks, the flask's outline and stopper), for the bench.

**The assertions** (`scratch-check.js`, `TUBEGEO`, run on each of the bench's nine tube slides: 8 a slide, 72 in all, PASS): 1. the delivery tube's centre line stays 6 px or more from the glass of the trough, the inverted tube and the flask (past both half-widths); 2. it crosses the trough's wall lines 6 px or more above the rim; 3. its end lies between the tube's walls, above the mouth, and under both water lines by more than its half-width; 4. its last run is vertical and enters through the mouth from below; 5. the mouth is more than 6 px under the water line; 6. the marks sit at the closed end + v × px-per-mL, increasing (20, 40, 60 mL); 7. wide: it starts inside the neck below the stopper, rises within the stopper's span and bends 20 px or more above the stopper; 8. narrow: it starts at the room's left edge, 6 px or more above the rim, with a horizontal first run. After the fix, by eye on the same frames and themes: every rule holds (`workshop/artifacts/02/r2/tube-wide-before-after.jpg`, `tube-every-stage-light.jpg`, `tube-every-stage-dark.jpg`, `fizz-moving-light.jpg`, `fizz-moving-dark.jpg`).

## Teacher's rule: small screens
The viewports, from the matrix's own list (`audits/zoom.js`): **phone**: none; **tablet**: 1024 × 768; **laptop**: 1366 × 768 and 1536 × 864; **projector**: 1920 × 1080 (each at device scale factors 1, 1.25 and 1.5). The layout audits measure at 1920 × 1080. No audit and no matrix cell failed in either theme, so nothing is listed as "small screen, waived by the teacher's rule", and nothing on the projected slide was made smaller or more cramped.

## Verification
- `python3 tools/slides-kit/build.py 7 6`: `unit7/slides-7-6.html` 338,565 bytes, 2,872 lines, md5 **`c0ae62169b880bb80a89c7ba9aa79f77`** (step 01: `9fd729f6cfcd29503825ef3c328e974d`). The registry is unchanged; `sims.html`'s `pbox` slice is byte-identical to 7.1's (9,134 bytes, md5 `9f563da26a677198386a9cfd90b27c78`).
- `python3 tools/slides-kit/build.py --all`, exit 0; every reference md5 unchanged:

| Deck | md5 | | Deck | md5 |
|---|---|---|---|---|
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 | | 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 | | 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 3.1 | fc71d7c28273a4482df585531946a64c | | 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b | | 6.4 | 6304c51deec914c3d57f4e020f518264 |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 | | 6.5 | c447f0ac53818b335719ec7ec65df645 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 | | 6.6 | 0b10674de0ee21a70fd5026821398223 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 | | 7.1 | 5cce4e8e802a15ef79aaeb615c79b0d4 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 | | 7.2 | 150d619dead870595509d0059b792b80 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 | | 7.3 | dc327a29a4d8611327a7ff659e15eb22 |
| 5.5 | 4c00c2f2362c353084281678d3145498 | | 7.4 | 9acd0f50167c1a662c060628022ab23a |

- No ellipsis character (U+2026) in the built deck, the 7.6 parts, the handoff, this report, the README's and the blueprint's added lines or the text artifacts (`grep` 0). Four checks in the parts held the character literally since step 01, to look for it; after the final suite they spell it `\u2026` (Deviations 7), with the same behaviour: `build.py 7 6` gives the same md5 and an identical `slides.html`, `chem.js` PASS 195 in light and in dark, the bench `93f8d2ab` and `scratch-check.js` PASS 405.
- **Artifacts** (`workshop/artifacts/02/`, no PNGs): `deck/` the final run's sheets, `contact-light-1a.jpg`, `-1b.jpg`, `contact-light-2.jpg`, `contact-dark-1a.jpg`, `-1b.jpg`, `contact-dark-2.jpg`, `zoomsheet-light-1a.jpg`, `-1b.jpg`, `zoomsheet-dark-1a.jpg`, `-1b.jpg` (each under 800 KB); `zoom-matrix.txt` (per theme); `suite-final.txt` (the final run, chem alone in dark, the item-4 run, the dark-only run); `contrast.txt`; `blueprint-edits.diff`; `xcheck-dry-all.txt` and `xcheck-dry-compare.txt`; `frame-text-diff.txt`; and, beyond the brief's list, `sheets/endstates-light.jpg` and `-dark.jpg` (the handoff's end-state sheets: the 35 frames where a host enters a stage, reduced motion), `r1/` (slide 17 frames 10 and 11 at dsf 2) and `r2/` (the tube before and after, every tube stage in each theme, the fizz moving).

## Repo state
The orchestrator's WIP commits `adb9b1c6` and `8ce2fdbd` hold most of this step. `git status --short` at the end:
```
 M tools/slides-kit/docs/handoff-7-6.md
 M workshop/reports/02-final-7-6.md
 M tools/slides-kit/parts/lessons/7-6/chem.js
 M tools/slides-kit/parts/lessons/7-6/facts.js
 M tools/slides-kit/parts/lessons/7-6/gen_slides.py
 M tools/slides-kit/parts/lessons/7-6/zoomchecks.js
?? workshop/artifacts/02/deck/
?? workshop/artifacts/02/suite-final.txt
?? workshop/artifacts/02/zoom-matrix.txt
```
Every path this step changed since `c2e0c006` is one the brief allows: `tools/slides-kit/parts/lessons/7-6/**` (`chem.js`, `css.css`, `facts.js`, `gen_slides.py`, `scratch-check.js`, `sims.html`, `slides.html`, `zoomchecks.js`), `unit7/slides-7-6.html` (by `build.py 7 6` only), `unit7/blueprint.html` (the eight edits), `tools/slides-kit/README.md` (additions), `tools/slides-kit/docs/handoff-7-6.md` (new), this report and `workshop/artifacts/02/**`. No change to `registry.json`, shared parts, the 7.1 or 7.4 parts, audits or `xcheck.js`; no git state changed by me.

## Deviations
1. **Item 7's frame texts were not read from the walk logs.** The walk audit's log and JSON hold each frame's cue and stage, not its text; so a scratch script (`impl01/tools/textwalk.js`) read every frame's screen text, footer, label, note, canvas texts and notes the same way from the step-01 deck and the final deck. The walk JSON's cues of the two runs agree as well.
2. **R2 changes the light theme on slide 3**, and by a pixel's antialiasing at the tube's chamfered top on slides 16 and 17. Item 1 keeps the light theme as it was, and it does (the compare before R2: only slide 2's footer); R2's fixes (the remark asks for them) are the only other light change, so the light contact sheets of step 02 differ from step 01's there and nowhere else (item 7's pixel compare).
3. **The flask is smaller** (body 190 → 165 px, neck 60 → 52 px) so that the delivery tube can rise 40 px above the stopper in the same room; plan section 4 gives no flask size.
4. **Artifacts beyond the brief's list**: `xcheck-dry-compare.txt`, `sheets/endstates-light.jpg` and `-dark.jpg` (the end-state sheets the handoff names; step 01 had none), `r1/` and `r2/` (the dsf 2 evidence for R1 and R2, scaled JPEGs). No PNGs.
5. **`chem.js` has one more check** (194 → 195: `--vring` in the page's theme and slide 5's icon), and `scratch-check.js` runs the bar and ring tests in both themes in one run (405 assertions).
6. **The README's `gen_scratch.py` row** reads ", as does 7.4, and so does 7.6;" (the brief: add 7.6 to ", as does 7.4"; text added only, the line not reflowed).
7. **The ellipsis character in four checks.** The brief: no ellipsis character anywhere. `chem.js` (two regexes), `facts.js` (`NO_MARKS`) and `gen_slides.py` (its assert) held U+2026 literally to look for it, and a comment in `zoomchecks.js` used it; after the final suite I wrote the first four as `\u2026` and the comment as "fill and the rest". No behaviour changes (Verification); the suite was not run again for it.

## Open questions
1. **Slide 7's dashed outlines** of the boxes not yet filled are `--line`, 1.54 : 1 (light) and 1.78 : 1 (dark) on the panel, under the 3 : 1 for strokes, and no outline carries them. Plan section 4 asks for "a dashed --line outline", and the outline only says "the same size box" (the filled box beside it and the caption say it too), so I left it. A `--muted` dash would give 7.02 / 8.23; it would change slide 7's frames 0 to 3 and slide 8's in both themes. Yours or the teacher's call.
2. **The water's surface** in the trough, the flask and slide 15 is the `--water` fill's own edge, 1.26 / 1.44 on the panel, inside the 4 px `--ink` glass; where the levels matter the dashed `--muted` line (7.02 / 8.23) or the `--ink` bracket marks them. The same as 7.4's tub, reported, not changed.
3. **Tables zoom row by row** (7.4's open question, unchanged): a column unit needs a runtime change.
