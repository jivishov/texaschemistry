# Brief 02: Final step for deck 6.5 (slide 8 footer, blueprint numbers, the C.9(C) rows, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 6.5 · Effort: extra-high · Time box: items 1 to 9 only, about 3 hours including suite runs · Implementer: in-session (no git)

## Goal

Finish deck 6.5 as accepted in review 01 (`unit6/slides-6-5.html`, md5 `06595600b39a5f47b3774bdc4bd675a1`, 345,592 bytes, 26 slides, 168 frames). The teacher released this step on 2026-12-18 ("Start step 2") with no remarks on the deck, so refinement R1 of review 01 comes here and there is no fix round 01a.
- Slide 8's footer names both reading sections (R1).
- The blueprint carries the 6.5 numbers, and xcheck reads 6.5's two C.9(C) matrix rows together, so xcheck passes every line.
- The suite passes in both themes, with the zoom matrix run once.
- The kit README lists 6.5; `docs/handoff-6-5.md` hands the 6.5 conventions to deck 6.6.

The deck changes only by R1, and by a lesson-part fix if a dark-theme or matrix audit fails. Say which audit failed and why.

Done means:
- every audit passes in both themes, xcheck 131 of 131 on 6.5 (the expected count; report the real one and explain any difference);
- xcheck on 6.4 is unchanged at 123 of 123, and the 5.1 to 6.4 dry runs are unchanged;
- the zoom matrix has 0 fails in both themes;
- the eleven other registered decks rebuild byte-identical;
- report 02 is written.

## Read first

1. `workshop/reviews/01-deck-6-5.md`: every section. Its "Deviations, each decided" and "Open questions, decided" are the decided limitations for the handoff; R1 is item 1 below.
2. `workshop/reports/01-deck-6-5.md`: your own measurements (particle sizes and motion, the flasks, contrast, the xcheck lines and the forecast).
3. `workshop/plan/6-5.md` revision 2:
   - section 3: the color code;
   - section 4: the five animations;
   - section 5, with the "Blueprint alignment after the build" paragraph after slide 26;
   - section 6: calls 1 to 25 (calls 8, 10, 17, 19 and 20 shape the handoff);
   - sections 9 to 11.
