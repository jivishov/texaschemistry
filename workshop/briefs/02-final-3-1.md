# Brief 02: Final step for deck 3.1 (blueprint, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 3.1 · Effort: extra-high · Time box: items 1 to 8 only, about 3 hours including suite runs · Implementer: in session (no git)

## Goal

Finish deck 3.1 as accepted at the teacher's gate and fixed in round 01a. The deck is `unit3/slides-3-1.html`, md5 **b0e5f756a7ecc69b239ca9ea96d8fc48**, 26 slides, 181 frames, 39 stages. The teacher released this step with the gate decision of 2026-12-24 ("Run fix round 01a now, then step 02 without a further gate").

Before this step, the orchestrator merged `main` into the branch (**6c78f36, main at 4063183**). The kit now also holds 7.1 and 2.1: their registry entries, README lines, handoffs, `audits/xcheck-unit2.js`, and a short insert in `xcheck.js`. No shared part changed, and every deck rebuilt byte-identical on the merged tree.

This step delivers:
- the blueprint carries the 3.1 numbers, and corrects two sentences on the teacher's word;
- xcheck passes every line, with `xcheck.js` unchanged (the `"unit5"` form);
- the suite passes in both themes, with the zoom matrix run once;
- the kit README lists 3.1, with the Unit 3 form sentence and the 3.1 dry run;
- `docs/handoff-3-1.md` hands Unit 3's conventions to 3.2 to 3.4. It covers the color code, the table, the bench and the data rules.

The deck changes only if a dark-theme or matrix audit fails, and then only in lesson parts. Say which audit failed and why.

Done means:
- every audit passes in both themes, with xcheck 131 of 131 on 3.1 (the orchestrator's reference count was 130 of 130 before 01a's added mention `s22:16`; report the real one and explain any difference);
- the dry runs of the other blueprint decks are unchanged;
- the zoom matrix has 0 fails in both themes;
- the other registered decks rebuild byte-identical;
- report 02 is written.

## Read first
1. `workshop/reviews/01-deck-3-1.md`, every section. Its "Deviations: rulings" and "Open questions: rulings" are the decided limitations for the handoff. Then the review of 01a, `workshop/reviews/01a-fix-3-1.md`.
2. Your reports `workshop/reports/01-deck-3-1.md` and `01a-fix-3-1.md`, for the measurements: the color code and its contrast, the table geometry, the stage table and the 26-slide table.
3. `workshop/plan/3-1.md` revision 3:
   - section 3, the color code;
   - section 4, the eight animations;
   - section 5, with the blueprint paragraph after slide 26;
   - section 6, the calls and the Revision 2 and 3 lists;
   - sections 7, 9 and 10.
4. The rules and the kit:
   - RULES.md 3, 4, 8 and 11;
   - KIT.md;
   - `workshop/IMPLEMENTER.md`, "Suites per step" and "Never".
5. For items 2, 6 and 7:
   - `unit3/blueprint.html`: section `l31` (the objectives table, file lines 158 to 162; the misconceptions table, line 181; the card "Slides and missions", line 187), section `matrix` (lines 318 and 320) and section `assess` (line 335);
   - `tools/slides-kit/README.md`, as merged;
   - `tools/slides-kit/docs/handoff-6-1.md` and `docs/handoff-7-1.md`, the two models for the first deck of a unit;
   - `docs/handoff-6-6.md`, for the templates and routines 3.1 reuses.
6. `workshop/artifacts/02/xcheck-ref/`, the orchestrator's reference run. `README.txt` says what each file is.

## Build

1. **Rebuild check first.**
   - `python3 build.py --all`. Every registered deck (sixteen) must equal its committed file, with the md5s of the table in `workshop/status.md` (3.1 b0e5f756…, 7.1 5cce4e8e…, 2.1 3e47e582…). Record the table.
   - The 3.1 dry run on today's blueprint, with the merged `xcheck.js`, must equal `xcheck-ref/dry-before-current-blueprint.txt` (blueprint path aside).
