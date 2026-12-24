# Brief 02: Final step for deck 7.1 (F5, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 7.1 · Effort: as spawned (the step-01 agent, resumed) · Time box: none, but no refactoring and no new features

## Goal

Finish deck 7.1 for the merge. The teacher accepted the deck at gate 1 with no remarks beyond F1 to F4, which round 01a fixed. This step:
- matches two icons to the new hit mark (F5);
- gives the Unit 7 blueprint 7.1's new numbers, so xcheck passes in full;
- proves the dark theme and the zoom matrix;
- runs the final suites;
- adds 7.1 to the kit README;
- writes `docs/handoff-7-1.md`.

The handoff is the file the 7.2 workshop must read for the Unit 7 color code and the `pbox` engine, so it carries the engine's contract, not just this deck's facts.

**Done** means:
- the final suite passes every audit in both themes, with the zoom matrix and xcheck at 127 of 127;
- the 13 other decks stay byte-identical;
- the report `reports/02-final-7-1.md` and the artifacts under `artifacts/02/` are in place.

## Read first

1. `workshop/reviews/01-deck-7-1.md` and `workshop/reviews/01a-fix-7-1.md` (F5 is in "Carried to step 02").
2. `workshop/artifacts/02/xcheck-ref/`. On a scratch copy of the blueprint with item 2's six edits, xcheck gives 127 of 127 on deck 591199d5. That copy's md5 is 024ce29fd953185760b4ff3c53417253.
3. `tools/slides-kit/README.md` and `tools/slides-kit/docs/handoff-6-6.md`, for structure and length.
4. Plan section 3 (the color code, with the 6 px mark of round 01a), plan section 4 (the animations) and plan section 6 (judgment calls).

## Build

**1. F5, two icons to the new mark** (`gen_slides.py` or `css.css`; no other change).
- Slide 5's legend entry "pressure (P)" draws its swatch as the gasBox legend does: a short `--ink` wall line, with a 6 px `--an` arc beside it, round caps.
- Slide 7's postulate-3 icon ("Pressure from wall collisions") draws its arc the same way: 6 px, round caps, `--an`. It may be scaled to the icon box, but keep the stroke at 6 px in the rendered size, or the nearest the icon allows.
- Report both before and after, with one crop each in `artifacts/02/f5.jpg`.

**2. Blueprint, numbers only** (`unit7/blueprint.html`).
- Make exactly these six edits and nothing else.
- Keep the line endings (LF, no CR).
- The objective wording stays.

| | Where | Old | New |
|---|---|---|---|
| a | in section `l71` only (the same old line is in five other sections; leave those) | "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21." | "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." |
| b | objectives row 7.1.1, last cell | `5, 6, 14` | `6 to 9` |
| c | objectives row 7.1.2, last cell | `7 to 11` | `10 to 12, 15, 16` |
| d | objectives row 7.1.3, last cell | `12, 13` | `17, 18` |
| e | the matrix row "C.10(A) the postulates" | "Deck 7.1, slides 5 to 14" | "Deck 7.1, slides 6 to 12, 15 to 18" |
| f | the unit-wide sentence | "The three predictions from slide 3 are revisited on slide 19, and" | "The three predictions from slide 3 (slide 4 in deck 7.1) are revisited on slide 19 (slide 24 in deck 7.1), and" |

Edit (f) is Unit 6's list form. The pacing sentence ("Each deck's cover notes give its pacing, about one and a half or two …") stays as it is, because it is still true for every Unit 7 deck.

**Expected:** the result's md5 is `024ce29fd953185760b4ff3c53417253`. If it is not, compare against `xcheck-ref/blueprint-edits.diff` and report.

**3. xcheck, unchanged.**
- `suite.py 7 1 --only walk,xcheck --theme light`: expect 127 of 127.
- The dry run of every registered deck: the 4.1 to 6.6 lines are byte-identical to `artifacts/01/xcheck/xcheck-dry-before.txt`. The `l71` block reads the new numbers. Save it as `artifacts/02/xcheck-dry-all.txt`.

