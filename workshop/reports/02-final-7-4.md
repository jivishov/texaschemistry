Status: done. Deck `unit7/slides-7-4.html`, md5 9acd0f50167c1a662c060628022ab23a. Final suite (`--theme both --matrix`): 23 of 23 audit runs pass, xcheck 103 of 103, zoom matrix 0 fails in 2,700 measured states a theme, layout overlap 0 in both themes with no baseline, chem 207 checks in each theme. The sixteen other decks are byte-identical after `build.py --all`. One change beyond the brief: slide 22's zoomed prompt (Deviation 1).

# Report 02: Deck 7.4, final step (R1, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Lesson: 7.4 · Brief: `workshop/briefs/02-final-7-4.md` · The working tree is on top of the orchestrator's commit adb43507 (the gate accepted with R1).

Files changed in this step:
- `tools/slides-kit/parts/lessons/7-4/`:
  - `sims.html`, assembled from the scratch sources; the `pbox` copy is still identical to 7.1's (9,134 bytes);
  - `gen_slides.py` and `slides.html` (which `gen_slides.py` writes);
  - `css.css`, `facts.js`, `chem.js` and `scratch-check.js`.
- `unit7/slides-7-4.html`, through `build.py 7 4` only.
- `unit7/blueprint.html`: the eight edits.
- `tools/slides-kit/README.md`: additions only.
- `tools/slides-kit/docs/handoff-7-4.md`: new.
- This report and `workshop/artifacts/02/`.

No change to `registry.json`, the shared parts, the 7.1 parts, the audits, `xcheck.js`, `build.py` or `suite.py`.

## Done

### 1. R1: slide 18's `thr30` badge
The I-do night is now filled at the exact threshold the I do computes, so the badge and the worked answer show one value.
- **The fill:** `sims.html` sets `const FILL_THR=TIRE.threshold;`.
  - It is computed in code, never typed: the threshold inverts Gay-Lussac's law from `WARN`. 26.25 + 14.7 = 40.95 psi absolute; × 297.04 K ÷ 272.04 K = 44.713 psi; gauge 30.013 psi.
  - Before, the fill was `+fix(TIRE.threshold,1)`, which is 30.0 psi; that trace ended at 26.24 psi and printed "26.2".
- **The trace:** 30.01, 27.92, 27.09, 26.67, 26.25 psi. It ends on the warning line, `|final − WARN| < 1e-9`.
- **The chips:**
  - at 4 PM: "4 PM · 75 °F" and "gauge: 30.0 psi";
  - at 6 AM: "6 AM · 30 °F" and "**gauge: 26.25 psi**". Two decimals appear only here, through `gaugeDp(s,i)`, which gives 2 for `thr30` at its last step and 1 everywhere else.
