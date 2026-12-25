# Brief 02: Final step for deck 7.5 (teacher remarks, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 7.5 · Effort: as spawned (the step-01 agent, resumed) · Time box: none, but no refactoring and no new features

## Goal
Finish deck 7.5 for the merge. The teacher accepted the deck at the gate (475f81b, md5 `6a6b28085f241b5ce7b6fade31d11379`) with no remarks of their own. They approved both blueprint proposals (the Honors sentence and 0.082057) and put the orchestrator's remark R1 (review 01a) into this step. This step:
- fixes R1;
- gives the Unit 7 blueprint 7.5's new numbers, so xcheck passes in full;
- proves the dark theme and the zoom matrix;
- runs the final suites;
- adds 7.5 to the kit README;
- writes `docs/handoff-7-5.md`.

**Done** means:
- the final suite passes every audit in both themes, with the zoom matrix and xcheck at its full count;
- the 21 other registered decks stay byte-identical (main's deck 2.2 is now merged into the branch, d8fe554);
- the report `reports/02-final-7-5.md` and the artifacts under `artifacts/02-7-5/` are in place.

## Read first
1. `workshop/reviews/01-deck-7-5.md` and `workshop/reviews/01a-fix-7-5.md` (R1's list of 19 blocks).
2. `workshop/briefs/02-final-7-4.md`, `tools/slides-kit/docs/handoff-7-1.md` and `docs/handoff-7-4.md`: the models for this step and for the handoff.

## Build
**1. Remarks.** R1 (review 01a): no visible text block ends on a one-word line. Fix the 19 blocks listed in `workshop/reviews/01a-fix-7-5.md` with a non-breaking space between the last two words, or with a deliberate break at a phrase end, keeping every word; keep "kelvin temperature" together on 8.0. Extend `chem.js` section 14 to every visible text block outside the notes (every frame, every feedback line), none allowed.

**2. Blueprint, numbers only** (`unit7/blueprint.html`). Make exactly these edits and nothing else. Keep the line endings (LF, no CR). The objective wording stays.

| | Where | Old | New |
|---|---|---|---|
| a | section `l75` only, the "Slides and missions" deck line (the same old line is in other sections; leave those) | "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21. Slide 14 (two real gases) is marked Honors." | "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25. Honors: the van der Waals equation, in slide 18's notes." |
| b | objectives row 7.5.1, last cell | `5 to 7` | `6 to 9` |
| c | objectives row 7.5.2, last cell | `8 to 11` | `10 to 12, 15, 16` |
| d | objectives row 7.5.3, last cell | `12 to 14` | `17, 18` |
| e | the matrix row "C.10(B) moles and PV = nRT" | "Deck 7.5, slides 5 to 14" | "Deck 7.5, slides 6 to 12, 15 to 18" |
| f | the matrix row "C.9(C) gas volume relationships" (xcheck does not read it) | "Deck 7.5, slide 12; Deck 7.6, slide 13" | "Deck 7.5, slide 17; Deck 7.6, slide 13" |
| g | the package line (line 109) | "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in Lesson 7.4)" | "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in Lesson 7.4, 26 in Lesson 7.5)" |
| h | the unit-wide sentence (line 380) | "(slide 4 in decks 7.1, 7.2, 7.3 and 7.4) are revisited on slide 19 (slide 24 in deck 7.1, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4)" | "(slide 4 in decks 7.1, 7.2, 7.3, 7.4 and 7.5) are revisited on slide 19 (slide 24 in decks 7.1 and 7.5, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4)" |
| i | section `l75`, misconception row 2 | "0.08206 × 101.325 = 8.314" | "0.082057 × 101.325 = 8.314" (0.08206 × 101.325 = 8.3147, which rounds to 8.315) |

Give the diff in the report and save it as `artifacts/02-7-5/blueprint-edits.diff`.

**3. xcheck, unchanged.**
- `suite.py 7 5 --only walk,xcheck --theme light`: every line passes; give the count.
- The dry run of every registered deck: the other decks' lines are byte-identical to a dry run taken before the edits. Save it as `artifacts/02-7-5/xcheck-dry-all.txt`.
- Also run xcheck for 7.1, 7.2, 7.3 and 7.4: unchanged counts (127, 95, 104, 103).

**4. Dark theme.**
- Run `suite.py 7 5 --theme dark` first. Fix only what fails, and only in lesson parts.
- Then check by eye on the dark contact and zoom sheets:
  - **`party` and `launch`:** the balloons, strings and hands; the sky, sea and sand bands; the people; the radiosonde.
  - **`avo`:** the cylinder and port on `--card`, helium `#e8912d` and argon `#9a5bd8` with their `--ink` outlines, the piston and its hit marks, the `--e` count chips, the `--warm` mass chips, the legend.
  - **`tiles`:** the five tiles, letters in their colors, the dashed unknown.
  - **`cube`:** the cubes and dashed comparison cube, chips, the `vmSim` table.
  - **`flight`:** the dark sky gradient, the axis and ticks, the balloon, radiosonde, chips, badge, the burst pieces.
  - **`rxn`:** the flask, `--water`, the `--metal` ribbon, bubbles, the syringe and its scale, the chips.
  - **`realWall`:** the CO₂ discs, the dashed attraction lines, the `--an` push arrow and marks, the labels.
  - The six-entry legend, the tables of slides 8, 9 and 13, the checkpoints, and the picked-option style (click a wrong option, then the right one, on one check).
- Record the ratios in `artifacts/02-7-5/contrast.txt`, measured on the final deck in both themes. Cover the rows of report 01's contrast tables.
  - Text: 4.5 : 1 at least.
  - Shapes and strokes: 3 : 1 against their background, or an outline that reaches it.

**5. Final suite:** `suite.py 7 5 --theme both --matrix --out <scratch>/final`.
- Every audit passes in both themes.
- xcheck passes every line.
- The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
- Layout overlap is 0 in both themes, with no baseline.
- `chem.js` passes in both themes. Give both counts.
- **Run time.** A both-theme matrix run takes about 50 minutes. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**6. Rebuild check.**
- Give the text diff of every frame against the 01a deck (`6a6b28085f241b5ce7b6fade31d11379`), from the walk logs' frame texts. Expect no change beyond R1's line breaks (non-breaking spaces).
- `build.py --all`: the 21 other decks keep their md5s (the 17 references, 2.2 `aecc460e5d5383ed31a5e8ee85fe8108`, 7.2 `150d619dead870595509d0059b792b80`, 7.3 `dc327a29a4d8611327a7ff659e15eb22`, 7.4 `9acd0f50167c1a662c060628022ab23a`).

**7. README** (`tools/slides-kit/README.md`). Add 7.5 wherever 7.4 is listed, as new text only; do not reflow other lines:
- the opening deck list and a handoff sentence after 7.4's;
- the docs table row for `docs/handoff-7-5.md`;
- the `gen_scratch.py` row (add 7.5);
- the build command example `python3 build.py 7 5                                   # 7.5 -> unit7/slides-7-5.html`;
- the Build markers paragraph: "Lesson 7.5 (built, `unit7/slides-7-5.html`): …" with the registry entry's markers and `css-75`;
- in the xcheck section, the dry-run example for 7.5 after 7.4's: `"section": "l75"`, `"next": "l76"`, `"form": "unit6"`, `"teks_rows": {"C.10(B)": ["7.5.1", "7.5.2", "7.5.3"]}`, the three objectives, and a note that the C.9(C) row is kept by hand.

**8. Handoff `tools/slides-kit/docs/handoff-7-5.md`.** Use the structure of `handoff-7-1.md`, shorter where 7.5 only reuses 7.1. The 7.6 workshop starts from this file and 7.1's.
- **Deck facts:**
  - 26 slides and their frame count;
  - 12 checks on 10 slides (6, 7, 8, 9, 10, 11, 15, 16 twice, 17, 18 twice), with their letters;
  - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24;
  - periods 1 to 13 and 14 to 26 (44.75 + 46.75 min);
  - the registry's `checks` 10 (xcheck counts slides with a check);
  - the build and suite commands and the markers;
  - the rejected deck `unit7/old-slides/slides-7-5.html`, never read.
- **Timers:** read them from the deck.
- **The engine:** `pbox` copied byte for byte from 7.1 between the markers. Outside the markers, 7.5 adds:
  - the scripted piston;
  - the port entries;
  - the in-place helium-to-argon swap;
  - the 300 K thermostat;
  - the slowdown;
  - the hit ratio measured (2.48 against √(39.95/4.003) = 3.16 over 30 s; small counts).
- **The models and the numbers:**
  - `gl` (R, molar volumes, the balloon's factor and width along the reading's `ATM`);
  - the flight (ticks at the radiosonde's foot, widths to scale, heights not);
  - the cube (8 px per cm);
  - the reaction (0.4995 L);
  - `facts.js`'s independent recomputation and its agreement with the reading's own `U2.gas` and `balloonSim.at`.
- **The Unit 7 color code**, light and dark: 7.1's four legend entries plus "moles (amount)" (`--accent`) and "grams (mass)" (`--warm`), with the ratios of item 4.
- **Animations and stages:** 8 animations and 34 stages, with their slides and hosts; the bench and its assertion count.
- **Readability:**
  - the 35-word gate, the cuts of reports 01 and 01a, and the stems stepping back on answer frames;
  - every equation on one line (`span.nw`, steps one per line) and `chem.js`'s check for it.
- **Known limitations**, as decided in reviews 01 and 01a:
  - slide 6 has no dimension line;
  - the flight caption breaks at its colon;
  - knots and arrowheads are drawn straight to the context;
  - the launch balloon is clipped at the top;
  - the hit ratio's small counts;
  - the bench extras were run by hand;
  - anything item 4 adds.
- **For the next work:** slide 26's "Next" line (7.6, Dalton's law of partial pressures), and the models 7.6 may reuse (copy, never import). The C.9(C) row's 7.6 entry is 7.6's to set.
- **The blueprint form for 7.5:** the `unit6` form, the edits of item 2, and no xcheck change.

## Verify
1. `build.py 7 5`, then `build.py --all`: the 21 other md5s unchanged. Give the 7.5 md5.
2. Items 3, 5 and 6 as stated.
3. Artifacts under `workshop/artifacts/02-7-5/`:
   - the dark and light contact and zoom sheets of the final run (JPEG, each under 800 KB);
   - the zoom-matrix summary per theme;
   - `suite-final.txt`;
   - `contrast.txt`;
   - `blueprint-edits.diff`;
   - `xcheck-dry-all.txt`.
   No PNGs.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/7-5/**`;
  - `unit7/slides-7-5.html` (only through `build.py 7 5`);
  - `unit7/blueprint.html` (the edits of item 2 only);
  - `tools/slides-kit/README.md` (additions only);
  - `tools/slides-kit/docs/handoff-7-5.md` (new);
  - `workshop/reports/02-final-7-5.md`;
  - `workshop/artifacts/02-7-5/**`.
- No change to `registry.json`, shared parts, any other lesson's parts, audits or `xcheck.js`. If one seems needed, stop and report.
- Not yours: the 7.5 Slides links in `unit7/index.html` and `unit7/lesson-7-5.html`, `workshop/FINAL.md` and the merge. The orchestrator does them at merge prep.
- No git state changes; the orchestrator commits, merges and pushes.
- Never open anything under `unit7/old-slides/` or `unit7/slides-7-6.html`.
- Fix the animation, never the gate. Never run "playwright install".
- Do not use send_later or send_message.
- Keep your scratch progress note current.

## Report
Write `workshop/reports/02-final-7-5.md` with:
- each item and its numbers;
- the 7.5 md5 and the 21 other md5s;
- the suite table per theme, with the zoom-matrix counts;
- `git status --short`;
- any deviation and open question.

Stop and report.