2. **Blueprint** (`unit3/blueprint.html`). Make exactly these nine edits on nine lines and nothing else. Keep the line endings (LF, no CR). The objective wording stays.
   - a. Section `l31`, objectives table, the Slides cell (last cell) of each row:
     - 3.1.1: "5, 6" → "6, 7";
     - 3.1.2: "7 to 9" → "8, 9";
     - 3.1.4: "13 to 15" → "15, 16";
     - 3.1.5: "16" → "17, 18".
     - 3.1.3 stays "10 to 12".
   - b. Section `l31`, card "Slides and missions", the first list item (line 187):
     - Old: "Deck: 23 slides. Checkpoints 17 to 20, predictions revisited 21, CER exit ticket 22, self-rating 23."
     - New: "Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, two deck cells:
     - row "C.5(A)": "Deck 3.1, slides 5 to 15" → "Deck 3.1, slides 6 to 12, 15, 16";
     - row "C.5(C) atomic mass": "Deck 3.1, slide 16" → "Deck 3.1, slides 17, 18".
   - d. Section `l31`, misconceptions table, line 181, the second cell. This is the teacher's word: the same wording as the deck's slide 22.
     - Old: "Those gaps were filled by metals such as gallium and germanium."
     - New: "Those gaps were filled by predicted elements, such as gallium and germanium."
     - The cell's second sentence stays.
   - e. Section `assess`, line 335. This is the teacher's word: the smallest wording true for 3.1, with no claim about the decks not yet rebuilt.
     - Old: "The three predictions from slide 3 are revisited near the end"
     - New: "The three predictions from the Predict now slide are revisited near the end"
     - The rest of the sentence stays. xcheck does not read this section (the orchestrator checked `xcheck.js`); confirm it in the report.
   - f. Check the result:
     - `git diff --numstat unit3/blueprint.html` shows `9	9`;
     - the file's md5 is fcfea34ef6ba8990c33a027b4123d573, at 47,536 bytes;
     - `diff <(git show HEAD:unit3/blueprint.html) unit3/blueprint.html` equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte;
     - save `git diff unit3/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
3. **xcheck, unchanged.**
   - The 3.1 dry run after item 2 equals `xcheck-ref/dry-after-scratch-blueprint.txt` (blueprint path aside).
   - The README's other dry runs (5.1, 5.4, 5.5, 6.1 to 6.6, 7.1, 2.1) give the same output as before item 2. Save both runs under `artifacts/02/`.
   - `suite.py 3 1 --only walk,xcheck --theme light`: expect 131 of 131: the reference run's 130 plus 01a's mention.
4. **Dark theme.**
   - Run `suite.py 3 1 --theme dark` first. Its xcheck may stop, because a dark-only run has no light walk; item 5's run has one.
   - Fix only what fails, and only in lesson parts.
   - Then check by eye on the dark contact and zoom sheets:
     - **`slot` (slide 2):** the machine's frame, the snack tints on the dark panel, the prices, the dashed "?" slot, the delivery and the ✓.
     - **`spoon` (slide 3):** the `--ga` spoon, the `--tea` cup and steam, the labels, the dashed predicted and solid measured chips, the arrow and "4 years", "Illustration.".
     - **`triad` (slide 6):** the number line and ticks, the three element tints with their labels, the chips, the dashed average marker and the 1.3 u chip.
     - **`deal` (slides 7, 10 and 12):**
       - the cards, symbols and hydride formulas;
       - the H-count chips in the reading's HCOL colors;
       - the `--ok` and `--bad` marks;
       - the `--warm` mass chips and the `--e` Z chips;
       - the caption in the last row's free slots.
     - **`mendeleev` (slides 8 and 9):**
       - the figure's header, oxide and hydride rows, and the dashed gaps;
       - the Te and I highlight and its chips;
       - the cross's cells;
       - the dashed predicted and solid measured chips; "his 1871 masses".
     - **`moseley` (slides 11 and 12):** the axes and the √ label, the dots and the line, the ring, "steps backward", the "?" marks and "missing in 1914", the model caption.
     - **`ptable` (slides 15 and 16):**
       - the block fills and edges;
       - the region fills, the staircase and the hatched "too little data" cells;
       - the legend chips, hydrogen and astatine;
       - the period and group bands, and the f rows.
     - **`massGraph` (slides 17 to 19):**
       - the line, dots and rings;
       - the chips;
       - the Z and mass labels;
       - the `pn` bars: `--e` protons, and hollow `--muted` neutrons on `--card`;
       - the zoom panels;
       - "Lines guide the eye between real data points."
     - **The picked-option style:** click a wrong option, then the right option, on one check.
   - Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Cover:
     - the rows of report 01's contrast table;
     - symbols on every category fill;
     - edges on the panel;
     - chip text on its tint;
     - `--warm` and `--e` text;
     - the `--ok` and `--bad` marks;
     - the hatched cells;
     - the picked option's text on its fill, right and wrong.
   - The minimums:
     - text: 4.5 : 1;
     - shapes, strokes and edges: 3 : 1 against the panel.
   - Edges against their own fill in the dark theme stay "reported, not gated" (review 01, open question 3).
5. **Final suite:** `suite.py 3 1 --theme both --matrix --out <scratch>/final`.
   - Every audit passes in both themes, with xcheck 131 of 131 or the count item 3 explained.
   - The zoom matrix passes every viewport and scale combination per theme with 0 fails. Give the count per theme.
   - Layout overlap is 0 in both themes, with no baseline.
   - `chem.js` passes in the suite (light), and again run alone in the dark theme. Give both counts.
   - **Run time.** A both-theme matrix run took about 48 minutes on 6.5. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under the 600000 ms limit. Never let a run be cut off and then report its partial log as a pass.
6. **README** (`tools/slides-kit/README.md`, as merged). Add 3.1 the way 7.1 and 2.1 were added:
   - after the Unit 2 sentence near the top: "The Unit 3 deck `unit3/slides-3-1.html` (Lesson 3.1, the first Unit 3 deck) is built and audited the same way; `docs/handoff-3-1.md` is its handoff.";
   - the docs table row for `docs/handoff-3-1.md`: deck facts, timers, the eight animations and their stages, the table geometry and the wide layout, the Unit 3 color code with its legend and contrast, the data from the reading (`facts.js`), the bench, limitations, blueprint form;
   - the `gen_scratch.py` row: add 3.1 to the list of lessons that have one;
   - the build command example: `python3 build.py 3 1                                   # 3.1 -> unit3/slides-3-1.html`;
   - the Build markers paragraph: "Lesson 3.1 (built, `unit3/slides-3-1.html`): `01-head-31`, `02-runtime`, `02b-shared`, `sims-31`, `slides-31`, and the CSS marker `css-31` (it has a `css.css`).", as the registry entry gives them;
   - in the xcheck section, where the forms are described, the sentence "Unit 3's blueprint prints the Unit 5 form; its decks register `form: "unit5"`.";
   - the dry-run example for 3.1 after 2.1's: `"lesson": "3.1"`, `"section": "l31"`, `"next": "l32"`, `"form": "unit5"`, `"teks_rows": {"C.5(A)": ["3.1.1", "3.1.2", "3.1.3", "3.1.4"], "C.5(C)": ["3.1.5"]}` and the five objectives, with the comment "the same for 3.1 (Unit 3 decks use the Unit 5 form)";
   - any other table or list that names 7.1's or 2.1's lesson files: add 3.1's where it has the same file.

   Keep every other line as it is.