4. RULES.md 3 (sizes, no overlap), 4 (zoom), 8 (drawing) and 11 (suites); KIT.md; `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
5. Your parts in `tools/slides-kit/parts/lessons/6-5/`, and `workshop/artifacts/01/deck/contrast.txt`, `particles.txt`, `flasks.txt`.
6. For items 2, 3, 7 and 8:
   - `unit6/blueprint.html`: section `l65`, section `matrix`, the "Teach" line of section `package` (file line 109) and the checkpoint paragraph of section `assess` (file line 380);
   - `tools/slides-kit/audits/xcheck.js`: the header comment, `parse5()` and the unit5/unit6 assertions;
   - `tools/slides-kit/README.md`;
   - `tools/slides-kit/docs/handoff-6-4.md`, the model for the 6.5 handoff.
7. `workshop/artifacts/02/xcheck-ref/`, the orchestrator's reference run (`README.txt` says what each file is):
   - `blueprint-scratch-diff.txt`: the ten edits of item 2 on a scratch copy;
   - `xcheck-proposed.diff`: the change of item 3;
   - `dry-before-current-blueprint.txt`: the dry run of 5.1 to 6.5 with today's `xcheck.js` and blueprint;
   - `dry-after-scratch-blueprint.txt`: the dry run with the proposed `xcheck.js` and the scratch blueprint.

## Build

1. **R1, slide 8's footer** (review 01). In `gen_slides.py`, slide 8's reading reference "Reading §6.5.1" becomes "Reading §6.5.1 and §6.5.2", in the form slide 14 already uses. Reason: the slide's particle counting is the reading's §6.5.1, its check `u65-s7` is a §6.5.2 item (bank `obj:"6.5.2", sec:"6.5.2"`), and the plan puts slide 8 under 6.5.2 (8 to 12), as slide 25's "Review: slides 8 to 12" says. Nothing else on the slide changes. If `chem.js` or `zoomchecks.js` asserts slide 8's footer, update that assertion only. Rebuild with `build.py 6 5`.
2. **Blueprint, numbers only** (`unit6/blueprint.html`). Make exactly these ten edits on nine lines and nothing else. Keep the line endings (LF, no CR). The objective wording stays.
   - a. Section `l65`, objectives table, the Slides cell (last cell) of each row:
     - 6.5.1: "5 to 7" → "6 to 7"
     - 6.5.2: "8 to 10" → "8 to 12"
     - 6.5.3: "11 to 14" → "15 to 18"
   - b. Section `l65`, card "Slides and missions", the first list item only (file line 306). The same old text appears in the 6.6 card (file line 336); that one keeps it.
     - Old: "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, three deck cells; only the 6.5 part of each changes:
     - row "C.9(C) mass relationships": "Deck 6.4, slides 6 to 12, 15 to 18; Deck 6.5, slides 11 to 13" → "Deck 6.4, slides 6 to 12, 15 to 18; Deck 6.5, slides 15 to 17"
     - row "C.9(C) gas volume relationships": "Deck 6.5, slide 14; Deck 6.6, slides 5 to 10, 14" → "Deck 6.5, slide 18; Deck 6.6, slides 5 to 10, 14"
     - row "C.9(D)": "Deck 6.5, slides 5 to 10" → "Deck 6.5, slides 6 to 12"
   - d. Section `package`, the "Teach" line: "(26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3, 26 in Lesson 6.4)" → "(26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3, 26 in Lesson 6.4, 26 in Lesson 6.5)".
   - e. Section `assess`, the checkpoint paragraph. The rest of the sentence stays.
     - "slide 4 in deck 6.4)" → "slide 4 in deck 6.4, slide 4 in deck 6.5)"
     - "slide 24 in deck 6.4)" → "slide 24 in deck 6.4, slide 24 in deck 6.5)"
   - f. Check the result. The orchestrator made a scratch copy with exactly these edits, from md5 `1aaeaa3aacb9f3ca3a828aeb13f78a5c`, 63,156 bytes.
     - `git diff --numstat unit6/blueprint.html` shows `9	9`.
     - The file's md5 is `69458feed2d42f067dd7bf3da0c94138` and its size 63,217 bytes.
     - `diff <(git show HEAD:unit6/blueprint.html) unit6/blueprint.html` equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte. Save `git diff unit6/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
3. **xcheck reads several rows of one TEKS code together** (`tools/slides-kit/audits/xcheck.js`; plan call 17, review 01 open question 1).
   - Why: the blueprint splits C.9(C) into two matrix rows, "mass relationships" and "gas volume relationships", and both name Deck 6.5. Objective 6.5.3 spans them: the mass row lists 15 to 17 and the gas row slide 18. Today `parse5()` keeps the first row only and the assertion asks for exactly one row (`R.n === 1`), so no blueprint can pass. The rule stays the same in substance: the rows of a code that name the deck must together list exactly the union of the code's objective slides, each listed slide must carry one of the objectives, and the objectives cells together must name them.
   - The change: apply `xcheck-ref/xcheck-proposed.diff` exactly (three hunks: `parse5()` joins the rows' slide lists, first cells and objectives cells; the dry run counts a code as missing only when no row names the deck; the assertion accepts one row or more, with a plural label only when there are two or more). Add one comment line under the `form "unit6"` lines of the header saying so, for example: "When several rows carry the code and name the deck (6.5's two C.9(C) rows), their slide lists, first cells and objectives cells are read together." Change nothing else in the file.
   - With one row per code (every deck before 6.5) the parsed values, the labels and the verdicts are the same as today. Prove it:
     - the dry run of 5.1 to 6.4 with the new `xcheck.js` on the edited blueprint prints exactly what `xcheck-ref/dry-before-current-blueprint.txt` prints for 5.1 to 6.4 (apart from the blueprint path); save it as `artifacts/02/xcheck-dry-51-64.txt`;
     - `suite.py 6 4 --only walk,xcheck`: 123 of 123, as at 6.4's final step;
     - the 6.5 dry run equals the 6.5 part of `xcheck-ref/dry-after-scratch-blueprint.txt` apart from the path: `C.9(C) "15 to 17, 18" (2 rows)`, union 15 to 18, "equal"; save it as `artifacts/02/xcheck-dry-65.txt`.
   - Then `suite.py 6 5 --only walk,xcheck`: expect 131 of 131. That is the forecast's 130 lines of report 01 plus the slide 18 line of the C.9(C) rows; the two C.9(C) lines and the two slide-8 lines now pass.
   - `registry.json`'s 6.5 `teks_rows` stays `{"C.9(D)": ["6.5.1", "6.5.2"], "C.9(C)": ["6.5.3"]}`.
