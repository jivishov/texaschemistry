# Brief 02: Final step for deck 6.3 (the tally's height, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 6.3 · Effort: extra-high · Time box: items 1 to 9 only, about 3 hours including suite runs · Implementer: its own cloud session (the teacher's choice), one commit pushed at the end

## Goal
Finish deck 6.3 as accepted in review 01a (`unit6/slides-6-3.html`, md5 `cc3e05c2e7a98c2b045094eee889071a`, 381,467 bytes, 26 slides, 186 frames). The teacher released this step with the orchestrator's recommendations ("Release step 02 and implement your recommendations in a new thread/session.", 2026-12-15), so judgment call 5 of review 01a is item 1.
- On slides 15 frame 6 and 17 frame 5 the tally keeps the height the frame before gave it.
- The blueprint carries the 6.3 numbers, so xcheck passes every row (111 of 111).
- The suite passes in both themes, with the zoom matrix run once.
- The kit README lists 6.3; `docs/handoff-6-3.md` hands the 6.3 conventions to decks 6.4 to 6.6.

Change a lesson part only for item 1, or if a dark-theme or matrix audit fails; then say which audit failed and why. Done means: every audit passes in both themes (xcheck 111 of 111); the zoom matrix has 0 fails in both themes; the nine other registered decks rebuild byte-identical; report 02 is written, committed and pushed.

