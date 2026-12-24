# Brief 02: Final step for deck 7.4 (R1, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 7.4 · Effort: as spawned (the step-01 agent, resumed) · Time box: none, but no refactoring and no new features

## Goal
Finish deck 7.4 for the merge. The teacher accepted the deck at the gate (8a28a0c, md5 f4644ee1…) with one remark, R1. This step:
- fixes R1;
- gives the Unit 7 blueprint 7.4's new numbers, so xcheck passes in full;
- proves the dark theme and the zoom matrix;
- runs the final suites;
- adds 7.4 to the kit README;
- writes `docs/handoff-7-4.md`.

**Done** means:
- the final suite passes every audit in both themes, with the zoom matrix and xcheck at 103 of 103 (or the full count);
- the 16 other decks stay byte-identical;
- the report `reports/02-final-7-4.md` and the artifacts under `artifacts/02/` are in place.

## Read first
1. `workshop/reviews/01-deck-7-4.md` and `workshop/reviews/01a-fix-7-4.md`.
2. `workshop/briefs/02-final-7-1.md` and `tools/slides-kit/docs/handoff-7-1.md` (the model for this step and for the handoff).
3. `workshop/artifacts/01/xcheck/scratch-blueprint-74-new-numbers.diff` (your own dry run with the new numbers).

## Build
**1. R1, slide 18 frame 5 (the I-do night, `tire` `thr30`).** The worked answer says the tire filled at 30.0 psi reaches 26.25 psi by 6 AM, but the badge reads "gauge: 26.2 psi". The class must see one value.
- Fill `thr30` at the exact threshold the I-do computes: invert Gay-Lussac's law from `WARN` (26.25 + 14.7 = 40.95 psi absolute; × 297.04 K ÷ 272.04 K = 44.713 psi; gauge 30.013 psi). Compute it in code; never type it.
- The trace then ends at 26.25 psi, on the warning line. The 6 AM badge on `thr30` reads "gauge: 26.25 psi" (two decimals on this stage only, the warning point's own precision). The 4 PM badge reads "gauge: 30.0 psi". The lamp stays lit (the reading's rule: at or below the warning point).
- Update `meta()`, `scratch-check.js` (26.24 → 26.25), `chem.js` and `facts.js` where they read this value. Re-run the bench.
- Check slide 18's notes and the I-do card: every number they print for this case agrees (30.0 psi fill, 26.25 psi at dawn).

**2. Blueprint, numbers only** (`unit7/blueprint.html`). Make exactly these eight edits and nothing else. Keep the line endings (LF, no CR). The objective wording stays.

| | Where | Old | New |
|---|---|---|---|
| a | in section `l74` only (the same old line is in other sections; leave those) | "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21." | "Deck: 25 slides. Checkpoint 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24." |
| b | objectives row 7.4.1, last cell | `5, 6` | `6, 7` |
| c | objectives row 7.4.2, last cell | `7 to 10` | `8 to 11` |
| d | objectives row 7.4.3, last cell | `11 to 14` | `12, 13, 16, 17` |
| e | the matrix row "C.10(A) pressure from collisions", the 7.4 entry only | "Deck 7.4, slides 5, 6" | "Deck 7.4, slides 6, 7" |
| f | the matrix row "C.10(B) temperature" | "Deck 7.4, slides 5 to 14" | "Deck 7.4, slides 6 to 13, 16, 17" |
| g | the package line (line 109) | "Teacher deck of 21 slides (26 in Lesson 7.1)." | "Teacher deck of 21 slides (26 in Lesson 7.1, 25 in Lesson 7.4)." |
| h | the unit-wide sentence (line 380) | "The three predictions from slide 3 (slide 4 in deck 7.1) are revisited on slide 19 (slide 24 in deck 7.1), and" | "The three predictions from slide 3 (slide 4 in decks 7.1 and 7.4) are revisited on slide 19 (slide 24 in deck 7.1, slide 23 in deck 7.4), and" |

