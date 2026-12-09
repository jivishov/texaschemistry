# Brief 02: Final step for deck 6.1 (blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 6.1 · Effort: extra-high · Time box: items 1 to 8 only, about 3 hours including suite runs · Implementer: a new in-session agent

## Goal
Finish deck 6.1 as accepted in review 01d (`unit6/slides-6-1.html`, md5 `ee49970fe1a6bdb39a3589aaa9f53b6e`, 26 slides, 188 frames). The teacher gave the go with no new remarks ("Go with step 02.").
- The blueprint carries the 6.1 numbers, so xcheck passes every row.
- The suite passes in both themes, with the zoom matrix run once.
- The kit README lists 6.1 and the `unit6` cross-check form.
- `docs/handoff-6-1.md` hands the Unit 6 conventions to decks 6.2 to 6.6.

The deck is accepted. Change a lesson part only if a dark-theme or matrix audit fails. If you do, say which audit failed and why. Done means:
- every audit passes in both themes (xcheck 84 of 84);
- the zoom matrix has 0 fails in both themes;
- the seven other registered decks rebuild byte-identical;
- report 02 is written.

## Read first
1. `workshop/reviews/01d-fixes-6-1.md`. Then the "Also seen" and "Deviations" sections of `reviews/01-deck-6-1.md`, `01b-teacher-6-1.md` and `01c-fixes-6-1.md`. These are the decided limitations for the handoff.
2. `workshop/plan/6-1.md` revision 5:
   - section 3 (the Unit 6 color code);
   - section 4 (the animations and drawing rules);
   - section 5, the "Blueprint alignment" paragraph after slide 26;
   - section 6, items 9, 39 and 44;
   - sections 9 to 11.