7. **Handoff** `tools/slides-kit/docs/handoff-3-1.md`. Give it the structure and about the length of `handoff-7-1.md`. 3.2 to 3.4 start from this file.
   - **Deck facts:**
     - 26 slides, 181 frames, 11 checks on slides 6 to 12 and 15 to 18 with letters B, C, A, C, B, A, C, B, A, C, B;
     - 3 Predict-now questions on slide 4 (C, A, B), revisited on slide 24;
     - periods 1 to 13 and 14 to 26, with the minutes from `budget.json` (45.75 and 46.25);
     - the build and suite commands, and the markers;
     - the step 02 suite result;
     - the rejected deck `unit3/old-slides/slides-3-1.html` (md5 642cba5b96fe11cc02745dff770351fe, never read) and the README's active-deck line;
     - the line that 3.2 to 3.4 in `unit3/` are still the earlier versions.
   - **Timers:** read them from the deck.
   - **The eight animations:** their stages and slides, 39 stages, the bench (40 scratch slides, 353 assertions), the opening-at-rest rule and the phased glides, and reduced motion.
   - **The table** (`ptable`):
     - the wide layout variant (`css-31`: `.slide.t-concept.wide{padding:6px 40px 4px;gap:10px}`), the 1488 × 607 px room under the two-line band;
     - cells 76 × 60 px on a 78 × 62 px pitch, the header and the period column;
     - the f rows 10 px below period 7 under groups 4 to 17;
     - La and Ac in group 3, as the reading's `pos()` places them;
     - the hole in periods 1 to 3 for the legend and chips;
     - the region and block stages;
     - `block()` and `region()` from the reading, checked over all 118 cells.

     3.2 (trends in atomic radius and ionization energy) will reuse it.
   - **The Unit 3 color code in full** (set by 3.1; every Unit 3 deck uses it unchanged):
     - the category tokens;
     - the fill mix (`--tmix`) and the edge rule (`--tedge` 0.4 in light, the full color in dark), with the measured contrast table of both themes;
     - the quantity colors: mass `--warm`, atomic number and protons `--e`, neutrons `--muted`;
     - dashed chips for predicted values and solid chips for measured values;
     - the HCOL H-count colors;
     - the illustration tints;
     - the legend on slide 5.
   - **Data rules:**
     - every number comes from the reading through `facts.js`: `DATA`, `PHYS`, `GAPS`, the Moseley `sq`;
     - modern masses with "not 1869 measurements";
     - the reading's rounding (differences round to the fewer decimal places; averages as the reading prints them, review 01a);
     - germanium a metalloid (01a);
     - no reactivity scores and no astatine property values.
   - **Readability:** the 35-word gate, the answer frames that hide the question, the two "I can" cards, the 15 text cuts of report 01.
   - **Known limitations,** as decided in reviews 01 and 01a:
     - the dark-theme edges against their own fills;
     - dense graphs as one shape;
     - no y ticks on Moseley;
     - the bench extras run by hand;
     - the runtime's act growth on slide 19;
     - the crop rule kept as a workshop script;
     - slide 24's stems said, not shown;
     - anything item 4 adds.
   - **For the next work (3.2 to 3.4):**
     - slide 26's Next line;
     - the reading's item feedback that still calls germanium a metal (`unit3/reading-3-1.html` line 824), reported to the teacher and not changed;
     - the blueprint's two corrected sentences;
     - xcheck's `next` for each lesson section.
   - **The blueprint form:** `"unit5"`, the nine edits of item 2, and no xcheck change.

