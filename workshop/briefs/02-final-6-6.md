# Brief 02: Final step for deck 6.6 (F1 and F2, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 6.6 · Effort: extra-high · Time box: items 1 to 8 only, about 3 hours including suite runs · Implementer: in-session (no git)

## Goal

Finish deck 6.6 as accepted in review 01 (`unit6/slides-6-6.html`, md5 `85216687d88ddbc569a72d08e6e7ef2b`, 416,238 bytes, 26 slides, 176 frames, 53 stages). The teacher released this step on 2026-12-22 ("Run it") with no remarks on the deck. The two small items of review 01 (F1, F2) therefore come here, and there is no fix round 01a.
- Slide 10's answer line gives 22.71 its unit (F1). Slide 2's footer reference fits on one line (F2).
- The blueprint carries the 6.6 numbers, and xcheck passes every line. `xcheck.js` does not change: the several-rows rule of 6.5 already reads 6.6's two C.9(C) rows.
- The suite passes in both themes, with the zoom matrix run once.
- The kit README lists 6.6, and `docs/handoff-6-6.md` hands the 6.6 conventions to the next deck: the Unit 6 case file, and Unit 7, gases.

The deck changes only by F1 and F2, and by a lesson-part fix if a dark-theme or matrix audit fails. If one fails, say which audit and why.

