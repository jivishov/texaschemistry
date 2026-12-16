# Brief 02: Final step for deck 6.4 (blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 6.4 · Effort: extra-high · Time box: items 1 to 8 only, about 3 hours including suite runs · Implementer: in-session (no git)

## Goal

Finish deck 6.4 as accepted in review 01b (`unit6/slides-6-4.html`, md5 `6304c51deec914c3d57f4e020f518264`, 357,618 bytes, 26 slides, 175 frames). The teacher released this step on 2026-12-16 ("start step 02").
- The blueprint carries the 6.4 numbers, so xcheck passes every row (123 of 123).
- The suite passes in both themes, with the zoom matrix run once.
- The kit README lists 6.4; `docs/handoff-6-4.md` hands the 6.4 conventions to decks 6.5 and 6.6.

The deck does not change unless a dark-theme or matrix audit fails. Then change a lesson part only, and say which audit failed and why.

Done means:
- every audit passes in both themes, xcheck 123 of 123;
- the zoom matrix has 0 fails in both themes;
- the ten other registered decks rebuild byte-identical;
- report 02 is written.

## Read first

1. `workshop/reviews/01-deck-6-4.md`: the "Findings", "Rulings on the other open questions and deviations" and "Judgment calls added for the teacher" sections. Then `workshop/reviews/01a-deck-6-4-fix.md` ("Deviations, ruled") and `workshop/reviews/01b-deck-6-4-fix.md`. These are the decided limitations for the handoff. The teacher confirmed calls 21 to 23 and chose "Check the unit left." for slide 19 step 5 (`workshop/log.md`).
2. `workshop/plan/6-4.md` revision 2 and 2a:
   - section 3: the color code, with 5.3's conversion colors;
   - section 4: the five animations;
   - section 5, with the "Blueprint alignment after the build" paragraph after slide 26;
   - section 6: calls 1 to 23 and the step 5 wording line;
   - section 7: safety;
   - sections 9 to 11.