- **The lamp:** lit, because 26.25 ≤ `WARN` (the reading's rule).
- **`meta()`:**
  - the `thr30` trace's `finalText` is "26.25";
  - `chips` holds the end chips;
  - a new `chipsStart` holds the 4 PM chips, so the bench can assert both.
- **The chip column:** it is as wide as the widest chip it can show. That now includes "gauge: 26.25 psi" (`plan()`), so the column is 18 px wider on every `tire` stage. This changes the pixels of slide 17 (frames 2, 3, 4 and 10) and slide 18 (frames 0 to 9); see Deviations.
- **`facts.js`:**
  - `TFILL.thr30` is `THRESH`;
  - the ARITH row "the threshold fill's 6 AM reading" is now `tireAt(THRESH,4)` = 26.25;
  - the `tire` stage check asserts the 26.25 end, its text, "gauge: 26.25 psi" and the start chips.
- **`chem.js`:**
  - "the tire night" asserts `tireAt(THRESH,4)` = `WARN` (to 1e-9), prints "26.25", and the fill prints "30.0";
  - the check against the reading's own `U2.tireSim.tireAt` now runs the fills 35, 29 and the exact threshold.
- **`scratch-check.js`:** 26.24 → 26.25, the reading-model check with the exact threshold, and the chips at 4 PM and at the end.
- **The notes and the I-do card (`gen_slides.py`):** every number for this case now agrees.
  - The I-do card prints 40.95 psi, "40.95 psi × 297.04 K ÷ 272.04 K =", 44.71 psi and "30.0 psi.".
  - Frame 5's note now reads "…a tire filled to 30.0 psi at 4 PM ends at 26.25 psi at 6 AM, on the line, and the lamp lights." (it said 26.2).
  - The slide's general note: "The picture's thr30 night starts at the exact threshold (30.0 psi on its 4 PM chip) and ends at 26.25 psi, at the warning point, and its lamp lights." (it said the night ends at 26.24 psi).
  - The canvas's alt text says "ends at 26.25 psi".
  - The I-do card itself did not change.
- **Bench:** `build.py 7 4 --scratch` and `scratch-check.js`: **PASS 396 assertions**, exit 0. It ran again on the final parts, after item 4's slide-22 fix (`artifacts/02/scratch-check-bench.log`).
  - Its tire line: "the 30.013 psi trace 30.01, 27.92, 27.09, 26.67, 26.25 psi over the 35 psi trace (muted), ending "26.25"; the chips 4 PM · 75 °F, gauge: 30.0 psi at 4 PM and 6 AM · 30 °F, gauge: 26.25 psi at the end; the lamp lit".
- **`chem.js`:** PASS 207 checks (light, in the suite; dark: item 5).

### 2. The blueprint, numbers only (`unit7/blueprint.html`)
I made the eight edits a to h of the brief and nothing else.
- `git diff --numstat`: 8 8, on lines 109, 256, 257, 258, 275, 363, 366 and 380.
- LF kept, no CR. md5 90f0d02cbf502135a97c9a442f91d49b.
- In section `l74` only:
  - a: "Deck: 25 slides. Checkpoint 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.";
  - b, c, d: the Slides cells "6, 7", "8 to 11" and "12, 13, 16, 17". The objective wording is unchanged.
- e: "Deck 7.4, slides 6, 7" in the C.10(A) row. The 7.2 and 7.3 entries are unchanged.
- f: "Deck 7.4, slides 6 to 13, 16, 17" in the C.10(B) row.
- g: "Teacher deck of 21 slides (26 in Lesson 7.1, 25 in Lesson 7.4)."
- h: "The three predictions from slide 3 (slide 4 in decks 7.1 and 7.4) are revisited on slide 19 (slide 24 in deck 7.1, slide 23 in deck 7.4), and".
- The same old deck line in the other lessons' sections was left as it was.
- The diff is `artifacts/02/blueprint-edits.diff` (`git diff unit7/blueprint.html`).

### 3. xcheck, unchanged
- **`suite.py 7 4 --only walk,xcheck --theme light`:** **xcheck 103 of 103 pass.** The 14 lines that failed in reports 01 and 01a, all on the blueprint's old numbers, now pass. Log: `artifacts/02/xcheck-light.log`.
- **The dry run of every registered deck** (`artifacts/02/xcheck-dry-all.txt`; the per-deck compare is `artifacts/02/xcheck-dry-compare.txt`):
  - the 16 other decks' sections are byte-identical to `artifacts/01/xcheck/xdry-before.txt` (the same md5 per section);
  - the `l74` block reads the new numbers;
  - "xcheck --dry: every item found".

### 4. The dark theme
**The dark suite first** (`suite.py 7 4 --theme dark`, matrix off; `artifacts/02/suite-dark.txt`). 16 of 17 audits pass:
- walk dark: 179 states, max empty 31% (s16f9);
- back: 179 forward and 179 back;
- fonts; keys 48; readability; print (20 pages); render3d; extras;
- chem 207; timing 43.75 + 37.5 min; supgap;
- zoom dark: 651 states, min fill 62%, Back tests 20;
- click: 43 assertions;
- layout dark: 0 overlaps, no baseline, 3,620 boxes;
- contact and zoom sheets.

The one fail is xcheck, which stops with `ENOENT …/walk-light.json`. `suite.py` hands xcheck `<out>/walk-light.json`, which a dark-only run does not write. 7.1's step 02 met the same thing. The both-theme run in item 5 runs xcheck (103 of 103).

Nothing in the dark run failed on the deck, so no lesson change was needed for the dark theme.

**By eye on the dark sheets.** I checked the dark contact and zoom sheets, plus full-size dark shots of every animation's stages (in my scratch folder), against the brief's list. Each was right:
- **bottle (slide 2):**
  - the bottle and balloon outlines, the bowl, the three steam wisps and the four ice cubes, each with its light `--ink` edge;
  - the `--ink` labels.
- **norther (slide 3):**
  - the pale sky band graying as the slate cloud band comes in; the band carries its `--ink` edge;
  - the four wind lines;
  - the house and car;
  - the frost on the roof, the car's windows and the windshield;
  - the clock chip;
  - the dashboard lamp, unlit gray, then lit amber on its dark panel.
- **heat (slides 6, 7, 14):**
  - the cylinder's light outline on the dark `--card`;
  - N₂ `#3050f8` discs, each with a light 3 px outline;
  - the 6 px `--an` marks outside the walls and on the piston face;
  - the pins on the pinned path;
  - the push arrow;
  - the chips: `--temp` temperature, `--e` energy, `--ink` volume;
  - the legend.
- **bath (slides 8, 10, 12, 13):**
  - the `--water` tub, the flask and balloon;
  - the steel bulb (`--metal` with an `--ink` edge), the tube and the sensor with its `--an` digits;
  - the dashes during a move, the chips and the hot-water label.
- **plot (slides 9, 10, 11, 13):**
  - the axes, ticks and titles;
  - the `--ink` and `--an` rings, the solid and dashed lines;
  - the crossing ring and its `--temp` label;
  - the K axis.
- **soft (slide 16):** the bag with its zigzag seals, and the chips.
- **tire (slides 17, 18):**
  - the dark tire, carried by its `--ink` edge, and the pale frost rim;
  - the chips and the lamp;
  - the `--muted` and `--an` traces, the dashed warning line and its label;
  - the clock labels.
- **The readings tables (slides 8, 10), the timeline (slide 11; the years in `--e`), the review table (slide 14), and the cross-out card (slide 16; the `--bad` strike lines over `--ink` text).**
- **The picked-option style** (`artifacts/02/picked.jpg`, both themes):
  - On slide 6's check, A clicked shows the `--bad` tint, ✗ and its feedback. Then B clicked shows the `--ok` tint, ✓ and its "Right." line, and A's wrong mark is cleared.
  - On slide 4, the Predict-now pick of B is solid `--accent`; the other options are at 0.4.

**A fault found by eye on the zoom sheets: slide 22's prompt.** It was not a dark-theme fault and the audits did not catch it.
- **The fault:** on slide 22 (frames 0 to 4), the zoomed prompt ran 465 px past the screen (right edge 2,385 of 1,920) in both themes.
  - `nb_text` joins the working "4.00 L × (80.0/100.0) × (270.15/300.15) = 2.88 L." with no-break spaces, so the re-flowed clone at 2.2 × could not wrap it.
  - The zoom audit passes this state, because it flags clipped text (hidden overflow, an ellipsis), not text that overflows visibly.
- **The fix, in lesson parts only:**
  - `gen_slides.py` puts the working in `<span class="eqz">`, with one plain space after its second "×".
  - `css.css` adds `.eqz{white-space:nowrap}.zflow .eqz{white-space:normal}`.
  - On the slide the span stays on one line. In the zoom's clone it may break at that one space.
  - Built: `<span class="eqz">4.00&nbsp;L&nbsp;×&nbsp;(80.0/100.0)&nbsp;× (270.15/300.15)&nbsp;=&nbsp;2.88&nbsp;L.</span>`.
  - A `<wbr>` was tried first and dropped: it breaks on the slide too, which changed the 1 × line breaks.
- **Checked:**
  - **Pixels:** the slide's pixels change only by antialiasing on s22 f0 to f4; the 1 × line breaks are the same.
  - **The zoomed prompt:** four lines, inside the card (`artifacts/02/zoom-s22-prompt-before-after.jpg`).
  - **A scratch overflow probe** (`zover.js`), which tests each text element's box against its card and the slide at 1 ×, and against the re-flowed box and the screen in every zoomed state:
    - before the fix: 5 states over, all on slide 22;
    - after: 0 of 651 zoomed states, in light and in dark;
    - 0 at 1 ×;
    - log: `artifacts/02/zoom-overflow.txt`.
  - **The fast audits** on the fixed deck all pass.
  - **The bench** passes 396 again.
- See Deviations and Open questions.

**Contrast** (`artifacts/02/contrast.txt`, measured on the final deck 9acd0f50 in both themes). It covers:
- every row of `artifacts/01/tables/contrast.md`: the token matrix on `--slide`, `--card`, `--card2` and `--water`, read from the deck's resolved CSS variables;
- the bench's canvas checks (labels, chips, outlines, rings, marks, lamp and fills);
- a DOM sweep of every frame's text in both themes;
- the named rows of the brief;
- the picked options.

No text is under 4.5 : 1 and no stroke is under 3 : 1. The lowest values, light / dark:
- **Text:**
  - the DOM sweep (1,615 items a theme): 5.07 / 6.96. Light's lowest is slide 5's white "T" on its `--temp` badge; dark's is slide 24's `--muted` "Review:" line. 0 items under 4.5.
  - canvas labels: the `--temp` chip 4.60 / 6.59; "the norther" on the gray sky 7.52 / 5.20; the sensor's `--an` digits 6.17 / 7.92; "steel bulb" on `--water` 11.04 / 9.33;
  - the timeline years `--e` 7.01 / 7.11;
  - the readings tables 6.43 / 7.70 (slide 8) and 6.43 / 8.16 (slide 10);
  - the review table 13.92 / 13.46; the cross-out text 8.20 / 7.85;
  - picked options: wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now 8.04 / 8.91;
  - the wrong option's badge 5.99 / 8.14 and the right one's 6.17 / 9.13.
- **Strokes:**
  - every `--ink` outline: 11.04 / 9.33 or more;
  - rings: `--an` 6.17 / 7.92; the zero ring `--temp` 4.60 / 7.87;
  - marks: 6.73 / 7.99; the face marks on the plate 6.17 / 7.92;
  - dashed lines `--muted`: 7.02 / 8.23;
  - the strike lines `--bad`, 5 px: 6.11 / 7.17;
  - the wrong and right option borders: 6.11 / 7.17 and 6.17 / 8.60;
  - the lit lamp on its panel: 4.69 (both themes);
  - the frost rim on the tire: 12.01.
- **Reported, not changed:**
  - **Fills, each carried by its outline or edge:**
    - N₂ on `--card` 5.79 / 2.70 (its outline 13.92 / 13.46);
    - the dark lamp panel on the dark panel 1.04 (its edge 14.38);
    - `--metal` on `--water` 3.98 / 4.99;
    - the cloud band on the gray sky 4.32 / 1.32;
    - the dark tire on the dark panel 1.24;
    - `--water` on `--card` 1.26 / 1.44.
  - **A token pair under 4.5:** light `--temp` on `--water` is 4.02. No `--temp` text is drawn on the water.
  - **The shared style:** the unclicked option border is 1.56 / 1.67, and the options dimmed to 0.4 read 2.27 / 2.47 faded (7.1 reported 1.85 / 2.44 for the same rule).

### 5. The final suite
`suite.py 7 4 --theme both --matrix --out <scratch>/final`, run in the background with a 7,200,000 ms timeout. The run completed: 23 of 23 audit runs pass, 0 fail, 2,477.9 s (41 min), exit 0. It was not cut off. The log is `artifacts/02/suite-final.txt`. The table is under Verification.

`chem.js` alone in the dark theme (`suite.py 7 4 --only chem --theme dark --out <scratch>/chemdark`): **PASS 207 checks**, exit 0 (`artifacts/02/chem-dark.txt`), the same count as the final suite's light run.

### 6. Rebuild check
**Frame texts against the 01a deck** (f4644ee1…, a copy from `git show HEAD:unit7/slides-7-4.html`): **14 of 179 frames differ, all expected** (`artifacts/02/frame-text-diff.txt`).
- **How:** the walk JSON holds no frame text, so I walked both decks frame by frame in the same order with a scratch script (`textwalk.js`: light, reduced motion, 1920 × 1080, as 7.1's step 02 did). Per frame it records:
  - the visible DOM text of the slide (each element's own text);
  - the footer cue, the frame's note and its label;
  - every string the slide's canvases draw with `fillText`.
- **Totals:**
  - 01a: 1,642 DOM items and 1,119 canvas strings;
  - now: 1,647 DOM items and 1,119 canvas strings.
- **Slide 18, frames 5 to 13 (R1):** the canvas string "gauge: 26.2 psi" became "gauge: 26.25 psi". On frame 5 the note also changed: "…ends at 26.2 psi at 6 AM…" became "…ends at 26.25 psi at 6 AM…".
  - Frames 10 to 13 count here because the I-do canvas is still painted on them while the you-do table takes the slide, so its strings are recorded; their pixels do not change.
- **Slide 22, frames 0 to 4 (the zoom fix):** the prompt is now two DOM items, "A student finds the soft bag's volume: Explain the error." and the working in its span, "4.00 L × (80.0/100.0) × (270.15/300.15) = 2.88 L.". The words and their order on the slide are the same; only the one no-break space became a plain space.
- **No other text changed:** every cue, label, note and canvas string is the same.

**Pixels against the 01a deck** (reduced motion, 1920 × 1080): 19 of 179 frames differ.
- s17 f2, 3, 4 and 10: the chip column, 18 px wider (R1);
- s18 f0 to 9: the chip column, plus the 26.25 chip on frames 5 to 9;
- s22 f0 to 4: antialiasing at the span.

**`build.py --all`:** exit 0. The sixteen other decks keep their reference md5s (table under Repo state), and 7.4 stays 9acd0f50167c1a662c060628022ab23a.

### 7. README (`tools/slides-kit/README.md`): additions only
The changes are seven insertions, and a character-level diff against `HEAD` shows inserts only, with 0 characters removed. `git diff` counts 9 lines added and 2 removed; the 2 are lines that only had text appended to them. No other line was touched or reflowed.
1. **The opening deck list:** "…and Unit 7's `unit7/slides-7-1.html` and `unit7/slides-7-4.html`)".
2. **The handoff sentence:** a new line after 7.1's: "`docs/handoff-7-4.md` has the same for 7.4 (temperature: Charles's and Gay-Lussac's laws), with its copy of `pbox`, the heat box's free and pinned piston, and the bath, plot and tire models."
3. **The docs table:** a row for `docs/handoff-7-4.md` after 7.1's, listing:
   - deck facts and timers;
   - the animations and stages;
   - the copied `pbox` engine and the heat box's free and pinned piston;
   - the bath, plot and tire models;
   - sizes and slowdowns;
   - the bench and its clock;
   - limitations;
   - the blueprint form.
4. **The `gen_scratch.py` row:** "and so does 7.1" became "and so does 7.1, as does 7.4".
5. **The build example:** `python3 build.py 7 4                                   # 7.4 -> unit7/slides-7-4.html`.
6. **The Build markers paragraph:** "Lesson 7.4 (built, `unit7/slides-7-4.html`): `01-head-74`, `02-runtime`, `02b-shared`, `sims-74`, `slides-74`, and the CSS marker `css-74` (it has a `css.css`)."
7. **The xcheck section:** the 7.4 dry-run example after 7.1's. It names lesson 7.4, section `l74`, next `l75`, form `unit6`, the `teks_rows` and the three objectives. I ran it: "xcheck --dry: every item found".

### 8. The handoff (`tools/slides-kit/docs/handoff-7-4.md`, new, 303 lines)
It has the structure of `handoff-7-1.md`, shorter where 7.4 only reuses 7.1.
- **Deck facts:**
  - 25 slides, 179 frames;
  - 8 checks on slides 6, 7, 9 to 12, 16 and 17 (B, C, A, B, C, A, C, B);
  - Predict now on slide 4 (C, A, B), revisited on 23;
  - the periods 1 to 14 and 15 to 25 (43.75 + 37.5 min), with the per-slide minutes;
  - the build and suite commands and the markers;
  - the final md5 and suite result;
  - the rejected deck `unit7/old-slides/slides-7-4.html`, never read.
- **The timers**, read from the deck: s3 f7 60 s, s15 f1 90 s, s18 f10 4 min, s20 to s22 f1/f2/f3 30/60/90 s, s23 f4 3 min.
- **The engine:**
  - `pbox` copied byte for byte between the markers (its error strings still say "sims-71");
  - what 7.4 adds outside the markers: the eased thermostat, the free piston (V ∝ T), the pinned piston, the marks on a moving face, the chips.
  - **The model's push:**
    - 0.789 (all walls) and 0.81 (face) at f400 against f200 on the free path (hard discs, Henderson);
    - 1.293 and 1.357 on the pinned path from 300 to 400 K.
    - For this reason the box prints no pressure and no hit count. The text never says the box holds one pressure.
  - Sizes, slowdown and seeds.
- **The models and numbers:**
  - the bath (`DATA` from the reading's constants, the scatter, the dashes);
  - the plots (fits and crossings);
  - the tire night (`tireAt`, `WARN`, R1's threshold fill);
  - the soft bag;
  - `facts.js`'s recomputation, and its agreement with the reading's own `U2.bathSim` and `tireAt`.
- **The Unit 7 color code, light and dark,** with item 4's ratios.
- **Animations, stages and the bench:**
  - 7 animations, 35 stages, 15 hosts, 40 placements;
  - the bench: 36 slides and 396 assertions; the test clock;
  - the end-state sheets.
- **Readability:** the 35-word gate and the cuts of reports 01 and 01a.
- **Known limitations:**
  - from reviews 01 and 01a: the readouts beside the cylinder, the plot heights, slide 18's small tire, the one water tint, table rows only as zoom units, the readout chip inside the tub's zoom on v50 and v80, the bench extras run by hand;
  - from this step: the dark-only xcheck ENOENT, the fills carried by outlines, and the zoom audit's blind spot for visible overflow, with slide 22's fix.
- **For the next work:**
  - slide 25's Next line;
  - the tire and bath models for 7.5, to be copied, never imported;
  - the blueprint's shared lines, now in list form for 7.1 and 7.4.
- **The blueprint form:** `unit6`; the eight edits; no xcheck change.

### Artifacts (`workshop/artifacts/02/`)
All JPEG or text; no PNG; every JPEG is under 800 KB.
- **`sheets/`:** the final run's contact and zoom sheets, split at blank rows (JPEG q85, 127 to 661 KB):
  - `contact-light-1a/1b/1c`, `contact-light-2a/2b`;
  - `contact-dark-1a/1b/1c`, `contact-dark-2a/2b`;
  - `zoom-light-1a/1b/1c`, `zoom-light-2`;
  - `zoom-dark-1a/1b/1c`, `zoom-dark-2`.
- **`zoom-matrix.txt`:** the zoom-matrix summary per theme, from the final run's `zoom-light.json` and `zoom-dark.json`.
- **`suite-final.txt`:** the final run's log, complete, ending "23 of 23 pass" and "exit 0".
- **`logs/`:** the final run's per-audit logs and `runsheet.pdf`.
- **`chem-dark.txt`:** `chem.js` alone in dark.
- **`suite-dark.txt`:** item 4's dark run.
- **`contrast.txt`:** item 4.
- **`blueprint-edits.diff`:** item 2.
- **`xcheck-dry-all.txt`, `xcheck-dry-compare.txt` and `xcheck-light.log`:** item 3.
- **`frame-text-diff.txt`:** item 6.
- **`scratch-check-bench.log`:** the bench, PASS 396.
- **`picked.jpg`:** the picked-option style in both themes.
- **`zoom-s22-prompt-before-after.jpg` and `zoom-overflow.txt`:** item 4's slide-22 fix.

## Verification

### Build
- `python3 tools/slides-kit/build.py 7 4`: `unit7/slides-7-4.html`, 337,862 bytes, 2,945 lines, md5 **9acd0f50167c1a662c060628022ab23a**.
- `python3 tools/slides-kit/build.py --all`: see Repo state.

### The final suite (`--theme both --matrix`)
`suite.py 7 4 --theme both --matrix --out <scratch>/final`: **23 of 23 pass, 0 fail**, 2,477.9 s, exit 0 (`artifacts/02/suite-final.txt`).

| Audit | Light | Dark |
|---|---|---|
| walk | PASS, 179 states, max empty 31% (s16f9) | PASS, 179 states, max empty 31% (s16f9) |
| back | PASS, 179 forward, 179 back | PASS, 179 forward, 179 back |
| fonts | PASS | PASS (item 4's dark run, `suite-dark.txt`) |
| zoom | PASS, 651 zoomed states over 179 frames (re-flow 454, transform 197), min fill 62%, Back tests 20, the 17 explicit checks pass | PASS, the same 651 (454 + 197), min fill 62%, Back tests 20, 17 explicit checks pass |
| zoom matrix | **12 combinations (1024 × 768, 1366 × 768, 1536 × 864, 1920 × 1080, each at × 1, 1.25, 1.5; each loaded at another size), 225 states each: 2,700 measured, 0 fails** | **12 combinations, 225 states each: 2,700 measured, 0 fails** |
| layout | PASS, 179 frames, 22 option lists (7 in a row, 15 stacked), max empty 31%, clipped 0, **overlap 0 intersections on 0 frames, no baseline**, 3,620 boxes (2,305 DOM, 528 canvas labels, 787 canvas shapes), 15 of 15 animations instrumented, live: 12 frames at two moments | PASS, the same: **overlap 0, no baseline**, 3,620 boxes |
| contact | PASS, 101 + 78 shots | PASS, 101 + 78 shots |
| zoomsheet | PASS, 102 + 8 shots | PASS, 102 + 8 shots |

| Audit (once) | Verdict |
|---|---|
| keys | PASS, 48 checks |
| readability | PASS |
| print | PASS, 25 slides, 179 frame lines, 20 PDF pages |
| render3d | PASS (light and dark renders) |
| extras | PASS |
| chem | PASS, **207 checks** (suite, light); run alone in dark: **PASS, 207 checks** |
| timing | PASS, period 1 43.75 min, period 2 37.5 min |
| supgap | PASS (no symbol and charge pairs in 7.4) |
| click | PASS, 8 graded checks, 3 Predict-now questions, 43 assertions |
| xcheck | PASS, **103 of 103** |

The bench (`scratch-check.js` on the step-02 bench): PASS 396 assertions.

## Repo state
`git status --short` after this report was written:

```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/7-4/chem.js
 M tools/slides-kit/parts/lessons/7-4/css.css
 M tools/slides-kit/parts/lessons/7-4/facts.js
 M tools/slides-kit/parts/lessons/7-4/gen_slides.py
 M tools/slides-kit/parts/lessons/7-4/scratch-check.js
 M tools/slides-kit/parts/lessons/7-4/sims.html
 M tools/slides-kit/parts/lessons/7-4/slides.html
 M unit7/blueprint.html
 M unit7/slides-7-4.html
?? tools/slides-kit/docs/handoff-7-4.md
?? workshop/artifacts/02/
?? workshop/reports/02-final-7-4.md
```

`git diff --numstat`:
- `tools/slides-kit/README.md`: 9 added, 2 removed (the 2 are lines that only had text appended);
- 7.4 parts: `chem.js` 5 / 5, `css.css` 3 / 0, `facts.js` 7 / 5, `gen_slides.py` 4 / 4, `scratch-check.js` 2 / 2, `sims.html` 16 / 11, `slides.html` 4 / 4;
- `unit7/blueprint.html`: 8 / 8;
- `unit7/slides-7-4.html`: 23 / 15.

`budget.json` did not change. `git diff HEAD` on the shared parts, the 7.1 parts, the audits, `registry.json`, `build.py` and `suite.py` is empty. The `pbox` block in 7.4's `sims.html` is identical to 7.1's (9,134 bytes).

No git command other than status, diff, log and show was run. Nothing under any `old-slides/` folder was opened, and none of `unit7/slides-7-2.html`, `7-3`, `7-5`, `7-6`. send_later and send_message were not used.

**`build.py --all`** (exit 0) against the reference md5s of report 01:

| Deck | File | Reference md5 | After `build.py --all` |
|---|---|---|---|
| 1.1 | `unit1/slides-1-1.html` | d14ff7e50b65f6c48fafa9e6b369e2a5 | same |
| 2.1 | `unit2/slides-2-1.html` | 3e47e582a69e0e44e89ef4b2a9e762f8 | same |
| 4.1 | `unit4/slides-4-1.html` | ebd342f1ee0e11c47157141cf3b2a59b | same |
| 4.2 | `unit4/slides-4-2.html` | c3fa219a806963f9a66c3baf643153f4 | same |
| 5.1 | `unit5/slides-5-1.html` | f5bdd830591d8d23583af5409ad4dc98 | same |
| 5.2 | `unit5/slides-5-2.html` | 6e65af0fa5ac3dd4cd087b23cb0120f8 | same |
| 5.3 | `unit5/slides-5-3.html` | 44876806ce72dfde1cc9639f00d621d2 | same |
| 5.4 | `unit5/slides-5-4.html` | adb1eab7fade3e6f2f0b30fe42d89e43 | same |
| 5.5 | `unit5/slides-5-5.html` | 4c00c2f2362c353084281678d3145498 | same |
| 6.1 | `unit6/slides-6-1.html` | be282a45170bddce53d8933fc9af9d36 | same |
| 6.2 | `unit6/slides-6-2.html` | d6bab391e43f70dd5f4ff86cb0fa5896 | same |
| 6.3 | `unit6/slides-6-3.html` | 5a2509cce625d89cd171bbe7ccbf23be | same |
| 6.4 | `unit6/slides-6-4.html` | 6304c51deec914c3d57f4e020f518264 | same |
| 6.5 | `unit6/slides-6-5.html` | c447f0ac53818b335719ec7ec65df645 | same |
| 6.6 | `unit6/slides-6-6.html` | 0b10674de0ee21a70fd5026821398223 | same |
| 7.1 | `unit7/slides-7-1.html` | 5cce4e8e802a15ef79aaeb615c79b0d4 | same |
| **7.4** | `unit7/slides-7-4.html` | — | **9acd0f50167c1a662c060628022ab23a** (01a: f4644ee117742ce2031645b9e7e3d01c; the changes are R1 and slide 22's zoom fix) |

## Deviations
1. **Slide 22's prompt (not in the brief).** I found by eye on the zoom sheets that the zoomed prompt ran 465 px past the screen, and fixed it in lesson parts only (item 4).
   - This adds one text change that the brief did not expect: on slide 22, one no-break space in the prompt became a plain space inside the new `span.eqz`.
   - The slide shows the same words and line breaks; only the zoomed clone wraps.
2. **R1's chip column.** "gauge: 26.25 psi" is one digit longer than the other gauge chips. The chip column holds the widest chip the stage can show, so it is 18 px wider on every `tire` stage (slides 17 and 18), not only on `thr30`'s last chip.
   - Its pixels change on s17 f2, 3, 4 and 10 and on s18 f0 to 9.
   - The bench's layout checks and the layout audit pass.
3. **R1's `meta()`:** a new field, `chipsStart` (the 4 PM chips), so the bench and `facts.js` can assert "gauge: 30.0 psi" at 4 PM as well as "gauge: 26.25 psi" at 6 AM.
4. **The dark-only suite fails xcheck with ENOENT** (item 4): a suite limitation that 7.1's step 02 also met. The both-theme run gives xcheck its light walk, and passes it.
5. **Extra artifacts:**
   - `picked.jpg`;
   - `zoom-s22-prompt-before-after.jpg`;
   - `zoom-overflow.txt`;
   - `frame-text-diff.txt`;
   - `scratch-check-bench.log`;
   - `suite-dark.txt`;
   - `xcheck-light.log` and `xcheck-dry-compare.txt`.

## Open questions
1. **The zoom audit cannot see text that overflows a re-flowed clone without being clipped.** Slide 22's case passed every audit, and I found it only by eye on the zoom sheets.
   - A scratch probe over every zoomed state found no other case in 7.4 (`zover.js`, kept in the scratch tools, not in the kit).
   - Should the zoom audit (a shared audit, which I did not change) also test each text box against the clone and the screen? That would catch this in every deck whose equations `nb_text` joins.
   - It is a kit question, not a 7.4 one.
2. **Is slide 22's fix acceptable as built?** It changes one character of the deck's text (a no-break space to a plain space), which the brief did not expect (item 6: "Expect only R1's badge text to change"). The other way is to leave the zoomed prompt running past the screen.
