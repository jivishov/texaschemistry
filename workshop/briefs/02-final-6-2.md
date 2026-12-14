# Brief 02: Final step for deck 6.2 (blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 6.2 · Effort: extra-high · Time box: items 1 to 8 only, about 3 hours including suite runs · Implementer: a new in-session agent

## Goal
Finish deck 6.2 as accepted in review 01b (`unit6/slides-6-2.html`, md5 `4e7ad758f5ae23984035aa8d2b925040`, 350206 bytes, 26 slides, 194 frames). The teacher gave the go with no new remarks ("go. I'll check later.", 2026-12-10).
- The blueprint carries the 6.2 numbers, so xcheck passes every row.
- The suite passes in both themes, with the zoom matrix run once.
- The kit README lists 6.2.
- `docs/handoff-6-2.md` hands the 6.2 conventions to decks 6.3 to 6.6.

The deck is accepted. Change a lesson part only if a dark-theme or matrix audit fails. If you do, say which audit failed and why. Done means:
- every audit passes in both themes (xcheck 103 of 103);
- the zoom matrix has 0 fails in both themes;
- the eight other registered decks rebuild byte-identical;
- report 02 is written.

## Read first
1. `workshop/reviews/01b-deck-6-2.md`. Then the "Findings", "Deviations" (or "Open questions") and "Judgment calls" sections of `reviews/01-deck-6-2.md` and `reviews/01a-deck-6-2.md`. These are the decided limitations for the handoff. Judgment calls 1 to 10 (reviews 01, 01a, 01b) went to the teacher with the deck; the teacher raised none of them.
2. `workshop/plan/6-2.md` revision 4:
   - section 3 (the Unit 6 color code);
   - section 4 (the animations, the scene rules and the scene table);
   - section 5, the "Blueprint alignment" paragraph after slide 26;
   - section 6, calls 3, 9, 10 and 16;
   - section 7 (the safety badge rule);
   - sections 9 to 11.
3. RULES.md 3 (sizes, no overlap), 4 (zoom), 8 (drawing), 11 (suites). Then KIT.md, and `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
4. The lesson parts in `tools/slides-kit/parts/lessons/6-2/`: `css.css`, `sims.html`, `gen_slides.py`, `chem.js`, `facts.js`, `zoomchecks.js`, `budget.json`, `gen_scratch.py`, `scratch-check.js`. Also:
   - the contrast section of `workshop/artifacts/01/measurements.txt` (from line 127, "Contrast (WCAG ratios), both themes");
   - `workshop/reports/01-deck-6-2.md`, `01a-deck-6-2-fix.md` and `01b-deck-6-2-thermite.md` (the scales, extents, motion numbers and badge rules you will hand off).
5. For items 1, 6 and 7:
   - `unit6/blueprint.html`: section `l62`, section `matrix`, the "Teach" line of section `package` and the checkpoint paragraph of section `assess` ("12. Using the results");
   - `tools/slides-kit/audits/xcheck.js` (header comment, the `unit6` form);
   - `tools/slides-kit/README.md`;
   - `tools/slides-kit/docs/handoff-6-1.md`, the model for the 6.2 handoff.

## Build
1. **Blueprint, numbers only** (`unit6/blueprint.html`). Change exactly seven lines and nothing else. Keep the file's line endings (LF, no CR).
   - a. Section `l62`, objectives table, the Slides cell (last cell) of each row:
     - 6.2.1: "5 to 9" → "6 to 12";
     - 6.2.2: "10, 11" → "15, 16";
     - 6.2.3: "12 to 14" → "17, 18".

     The objective wording stays.
   - b. Section `l62`, card "Slides and missions", the first list item. Change only this one; the cards of 6.3 to 6.6 carry the same old line and stay.
     - Old: "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, row "C.9(A) the five types", the deck cell:
     - Old: "Deck 6.2, slides 5 to 14".
     - New: "Deck 6.2, slides 6 to 12, 15 to 18".
     - The other cells stay. This is the union of the three objective cells, as xcheck requires (plan section 5's alignment line).
   - d. Section `package`, the "Teach" line (plan call 10):
     - Old: "Teacher deck of 21 slides (26 in Lesson 6.1, 22 in Lesson 6.3)."
     - New: "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 22 in Lesson 6.3)."
   - e. Section `assess`, the checkpoint paragraph (plan call 10):
     - Old: "The three predictions from slide 3 (slide 4 in deck 6.1) are revisited on slide 19 (slide 24 in deck 6.1, slide 20 in deck 6.3)"
     - New: "The three predictions from slide 3 (slide 4 in deck 6.1, slide 4 in deck 6.2) are revisited on slide 19 (slide 24 in deck 6.1, slide 24 in deck 6.2, slide 20 in deck 6.3)"
     - The rest of the sentence stays.
   - f. Check the result:
     - `git diff --numstat unit6/blueprint.html` shows `7	7`;
     - the file's md5 is `e69164dd83dd08e3280c3bd0331f4919` and its size 63048 bytes (the orchestrator's scratch copy with exactly these seven changes);
     - save `git diff unit6/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