4. **Dark theme.**
   - Run `suite.py 6 5 --theme dark` first. No dark run has been made on this deck. Expect xcheck to stop there, because a dark-only run has no light walk; item 5's `--theme both` run has one.
   - Fix only what fails, and only in lesson parts.
   - Then check by eye on the dark contact sheets and zoom sheets:
     - the `sandwich` tokens (bread and cheese with their outlines), the recipe line and the status chips (slide 2);
     - the `flasks` (slides 3, 6 and 18): the `--acid` tint and the `--metal` ribbon on it, the balloons, the flask labels and masses, the "4.38 g HCl in every flask" line, the volume labels, the caption and the badge;
     - the `batches` model (slides 7 and 8): the Mg, Cl and H discs and their symbols on the dark panel (H `#f4f4f4` with its `--ink` outline), the bonds, the row counts, the tally chips, the batch chip, the divider, the three caption lines and the badge;
     - `limitBars` (slides 9 to 13): the table, the `--warm` masses, `--accent` amounts and `--e` coefficients, the bars, the "runs out first" and "left over" chips on `--card2`, the "equal" bracket, the mass bars of the fuel cell;
     - `stoichMap` (slides 15 to 19): the stations, bridges and factors; the setup line's quantity colors and bold `--e` coefficients; the `--muted` arrow factors; the 3 px `--bad` strike and the ring; slide 15's wrong start with its `--bad` outline and word; the liters station with "25 °C and 1 atm";
     - the safety badges (eye protection, fuel line, light line, "Simulation only.");
     - the picked-option style, by clicking a wrong option and the right option on one check.
   - Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Cover the rows of `artifacts/01/deck/contrast.txt`, plus: station text on its fill; the factor text; the `--e` coefficients; the `--bad` strike and the ring against their background; the wrong-path outline; the status chips' text on `--card2`; the tally and batch chip text; the bar labels; the balloon and ribbon against the panel and the acid; the picked option's text on its fill, correct and wrong; the safety badge text on its fill.
   - The minimums:
     - text: 4.5 : 1;
     - disc symbols: 3 : 1 (large bold text);
     - shapes and strokes: 3 : 1 against their background, or an outline that reaches it.
   - If a disc fails 3 : 1 on the dark panel with its outline, keep its CPK color, report its ratios as an open question and do not change the renderer.
5. **Final suite.** `suite.py 6 5 --theme both --matrix --out <scratch>/final`.
   - Every audit passes in both themes; xcheck gives 131 of 131 (or the count item 3 explained).
   - The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
   - Layout overlap is 0 in both themes, with no baseline.
   - The `chem.js` checks pass. The suite runs `chem.js` once, light; also run it on its own in the dark theme, as its header says, and give both counts.
   - The eleven reference decks need only `build.py --all` byte-identity:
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
     - 6.4 `6304c51deec914c3d57f4e020f518264`
   - **Run time.** A both-theme matrix run takes well over 10 minutes. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under the 600000 ms limit. Never let a run be cut off and then report its partial log as a pass.
