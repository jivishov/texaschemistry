# Brief 02: Final step for deck 7.3 (blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 7.3 · Effort: as spawned (the step-01 agent, resumed) · Time box: none, but no refactoring and no new features

## Goal

Finish deck 7.3 for the merge. The teacher accepted it at gate 1 with no remarks, and the six judgment calls stand. This step:
- gives the Unit 7 blueprint 7.3's new numbers, so xcheck passes in full;
- proves the dark theme and the zoom matrix;
- runs the final suites;
- adds 7.3 to the kit README;
- writes `docs/handoff-7-3.md`.

**Done** means:
- the final suite passes every audit in both themes, with the zoom matrix and xcheck at 104 of 104;
- the 17 other decks stay byte-identical;
- the report `reports/02-final-7-3.md` and the artifacts under `artifacts/02/` are in place.

**What changed since round 01a.** `main` (b116e5c, with workshops 1.1 and 3.1) is merged into the branch at 5aa47a60. The registry now has 18 entries, and the README carries 1.1's and 3.1's lines. All eighteen decks rebuild byte-identical, and 7.3 is still abe4d15d2935b7632bc1abea5227276c.

## Read first

1. `workshop/reviews/01-deck-7-3.md`, with review 01a at its end.
2. `workshop/artifacts/02/xcheck-ref/`. On a scratch copy of the blueprint with item 1's six edits, `suite.py 7 3 --only walk,xcheck --theme light` gives walk PASS and xcheck 104 of 104 on deck abe4d15d. That copy's md5 is 6013229bd76fc7beddf3df49e3642d74; its diff is `blueprint-edits.diff`.
3. `tools/slides-kit/README.md` (find every 7.1 line) and `tools/slides-kit/docs/handoff-7-1.md`, for the structure and length.
4. Plan sections 3, 4 and 6, and your reports 01 and 01a.

## Build

**1. Blueprint, numbers only** (`unit7/blueprint.html`).
- Apply exactly the six edits of `xcheck-ref/blueprint-edits.diff`, and nothing else.
- Keep the line endings (LF, no CR) and the objective wording.

| | Where | Old | New |
|---|---|---|---|
| a | in section `l73` only (the same old line is in other sections; leave those) | "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21." | "Deck: 23 slides. Checkpoint 17 to 20, predictions revisited 21, CER exit ticket 21, self-rating 22." |
| b | objectives row 7.3.1, last cell | `5, 6` | `6` |
| c | objectives row 7.3.3, last cell | `11 to 14` | `11 to 13` |
| d | matrix row "C.10(A) pressure from collisions" | "Deck 7.3, slides 5, 6;" | "Deck 7.3, slide 6;" |
| e | matrix row "C.10(B) pressure and volume" | "Deck 7.3, slides 5 to 14" | "Deck 7.3, slides 6 to 13" |
| f | the unit-wide sentence | "(slide 4 in deck 7.1) are revisited on slide 19 (slide 24 in deck 7.1), and" | "(slide 4 in decks 7.1 and 7.3) are revisited on slide 19 (slide 24 in deck 7.1, slide 21 in deck 7.3), and" |

7.3.2's cell, "7 to 10", stays.

**Expected:** the result's md5 is `6013229bd76fc7beddf3df49e3642d74`. If it is not, compare against the diff and report.

**2. xcheck, unchanged.**
- `suite.py 7 3 --only walk,xcheck --theme light`: expect 104 of 104.
- The dry run of every registered deck:
  - Every other deck's lines are byte-identical to a dry run made before item 1.
  - The `l73` block reads the new numbers.
  - Save both runs as `artifacts/02/xcheck-dry-before.txt` and `xcheck-dry-all.txt`.