3. RULES.md 3 (sizes, no overlap), 4 (zoom), 8 (drawing) and 11 (suites); KIT.md; `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
4. Your parts in `tools/slides-kit/parts/lessons/6-4/`: `css.css`, `sims.html`, `gen_slides.py`, `chem.js`, `facts.js`, `zoomchecks.js`, `budget.json`, `gen_scratch.py`, `scratch-check.js`. Also:
   - the reports `workshop/reports/01-deck-6-4.md`, `01a-deck-6-4-fix.md` and `01b-deck-6-4-fix.md`: scales, motion numbers, EPA bar rules and the chem.js checks;
   - `workshop/artifacts/01/bench/contrast-and-scene-measurements.txt`.
5. For items 1, 6 and 7:
   - `unit6/blueprint.html`: section `l64`, section `matrix`, the "Teach" line of section `package`, and the checkpoint paragraph of section `assess`;
   - `tools/slides-kit/audits/xcheck.js`: the header comment and the `unit6` form;
   - `tools/slides-kit/README.md`;
   - `tools/slides-kit/docs/handoff-6-3.md`, the model for the 6.4 handoff.
6. `workshop/artifacts/02/xcheck-ref/`, the orchestrator's reference run:
   - the scratch blueprint diff;
   - the 6.1 to 6.4 dry runs before the edit;
   - the 6.4 dry run and xcheck JSON on the scratch blueprint.

## Build

1. **Blueprint, numbers only** (`unit6/blueprint.html`). Change exactly seven lines and nothing else. Keep the line endings (LF, no CR).
   - a. Section `l64`, objectives table, the Slides cell (last cell) of each row. The objective wording stays.
     - 6.4.1: "5 to 7" → "6 to 9"
     - 6.4.2: "8 to 11" → "10 to 12, 15"
     - 6.4.3: "12 to 14" → "16 to 18"
   - b. Section `l64`, card "Slides and missions", the first list item only. The same old text appears in the 6.5 and 6.6 cards (file lines 306 and 336); those keep it.
     - Old: "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, the row "C.9(C) mass relationships", the deck cell: "Deck 6.4, slides 5 to 14; Deck 6.5, slides 11 to 13" → "Deck 6.4, slides 6 to 12, 15 to 18; Deck 6.5, slides 11 to 13". This is the union of the three objective cells, as xcheck requires. The 6.5 part stays.
   - d. Section `package`, the "Teach" line: "(26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3)" → "(26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3, 26 in Lesson 6.4)".
   - e. Section `assess`, the checkpoint paragraph. The rest of the sentence stays.
     - "(slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3)" → "(slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3, slide 4 in deck 6.4)"
     - "(slide 24 in deck 6.1, slide 24 in deck 6.2, slide 24 in deck 6.3)" → "(slide 24 in deck 6.1, slide 24 in deck 6.2, slide 24 in deck 6.3, slide 24 in deck 6.4)"
   - f. Check the result. The orchestrator made a scratch copy with exactly these seven changes, starting from md5 `5079a9992d036bee097bf0ca6a7e5645`, 63,080 bytes.
     - `git diff --numstat unit6/blueprint.html` shows `7	7`.
     - The file's md5 is `1aaeaa3aacb9f3ca3a828aeb13f78a5c` and its size is 63,156 bytes.
     - Save `git diff unit6/blueprint.html` as `artifacts/02/blueprint-diff.txt`. It must match `artifacts/02/xcheck-ref/blueprint-scratch-diff.txt` line for line, apart from the file names in its header.
2. **xcheck.**
   - `suite.py 6 4 --only walk,xcheck` must give **123 of 123**. xcheck reads the light walk. The orchestrator's run on the scratch copy with the 01b deck gave 123 of 123; the old numbers gave 106 of 121.
   - Run the 6.4 parser dry run (the README example of item 6) and save it as `artifacts/02/xcheck-dry-6-4.txt`. It must equal `xcheck-ref/dry-64-scratch-blueprint.txt` apart from the blueprint path. That means it reads:
     - the new deck line;
     - the three objective cells "6 to 9", "10 to 12, 15" and "16 to 18";
     - the matrix cell "6 to 12, 15 to 18".
   - Run the 6.1 to 6.3 dry runs. They must print exactly what `xcheck-ref/dry-61-63-before.txt` holds; save them as `artifacts/02/xcheck-dry-61-63.txt`. Units 4 and 5 read other blueprints and are not touched.
3. **Dark theme.**
   - Run `suite.py 6 4 --theme dark` first. No dark run has been made on this deck. Expect xcheck to stop there, because a dark-only run has no light walk; item 4's `--theme both` run has one.
   - Fix only what fails, and only in lesson parts.
   - Then check by eye on the dark contact sheets and zoom sheets:
     - the `snacks` tokens (apple, grape, cup) with their `--ink` outlines, the recipe line and the pan balance (slide 2);
     - the `gallon` scale (slides 3, 17, 18): the axis and its ticks; the Reactants and Products rows and their name lines; the totals in `--warm`; EPA's dashed outline and its label; the x3 bracket; the "=" mark; the badge and the caption;
     - the `stoichMap` map (slides 10, 12, 13, 15, 19):
       - the stations, bridges and factors;
       - the setup line's fractions in quantity colors (g `--warm`, mol `--accent`) and the bold `--e` coefficients;
       - the `--muted` factor on each arrow;
       - the 3 px `--bad` strike on each cancelled unit and the ring on the unit left;
       - slide 12's wrong paths with their `--bad` outline and word;
     - the methane scene (slides 8 and 9): the spheres and their symbols on the dark panel, and the "3 | 3" `--e` count chip with its row;
     - `molView` (slide 11): the octane band turning, the spheres and their symbols, and the `--muted` molar-mass chips;
     - slide 8's card with the methane and octane lines;
     - the safety badges;
     - the picked-option style, by clicking a wrong option and the right option on one check.
   - Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Cover:
     - the rows of `artifacts/01/bench/contrast-and-scene-measurements.txt`;
     - station text on its fill;
     - the factor chip text;
     - the `--e` coefficients;
     - the `--bad` strike and the ring against their background;
     - the wrong-path outline;
     - the gallon totals, EPA's dashed outline and label, and the axis labels;
     - the snack token outlines;
     - the molar-mass chip text;
     - the count chip text on its fill;
     - the picked option's text on its fill, correct and wrong;
     - the safety badge text on its fill.
   - The minimums:
     - text: 4.5 : 1;
     - sphere symbols: 3 : 1 (large bold text);
     - shapes and strokes: 3 : 1 against their background, or an outline that reaches it.
   - CPK carbon (2.24 : 1) is 6.1's and 6.2's named limitation and stays. If another sphere fails 3 : 1 on the dark panel with its outline:
     - keep its CPK color;
     - report its lit side and symbol ratios as an open question for the orchestrator to rule on;
     - do not change the renderer.
4. **Final suite.** `suite.py 6 4 --theme both --matrix --out <scratch>/final`.
   - Every audit passes in both themes; xcheck gives 123 of 123.
   - The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
   - Layout overlap is 0 in both themes, with no baseline.
   - The `chem.js` checks pass. The suite runs `chem.js` once, light. Also run it on its own with `dark` as its first argument (`DECK=<deck> OUT=<scratch>/chem-dark node tools/slides-kit/parts/lessons/6-4/chem.js dark`, or as its header says). Give both counts.
   - The ten reference decks need only `build.py --all` byte-identity:
     - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
     - 4.2 `c3fa219a806963f9a66c3baf643153f4`
     - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
     - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
     - 5.3 `44876806ce72dfde1cc9639f00d621d2`
     - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
     - 5.5 `4c00c2f2362c353084281678d3145498`
     - 6.1 `be282a45170bddce53d8933fc9af9d36`
     - 6.2 `d6bab391e43f70dd5f4ff86cb0fa5896`
     - 6.3 `5a2509cce625d89cd171bbe7ccbf23be`
     - 6.4 must stay `6304c51deec914c3d57f4e020f518264` unless item 3 changed a lesson part.
   - **Run time.** A both-theme matrix run takes well over 10 minutes. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, keeping each part under the 600000 ms limit. Never let a run be cut off and then report its partial log as a pass.
5. **Rebuild check.** Do this only if item 3 changed a lesson part:
   - rebuild;
   - re-run the bench (`scratch-check.js`, with its count; 01 had 645 assertions);
   - give the text diff of every frame against the 01b deck. Dark-theme fixes change colors, not words, so it must be empty.
6. **README** (`tools/slides-kit/README.md`). Add 6.4 wherever 6.3 is listed:
   - the opening deck list and the handoff sentence;
   - the docs table row for `docs/handoff-6-4.md`: deck facts, timers, animations and stages, the methane scene and its scale, the conversion map and its colors, the gallon scale and EPA's bar, the octane view, the wrong paths, safety badges, limitations, blueprint form;
   - the `gen_scratch.py` row;
   - the build command example `python3 build.py 6 4   # 6.4 -> unit6/slides-6-4.html`;
   - the Build markers paragraph: "Lesson 6.4 (built, `unit6/slides-6-4.html`): `01-head-64`, `02-runtime`, `02b-shared`, `sims-64`, `slides-64`, and the CSS marker `css-64` (it has a `css.css`)." This is how the registry entry gives them; say so if they differ;
   - any other table or list that names 6.3's lesson files: add 6.4's where it has the same file.

   In the xcheck section, add the dry-run example for 6.4 after the 6.3 one, with:
   - `"lesson": "6.4"`, `"section": "l64"`, `"next": "l65"`, `"form": "unit6"`;
   - `"teks_rows": {"C.9(C)": ["6.4.1", "6.4.2", "6.4.3"]}`;
   - the three objectives.

   Keep every other line as it is.