3. RULES.md 3 (sizes, no overlap), 4 (zoom), 8 (drawing), 11 (suites). Then KIT.md, and `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
4. The lesson parts in `tools/slides-kit/parts/lessons/6-1/`: `css.css`, `sims.html`, `gen_slides.py`, `chem.js`, `facts.js`, `zoomchecks.js`, `budget.json`, `gen_scratch.py`, `scratch-check.js`. Also `workshop/artifacts/01/measurements.txt` (contrast rows, lines 25 to 30) and `workshop/reports/01d-fixes-6-1.md`.
5. For items 1, 6 and 7:
   - `unit6/blueprint.html`: section `l61`, section `matrix`, the "Teach" line of section `package` and the checkpoint paragraph of section `assess` ("12. Using the results");
   - `tools/slides-kit/audits/xcheck.js` (header comment, the `unit6` form);
   - `tools/slides-kit/README.md`;
   - `tools/slides-kit/docs/handoff-5-5.md`, the model for the 6.1 handoff.

## Build
1. **Blueprint, numbers only** (`unit6/blueprint.html`). Change exactly eight lines and nothing else. Keep the file's line endings.
   - a. Section `l61`, objectives table, the Slides cell (last cell) of each row:
     - 6.1.1: "5, 6" → "6 to 8";
     - 6.1.2: "7, 8, 14" → "9 to 11";
     - 6.1.3: "9 to 11" → "12, 15, 16";
     - 6.1.4: "12, 13" → "17, 18".

     The objective wording stays, though 6.1.1 and 6.1.3 still name moles and molar masses (plan item 44: numbers only; the handoff records it).
   - b. Section `l61`, card "Slides and missions", the first list item. Change only this one; the other lessons' cards carry the same old line and stay.
     - Old: "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, row "C.9(A) interpret, write and balance", the deck cell:
     - Old: "Deck 6.1, slides 5 to 14".
     - New: "Deck 6.1, slides 6 to 12, 15 to 18".
     - The other cells stay.
     - This corrects the plan's "6 to 19". xcheck requires the matrix cell to list exactly the union of the four objective cells. "6 to 19" adds slides 13, 14 and 19 and fails that row. This is the orchestrator's judgment call 1 below.
   - d. Section `package`, the "Teach" line (plan item 9):
     - Old: "Teacher deck of 21 slides (22 in Lesson 6.3)."
     - New: "Teacher deck of 21 slides (26 in Lesson 6.1, 22 in Lesson 6.3)."
   - e. Section `assess`, the checkpoint paragraph (plan item 9):
     - Old: "The three predictions from slide 3 are revisited on slide 19 (slide 20 in deck 6.3)"
     - New: "The three predictions from slide 3 (slide 4 in deck 6.1) are revisited on slide 19 (slide 24 in deck 6.1, slide 20 in deck 6.3)"
     - The rest of the sentence stays.
   - f. Check the result:
     - `git diff --numstat unit6/blueprint.html` shows `8	8`;
     - save `git diff unit6/blueprint.html` as `artifacts/02/blueprint-diff.txt`;
     - report the new md5 and size.
2. **xcheck.** Run `suite.py 6 1 --only xcheck`. It must give **84 of 84**. The orchestrator ran xcheck on a scratch copy of the blueprint with exactly these eight changes and the 01d walk: 84 of 84. Also run the parser dry run for 6.1 (the README example of item 6) and save its output as `artifacts/02/xcheck-dry-6-1.txt`.
3. **Dark theme.** Run `suite.py 6 1 --theme dark` first. Fix only what fails, and only in lesson parts (`css-61`, `sims-61`, and the lesson's audit files if an assertion reads a light-only value). Then check by eye on the dark contact and zoom sheets:
   - the `--e` violet (`#cc99ff` by the rule copied from `css-51`) on coefficients, tallies and count chips;
   - the white H sphere with its outline, and CPK carbon on the dark panel;
   - the Na (`#9b5ce0`) and Mg (`#86b81e`) discs and their symbols;
   - the ion charge badges with "+" and "−";
   - the hook's bricks: the white brick, the red brick, the outlines and the count chips;
   - the three balances: display, pans, jar and bag, the bag's arrows in `--ink` inside the bag, and the "simulated readings" badge;
   - the safety status badges;
   - the tally marks "=" in `--ok` and "≠" in `--bad`, and slide 12's struck subscript;
   - the bench's coefficient boxes and step line (slides 15, 16 and 19);
   - the 3D models on slide 8 frame 4 and slide 12;
   - the legend on slide 5, and the `ic-coef` icon;
   - the picked-option style of fix round 01b, by clicking a wrong and a right option on one check in the dark theme.

   Record ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes:
   - the rows of `artifacts/01/measurements.txt` lines 25 to 30;
   - the picked option's text on its fill (correct and wrong);
   - the tally marks on the panel;
   - the safety badge text on its fill.

   Text needs 4.5 : 1. Sphere symbols need 3 : 1 (large bold text, plan section 10 item 8). Shapes need 3 : 1 against their background, or an outline that does.
4. **Final suite.** Run `suite.py 6 1 --theme both --matrix --out <scratch>`.
   - Every audit passes in both themes.
   - The zoom matrix: every viewport and scale combination per theme passes, 0 fails. Give the count per theme.
   - Layout overlap: 0 in both themes, no baseline. Include the motion-on moments of the sphere scenes.
   - No shared part changes, so the reference decks need only `build.py --all` byte-identity:
     - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
     - 4.2 `c3fa219a806963f9a66c3baf643153f4`
     - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
     - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
     - 5.3 `44876806ce72dfde1cc9639f00d621d2`
     - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
     - 5.5 `4c00c2f2362c353084281678d3145498`
   - 6.1 rebuilds to `ee49970fe1a6bdb39a3589aaa9f53b6e`, unless item 3 changed a lesson part. In that case give the new md5, and re-run the bench (`scratch-check.js`) with its count.