**3. Dark theme.**
- Run `suite.py 7 3 --theme dark` first. Fix only what fails, and only in lesson parts.
- Then check by eye on the dark contact and zoom sheets:
  - **`seal` (slide 2):** the barrel, the finger, the plunger, the arrows and the labels.
  - **`trip` (slide 3):**
    - the road, the skyline, the ridge and the car;
    - the gold bag with "CHIPS";
    - the station labels and the "car kept near one temperature" chip.
  - **`piston` (slides 6 and 14):**
    - the cylinder's `--ink` outline on `--card`, and the plate and rod;
    - the N₂ discs `#3050f8` with their 3 px `--ink` outlines;
    - the `--an` hit marks;
    - the chips: 300 K `--temp`, 10 molecules `--e`, volume `--ink`;
    - the legend on slides 5 and 6, and slide 14's "nitrogen" label.
  - **`lab` (slides 7, 9 and 16):**
    - the barrel and its ticks;
    - the sensor window's digits and dashes;
    - the tube bracket and label;
    - "room temperature";
    - the readings table with its P × V column.
  - **`plot` (slides 8 and 9):** the axes, the rings, the dashed fit, the arrowhead marker and the labels "about 8 kPa" and "close to zero".
  - **`jtube` (slide 10):** the glass outline, the `--metal` mercury, the trapped air, the "1 atm" and "about 2 atm" chips, and "about 760 mm".
  - **`boyle` (slide 11):** the barrel, the plunger and the four chips.
  - **`pump` (slide 12):** the dial, its numbers and the needle; the barrel; the bar's gauge and air segments and its labels.
  - **`bag` (slide 13):**
    - the gold film and its outline;
    - the arrows;
    - the chips;
    - the dashed free outline;
    - the new skyline and the ridge.
  - The picked-option style: click a wrong option and then the right option on one check.
- Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes.
  - Cover the rows of `artifacts/01/deck/contrast.txt`, plus the new skyline.
  - The minimums:
    - text: 4.5 : 1;
    - shapes and strokes: 3 : 1 against their background, or an outline that reaches it.
  - The dark disc fill on the cylinder (2.70) and the dark film outline on the gold (1.57) are carried by their other edge, as report 01 says. Keep the fills; report the ratios.

**4. Final suite:** `suite.py 7 3 --theme both --matrix --out <scratch>/final`.
- Every audit passes in both themes.
- xcheck gives 104 of 104.
- The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
- Layout overlap is 0 in both themes, with live moments and no baseline.
- `chem.js` passes. Also run it on its own in the dark theme, and give both counts.
- **Run time.** A both-theme matrix run took about 48 minutes on 6.5. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**5. Rebuild check.**
- Give the text diff of every frame against the 01a deck (`abe4d15d…`), from the walk logs' frame texts. Expect no text change.
- If item 3 changed `sims.html`, re-run the bench (`scratch-check.js`, 367 assertions in 01a) and give its count.
- `build.py --all`: the 17 other decks keep their md5s.
  - The fifteen of report 01, plus 1.1 `d14ff7e50b65f6c48fafa9e6b369e2a5` and 3.1 `fc71d7c28273a4482df585531946a64c`.

**6. README** (`tools/slides-kit/README.md`).
- Add 7.3 wherever 7.1 is listed, as new text only, right after 7.1's text. Do not reflow other lines:
  - the opening deck list and the handoff sentence;
  - the docs table row for `docs/handoff-7-3.md`:
    - deck facts, timers, and the animations and stages;
    - the piston on 7.1's `pbox` engine, and the lesson modules;
    - the Unit 7 color code with the badge;
    - the sizes and the slowdown;
    - the bench;
    - the limitations;
    - the blueprint form;
  - the `gen_scratch.py` row, if 7.1 has one there;
  - the build command example `python3 build.py 7 3                                   # 7.3 -> unit7/slides-7-3.html`;
  - the Build markers paragraph: "Lesson 7.3 (built, `unit7/slides-7-3.html`): …", with the registry entry's markers and `css-73`;
  - in the xcheck section, the dry-run example for 7.3 after 7.1's: `"lesson": "7.3"`, `"section": "l73"`, `"next": "l74"`, `"form": "unit6"`, `"teks_rows": {"C.10(A)": ["7.3.1"], "C.10(B)": ["7.3.1", "7.3.2", "7.3.3"]}`, and the three objectives.
- The workshops 7.2 and 7.4 are adding their own lines to this file on other branches. Keep your additions to the places listed, so the merge stays simple.

**7. Handoff `tools/slides-kit/docs/handoff-7-3.md`.** Use the structure of `handoff-7-1.md`. It can be shorter where 7.1's file already states the engine. Cite 7.1's handoff for the `pbox` contract instead of repeating it.
- **Deck facts:**
  - 23 slides and 166 frames;
  - 8 checks on slides 6 to 13, with answer letters B, C, A, C, B, A, C, B;
  - 3 Predict-now questions on slide 4 (B, A, C), revisited on slide 21;
  - periods 1 to 14 and 15 to 23 (46.25 + 28 min);
  - the build and suite commands and the markers;
  - the rejected deck `unit7/old-slides/slides-7-3.html`, never read, and that README's active-deck line.