8. **The reading's germanium sentence** (the teacher's word, 2026-12-24: "Fix reading 3.1"). These are separate files, which the orchestrator commits on their own.
   - **Order:** do this item right after item 3 and before item 4, because `facts.js` reads the reading and its item bank. The dark run and the final suite then run on the fixed reading.
   - The item feedback "Those gaps were filled by gallium and germanium, which are metals." becomes "Those gaps were filled by predicted elements, such as gallium and germanium." This is the deck's and the blueprint's wording. The sentence after it, "The noble gases fit no existing group and needed a new column.", stays.
   - Change that one sentence, and only it, in each plain copy:
     - `unit3/reading-3-1.html` line 824;
     - `unit3/missions-3-1.html` line 405;
     - `unit3/lesson-3-1.html` lines 1580 and 3357 (the `window.LIVE` data), the lesson page students open.
     - The managing session confirmed these four lines (2026-12-24).
   - **No change under `mockups/ui2/`.** The orchestrator checked: the pipeline has no place for text corrections. `patches.py` declares replacements in model drawing code only, by its own rule, and `unit.json` `slip` is the rounding-slip module. A Unit 3 UI build (`build.sh 3`) would bring the old sentence back from the v1 commit; the orchestrator reports that. Do not run `build.sh`.
   - No other byte changes. `git diff --numstat` gives `1	1` per line changed, and the diff shows only that sentence.
   - **Grep again** the live Unit 3 pages (`unit3/*.html` except `slides-3-2.html` to `3-4.html` and `old-slides/`, and `mockups/ui2/units/3/`) for any sentence that pairs germanium or eka-silicon with "metal" or "metals". Give the list in the report. Only the deck and the blueprint lines this step and 01a fix may remain, and they must be fixed.
   - **Chromium check**, each page in light at 1600 × 900:
     - open the page; for the lesson page, its `#mission` and `#read` views;
     - find the item whose option reads "They filled the gaps Mendeleev had left for eka-aluminum and eka-silicon.", answer it with that option, then with the right option;
     - confirm the new feedback shows, the item scores (right and wrong as before), and the console has no errors.
     - Save one screenshot of the new feedback per page (JPEG) under `artifacts/02/reading-fix/`, with the steps in `notes.txt`.