2. **xcheck.** Run `suite.py 6 2 --only walk,xcheck` (xcheck reads the light walk). It must give **103 of 103**. The orchestrator ran xcheck on the scratch copy above with the current deck: 103 of 103 (it was 87 of 101 on the old numbers). Also run the parser dry run for 6.2 (the README example of item 6) and save its output as `artifacts/02/xcheck-dry-6-2.txt`. The 4.1 to 6.1 dry runs must print what they printed before (compare with `workshop/artifacts/01/xcheck/dry-after.txt`).
3. **Dark theme.** Run `suite.py 6 2 --theme dark` first. Fix only what fails, and only in lesson parts (`css-62`, `sims-62`, and the lesson's audit files if an assertion reads a light-only value). Then check by eye on the dark contact and zoom sheets:
   - the `--e` violet (6.1's dark rule, copied into `css-62`) on coefficients, tallies and count chips;
   - the CPK spheres and their symbols on the dark panel: H (white, with the renderer's stroke), C, O, N, and the new K `#8f40d4`, Cl `#35c635`, Br `#a62929`, Ag `#c0c0c0`, Al `#bfa6a6`, Fe `#e06633`, Na `#9b5ce0`;
   - the ion charge badges ("+", "−", "3+", "2−") beside their own ions;
   - the safety status badges and the `co/answer` picture's drawn line "No class activity makes CO.";
   - the dancers and letter tiles of `partners` (slides 2 and 6) with their `--ink` outlines;
   - the rail weld drawing (slide 3): rails, gap, mold, crucible, the liquid iron;
   - the sorting ladder (slide 12);
   - the bench's coefficient boxes and step line (slides 15, 16 and 19);
   - the beakers of slide 17 (the blue copper(II) sulfate solution, the zinc strip, the red-brown coat) and the activity series card;
   - the legend on slide 5 (four entries);
   - the tally marks "=" in `--ok` and "≠" in `--bad`;
   - the picked-option style, by clicking a wrong and a right option on one check in the dark theme.

   Record ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes:
   - the rows of the contrast section of `artifacts/01/measurements.txt`, with every new element's sphere fill (or outline) on the panel and its symbol on its fill;
   - the charge badge text on its fill;
   - the picked option's text on its fill (correct and wrong);
   - the safety badge text on its fill.

   Text needs 4.5 : 1. Sphere symbols need 3 : 1 (large bold text). Shapes need 3 : 1 against their background, or an outline that does. CPK carbon on the dark panel (2.24 : 1) is 6.1's named limitation and stays. If another sphere fails 3 : 1 on a panel with its outline, keep its CPK color (the reading's), report it with its lit side and symbol ratios as an open question, and the orchestrator rules; do not change the renderer.
4. **Final suite.** Run `suite.py 6 2 --theme both --matrix --out <scratch>`.
   - Every audit passes in both themes.
   - The zoom matrix: every viewport and scale combination per theme passes, 0 fails. Give the count per theme.
   - Layout overlap: 0 in both themes, no baseline. Include the motion-on moments of the scenes.
   - No shared part changes, so the reference decks need only `build.py --all` byte-identity:
     - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
     - 4.2 `c3fa219a806963f9a66c3baf643153f4`
     - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
     - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
     - 5.3 `44876806ce72dfde1cc9639f00d621d2`
     - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
     - 5.5 `4c00c2f2362c353084281678d3145498`
     - 6.1 `be282a45170bddce53d8933fc9af9d36`
   - 6.2 rebuilds to `4e7ad758f5ae23984035aa8d2b925040`, unless item 3 changed a lesson part. In that case give the new md5, and re-run the bench (`scratch-check.js`) with its count (01b: 755).
5. **Rebuild, only if item 3 changed a lesson part.** Run `python3 tools/slides-kit/build.py 6 2`. Give the md5 and size, and the text diff of every frame against 01b (it should be empty: dark-theme fixes change colors, not words).
6. **README** (`tools/slides-kit/README.md`). Add 6.2 wherever 6.1 is listed:
   - the opening deck list;
   - the handoff sentence, and the docs table row `docs/handoff-6-2.md` (deck facts, timers, animations and stages, the scenes and their scales, the badges, the activity series, the Unit 6 color code uses, limitations, blueprint form);
   - the `gen_scratch.py` row;
   - the build command example: `python3 build.py 6 2   # 6.2 -> unit6/slides-6-2.html`;
   - the Build markers paragraph: "Lesson 6.2 (built, `unit6/slides-6-2.html`): `01-head-62`, `02-runtime`, `02b-shared`, `sims-62`, `slides-62`, and the CSS marker `css-62` (it has a `css.css`)." (take the markers from the registry entry, and say so if they differ);
   - any other table or list that names the 6.1 lesson files (`facts.js`, `zoomchecks.js` and the like): add 6.2's where it has the same file.

   In the xcheck section, add the dry-run example for 6.2 after the 6.1 one: `"lesson": "6.2"`, `"blueprint": "../../unit6/blueprint.html"`, `"section": "l62"`, `"next": "l63"`, `"form": "unit6"`, `"teks_rows": {"C.9(A)": ["6.2.1", "6.2.2", "6.2.3"]}`, the three objectives.

   Keep every other line as it is.
7. **Handoff** `tools/slides-kit/docs/handoff-6-2.md`. Use the structure and length of `handoff-6-1.md`. Decks 6.3 to 6.6 start from this file and from handoff-6-1.
   - **Deck facts:**
     - 26 slides, 194 frames;
     - 11 checks on slides 6 to 12 and 15 to 18 (answer letters B, A, C, A, B, C, A, B, C, A, B), and 3 Predict-now questions on slide 4 (B, C, A);
     - periods: slides 1 to 13 and 14 to 26, with the minutes from `budget.json` (plan: about 45.5 and 45.75);
     - the build and suite commands, and the markers;
     - the rejected deck in `unit6/old-slides/`, never read, and the README's active-deck line.
   - **Timers** (from the deck).
   - **The six animations** (`partners`, `railWeld`, `rxnTypes`, `sortFlow`, `balBench`, `metalSwap`):
     - stages per animation and slides, with the total;
     - live stages and reduced motion;
     - the motion rules (6.1's: eased segments of 1.0 s or more at 400 px/s or less, curved paths, rests at every key, a press during a regroup lets it finish, rests 0.3 s, then goes on);
     - thermite's start→move press running through `break` with a 0.3 s rest (the break caption is electron transfer only, so the deck does not stop there), and its break→move segment (1462 ms, peak 375 px/s).
   - **The scenes:**
     - the deck scale 0.968 px per pm for `hcl`, `h2o2`, `methane` and CO, and the per-scene scales of `halogen`, `silver` and `thermite` (thermite 0.47; take the others from the reports and `meta()`), with the floor rule (the smallest sphere 60 px across);
     - the reading's `MOLS`, `IONS` and `RX` data, the atom maps, and every particle the deck re-placed, with the data notes' sentence that allows it;
     - AgCl at 277 pm as in the crystal; thermite's ions re-placed to touch (Fe–O 198, Al–O 187) and its Al and Fe atoms at the lower sides of the oxide unit (call 9);
     - the 85% disc and whole-symbol rule, with its named exception (the methane start view, two H at 78% and 80%: call 6);
     - the captions (the model caption, `ION_CAP`, `SOLID_CAP`); electron transfer only in the notes, for 6.3;
     - the charge badge rules: beside its own ion, the one-third rule, and "not between" asserted on slide 18 (slides 9 and 10 left as built: call 10).
   - **Safety badges** (plan section 7): the reading's line where it gives one, "Simulation only." on a scene or drawing it gives none for, no badge on a bare equation; check and answer frames (call 1); the CO line drawn in the picture (call 7); `BADGE_EXC` empty.
   - **The activity series:** the HTML card on slide 17 (the reading's table, one zoom unit: call 5), the `metalSwap` beakers, and the series claims `chem.js` checks.
   - **The Unit 6 color code as 6.2 uses it,** in light and dark: the four legend entries on slide 5 (plan call 9); coefficients in `--e` bold; the tally; CPK atoms with the new elements' colors and their measured ratios; charge badges; status badges; the dancer and tile tokens; the picked-option style of `css-62`.
   - **No moles, molar mass or mass,** the teacher's standing word (the class meets Unit 6 before Unit 5), with the search result of the Verify section.
   - **Answer letters:** varied on the teacher's word.
   - **Known limitations,** as decided in reviews 01 to 01b, judgment calls 1 to 10 included (the three bank items cut to fit 35 words: call 3; the two short step captions that are not zoom units: call 4), CPK carbon on the dark panel, and anything item 3 adds.
   - **For 6.3:** the electron-transfer lines left in the 6.2 notes, slide 26's "Next" line, and the 6.3 to 6.6 decks in `unit6/` that move to `old-slides/` when rebuilt.
   - **The blueprint form for 6.2:** the `unit6` form, and the seven places of item 1.
8. **Registry.** `built` stays true. Change the 6.2 entry only if a test needs it, and say why.

## Verify
- Full frames at 1600 × 900, under `artifacts/02/frames/`:
  - in the dark theme: slide 2's last frame (dancers), slide 3's last frame (rail weld), slide 5's last frame (legend), slide 7's `form` frame, slide 9's `form` frame (badges), slide 10's `form` frame, slide 11's last frame (the CO picture), slide 12 with the ladder filled, slides 15 and 16 at their last frames, slide 17's last frame (beakers and series card), slide 18 at `form` beside the equation, slide 19's last frame, and one check with a picked wrong option and one with the right option;
  - in the light theme: slide 9's `form` frame and slide 17's last frame, for comparison.
- Final contact and zoom sheets in both themes (`artifacts/02/sheets/`), the matrix summary, every audit's log, and `suite-run.txt`. JPEG only, each 800 KB or less. No PNG, no per-press folders.
- In the report, with the verdict lines:
  - the suite's `==` summary line;
  - each audit's line per theme;
  - the zoom matrix per theme;
  - the contrast table (item 3);
  - the md5 and size of `unit6/slides-6-2.html` and `unit6/blueprint.html`;
  - the eight reference md5s from `build.py --all`;
  - `grep -c "…" unit6/slides-6-2.html`, which must be 0;
  - the mole and mass search: `grep -o -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022|\bmass(es)?\b|\bgrams?\b|Unit 5' unit6/slides-6-2.html | sort | uniq -c`, with every hit named and placed (review 01a left none a student sees; say where any hit is);
  - `git status --short`. It should show only:
    - `unit6/blueprint.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-6-2.md` (new);
    - `workshop/reports/02-final-6-2.md` (new);
    - `workshop/artifacts/02/` (new);
    - only if item 3 needed them: files under `tools/slides-kit/parts/lessons/6-2/` and `unit6/slides-6-2.html`;
    - only if item 8 needed it: `tools/slides-kit/registry.json`.

## Judgment calls (the orchestrator's, reported to the teacher)
1. **The two unit-wide sentences** (items 1d and 1e) get 6.2's numbers in their existing parenthesis form, as 6.1 did (plan call 10, confirmed with the plan in revision 3).
2. **The other lessons' "Deck: 21 slides" lines** (6.3 to 6.6) stay as they are; each changes when its own deck is rebuilt.

## Constraints
- **Files allowed to change:** only those in the `git status` list above.
- **No shared changes:** no shared part, audit, `build.py` or `suite.py` change. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, the seven lines of item 1.
- **Git:** make no git state changes (no add, commit, stash, checkout or reset). The orchestrator commits, also WIP snapshots if the session must stop.
- **Rejected deck:** never read `unit6/old-slides/slides-6-2.html`. Its README is fine to read.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **Unit 6 page:** `unit6/index.html` stays as it is. The Slides link is switched on at the merge, on the teacher's word.
- **Scratch work** goes outside the repo, in `/tmp/claude-0/s/320438639231/scratchpad/impl02`. Leave no stray processes.
- **Progress:** keep short progress notes in `workshop/artifacts/02/progress.md` as you go (item done, md5s, what runs next), so a new session can continue if this account stops.

## Report
Write `workshop/reports/02-final-6-2.md` with `templates/report.md`:
- each item 1 to 8, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations with reasons;
- open questions.

Stop and report. The orchestrator reviews, writes `workshop/FINAL.md` and commits.