Done means:
- every audit passes in both themes, with xcheck 117 of 117 on 6.6 (the orchestrator's reference count; report the real one and explain any difference);
- xcheck on 6.5 still gives 131 of 131, and the 6.1 to 6.5 dry runs are unchanged;
- the zoom matrix has 0 fails in both themes;
- the twelve other registered decks rebuild byte-identical;
- report 02 is written.

## Read first

1. `workshop/reviews/01-deck-6-6.md`, every section. Its "Deviations: rulings" are the decided limitations for the handoff, and F1 and F2 are item 1 below.
2. `workshop/reports/01-deck-6-6.md`: your own measurements. They cover the 3D scene, the boxes, contrast, the xcheck lines and the 26-slide table.
3. `workshop/plan/6-6.md` revision 2:
   - section 3: the color code;
   - section 4: the six animations;
   - section 5, with the "Blueprint alignment after the build" paragraph after slide 26;
   - section 6: calls 1 to 26, and "Revision 2". Calls 8, 11, 17, 19, 22, 23 and 24 shape the handoff.
   - sections 7, 9 and 10.
4. The rules and the kit:
   - RULES.md 3 (sizes, no overlap), 4 (zoom), 8 (drawing) and 11 (suites);
   - KIT.md;
   - `workshop/IMPLEMENTER.md`: "Suites per step" and "Never".
5. Your parts in `tools/slides-kit/parts/lessons/6-6/`, and `workshop/artifacts/01/measurements/contrast.txt`, `3d.txt` and `boxes.txt`.
6. For items 2, 6 and 7:
   - `unit6/blueprint.html`: section `l66`, section `matrix`, the "Teach" line of section `package` (file line 109), and the checkpoint paragraph of section `assess` (file line 380);
   - `tools/slides-kit/README.md`;
   - `tools/slides-kit/docs/handoff-6-5.md`, the model for the 6.6 handoff.
7. `workshop/artifacts/02/xcheck-ref/`, the orchestrator's reference run. `README.txt` says what each file is:
   - `blueprint-scratch-diff.txt`: the nine edits of item 2, on a scratch copy;
   - `dry-before-current-blueprint.txt` and `dry-after-scratch-blueprint.txt`: the dry runs of 6.1 to 6.6 on today's blueprint and on the scratch copy. Only the five `l66` lines differ.
   - `xcheck-66-scratch-blueprint.txt`: the full 6.6 xcheck on the scratch copy, 117 of 117.

## Build

1. **F1 and F2** (review 01), in `gen_slides.py` only.
   - **F1, slide 10's answer line:**
     - From: "A. 24.5 L/mol at 25 °C and 1 atm; 22.71 at 0 °C and 100 kPa."
     - To: "A. 24.5 L/mol at 25 °C, 1 atm; 22.71 L/mol at 0 °C, 100 kPa."
     - The answer frame stays within 35 words: the new line counts 9 words that contain a letter, against 10 now. Keep the `&nbsp;` joins between number and unit as the deck writes them.
   - **F2, slide 2's footer reference:**
     - From: "Reading §6.6 opener (an everyday model)"
     - To: "Reading §6.6 opener"
     - That is the form of slide 3 and of 6.5's slide 2. The card "An everyday model" on the slide keeps the words.
   - If `chem.js` or `zoomchecks.js` asserts either string, update that assertion only.
   - Rebuild with `build.py 6 6`. Slide 2's footer must fit on one line in both themes; show it on a full frame.
2. **Blueprint, numbers only** (`unit6/blueprint.html`). Make exactly these nine edits on eight lines and nothing else. Keep the line endings (LF, no CR). The objective wording stays.
   - a. Section `l66`, objectives table, the Slides cell (last cell) of each row:
     - 6.6.1: "5 to 7" → "6 to 9";
     - 6.6.2: "8 to 10, 14" → "10 to 12";
     - 6.6.3: "11 to 13" → "15 to 18".
   - b. Section `l66`, card "Slides and missions", the first list item (file line 336):
     - Old: "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, two deck cells. Only the 6.6 part of each changes:
     - row "C.9(C) gas volume relationships": "Deck 6.5, slide 18; Deck 6.6, slides 5 to 10, 14" → "Deck 6.5, slide 18; Deck 6.6, slides 6 to 12";
     - row "C.9(C) percent yield": "Deck 6.6, slides 11 to 13" → "Deck 6.6, slides 15 to 18".
   - d. Section `package`, the "Teach" line: "26 in Lesson 6.5)" → "26 in Lesson 6.5, 26 in Lesson 6.6)". This is plan call 19: the list form stays.
   - e. Section `assess`, the checkpoint paragraph:
     - "slide 4 in deck 6.5)" → "slide 4 in deck 6.5, slide 4 in deck 6.6)";
     - "slide 24 in deck 6.5)" → "slide 24 in deck 6.5, slide 24 in deck 6.6)".
   - f. Check the result. The orchestrator's scratch copy, made from md5 `69458feed2d42f067dd7bf3da0c94138` (63,217 bytes), has md5 `10f67a996e6a55a5a14fed9a360421a8` and is 63,271 bytes.
     - `git diff --numstat unit6/blueprint.html` shows `8	8`.
     - The file's md5 and size match the scratch copy.
     - `diff <(git show HEAD:unit6/blueprint.html) unit6/blueprint.html` equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte.
     - Save `git diff unit6/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
3. **xcheck, unchanged.** Run the cross-check after item 2:
   - The dry run of 6.1 to 6.6 equals `xcheck-ref/dry-after-scratch-blueprint.txt` (blueprint path aside). Save it as `artifacts/02/xcheck-dry-61-66.txt`.
   - `suite.py 6 6 --only walk,xcheck --theme light`: expect 117 of 117. Report 01 had 100 of 115; the 15 old-number lines now pass, and two more lines read the new numbers.
   - `suite.py 6 5 --only walk,xcheck --theme light`: 131 of 131, as at 6.5's final step.
4. **Dark theme.**
   - Run `suite.py 6 6 --theme dark` first; no dark run has been made on this deck. xcheck may stop there, because a dark-only run has no light walk; item 5's `--theme both` run has one.
   - Fix only what fails, and only in lesson parts.
   - Then check by eye on the dark contact and zoom sheets:
     - **`pump` (slide 2):** the `--metal` pump, the `--balloon` balloons with their `--ink` outline, the counter, the recipe chip, the rings and the "same size" chip.
     - **`hofmann` (slides 3 and 6):**
       - the tubes and graduations;
       - `--sol`, and `--h2gas` and `--o2gas` with the `--ink` edge at each level;
       - the electrodes, the "6 V DC" supply, "sodium sulfate solution", the "2 : 1 by volume" chip, the caption and the badge.
     - **`rxnScenes` (slides 9 and 10):**
       - the H, O and Cl spheres and their symbols on the dark panel; H is `#f4f4f4` with its `--ink` outline, and report 01 measured the H disc at 1.09 against the panel, carried by its outline;
       - the tally chips;
       - the `mols` row with its molar-mass chips;
       - the model caption and the badge.
     - **`gasBoxes` (slides 7 to 10 and 13):**
       - the boxes on `--card2` with their `--ink` outline, and the dashed "?" outline;
       - the word equation and the painted equations with bold `--e` coefficients;
       - "liquid: no gas volume" and "same temperature and pressure";
       - the count chips and "8 H₂ : 4 O₂ = 2 : 1";
       - on `mol/three`, the `--accent` "1 mol" and the `--warm` mass chips;
       - the `mol/cold` boxes and their condition lines;
       - slide 13's summary rows.
     - **`stoichMap` (slides 11, 12, 15, 16 and 19):**
       - the stations, bridges and factors;
       - the setup line's quantity colors and bold `--e` coefficients;
       - the 3 px `--bad` strike and the ring;
       - the liters station with its conditions, and the reversed arrow of `mv/back`;
       - the yield row with "The percent step uses the unrounded 2.002 g.";
       - the "(limiting)" tag.
     - **`yieldLab` (slides 15 to 18):**
       - the `--ink` glass and `--sol`; the `--ppt` precipitate on the `--paper2` paper;
       - the torn paper and the drops on `wet/why`;
       - the balance body on `--card2`, and its fixed readout `#7cf29a` on `#1d2a22`;
       - the `--warm` bars, the 3 px dashed 100% mark and the percents;
       - the "too high" and "too low" word chips, "solid still wet", the caption and the badge.
     - The five safety badges (canvas and DOM `.sbadge`).
     - The picked-option style: click a wrong option and then the right option on one check.
   - Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Cover:
     - the rows of `artifacts/01/measurements/contrast.txt`;
     - station text on its fill, and the factor text;
     - the `--e` coefficients;
     - the `--bad` strike and the ring against their background;
     - the chips' text on `--card2`, and the box labels;
     - the gas columns' edges against the solution;
     - the balance digits;
     - the bar labels and the 100% mark;
     - the balloon and the pump against the panel;
     - the picked option's text on its fill, correct and wrong;
     - the badge text on its fill.
   - The minimums:
     - text: 4.5 : 1;
     - disc symbols: 3 : 1 (large bold text);
     - shapes and strokes: 3 : 1 against their background, or an outline that reaches it.
   - If a disc fails 3 : 1 on the dark panel with its outline, keep its CPK color, report its ratios as an open question, and do not change the renderer.
5. **Final suite:** `suite.py 6 6 --theme both --matrix --out <scratch>/final`.
   - Every audit passes in both themes, and xcheck gives 117 of 117, or the count item 3 explained.
   - The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
   - Layout overlap is 0 in both themes, with no baseline.
   - The `chem.js` checks pass. The suite runs `chem.js` once, in light; also run it on its own in the dark theme, as its header says, and give both counts.
   - The twelve reference decks need only `build.py --all` byte-identity. The md5s are in brief 01 section 0 and in review 01.
   - **Run time.** A both-theme matrix run took 48 minutes on 6.5. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under the 600000 ms limit. Never let a run be cut off and then report its partial log as a pass.
6. **Rebuild check.** Give the text diff of every frame against the 01 deck (`85216687…`). Rebuild that deck into scratch from `git show HEAD:` copies of your parts, or compare the walk logs' frame texts.
   - It must show slide 2's footer on its 6 frames, slide 10's answer line, and nothing else. Dark-theme fixes change colors, not words.
   - If item 4 changed `sims.html`, re-run the bench (`scratch-check.js`; 01 had 519 assertions) and give its count.
7. **README** (`tools/slides-kit/README.md`). Add 6.6 wherever 6.5 is listed:
   - the opening deck list and the handoff sentence;
   - the docs table row for `docs/handoff-6-6.md`: deck facts, timers, animations and stages, the pump hook, the Hofmann tubes, the volume boxes, the 3D electrolysis and its sizes, the map's liters paths and yield row, the yield lab and its runs, safety badges, limitations, blueprint form;
   - the `gen_scratch.py` row;
   - the build command example `python3 build.py 6 6                                   # 6.6 -> unit6/slides-6-6.html`;
   - the Build markers paragraph: "Lesson 6.6 (built, `unit6/slides-6-6.html`): `01-head-66`, `02-runtime`, `02b-shared`, `sims-66`, `slides-66`, and the CSS marker `css-66` (it has a `css.css`)." (as the registry entry gives them);
   - any other table or list that names 6.5's lesson files: add 6.6's where it has the same file.

   In the xcheck section, add the dry-run example for 6.6 after the 6.5 one: `"lesson": "6.6"`, `"section": "l66"`, `"next": "case"`, `"form": "unit6"`, `"teks_rows": {"C.9(C)": ["6.6.1", "6.6.2", "6.6.3"]}`, and the three objectives. Its comment notes that `next` is the case-file section and that the two C.9(C) rows are read together.

   Keep every other line as it is.
8. **Handoff** `tools/slides-kit/docs/handoff-6-6.md`. Give it the structure and about the length of `handoff-6-5.md`. The next Unit 6 work (the case file) and Unit 7 start from this file and the 6.1 to 6.5 handoffs.
   - **Deck facts:**
     - 26 slides and 176 frames (or the final count);
     - 11 checks on slides 6 to 12 and 15 to 18, with answer letters B, C, A, B, A, C, B, A, C, B, A;
     - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24;
     - periods 1 to 13 and 14 to 26, with the minutes from `budget.json` (46.25 and 46.5);
     - the build and suite commands, and the markers;
     - the rejected deck `unit6/old-slides/slides-6-6.html`, never read, and the README's active-deck line.
   - **Timers:** read them from the deck.
   - **The six animations** (`pump`, `hofmann`, `rxnScenes`, `gasBoxes`, `stoichMap`, `yieldLab`):
     - the stages per animation and their slides: 53 on the bench, in 54 scratch slides, with 519 assertions;
     - the motion numbers of report 01;
     - the opening-at-rest rule;
     - reduced motion.
   - **The Hofmann tubes:** the scale of 4.1 px per mL on both tubes, the gas tokens and the edges, the simulation caption (call 11), and the badge.
   - **The volume boxes:** the box sides (289 px on `avo/water`, 217 px on `mol/three`), the molecule placement, the `mol/cold` heights, the label "same temperature and pressure", the word equation on `hcl/start`, and "liquid: no gas volume".
   - **The 3D electrolysis:** the Cordero radii and NIST bond lengths, the H 60 px floor, O 127.8 px, the `mols` scale of 1.935 px per pm, the gaps, the visible fraction, the motion segments, the tally, and the caption with "not the mechanism" (call 24).
   - **The map:** 6.5's map grown for the liters paths (`mv/*`, `w2o/*`, `l2g/*`, `pero*`), the reversed arrow, the conditions under every molar volume, the theoretical-yield path with "(limiting)", and the percent row with the unrounded 2.002 g.
   - **The yield lab:** the three runs and their sources:
     - 1.85 g is worked example 7's given;
     - 2.31 g and 1.62 g are the reading's `RUNS` at `+(th*f).toFixed(2)`;
     - the reading's own "Careful work" run is 1.92 g and is not drawn (review 01).
     - Also: the fixed balance readout, the bars and the 100% mark, the direction chips, and the plain stages `wet/weigh` and `wet/bars` before `wet/why`.
   - **The color code as 6.6 uses it,** light and dark, with the ratios measured in item 4, and the lesson tokens `--sol`, `--h2gas`, `--o2gas`, `--ppt`, `--paper2`, `--balloon` and `--metal`.
   - **Safety badges:** the five lines and where each goes (plan section 7, review 01 ruling 6 on slide 8's methane check).
   - **Answer letters:** varied, on the teacher's word.
   - **Readability:** the 35-word gate and the prose cuts of report 01, including the five answer-line cuts and the reason in each option's click feedback (review 01 ruling 1).
   - **Known limitations,** as decided in review 01:
     - cards replace the picture on card frames (6.5's pattern);
     - text roles under 44 px (all 34 px or more);
     - `mols` is a fixed view;
     - the reading prints 0.1000 mol H₂O₂ (3.40 ÷ 34.01 = 0.09997), and the deck follows the reading;
     - the bench extras run by hand, because the registry's `extras_cfg` names deck ids;
     - anything item 4 adds.
   - **For the next work:**
     - slide 26's "Next" line (the Unit 6 case file);
     - slide 10's notes "Unit 7 explains where the numbers come from.", and the three molar volumes with their conditions, which Unit 7 builds on;
     - all six Unit 6 decks are now 26 slides; the blueprint's "Teacher deck of 21 slides (…)" keeps its list form (plan call 19);
     - xcheck's `next` "case" for the last lesson section.
   - **The blueprint form for 6.6:** the `unit6` form, the nine edits of item 2, and no xcheck change.

## Verify

- **Full frames** at 1600 × 900, JPEG, under `artifacts/02/frames/`, in the dark theme:
  - the last frames of slides 2, 3, 6, 13 and 19;
  - slide 7's `hcl/end`; slide 9's `split/count` and `avo/water`; slide 10's `mols` and `mol/cold`;
  - slide 12's `w2o/s3`; slide 15's `ty/s3`; slide 16's `pct/result`; slide 17's `wet/why`; slide 18's `torn/bars`;
  - one check with a picked wrong option, and one with the right option.
- **Light-theme full frames:** slide 2's last frame, for the footer, and slide 10's answer frame, for F1.
- **Sheets and logs:**
  - the final contact and zoom sheets in both themes, under `artifacts/02/sheets/`;
  - the matrix summary, every audit's log and JSON, and `suite-run.txt`;
  - JPEG only, each 800 KB or less; no PNG, and no per-press folders.
- **In the report, with the verdict lines:**
  - the suite's `==` summary line, and each audit's line per theme;
  - the zoom matrix per theme;
  - the contrast table (item 4);
  - the md5 and size of `unit6/slides-6-6.html` and of `unit6/blueprint.html`;
  - the twelve reference md5s from `build.py --all`;
  - xcheck on 6.5 (131 of 131) and on 6.6, and the dry-run comparison of item 3;
  - `grep -c "…" unit6/slides-6-6.html`, which must be 0;
  - `git status --short`. It should show only these, plus the orchestrator's `workshop/briefs/02-final-6-6.md`, `workshop/artifacts/02/xcheck-ref/`, `status.md` and `log.md` if they are not yet committed:
    - `unit6/slides-6-6.html`;
    - `unit6/blueprint.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-6-6.md` (new);
    - files in `tools/slides-kit/parts/lessons/6-6/` (F1, F2, and item 4 if needed);
    - `workshop/reports/02-final-6-6.md` (new);
    - `workshop/artifacts/02/` (new).

## Judgment calls (the orchestrator's, reported to the teacher)

1. **F1 uses commas** ("at 25 °C, 1 atm"), not "and", to keep the answer frame within 35 words with both units shown. The full sentence with "and" stays in the click feedback and the notes.
2. **No xcheck change:** 6.5's several-rows rule reads the two C.9(C) rows of 6.6 as they are. The reference run proves 117 of 117.
3. **The unit-wide sentences** (items 2d and 2e) get 6.6's numbers in their list form (plan call 19), as 6.2 to 6.5 did.

## Constraints

- **Files you may change:** only those in the `git status` list above.
- **Kit:** no audit, shared part, `build.py`, `suite.py` or `registry.json` change. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, the nine edits of item 2.
- **Unit 6 page:** `unit6/index.html` stays as it is. The 6.6 Slides link is switched on at the merge, on the teacher's word.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **In-session step:**
  - no git state changes at all (the orchestrator commits); read-only `git show` and `git diff` are fine;
  - never open any deck in `unit6/old-slides/` (its README is fine to read);
  - do not run `playwright install`;
  - no model names in any file;
  - do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `status.md`, `log.md`, `FINAL.md` or `artifacts/02/xcheck-ref/`.
- **Scratch:** `<scratch>` is `/tmp/claude-0/s/083988617994/scratchpad/impl02`. Keep `progress.md` there: the items done, the md5s, and what runs next. Leave no stray processes, and no files outside the repo and your scratch folder.

## Report

Write `workshop/reports/02-final-6-6.md` from `workshop/templates/report.md`. It must give:
- each item 1 to 8, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations, with reasons;
- open questions.

Then stop.