The other decks' entries in the shared lines (e, g, h) stay exactly as they are; the 7.2 and 7.3 workshops edit their own entries on their branches, and the orchestrator joins them at the merge. Give the result's diff in the report and save it as `artifacts/02/blueprint-edits.diff`.

**3. xcheck, unchanged.**
- `suite.py 7 4 --only walk,xcheck --theme light`: every line passes; give the count.
- The dry run of every registered deck: the other decks' lines are byte-identical to `artifacts/01/xcheck/xdry-before.txt`; the `l74` block reads the new numbers. Save it as `artifacts/02/xcheck-dry-all.txt`.

**4. Dark theme.**
- Run `suite.py 7 4 --theme dark` first. Fix only what fails, and only in lesson parts.
- Then check by eye on the dark contact and zoom sheets:
  - **`bottle`:** the bottle, balloon, bowl, steam and ice cubes, and the `--ink` labels.
  - **`norther`:** the sky band, cloud band, wind lines, the house and car, the frost, the chips, and the dashboard lamp unlit and lit.
  - **`heat`:** the cylinder outline on `--card`, N₂ `#3050f8` with its outline, the 6 px `--an` marks (the piston face's included), the pins, the push arrow, the chips (`--temp`, `--e`, `--ink`) and the legend.
  - **`bath`:** the `--water` tub, the flask and balloon, the steel bulb, the tube and sensor with its `--an` digits, the dashes, the chips and the hot-water label.
  - **`plot`:** the axes, ticks and titles, the rings (`--ink` and `--an`), the solid and dashed lines, the crossing ring and its `--temp` label, the K axis.
  - **`soft`:** the bag with its seals and the chips.
  - **`tire`:** the tire and its frost rim, the chips, the lamp, the traces (`--muted` and `--an`), the dashed warning line and its label, the clock labels.
  - The readings tables, the timeline (the years in `--e`), the review table, the cross-out card, and the picked-option style (click a wrong option, then the right one, on one check).
- Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Cover the rows of `artifacts/01/tables/contrast.md` (or wherever report 01 put them).
  - Text: 4.5 : 1 at least.
  - Shapes and strokes: 3 : 1 against their background, or an outline that reaches it.

**5. Final suite:** `suite.py 7 4 --theme both --matrix --out <scratch>/final`.
- Every audit passes in both themes.
- xcheck passes every line.
- The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
- Layout overlap is 0 in both themes, with no baseline.
- `chem.js` passes. Also run it on its own in the dark theme, and give both counts.
- **Run time.** A both-theme matrix run takes about 50 minutes. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**6. Rebuild check.**
- Give the text diff of every frame against the 01a deck (`f4644ee1…`), from the walk logs' frame texts. Expect only R1's badge text to change.
- `build.py --all`: the 16 other decks keep their md5s.

**7. README** (`tools/slides-kit/README.md`). Add 7.4 wherever 7.1 is listed, as new text only; do not reflow other lines:
- the opening deck list and the handoff sentence;
- the docs table row for `docs/handoff-7-4.md`: deck facts, timers, animations and stages, the copied `pbox` engine and the heat box's free and pinned piston, the bath, plot and tire models, sizes and slowdowns, the bench and its clock, limitations, blueprint form;
- the `gen_scratch.py` row ("and so does 7.1" → add 7.4);
- the build command example `python3 build.py 7 4                                   # 7.4 -> unit7/slides-7-4.html`;
- the Build markers paragraph: "Lesson 7.4 (built, `unit7/slides-7-4.html`): …" with the registry entry's markers and `css-74`;
- in the xcheck section, the dry-run example for 7.4 after 7.1's: `"lesson": "7.4"`, `"section": "l74"`, `"next": "l75"`, `"form": "unit6"`, `"teks_rows": {"C.10(A)": ["7.4.1"], "C.10(B)": ["7.4.1", "7.4.2", "7.4.3"]}` and the three objectives.

Other workshops (7.2, 7.3) add their own lines to this file on other branches. Keep your additions to the places listed, each on its own line where 7.1's is, so the merge stays simple.

**8. Handoff `tools/slides-kit/docs/handoff-7-4.md`.** Use the structure of `handoff-7-1.md`, shorter where 7.4 only reuses 7.1. The 7.5 workshop starts from this file and 7.1's.
- **Deck facts:**
  - 25 slides and their frame count;
  - 8 checks on slides 6, 7, 9 to 12, 16 and 17, with answer letters B, C, A, B, C, A, C, B;
  - 3 Predict-now questions on slide 4 (C, A, B), revisited on slide 23;
  - periods 1 to 14 and 15 to 25 (43.75 + 37.5 min, one and a half periods);
  - the build and suite commands and the markers;
  - the rejected deck `unit7/old-slides/slides-7-4.html`, never read.
- **Timers:** read them from the deck.
- **The engine:** `pbox` copied byte for byte from 7.1 between the markers (its error strings still say "sims-71"); what 7.4 adds outside the markers: the free piston eased with the thermostat (V ∝ T), the pinned piston, the marks on a moving face, the chips. State the model's push on the free-piston path, about 0.79 at f400 against f200 (hard discs, Henderson), and 1.29 on the pinned path from 300 to 400 K, and that for this reason the box prints no pressure and no hit count. Never write that the box holds one pressure.
- **The models and the numbers:** the bath model (`DATA` from the reading's constants, its scatter, the dashes during a move), the plots (the fits and crossings), the tire night (`tireAt`, `WARN`, the threshold fill of R1), the soft bag; `facts.js`'s independent recomputation and its agreement with the reading's own `U2.bathSim` and `tireAt`.
- **The Unit 7 color code**, light and dark, with the ratios of item 4 (7.1's code, no new legend entry; the amber dashboard lamp in its dark panel; the years in `--e` on the timeline as 7.1's).
- **Animations and stages:** 7 animations, 35 stages, with their slides and hosts; the bench and its assertion count; the end-state sheets.
- **Readability:** the 35-word gate and the cuts of reports 01 and 01a.
- **Known limitations**, as decided in reviews 01 and 01a: the readouts beside the cylinder, the plot heights, slide 18's small tire, the one water tint, table rows only as zoom units, the readout chip inside the tub's zoom on v50 and v80, the bench extras run by hand, anything item 4 adds.
- **For the next work:** slide 25's "Next" line (7.5 adds the amount of gas); the tire model and the bath model that 7.5 may reuse (copy, never import); the blueprint's shared lines now in list form for 7.1 and 7.4.
- **The blueprint form for 7.4:** the `unit6` form, the eight edits of item 2, and no xcheck change.

## Verify
1. `build.py 7 4`, then `build.py --all`: the 16 reference md5s unchanged. Give the 7.4 md5.
2. Items 3, 5 and 6 as stated.
3. Artifacts under `workshop/artifacts/02/`:
   - the dark and light contact and zoom sheets of the final run (JPEG, each under 800 KB);
   - the zoom-matrix summary per theme;
   - `suite-final.txt`;
   - `contrast.txt`;
   - `blueprint-edits.diff`;
   - `xcheck-dry-all.txt`.
   No PNGs.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/7-4/**`;
  - `unit7/slides-7-4.html` (only through `build.py 7 4`);
  - `unit7/blueprint.html` (the eight edits only);
  - `tools/slides-kit/README.md` (additions only);
  - `tools/slides-kit/docs/handoff-7-4.md` (new);
  - `workshop/reports/02-final-7-4.md`;
  - `workshop/artifacts/02/**`.
- No change to `registry.json`, shared parts, the 7.1 parts, audits or `xcheck.js`. If one seems needed, stop and report.
- No git state changes; the orchestrator commits, merges and pushes.
- Never open anything under `unit7/old-slides/` or `unit7/slides-7-2.html`, `7-3`, `7-5`, `7-6`.
- Fix the animation, never the gate. Never run "playwright install".
- Do not use send_later or send_message.
- Keep your scratch progress note current.

## Report
Write `workshop/reports/02-final-7-4.md` with:
- each item and its numbers;
- the 7.4 md5 and the 16 reference md5s;
- the suite table per theme, with the zoom-matrix counts;
- `git status --short`;
- any deviation and open question.

Stop and report.