5. **Rebuild, only if item 3 changed a lesson part.** Run `python3 tools/slides-kit/build.py 6 1`. Give the md5 and size, and the text diff of every frame against 01d (it should be empty: dark-theme fixes change colors, not words).
6. **README** (`tools/slides-kit/README.md`). Add 6.1 wherever 5.5 is listed:
   - the opening deck list;
   - the handoff sentence, and the docs table row `docs/handoff-6-1.md` (deck facts, timers, animations and stages, the molecules and scenes, the balances, the motion rules, the Unit 6 color code, no moles in 6.1, limitations, blueprint form);
   - the `gen_scratch.py` row;
   - the build command example: `python3 build.py 6 1   # 6.1 -> unit6/slides-6-1.html`;
   - the Build markers paragraph: "Lesson 6.1 (built, `unit6/slides-6-1.html`): `01-head-61`, `02-runtime`, `02b-shared`, `sims-61`, `slides-61`, and the CSS marker `css-61` (it has a `css.css`).";
   - any other table or list that names the 5.5 lesson files (`facts.js`, `zoomchecks.js` and the like): add 6.1's where it has the same file.

   In the xcheck section:
   - add the `unit6` form in one bullet: it is read as the `unit5` form, except that the deck line reads "Checkpoint", the Unit 6 blueprint's singular. Take the wording from the header comment of `xcheck.js`.
   - add the dry-run example for 6.1: `"lesson": "6.1"`, `"blueprint": "../../unit6/blueprint.html"`, `"section": "l61"`, `"next": "l62"`, `"form": "unit6"`, `"teks_rows": {"C.9(A)": ["6.1.1", "6.1.2", "6.1.3", "6.1.4"]}`, the four objectives.
   - The section's opening says the dry run reads "a Unit 5 blueprint". Make it "a Unit 5 or Unit 6 blueprint".

   Keep every other line as it is.