6. **Rebuild check.** Give the text diff of every frame against the 01 deck (`06595600…`; rebuild it from `git show HEAD:` copies of your parts into scratch, or compare the walk logs' frame texts). It must show slide 8's footer on its 8 frames and nothing else; dark-theme fixes change colors, not words. If item 4 changed `sims.html`, re-run the bench (`scratch-check.js`, 01 had 521 assertions) and give its count.
7. **README** (`tools/slides-kit/README.md`). Add 6.5 wherever 6.4 is listed:
   - the opening deck list and the handoff sentence;
   - the docs table row for `docs/handoff-6-5.md`: deck facts, timers, animations and stages, the sandwich hook, the flasks and their balloon scale, the particle model and its sizes, the amount ÷ coefficient bars, the conversion map grown for limits, excess and liters, safety badges, limitations, blueprint form;
   - the `gen_scratch.py` row;
   - the build command example `python3 build.py 6 5   # 6.5 -> unit6/slides-6-5.html`;
   - the Build markers paragraph: "Lesson 6.5 (built, `unit6/slides-6-5.html`): `01-head-65`, `02-runtime`, `02b-shared`, `sims-65`, `slides-65`, and the CSS marker `css-65` (it has a `css.css`)." (as the registry entry gives them);
   - any other table or list that names 6.4's lesson files: add 6.5's where it has the same file.

   In the xcheck section:
   - add the dry-run example for 6.5 after the 6.4 one: `"lesson": "6.5"`, `"section": "l65"`, `"next": "l66"`, `"form": "unit6"`, `"teks_rows": {"C.9(D)": ["6.5.1", "6.5.2"], "C.9(C)": ["6.5.3"]}`, the three objectives;
   - add one sentence on item 3's rule: the rows of one code that name the deck are read together (6.5's C.9(C) mass and gas volume rows).

   Keep every other line as it is.