## Read first
1. `workshop/reviews/01a-deck-6-3.md` (verdict, rulings, the observation and judgment call 5), then the "Findings", "Open questions of the report, ruled" and "Judgment calls" sections of `workshop/reviews/01-deck-6-3.md`. These are the decided limitations for the handoff. Judgment calls 1 to 5 went to the teacher with the deck; the teacher raised none of them.
2. `workshop/plan/6-3.md` revision 2: section 3 (the Unit 6 color code and 6.3's chips), section 4 (the five animations, the scene rules and table), section 5 with the "Blueprint alignment" paragraph after slide 26, section 6 calls 2, 8, 10 and 11, section 7 (safety badges), sections 9 to 11.
3. RULES.md 3 (sizes, no overlap), 4 (zoom), 8 (drawing), 11 (suites); KIT.md; `workshop/IMPLEMENTER.md` ("Suites per step", "Never", and step 4 for a separate session).
4. Your parts in `tools/slides-kit/parts/lessons/6-3/` (`css.css`, `sims.html`, `gen_slides.py`, `chem.js`, `facts.js`, `zoomchecks.js`, `budget.json`, `gen_scratch.py`, `scratch-check.js`), the reports `workshop/reports/01-deck-6-3.md` and `01a-deck-6-3-fix.md` (scales, extents, motion numbers, badge rules, the sub/sup checks), and the contrast section of `workshop/artifacts/01/measurements.md` ("### Contrast").
5. For items 2, 7 and 8: `unit6/blueprint.html` (section `l63`, section `matrix`, the "Teach" line of section `package`, the checkpoint paragraph of section `assess`); `tools/slides-kit/audits/xcheck.js` (header comment, the `unit6` form); `tools/slides-kit/README.md`; `tools/slides-kit/docs/handoff-6-2.md`, the model for the 6.3 handoff.

## Build
1. **The tally keeps its height (review 01a, judgment call 5).** In `sims.html`, `rxnScenes` `plan()`, the branch under a shown picture host (`cov`) places the tally at `y0`, the top of the band room, where the frame before had the equation; so on that press the tally rises (about 190 px on slide 15, under a two-line equation, and about 105 px on slide 17). Place it at `y0 + eq.h + 32`, the height the frame before gives it (slide 15 frame 5, slide 17 frame 4), so only the equation leaves. Nothing else changes: the label "Atoms (left | right)", no equation, the caption line.
   - `chem.js`: assert that the tally's drawn box (from `meta()` or its zoom unit) on slide 15 frame 6 equals the one on slide 15 frame 5, and slide 17 frame 5 the one on slide 17 frame 4, within 1 px; give the four boxes in the line. Run it on the 01a deck too (`--deck`): it must FAIL there.
   - Re-run the bench: `scratch-check.js` (01a: 769 PASS) and `suite.py --only walk,back,fonts,render3d,layout,zoom --theme light` on the scratch deck; every assertion PASS, overlap 0.
   - Build `python3 tools/slides-kit/build.py 6 3`; give the md5 and size, and the text diff of every frame against the 01a deck (it must be empty: the change moves a drawing, not words).
2. **Blueprint, numbers only** (`unit6/blueprint.html`). Change exactly seven lines and nothing else; keep the line endings (LF, no CR).
   - a. Section `l63`, objectives table, the Slides cell (last cell) of each row: 6.3.1 "5 to 7" → "6 to 9"; 6.3.2 "8 to 10" → "10 to 12"; 6.3.3 "11 to 15" → "15 to 18". The objective wording stays.
   - b. Section `l63`, card "Slides and missions", the first list item only (the cards of 6.4 to 6.6 keep their old lines):
     - Old: "Deck: 22 slides. Checkpoint 16 to 19, predictions revisited 20, CER exit ticket 21, self-rating 22."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, row C.9(B), the deck cell: "Deck 6.3, slides 5 to 15" → "Deck 6.3, slides 6 to 12, 15 to 18" (the union of the three objective cells, as xcheck requires; the other cells stay).
   - d. Section `package`, the "Teach" line (plan call 11): "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 22 in Lesson 6.3)." → "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3)."
   - e. Section `assess`, the checkpoint paragraph (plan call 11): "The three predictions from slide 3 (slide 4 in deck 6.1, slide 4 in deck 6.2) are revisited on slide 19 (slide 24 in deck 6.1, slide 24 in deck 6.2, slide 20 in deck 6.3)" → "The three predictions from slide 3 (slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3) are revisited on slide 19 (slide 24 in deck 6.1, slide 24 in deck 6.2, slide 24 in deck 6.3)". The rest of the sentence stays.
   - f. Check: `git diff --numstat unit6/blueprint.html` shows `7	7`; the file's md5 is `5079a9992d036bee097bf0ca6a7e5645` and its size 63,080 bytes (the orchestrator's scratch copy with exactly these seven changes, from md5 `e69164dd83dd08e3280c3bd0331f4919`); save `git diff unit6/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
3. **xcheck.** `suite.py 6 3 --only walk,xcheck` (xcheck reads the light walk) must give **111 of 111**. The orchestrator ran xcheck on the scratch copy above with the 01a deck: 111 of 111 (95 of 111 on the old numbers). Run the parser dry run for 6.3 (the README example of item 7) and save it as `artifacts/02/xcheck-dry-6-3.txt`; it must read the deck line, the three objective cells "6 to 9", "10 to 12", "15 to 18" and the matrix cell "6 to 12, 15 to 18". The 4.1 to 6.2 dry runs must print what they printed before (compare with `workshop/artifacts/01/xcheck/dry-41-62-after.txt`).
4. **Dark theme.** Run `suite.py 6 3 --theme dark` first (the orchestrator ran it on the 01a deck: 16 of 17 PASS, walk, back, fonts, keys, readability, print, render3d, extras, chem 298, timing, supgap, zoom 729, click, layout overlap 0, contact and zoom sheets; xcheck stopped only because a dark-only run has no light walk to read, which the `--theme both` run of item 5 has; the dark contact sheets showed nothing to fix at sheet scale, so expect no lesson-part change here). Fix only what fails, and only in lesson parts. Then check by eye on the dark contact and zoom sheets:
   - the `--e` violet (`#cc99ff`, `css-63`) on coefficients, tally counts and count chips;
   - the CPK spheres and their symbols on the dark panel in all five scenes (`silver`: Ag, N, O, Na, Cl; `vinegar`: Na, H, C, O; `copper`: Cu, Ag; `halogen`: Cl, K, Br; `mgo`: Mg, O), including the new Cu and Mg;
   - the ion charge badges beside their own ions; the e⁻ chips and the H⁺ label;
   - the `oxNum` chips (neutral oxidation-number chips, section 3), their change lines ("up: oxidized", "down: reduced") and the rule order card;
   - the `movers` friends, ball and coins (slide 2) with their outlines; the `beakers` drawings (slides 3 and 6: the wire, the blue solution, the cloudy solid, the bubbles);
   - the `sortKinds` ladder (slide 18), its yes and no chips;
   - the legend on slide 5 (six entries) and slide 19's you-do answers (green on their tint);
   - the safety status badges; the picked-option style, by clicking a wrong and a right option on one check.

   Record ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes: the rows of the contrast section of `artifacts/01/measurements.md`, the charge badge text on its fill, the oxidation-number chip text on its fill, the e⁻ chip and the H⁺ label on the panel, the picked option's text on its fill (correct and wrong), the safety badge text on its fill. Text needs 4.5 : 1, sphere symbols 3 : 1 (large bold text), shapes 3 : 1 against their background or an outline that does. CPK carbon (2.24 : 1) and the Br, K and N edges on the dark panel are 6.1's and 6.2's named limitations and stay; if another sphere (Cu, Mg) fails 3 : 1 on the dark panel with its outline, keep its CPK color, report its lit side and symbol ratios as an open question, and the orchestrator rules. Do not change the renderer.