## Verify
- **Full frames** at 1600 × 900, JPEG, under `artifacts/02/frames/`, in the dark theme:
  - the last frames of slides 2, 3, 6, 9, 12 and 19;
  - slide 7 rows of seven, slide 8 `gaps`, slide 10 `noble8`, slide 11 `allz`;
  - slide 15 `blocks`, slide 16 `hydrogen`, slide 17 `steps`, slide 18 `pn`;
  - slide 5's legend frame;
  - one check with a picked wrong option, and one with the right option.
- **Sheets and logs:**
  - the final contact and zoom sheets in both themes, under `artifacts/02/sheets/`;
  - the matrix summary, every audit's log and JSON, and `suite-run.txt`;
  - JPEG only, each 800 KB or less; no per-press folders.
- **In the report, with the verdict lines:**
  - the suite's `==` summary line, and each audit's line per theme;
  - the zoom matrix per theme;
  - the contrast table;
  - the md5 and size of `unit3/slides-3-1.html` and `unit3/blueprint.html`;
  - the `build.py --all` md5 table;
  - xcheck on 3.1, and the dry-run comparisons of item 3;
  - `grep -c "…" unit3/slides-3-1.html`, which must be 0;
  - `git status --short`. It should show only these, plus the orchestrator's own uncommitted files if any:
    - `unit3/blueprint.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-3-1.md` (new);
    - `workshop/reports/02-final-3-1.md` (new);
    - `workshop/artifacts/02/` (new files);
    - `unit3/reading-3-1.html`, `unit3/missions-3-1.html` and `unit3/lesson-3-1.html` (item 8 only);
    - `unit3/slides-3-1.html` and files in `tools/slides-kit/parts/lessons/3-1/`, only if item 4 needed a fix.

## Constraints
- **Files you may change:** only those in the `git status` list above.
- **Kit:** no audit, shared part, `build.py`, `suite.py` or `registry.json` change. If one seems needed, stop and report.
- **Blueprint:** the nine edits of item 2 only.
- **Unit 3 pages:** `unit3/index.html` stays as it is, and so does every other byte of the reading, missions and lesson pages beyond item 8's sentence; the orchestrator switches the Slides links on at the merge.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **In-session step:**
  - no git state changes at all (read-only `git show` and `git diff` are fine);
  - never open any deck in `unit3/old-slides/`, or `unit3/slides-3-2.html` to `3-4.html`;
  - no `playwright install`;
  - no model names in any file;
  - do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `status.md`, `log.md`, `FINAL.md` or `artifacts/02/xcheck-ref/`;
  - never touch another workshop's unit files or lesson parts.
- **Scratch:** `/tmp/claude-0/s/771413810355/scratchpad/impl02`, with `progress.md` there: the items done, the md5s, and what runs next. Leave no stray processes, and no files outside the repo and your scratch folder.

## Report
Write `workshop/reports/02-final-3-1.md` from `workshop/templates/report.md`. It must give:
- each item 1 to 8, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations, with reasons;
- open questions.

Then stop.