- **Timers:** read them from the deck.
- **The engine as used here:**
  - the `pbox` block copied byte for byte from 7.1, with its PBOX markers and the "sims-71" string;
  - the piston model `PS`/`PSM`: the moving right wall `xR`/`wv`, the 3.0 s ease to half, the thermostat's τ of 0.1 s while moving and 0.5 s after, and the hit counts kept for the bench only;
  - the 66 px per nm box, the 60.06 px discs, 10 N₂ molecules, and the area of 8.7% and 17.5%;
  - the slowdown of about 120 billion and why it is not 110 billion;
  - the hit ratio of 2.56 with hard discs;
  - the `__T73REC` probe.
  - State that the piston is lesson code in `parts/lessons/7-3/sims.html`, ready for 7.4's heating at constant pressure. Moving it, or `pbox`, to `parts/shared` needs the managing session's word.
- **The lesson modules and the numbers:**
  - `boyle()`, `LAB` (the readings with their scatter, the 0.8 mL tube), `JT`, `PUMP`, `BAG` and `atm(z)` with its source;
  - `facts.js`'s recomputation (45 values) and `chem.js`'s agreement with the reading's own code (`U2.syringeSim.READ`, `U2.U7.atm`, `U2.gas.solve`).
- **The Unit 7 color code**, light and dark, with item 3's ratios: 7.1's code, plus the 6.6 badge "Simulation only." on `seal`, `lab`, `boyle`, `pump` and `bag`.
- **Animations and stages:** the 9 animations and 37 stages, with their slides and hosts; the bench of 37 slides with 367 assertions; the motion numbers; openings at rest; the hosts set on frame 0 while hidden (deviation 11).
- **Readability:** the 35-word gate, the prose cuts of report 01, the no-wrap span for hyphenated words, and captions broken at sentence ends (01a).
- **Known limitations**, as decided in reviews 01 and 01a:
  - the plot's 453 px P axis;
  - the table columns are not zoom units;
  - the em-box crop crossings;
  - the bench extras run by hand;
  - "J-tube." alone on the last line of slide 10's zoomed caption;
  - anything item 3 adds.
- **For the next work:**
  - slide 23's "Next" line (Lesson 7.4 holds the volume or the pressure and changes the temperature);
  - the piston and the `lab` syringe, which 7.4 can reuse;
  - the blueprint's unit-wide sentence, now listing 7.1 and 7.3, which later decks extend.
- **The blueprint form for 7.3:** the `unit6` form, the six edits of item 1, and no xcheck change.

## Verify

1. `build.py 7 3`, then `build.py --all`: the 17 reference md5s unchanged. Give the 7.3 md5.
2. Items 2, 4 and 5 as stated.
3. Artifacts under `workshop/artifacts/02/`:
   - the dark and light contact and zoom sheets of the final run (JPEG, each under 800 KB);
   - the zoom-matrix summary per theme;
   - `suite-final.txt`;
   - `contrast.txt`;
   - the two dry runs.
   - Leave `xcheck-ref/` as it is. No PNGs.

## Constraints

- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/7-3/**`;
  - `unit7/slides-7-3.html` (only through `build.py 7 3`);
  - `unit7/blueprint.html` (the six edits only);
  - `tools/slides-kit/README.md` (additions only);
  - `tools/slides-kit/docs/handoff-7-3.md` (new);
  - `workshop/reports/02-final-7-3.md`;
  - `workshop/artifacts/02/**`, except `xcheck-ref/`.
- No change to `registry.json`, the shared parts, the audits or `xcheck.js`. If one seems needed, stop and report.
- No git state changes. The orchestrator commits, merges and pushes.
- Never open `unit7/old-slides/` or `unit7/slides-7-2.html`, `slides-7-4.html`, `slides-7-5.html` or `slides-7-6.html`.
- Fix the animation, never the gate.
- Never run "playwright install".
- Keep your scratch progress note current.

## Report

Write `workshop/reports/02-final-7-3.md` with:
- each item and its numbers;
- the 7.3 md5 and the 17 reference md5s;
- the suite table per theme, with the zoom-matrix counts;
- `git status --short`;
- any deviation and open question.

Stop and report.