5. **Final suite.** `suite.py 6 3 --theme both --matrix --out <scratch>`.
   - Every audit passes in both themes; xcheck 111 of 111.
   - The zoom matrix: every viewport and scale combination per theme passes, 0 fails; give the count per theme.
   - Layout overlap: 0 in both themes, no baseline.
   - The new `chem.js` checks of 01a (line-height 1.1, sup gap 2 px) and of item 1 pass in both themes.
   - No shared part changes, so the reference decks need only `build.py --all` byte-identity: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`, 5.5 `4c00c2f2362c353084281678d3145498`, 6.1 `be282a45170bddce53d8933fc9af9d36`, 6.2 `d3ae7f9edff1f52db00c43714aad4fa1`.
6. **Rebuild check.** If item 4 changed a lesson part, rebuild, re-run the bench (`scratch-check.js` with its count) and give the text diff of every frame against 01a (dark-theme fixes change colors, not words).
7. **README** (`tools/slides-kit/README.md`). Add 6.3 wherever 6.2 is listed:
   - the opening deck list and the handoff sentence;
   - the docs table row `docs/handoff-6-3.md` (deck facts, timers, animations and stages, the scenes and their scales, the oxidation-number tool and its chips, the e⁻ chips and the H⁺ label, the ladder, the badges, the sub and sup spacing rule, the Unit 6 color code uses, limitations, blueprint form);
   - the `gen_scratch.py` row;
   - the build command example `python3 build.py 6 3   # 6.3 -> unit6/slides-6-3.html`;
   - the Build markers paragraph: "Lesson 6.3 (built, `unit6/slides-6-3.html`): `01-head-63`, `02-runtime`, `02b-shared`, `sims-63`, `slides-63`, and the CSS marker `css-63` (it has a `css.css`)." (as the registry entry gives them; say so if they differ);
   - any other table or list that names 6.2's lesson files: add 6.3's where it has the same file.

   In the xcheck section, add the dry-run example for 6.3 after the 6.2 one: `"lesson": "6.3"`, `"section": "l63"`, `"next": "l64"`, `"form": "unit6"`, `"teks_rows": {"C.9(B)": ["6.3.1", "6.3.2", "6.3.3"]}`, the three objectives. Keep every other line as it is.
8. **Handoff** `tools/slides-kit/docs/handoff-6-3.md`, with the structure and length of `handoff-6-2.md`. Decks 6.4 to 6.6 start from this file and the 6.1 and 6.2 handoffs.
   - **Deck facts:** 26 slides, the final frame count; 11 checks on slides 6 to 12 and 15 to 18 (answer letters C, A, B, A, C, B, A, C, B, A, B) and 3 Predict-now questions on slide 4 (A, C, B); periods 1 to 13 and 14 to 26 with the minutes from `budget.json` (45 and 46); the build and suite commands and the markers; the rejected deck in `unit6/old-slides/`, never read, and the README's active-deck line.
   - **Timers** (from the deck).
   - **The five animations** (`rxnScenes`, `movers`, `beakers`, `oxNum`, `sortKinds`): stages per animation and slides, with the total (85 on the bench); live stages and reduced motion; the motion rules (6.1's and 6.2's) with 6.3's numbers (the glides' peak speed, the e⁻ chips and the H⁺ label at rest 13 px or more from every sphere).
   - **The scenes:** the per-scene scales (silver 0.52, vinegar 0.968, copper 0.68, halogen 0.48, mgo 0.79) with the floor rule; the reading's data used and every particle re-placed, with the reading's sentence that allows it; the copper scene re-laid (plan call 8); the band room: the equation and the tally beside a side column, the tally alone under a shown `oxNum` picture at its kept height (review 01 F2, item 1); the captions; the charge badge rules.
   - **The oxidation-number tool:** the `oxNum` pictures, the chips and their color (not a real charge), the four rules in order, the change lines.
   - **Sub- and superscripts:** a wrapping block that holds a sub or sup gets line-height 1.15 (`chem.js` asserts 1.1 or more) and a first-line sup stands 2 px or more under the line box above (review 01 F1, brief 01a item 2), with the slide 19 and slide 5 values.
   - **Safety badges** (plan section 7), as 6.3 uses them.
   - **The Unit 6 color code as 6.3 uses it,** light and dark, with the measured ratios of item 4 and the legend's six entries.
   - **No moles, molar mass or mass,** the teacher's standing word, with the search result of the Verify section.
   - **Answer letters:** varied on the teacher's word.
   - **Known limitations,** as decided in reviews 01 and 01a: judgment calls 1 to 5, the layout motion-on pass that samples live stages only (the glides covered by `scratch-check.js`), the dark-theme sphere edges, slide 19's rows moving up as answers appear, and anything item 4 adds.
   - **For 6.4:** slide 26's "Next" line, any notes lines that point to 6.4, and the 6.4 to 6.6 decks in `unit6/` that move to `old-slides/` when rebuilt (their blueprint cards keep their old lines until then).
   - **The blueprint form for 6.3:** the `unit6` form, and the seven places of item 2.