**4. Dark theme.**
- Run `suite.py 7 1 --theme dark` first. Fix only what fails, and only in lesson parts.
- Then check by eye on the dark contact and zoom sheets:
  - **`hockey` (slide 2):** the `--metal` pucks with their `--ink` outline on the table, and the rails.
  - **`room` (slides 3 and 16):** the sketch, "an air molecule", the N₂ disc, the 500 m/s chip, the student, the bench, "vanilla extract", "heater", the currents and the scent discs, and the caption.
  - **`gasBox` (slides 6, 10, 11 and 13):**
    - the box `--ink` outline on `--card` and the divider;
    - N₂ `#3050f8` and He `#e8912d` with their outlines;
    - the 6 px `--an` hit marks and their legend;
    - the thermometer `--temp` and its reading;
    - the bars with "× 2";
    - slide 11 with no thermometer beside helium.
  - **`syringes` (slide 8):** the barrels, the `--water`, the plungers, "same push", the arrows and the close-ups.
  - **`spacing` (slide 9):** the square, the dot, the ruler of nine circles, and the canvas caption.
  - **`speedChart` (slide 12):** the bars, axis labels and rms chips.
  - **`path` (slide 15):** the `--e` ring and the collision chip.
  - **`diffuse` (slide 16):** the ethanol discs (`#2e9e5b`, inner ring), "right half", the scent chip.
  - **`realGas` (slide 17):** the moving wall, the chips (temperature, attractions, touching) and the dashed attraction lines on `stick`.
  - **`rootChart` (slide 19):** the curve, points and labels.
  - The picked-option style: click a wrong option and then the right option on one check.
- Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes.
  - Cover the rows of `artifacts/01/deck/contrast.txt`, plus the 6 px marks and the F5 icons.
  - The minimums:
    - text: 4.5 : 1;
    - shapes and strokes: 3 : 1 against their background, or an outline that reaches it.
  - The species fills are the reading's colors; report their ratios and do not change them (review 01, open question 3).

**5. Final suite:** `suite.py 7 1 --theme both --matrix --out <scratch>/final`.
- Every audit passes in both themes.
- xcheck gives 127 of 127.
- The zoom matrix passes every viewport and scale combination per theme, with 0 fails. Give the count per theme.
- Layout overlap is 0 in both themes, with no baseline.
- `chem.js` passes. Also run it on its own in the dark theme, and give both counts.
- **Run time.** A both-theme matrix run took about 48 minutes on 6.5. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**6. Rebuild check.**
- Give the text diff of every frame against the 01a deck (`591199d5…`), from the walk logs' frame texts. Expect no text change: F5 and dark fixes change drawings and colors, not words.
- If item 4 changed `sims.html`, re-run the bench (`scratch-check.js`; 01a had 501 assertions) and give its count.
- `build.py --all`: the 13 other decks keep the md5s of report 01.

**7. README** (`tools/slides-kit/README.md`). Add 7.1 wherever 6.6 is listed, as new text only; do not reflow other lines:
- the opening deck list and the handoff sentence;
- the docs table row for `docs/handoff-7-1.md`: deck facts, timers, animations and stages, the `pbox` engine and the `kt` module, the Unit 7 color code, sizes and slowdowns, the bench and its clock, limitations, blueprint form;
- the `gen_scratch.py` row;
- the build command example `python3 build.py 7 1                                   # 7.1 -> unit7/slides-7-1.html`;
- the Build markers paragraph: "Lesson 7.1 (built, `unit7/slides-7-1.html`): …" with the registry entry's markers and `css-71`;
- the audits row's xcheck forms: add one sentence, "Unit 7 decks use the `unit6` form.";
- in the xcheck section, the dry-run example for 7.1 after 6.6's: `"lesson": "7.1"`, `"section": "l71"`, `"next": "l72"`, `"form": "unit6"`, `"teks_rows": {"C.10(A)": ["7.1.1", "7.1.2", "7.1.3"]}` and the three objectives.

Other workshops (1.1, 2.1, 3.1) are adding their own lines to this file on other branches. Keep your additions to the places listed, so the merge stays simple.

**8. Handoff `tools/slides-kit/docs/handoff-7-1.md`.** Use the structure of `handoff-6-6.md`, longer where the engine needs it. The 7.2 workshop starts from this file.
- **Deck facts:**
  - 26 slides, 179 frames;
  - 11 checks on slides 6 to 12 and 15 to 18, with answer letters C, A, B, C, B, A, C, B, A, C, B;
  - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24;
  - periods 1 to 13 and 14 to 26 (46.5 + 46.5 min);
  - the build and suite commands and the markers;
  - the rejected deck `unit7/old-slides/slides-7-1.html`, never read, and that README's active-deck line.