7. **Handoff** `tools/slides-kit/docs/handoff-6-1.md`. Use the structure and length of `handoff-5-5.md`. Decks 6.2 to 6.6 start from this file.
   - **Deck facts:**
     - 26 slides, 188 frames;
     - 11 checks on slides 6 to 12 and 15 to 18, and 3 Predict-now questions on slide 4;
     - periods: slides 1 to 13 (44.5 min) and 14 to 26 (45.0 min);
     - the build and suite commands, and the markers;
     - the rejected deck in `unit6/old-slides/`, never read.
   - **Timers.**
   - **The five animations:**
     - stages and slides;
     - live stages and reduced motion;
     - the motion rules: eased regrouping at 400 px/s or less, curved paths moved as rigid groups, and a press during a regroup that lets the motion finish, rests 0.3 s, then goes on;
     - the regroup durations (slide 6's move 2.85 s, vinegar 2.35 s, magnesium 4.0 s).
   - **The molecules and scenes:**
     - the one scale of 0.968 px per pm and the full Cordero radii;
     - the reading's `MOLS`, `IONS` and `RX` data and the atom maps;
     - the 85% disc and whole-symbol rule, with its one named exception (the acetic acid H at vinegar start, 0.788 of its disc);
     - water: mirror-symmetric, models O on top, scene waters sideways;
     - the views and turns;
     - slide 8 frame 4's models.
   - **The balances:**
     - the open cup, sealed jar and bag, with their readings (27.20 → 26.68 g, 171.20 g, 26.20 → 25.86 g);
     - "simulated readings";
     - the bag's arrows in `--ink`.
   - **The Unit 6 color code for 6.2 to 6.6,** in light and dark, from plan section 3:
     - the five legend entries 6.1 prints;
     - `--accent` reserved for moles, and "moles (amount)" joining the legend in the first Unit 6 deck that teaches moles;
     - coefficients in `--e` bold, subscripts in `--ink`;
     - the tally in `--e`, with "=" in `--ok` and "≠" in `--bad`;
     - masses in `--warm`;
     - sides labeled, not hued;
     - CPK atoms, with Na and Mg in 5.4's colors;
     - charge badges, status badges, and the brick tokens;
     - the picked-option style of `css-61`.
   - **No moles in 6.1.** Give the teacher's reason: the class meets Unit 6 before Unit 5. Name what still teaches moles: the blueprint's 6.1.1 and 6.1.3 wording, and the reading's molar-mass sums and its bench's "Change a subscript". Decks 6.2 to 6.6 must not assume that 6.1 taught moles.
   - **Answer letters:** varied in 6.1 on the teacher's word (checks A 3, B 4, C 4; Predict now B, C, A).
   - **Known limitations,** as decided in reviews 01 to 01d:
     - slide 13's rows are not zoom units;
     - the vinegar start floor;
     - the walk audit's 1100 ms wait photographs some frames mid-regroup, while the settled states are checked elsewhere;
     - the longer regroups (a double tap on slide 6 takes about 4.2 s to settle);
     - the legend's fifth entry on a second line;
     - slide 8 frame 4's two H₂ molecules, about 25 px apart;
     - slide 6's caption "Their bonds break apart." (the zoom fill);
     - the C–O bond-order change, which is not drawn;
     - the Lomonosov wording (the blueprint's "not published at the time").
   - **The blueprint form for 6.1:** the `unit6` form, and the eight places of item 1.
8. **Registry.** `built` stays true. Change the 6.1 entry only if a test needs it, and say why.

## Verify
- Full frames at 1600 × 900, under `artifacts/02/frames/`:
  - in the dark theme: slide 2 (bricks), slide 5's last frame (legend), slide 6's last frame, slide 8 frame 4, slides 9 and 10 at a mixed balance, slide 11's last frame, slide 12 with the struck subscript and the models, slides 15 and 17 at their last frames, slide 19's last frame, and one check with a picked wrong option and one with the right option;
  - in the light theme: slide 9's mixed balance and slide 15's last frame, for comparison.
- Final contact and zoom sheets in both themes (`artifacts/02/sheets/`), the matrix summary, every audit's log, and `suite-run.txt`. JPEG only, each 800 KB or less. No PNG, no per-press folders.
- In the report, with the verdict lines:
  - the suite's `==` summary line;
  - each audit's line per theme;
  - the zoom matrix per theme;
  - the contrast table (item 3);
  - the md5 and size of `unit6/slides-6-1.html` and `unit6/blueprint.html`;
  - the seven reference md5s from `build.py --all`;
  - `grep -c "…" unit6/slides-6-1.html`, which must be 0;
  - the mole search: `grep -c -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022' unit6/slides-6-1.html`, with every hit named (01d found only the Spanish "molécula");
  - `git status --short`. It should show only:
    - `unit6/blueprint.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-6-1.md` (new);
    - `workshop/reports/02-final-6-1.md` (new);
    - `workshop/artifacts/02/` (new);
    - only if item 3 needed them: files under `tools/slides-kit/parts/lessons/6-1/` and `unit6/slides-6-1.html`;
    - only if item 8 needed it: `tools/slides-kit/registry.json`.

## Judgment calls (the orchestrator's, reported to the teacher)
1. **The matrix cell lists the union of the objective cells:** "slides 6 to 12, 15 to 18", not the plan's "6 to 19". The union rule is xcheck's, and the 5.x matrix rows follow it. Slides 13, 14 and 19 still review and practice C.9(A), but no objective cell names them, in line with the plan's alignment and the rate slide's review lines.
2. **The two unit-wide sentences** (items 1d and 1e) get 6.1's numbers in their existing parenthesis form (plan item 9). The teacher did not say "leave them".

## Constraints
- **Files allowed to change:** only those in the `git status` list above.
- **No shared changes:** no shared part, audit, `build.py` or `suite.py` change. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, the eight lines of item 1.
- **Git:** make no git state changes (no add, commit, stash, checkout or reset). The orchestrator commits.
- **Rejected deck:** never read `unit6/old-slides/slides-6-1.html`. Its README is fine to read.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **Unit 6 page:** `unit6/index.html` stays as it is. The Slides link is switched on at the merge, on the teacher's word.
- **Scratch work** goes outside the repo, in `/tmp/claude-0/s/698316117653/scratchpad/impl02`. Leave no stray processes.

## Report
Write `workshop/reports/02-final-6-1.md` with `templates/report.md`:
- each item 1 to 8, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations with reasons;
- open questions.

Stop and report. The orchestrator reviews, writes `workshop/FINAL.md` and commits.