7. **Handoff** `tools/slides-kit/docs/handoff-6-4.md`, with the structure and about the length of `handoff-6-3.md`. Decks 6.5 and 6.6 start from this file and from the 6.1 to 6.3 handoffs.
   - **Deck facts:**
     - 26 slides and 175 frames (or the final count);
     - 11 checks on slides 6 to 12 and 15 to 18, answer letters B, C, A, C, B, A, C, A, B, C, A;
     - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24;
     - periods 1 to 13 and 14 to 26, with the minutes from `budget.json`;
     - the build and suite commands and the markers;
     - the rejected deck `unit6/old-slides/slides-6-4.html`, never read, and the README's active-deck line.
   - **Timers:** read them from the deck.
   - **The five animations** (`snacks`, `gallon`, `rxnScenes`, `molView`, `stoichMap`):
     - stages per animation and slides, 64 in total on the bench, and the bench counts (65 scratch slides, 80 frames, 645 assertions);
     - the live stage (`molView` `oct`, one turn in 24 s) and reduced motion;
     - the motion numbers of report 01.
   - **The methane scene:** copied from 6.2 as accepted:
     - the scale 0.968 and the scene room;
     - the `methane/count` stage;
     - the safety line it carries (plan call 9).
   - **The conversion map:**
     - 5.3's conventions as 6.4 uses them, after revision 2a: in the setup line, fractions take quantity colors (g `--warm`, mol `--accent`) and coefficients are bold `--e`; only the factor on an arrow is `--muted`; struck units get a 3 px `--bad` strike and the unit left is ringed;
     - the row and loop layouts;
     - the setup-line wrap rule;
     - the wrong paths and their computed numbers (plan calls 7 and 20).
   - **The gallon scale:**
     - the masses from 2661 g;
     - EPA's dashed bar and its clearance rules (review 01 F3 and F4; `chem.js` asserts 12 px, never on o2 or prod; x3 bracket clearance 21.5 px);
     - the badge and the caption.
   - **The octane view:** the full-size band (plan call 10) and the 60 px hydrogen minimum.
   - **The color code as 6.4 uses it,** light and dark, with the ratios measured in item 3.
   - **Moles and Unit 5:** the teacher's answer "Unit 5 comes first", so 6.4 uses moles, molar masses, dimensional analysis and references to Unit 5. 6.1 to 6.3 did not.
   - **Answer letters:** varied, on the teacher's word.
   - **Readability:** the 35-word gate, and the step 5 wording history (review 01a deviation 1 and the teacher's choice).
   - **Known limitations,** as decided in reviews 01, 01a and 01b:
     - judgment calls 1 to 23 where they shape the deck, including 21 to 23;
     - CPK carbon in the dark;
     - the layout motion-on pass, which samples the live stage only;
     - anything item 3 adds.
   - **For 6.5:**
     - slide 26's "Next" line;
     - any notes lines that point to 6.5;
     - the 6.5 and 6.6 decks in `unit6/`, which move to `old-slides/` when rebuilt (their blueprint cards keep their old lines until then).
   - **The blueprint form for 6.4:** the `unit6` form and the seven places of item 1.
8. **Registry.** `built` stays true. Change the 6.4 entry only if a test needs it, and say why.

## Verify

- **Full frames** at 1600 × 900, JPEG, under `artifacts/02/frames/`, dark:
  - the last frames of slides 2, 3, 10, 13, 15, 16, 17 and 18;
  - slide 8's count frame and its last frame;
  - slide 11's octane frame;
  - one slide 12 wrong-path frame;
  - slide 19's last you-do frame;
  - one check with a picked wrong option and one with the right option.
- **Sheets and logs:**
  - the final contact and zoom sheets in both themes (`artifacts/02/sheets/`);
  - the matrix summary;
  - every audit's log and JSON;
  - `suite-run.txt`.
  - JPEG only, each 800 KB or less. No PNG, no per-press folders.
- **In the report, with the verdict lines:**
  - the suite's `==` summary line;
  - each audit's line per theme;
  - the zoom matrix per theme;
  - the contrast table (item 3);
  - the md5 and size of `unit6/slides-6-4.html` and of `unit6/blueprint.html`;
  - the ten reference md5s from `build.py --all`;
  - `grep -c "…" unit6/slides-6-4.html`, which must be 0;
  - `git status --short`. It should show only these, plus the orchestrator's `workshop/briefs/02-final-6-4.md`, `workshop/artifacts/02/xcheck-ref/`, `status.md` and `log.md` if they are not yet committed:
    - `unit6/blueprint.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-6-4.md` (new);
    - `workshop/reports/02-final-6-4.md` (new);
    - `workshop/artifacts/02/` (new);
    - only if item 3 needed them: `unit6/slides-6-4.html` and files in `tools/slides-kit/parts/lessons/6-4/`;
    - only if item 8 needed it: `tools/slides-kit/registry.json`.

## Judgment calls (the orchestrator's, reported to the teacher)

1. **The two unit-wide sentences** (items 1d and 1e) get 6.4's numbers in their parenthesis form, as 6.2 and 6.3 did (plan section 10).
2. **The other lessons' deck lines** (6.5 and 6.6) stay as they are. Each changes when its own deck is rebuilt.
3. **The matrix cell** names the union of the objective cells ("6 to 12, 15 to 18") and leaves out slides 13 and 19, as xcheck requires. Slides 13 and 19 still teach C.9(C); they are review and I do / we do / you do practice.

## Constraints

- **Files you may change:** only those in the `git status` list above.
- **No shared changes:** no shared part, audit, `build.py` or `suite.py` change. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, the seven lines of item 1.
- **Unit 6 page:** `unit6/index.html` stays as it is. The 6.4 Slides link is switched on at the merge, on the teacher's word.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **In-session step:**
  - no git state changes at all (the orchestrator commits);
  - never open any deck in `unit6/old-slides/` (its README is fine to read);
  - do not run `playwright install`;
  - no model names in any file;
  - do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `status.md`, `log.md` or `FINAL.md`.
- **Scratch:** `<scratch>` is `/tmp/claude-0/s/856134918292/scratchpad/impl02`. Keep `progress.md` there: item done, md5s, what runs next. Leave no stray processes and no files outside the repo and your scratch folder.

## Report

Write `workshop/reports/02-final-6-4.md` from `workshop/templates/report.md`. It must give:
- each item 1 to 8, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations, with reasons;
- open questions.

Then stop.