- **Timers:** read them from the deck.
- **The `pbox` engine, as a contract for 7.2 to 7.6:**
  - the model and its units (nm, nm per screen second);
  - the event-driven step inside fixed sub-steps of H = 1/120 s;
  - elastic disc-disc and disc-wall contacts, and the moving wall (v → 2w − v);
  - the seeded generator and the bit-portable arithmetic (+ − × ÷ √, Irwin–Hall);
  - chains, rest twins, the 0.8 s ease-in, the 0.25 s gap rule, hidden hosts;
  - the √(T₂ ÷ T₁) heating with its 1.0 s ease and the per-species Berendsen thermostat;
  - the hit record and the marks;
  - the touching count and its one-second chip;
  - reduced motion (cached seeded snapshots);
  - `meta()` and the `__T71REC` probe;
  - the size rules (at least 60 px, constant per slide, area shares) and the slowdown rule (one per slide, set by the fastest species, rms at most 320 px/s, printed to two significant figures);
  - the 60 px size math of plan section 4 and report 01's table (box, px/nm, factor, particles, slowdown per animation);
  - which functions a 7.2 deck should copy, and what is 7.1-specific.
  - State plainly that `pbox` lives in `parts/lessons/7-1/sims.html`. A later kit step may move it to `parts/shared`, but only with the managing session's word, since shared parts are frozen while the parallel workshops run.
- **The `kt` module and the numbers:** what it computes, and `facts.js`'s independent recomputation (V2) with its sources (the reading's `SP`, the bank, CODATA). The `U2.gas` agreement table, and the one disagreement: 65 nm in the reading's text against 69 nm from its function. The deck prints the text's value, on the teacher's word.
- **The Unit 7 color code**, light and dark, with the ratios of item 4:
  - pressure `--an`: the 6 px hit mark;
  - temperature `--temp`: #b05500 light, #ff9a52 dark, and no thermometer beside helium;
  - particles `--e`;
  - volume `--ink`, outlined;
  - species from `SP` with 3 px `--ink` outlines; ethanol's inner ring;
  - the neutral `--water`;
  - the slide 5 legend (four entries).
- **Animations and stages:** the 10 animations and 45 stages, with their slides and hosts; the bench of 46 slides and 47 frames with 501 assertions; the motion numbers; openings at rest; the test clock paused between runs.
- **Readability:** the 35-word gate and the prose cuts of report 01; the checks that stand alone with the answer picture on the next frame (call 18).
- **Known limitations**, as decided in reviews 01 and 01a:
  - the canvas spacing caption (deviation 3);
  - the bench extras run by hand;
  - the species fills' ratios;
  - the mean free path;
  - anything item 4 adds.
- **For the next work:**
  - slide 26's "Next" line (7.2 uses the third postulate to explain gas pressure);
  - the 3 × 10²³ hits figure and the hit marks, which 7.2 builds on;
  - the missions' OBS 4 and 5 left to the sorter (call 20);
  - the blueprint's unit-wide sentence now in list form for 7.1, which 7.2 to 7.6 extend.
- **The blueprint form for 7.1:** the `unit6` form, the six edits of item 2, and no xcheck change.

## Verify

1. `build.py 7 1`, then `build.py --all`: the 13 reference md5s unchanged. Give the 7.1 md5.
2. Items 3, 5 and 6 as stated.
3. Artifacts under `workshop/artifacts/02/`:
   - the dark and light contact and zoom sheets of the final run (JPEG, each under 800 KB);
   - the zoom-matrix summary per theme;
   - `suite-final.txt`;
   - `contrast.txt`;
   - `f5.jpg`;
   - `xcheck-dry-all.txt`.
   - Leave `xcheck-ref/` as it is. No PNGs.

## Constraints

- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/7-1/**`;
  - `unit7/slides-7-1.html` (only through `build.py 7 1`);
  - `unit7/blueprint.html` (the six edits only);
  - `tools/slides-kit/README.md` (additions only);
  - `tools/slides-kit/docs/handoff-7-1.md` (new);
  - `workshop/reports/02-final-7-1.md`;
  - `workshop/artifacts/02/**`.
- No change to `registry.json`, shared parts, audits or `xcheck.js`. If one seems needed, stop and report.
- No git state changes; the orchestrator commits, merges and pushes.
- Never open `unit7/old-slides/slides-7-1.html` or `unit7/slides-7-2.html` to `7-6.html`.
- Fix the animation, never the gate.
- Never run "playwright install".
- Keep your scratch progress note current.

## Report

Write `workshop/reports/02-final-7-1.md` with:
- each item and its numbers;
- the 7.1 md5 and the 13 reference md5s;
- the suite table per theme, with the zoom-matrix counts;
- `git status --short`;
- any deviation and open question.

Stop and report.