9. **Registry.** `built` stays true. Change the 6.3 entry only if a test needs it, and say why.

## Verify
- Full frames at 1600 × 900, JPEG, under `artifacts/02/frames/`:
  - light: slide 15 frames 5 and 6, slide 17 frames 4 and 5 (item 1);
  - dark: slide 2's last frame, slide 3's last frame, slide 5's last frame (legend), slide 7's `form` frame, slide 9's `form` frame, slide 10's last frame, slide 15 frame 6, slide 16's `form` frame, slide 17 frame 5, slide 18's last frame, slide 19 frame 10, and one check with a picked wrong option and one with the right option.
- Final contact and zoom sheets in both themes (`artifacts/02/sheets/`), the matrix summary, every audit's log and JSON, and `suite-run.txt`. JPEG only, each 800 KB or less. No PNG, no per-press folders.
- In the report, with the verdict lines: the suite's `==` summary line; each audit's line per theme; the zoom matrix per theme; the contrast table (item 4); the md5 and size of `unit6/slides-6-3.html` and `unit6/blueprint.html`; the nine reference md5s from `build.py --all`; `grep -c "…" unit6/slides-6-3.html`, which must be 0; the mole and mass search `grep -o -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022|\bmass(es)?\b|\bgrams?\b|Unit 5' unit6/slides-6-3.html | sort | uniq -c` (none on the 01a deck), with any hit named and placed; and `git status --short` before the commit. It should show only: `unit6/blueprint.html`; `unit6/slides-6-3.html`; `tools/slides-kit/parts/lessons/6-3/` (`sims.html`, `chem.js`, and only if item 4 needed them, other files there); `tools/slides-kit/README.md`; `tools/slides-kit/docs/handoff-6-3.md` (new); `workshop/reports/02-final-6-3.md` (new); `workshop/artifacts/02/` (new); `workshop/status.md` and `workshop/log.md`; only if item 9 needed it, `tools/slides-kit/registry.json`.

## Judgment calls (the orchestrator's, reported to the teacher)
1. **The two unit-wide sentences** (items 2d and 2e) get 6.3's numbers in their parenthesis form, as 6.2 did (plan call 11, confirmed with the plan).
2. **The other lessons' deck lines** (6.4 to 6.6) stay as they are; each changes when its own deck is rebuilt.
3. **The tally's height** (item 1) is review 01a's judgment call 5, released by the teacher with this step.

## Constraints
- **Files allowed to change:** only those in the `git status` list above.
- **No shared changes:** no shared part, audit, `build.py` or `suite.py` change. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, the seven lines of item 2. **Unit 6 page:** `unit6/index.html` stays as it is; the Slides link is switched on at the merge, on the teacher's word.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **Rejected deck:** never open `unit6/old-slides/slides-6-3.html` or any other file in `unit6/old-slides/` (its README is fine to read).
- **Session and git:** this step runs in its own session (the teacher's choice), so it ends as `workshop/IMPLEMENTER.md` step 4 says. First `git pull --ff-only` on `claude/blissful-feynman-5frtxo` and check `workshop/status.md` says `turn: implementer`, `step: 02`. At the end: flip `workshop/status.md` to `turn: orchestrator`, `step: 02`, `waiting_for: review 02`; append one line to `workshop/log.md`; make one commit `[implementer] 02: …` and push it to `claude/blissful-feynman-5frtxo` (no pull request, no comment, no other branch, no force-push). If the session must stop before the end (a stop hook asks for a commit, or time runs out), commit and push a snapshot `[implementer] 02 WIP: …` with `artifacts/02/progress.md` current and `status.md` left at `turn: implementer`. Do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `FINAL.md`.
- **Scratch work** goes outside the repo, in a folder of your session's scratchpad (`<scratch>`). Leave no stray processes and no files outside the repo and your scratchpad.
- **Progress:** keep short notes in `workshop/artifacts/02/progress.md` as you go (item done, md5s, what runs next), so a new session can continue.

## Report
Write `workshop/reports/02-final-6-3.md` with `workshop/templates/report.md`: each item 1 to 9, done or not, with the evidence; the verification above; the repo state; deviations with reasons; open questions. Then flip the status, commit, push and stop. The orchestrator reviews, writes `workshop/FINAL.md` and commits it.