8. **Handoff** `tools/slides-kit/docs/handoff-6-5.md`, with the structure and about the length of `handoff-6-4.md`. Deck 6.6 starts from this file and from the 6.1 to 6.4 handoffs.
   - **Deck facts:**
     - 26 slides and 168 frames (or the final count);
     - 11 checks on slides 6 to 12 and 15 to 18, answer letters C, A, B, A, C, B, A, C, B, A, C;
     - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24;
     - periods 1 to 13 and 14 to 26, with the minutes from `budget.json` (44.5 and 45.75);
     - the build and suite commands and the markers;
     - the rejected deck `unit6/old-slides/slides-6-5.html`, never read, and the README's active-deck line.
   - **Timers:** read them from the deck.
   - **The five animations** (`sandwich`, `flasks`, `batches`, `limitBars`, `stoichMap`):
     - stages per animation and slides, 57 in total on the bench, and the bench counts (58 scratch frames, 521 assertions);
     - the motion numbers of report 01 (segments, rests, peak speed; the 39.8 s and 30.65 s plays and the frame minutes that cover them) and reduced motion.
   - **The particle model:** the disc sizes Mg 66, Cl 62, H 60 px and why (plan call 8; review 01 deviation 11), the bond spacings, the row layout, the rounding caption on the `f4` stages only, the three caption lines, the atom tally.
   - **The flasks:** the balloon scale (51 px × cube root of V ÷ 1.47 L, flat 30 px), the ribbon scale, the simulation caption (call 19), the badge.
   - **The bars and the map:** the `limitBars` table and bar rules; 6.4's conversion map as 6.5 grows it (limits, the subtract rows, the liters station with "25 °C and 1 atm", the wrong start of slide 15 and its computed 0.243 g).
   - **The color code as 6.5 uses it,** light and dark, with the ratios measured in item 4; the `--acid` tint.
   - **Safety badges:** the four lines and where each goes (plan section 9, 6.2's rule), with "Simulation only." for the fuel cell (call 10).
   - **Answer letters:** varied, on the teacher's word.
   - **Readability:** the 35-word gate and the prose cuts of report 01 (deviation 7).
   - **Known limitations,** as decided in review 01:
     - the checks of slides 7 and 8 stand alone; cards after a wide picture hide it;
     - text roles under 44 px (all 34 px or more);
     - the bank's rounded distractors "0.0600 mol" and "612 L" kept (review 01 open question 3);
     - the particle sizes;
     - xcheck reads footers only: slide 8 names both sections for that reason (R1);
     - anything item 4 adds.
   - **For 6.6:**
     - slide 26's "Next" line;
     - slide 18's liters station and its "Unit 7 explains where this molar volume comes from." card, which 6.6's gas volumes build on;
     - the gas volume matrix row now reads "Deck 6.5, slide 18; Deck 6.6, …";
     - the 6.6 deck in `unit6/` moves to `old-slides/` when rebuilt; the blueprint's `l66` card still prints 6.5's old deck line ("Deck: 21 slides…", file line 336) until then;
     - xcheck's several-rows rule (item 3), which 6.6's C.9(C) rows will use.
   - **The blueprint form for 6.5:** the `unit6` form, the ten edits of item 2 and the xcheck change of item 3.
9. **Registry.** `built` stays true. Change the 6.5 entry only if a test needs it, and say why.

## Verify

- **Full frames** at 1600 × 900, JPEG, under `artifacts/02/frames/`, dark:
  - the last frames of slides 2, 3, 6, 13, 15, 17 and 18;
  - slide 7's `f4/tally` frame and slide 8's last frame;
  - slide 10's `fc/div` frame;
  - slide 15's wrong-start frame;
  - slide 19's last you-do frame;
  - one check with a picked wrong option and one with the right option;
  - slide 8's first frame in the light theme, for the new footer.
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
  - the contrast table (item 4);
  - the md5 and size of `unit6/slides-6-5.html` and of `unit6/blueprint.html`;
  - the eleven reference md5s from `build.py --all`;
  - xcheck on 6.4 (123 of 123) and on 6.5, and the dry-run comparisons of item 3;
  - `grep -c "…" unit6/slides-6-5.html`, which must be 0;
  - `git status --short`. It should show only these, plus the orchestrator's `workshop/briefs/02-final-6-5.md`, `workshop/artifacts/02/xcheck-ref/`, `status.md` and `log.md` if they are not yet committed:
    - `unit6/slides-6-5.html`;
    - `unit6/blueprint.html`;
    - `tools/slides-kit/audits/xcheck.js`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-6-5.md` (new);
    - files in `tools/slides-kit/parts/lessons/6-5/` (R1, and item 4 if needed);
    - `workshop/reports/02-final-6-5.md` (new);
    - `workshop/artifacts/02/` (new);
    - only if item 9 needed it: `tools/slides-kit/registry.json`.

## Judgment calls (the orchestrator's, reported to the teacher)

1. **The two C.9(C) rows** are read together by xcheck (item 3), rather than by a new registry schema keyed by row text. It is the smaller change, it keeps the blueprint's wording and the registry entry as they are, and it leaves every earlier deck's result unchanged.
2. **R1 comes in this step** because the teacher had no remarks, so there is no fix round 01a.
3. **The unit-wide sentences** (items 2d and 2e) get 6.5's numbers in their parenthesis form, as 6.2 to 6.4 did.
4. **The 6.6 card's deck line** stays as it is. It changes when the 6.6 deck is rebuilt.

## Constraints

- **Files you may change:** only those in the `git status` list above.
- **Shared changes:** `xcheck.js` changes by item 3 only. No other audit, shared part, `build.py` or `suite.py` changes. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, the ten edits of item 2.
- **Unit 6 page:** `unit6/index.html` stays as it is. The 6.5 Slides link is switched on at the merge, on the teacher's word.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **In-session step:**
  - no git state changes at all (the orchestrator commits); read-only `git show` and `git diff` are fine;
  - never open any deck in `unit6/old-slides/` (its README is fine to read), and never open `unit6/slides-6-6.html`;
  - do not run `playwright install`;
  - no model names in any file;
  - do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `status.md`, `log.md` or `FINAL.md`.
- **Scratch:** `<scratch>` is `/tmp/claude-0/s/848291009193/scratchpad/impl02`. Keep `progress.md` there: item done, md5s, what runs next. Leave no stray processes and no files outside the repo and your scratch folder.

## Report

Write `workshop/reports/02-final-6-5.md` from `workshop/templates/report.md`. It must give:
- each item 1 to 9, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations, with reasons;
- open questions.

Then stop.
