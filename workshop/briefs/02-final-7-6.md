# Brief 02: Final step for deck 7.6 (dark-theme rings, slide 2's footer, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 7.6 · Effort: as spawned (the step-01 agent, resumed) · Time box: none, but no refactoring and no new features

## Goal
Finish deck 7.6 for the merge. The teacher approved step 02 at the gate (f4fcb9f6, deck md5 `9fd729f6cfcd29503825ef3c328e974d`). The teacher left the three open questions unanswered, so the defaults of review 01 hold:
- no change to `audits/zoom.js`;
- the short zoom units stay out of the cycle (6.2's precedent);
- tables zoom row by row.

This step:
- fixes the two dark-theme rings of review 01;
- shortens slide 2's footer;
- gives the Unit 7 blueprint 7.6's new numbers, so xcheck passes in full;
- proves the dark theme and the zoom matrix;
- runs the final suites;
- adds 7.6 to the kit README;
- writes `docs/handoff-7-6.md`.

**Done** means:
- the final suite passes every audit in both themes, with the zoom matrix and xcheck passing every line;
- the 20 other decks stay byte-identical;
- the report `workshop/reports/02-final-7-6.md` and the artifacts under `workshop/artifacts/02/` are in place.

## Read first
1. `workshop/reviews/01-deck-7-6.md` (the step-02 list and the open items).
2. `workshop/briefs/02-final-7-4.md`, `tools/slides-kit/docs/handoff-7-4.md` and `handoff-7-1.md` (the models for this step and for the handoff).
3. Your own `workshop/reports/01-deck-7-6.md` and `/tmp/claude-0/s/240194922473/scratchpad/impl01/bp/blueprint-new76.html` (the dry run with the new numbers).

## Build
**1. Dark theme: two rings.** In 7.6's own CSS and sims only:
- the water vapor's inner ring on `#4fc3dc` (now `--ink`, 1.78 : 1 in dark);
- the hydrogen band's edges on `#e8e8e8` (now `--ink`, 1.06 : 1 in dark).

In the dark theme, draw both with a dark stroke from the deck's own dark palette, the dark `--slide` color or the nearest dark token. The stroke must reach 3 : 1 or more against its fill. The light theme stays exactly as it is: the light contact sheets must not change.
- Where the hydrogen band meets the vapor band in `tube` `bar`, the dark edge must still separate them.
- Where the band meets the dark panel, the band's own fill already gives 14.47 : 1.
- Update the bench assertions (`scratch-check.js`) and `chem.js` where they check these strokes, and re-run the bench in both themes.

**2. Slide 2's footer.** "Hook · Reading §7.6.1 (an everyday puzzle)" becomes "Hook · Reading §7.6.1", so it stays on one line. Check that no other footer wraps, in both themes, and report each footer's line count.

**3. Blueprint, numbers only** (`unit7/blueprint.html`, LF line endings, no CR). Make exactly these eight edits and nothing else; the objective wording stays.

| | Where | Old | New |
|---|---|---|---|
| a | the `l76` card "Slides and missions" (line 335; the same opening is in line 305 of another section: leave it) | "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21." | "Deck: 24 slides. Checkpoint 18 to 21, predictions revisited 22, CER exit ticket 22, self-rating 23." |
| b | objectives row 7.6.1, last cell | `5, 6` | `6 to 8, 11` |
| c | objectives row 7.6.2, last cell | `7 to 10` | `9 to 11, 14` |
| d | objectives row 7.6.3, last cell | `11 to 14` | `15 to 17` |
| e | the matrix row C.10(C) (line 369) | "Deck 7.6, slides 5 to 14" | "Deck 7.6, slides 6 to 11, 14 to 17" |
| f | the matrix row C.9(C) (line 368), the 7.6 entry only | "Deck 7.6, slide 13" | "Deck 7.6, slide 17" |
| g | the package line (line 109) | "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in Lesson 7.4)" | "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in Lesson 7.4, 24 in Lesson 7.6)" |
| h | the unit-wide sentence (line 380) | "(slide 4 in decks 7.1, 7.2, 7.3 and 7.4) are revisited on slide 19 (slide 24 in deck 7.1, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4)" | "(slide 4 in decks 7.1, 7.2, 7.3, 7.4 and 7.6) are revisited on slide 19 (slide 24 in deck 7.1, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4, slide 22 in deck 7.6)" |

The 7.5 entries in the shared lines (f, g, h) stay as they are: the 7.5 workshop edits its own on its branch, and the orchestrator joins the two at the merge. Give the diff in the report and save it as `workshop/artifacts/02/blueprint-edits.diff`.

**4. xcheck, unchanged.**
- `suite.py 7 6 --only walk,xcheck --theme light`: every line passes; give the count (90 expected).
- Dry-run every registered deck. The other decks' lines must be byte-identical to `workshop/artifacts/01/xcheck/xcheck-dry-before.txt`, and the `l76` block must read the new numbers. Save the run as `workshop/artifacts/02/xcheck-dry-all.txt`.

**5. Dark theme.**
- Run `suite.py 7 6 --theme dark` first. Fix only what fails, and only in 7.6's parts.
- Then check by eye on the dark contact and zoom sheets:
  - **`throw`:** the two figures, the buckets, the balls and the door.
  - **`tube`:** the flask, the acid, the magnesium, the delivery tube, the trough's `--water`, the graduations and their labels, the "levels matched" dashes and bracket, the chips (`--temp`, `--an`, `--warm`), the bar (the hydrogen band and its new dark edges, the vapor band, the axis), in both layouts.
  - **`mix`:** the box on `--card`, the N₂, O₂ and Ar discs with their outlines, the wall-hit marks, the bars and their counts in `--e`, the names.
  - **`alone`:** the three boxes, the dashed empty outlines, the bars, the ticks, the `we1` lines.
  - **`share`:** the flask, the discs, the chips, the share band and the X lines, the pressure bar.
  - **`mass`:** the balance, the jars, the grams chips, the tallies, the balloon and its chip.
  - **`air`:** the axis, the bars (argon and CO₂ with no outline), the value lines, the chip.
  - **`vapor`:** the gas space, the cyan discs with their new dark ring, the water, the arrows and the labels.
  - The legend, the slide 11 table, the review table, the vapor-pressure table, the Write cards, and the picked-option style: click a wrong option, then the right one, on one check.
- Record the ratios measured on the final deck in both themes in `workshop/artifacts/02/contrast.txt`, covering the rows of `workshop/artifacts/01/tables/contrast-76.txt`.
  - Text needs 4.5 : 1 at least.
  - Shapes and strokes need 3 : 1 against what they meet, or an outline that reaches it.

**6. Final suite.** `suite.py 7 6 --theme both --matrix --out <scratch>/final`.
- Every audit passes in both themes, and xcheck passes every line.
- The zoom matrix passes every viewport and scale combination per theme with 0 fails; give the count per theme.
- Layout overlap is 0 in both themes, with no baseline.
- `chem.js` passes; also run it alone in the dark theme, and give both counts.
- **Run time.** A both-theme matrix run takes about 50 minutes. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**7. Rebuild check.**
- Give the text diff of every frame against the step-01 deck (`9fd729f6…`), from the walk logs' frame texts. Expect only slide 2's footer to change. Save it as `workshop/artifacts/02/frame-text-diff.txt`.
- `build.py --all`: the 20 other decks keep their md5s.

**8. README** (`tools/slides-kit/README.md`). Add 7.6 wherever 7.4 is listed, as new text only, and do not reflow other lines:
- line 3's deck list;
- the handoff sentence after line 7's: "`docs/handoff-7-6.md` has the same for 7.6 (Dalton's law of partial pressures), with its copy of `pbox`, the two-gas mixture box, and the tube, alone, share, mass, air and vapor models.";
- the docs table row for `docs/handoff-7-6.md`, after 7.4's;
- the `gen_scratch.py` row (", as does 7.4" → add 7.6);
- the build command example `python3 build.py 7 6                                   # 7.6 -> unit7/slides-7-6.html`;
- the Build markers paragraph, "Lesson 7.6 (built, `unit7/slides-7-6.html`): …", with the registry entry's markers and `css-76`;
- in the xcheck section, the dry-run example for 7.6 after 7.4's: `"lesson": "7.6"`, `"section": "l76"`, `"next": "case"`, `"form": "unit6"`, `"teks_rows": {"C.10(C)": ["7.6.1", "7.6.2", "7.6.3"]}` and the three objectives.

The 7.5 workshop adds its own lines to this file on its branch. Keep each addition on its own line after 7.4's, so the merge stays simple.

**9. Handoff** (`tools/slides-kit/docs/handoff-7-6.md`). Use the structure of `handoff-7-4.md`, shorter where 7.6 only reuses 7.1. It is the last Unit 7 handoff; the Unit 8 work and any later Unit 7 fix start from it.
- **Deck facts:**
  - 24 slides and 156 frames;
  - 9 checks on slides 6 to 11 and 14 to 16, with answer letters B, C, A, C, B, A, C, A, B;
  - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 22;
  - periods 1 to 12 and 13 to 24 (40.5 + 41.75 min);
  - the build and suite commands and the markers;
  - the rejected deck `unit7/old-slides/slides-7-6.html`, never read.
- **Timers:** read them from the deck.
- **The engine:**
  - `pbox` is copied byte for byte from 7.1 between the markers (md5 of the slice).
  - What 7.6 adds outside the markers: the two-gas and three-gas mixture box at 7.1's `gasBox` geometry, and the thermostat time constant 0.03 s, passed as a parameter, with the reason.
  - The speeds and caps, and the slowdown.
- **The models and the numbers:** `throw`, `tube` (both layouts, `TUBE.at` against the reading's `U2.overWaterSim.at`), `alone`, `share`, `mass`, `air` (Standard Atmosphere and depth), `vapor` (the disc counts against vapor pressure); `facts.js`'s independent recomputation and its agreement with the reading.
- **The Unit 7 color code**, light and dark, with item 5's ratios: water vapor `#4fc3dc` with its ring (light `--ink`, dark item 1's stroke) and its CIEDE2000 distances; the species fills; the thin bands drawn to scale (plan call 16).
- **Animations and stages:** 8 animations and 33 stages, with their slides and hosts; the bench and its assertion count; the end-state sheets.
- **Readability:** the 35-word gate and report 01's cuts.
- **Known limitations**, as decided in review 01:
  - the zoom exclusions (`data-zoom="none"` on the one-badge tube captions of slides 16 and 17 and on slide 22's rail);
  - tables zoom only row by row;
  - the zoom audit measures boxes, not text (report 01's `zclip.js` finding);
  - the thin vapor and argon bands;
  - the reading's 26 °C tube model is not used;
  - anything item 5 adds.
- **For the next work:**
  - slide 24's "Next" line: the case file, then Unit 8, Solutions and Solubility;
  - the models later decks may copy, never import;
  - the blueprint's shared lines (g, h) now list 7.6.
- **The blueprint form for 7.6:** the `unit6` form, item 3's eight edits, and no xcheck change.

## Verify
1. `build.py 7 6`, then `build.py --all`: the 20 reference md5s are unchanged. Give the 7.6 md5.
2. Items 4, 6 and 7 as stated.
3. Under `workshop/artifacts/02/`:
   - the dark and light contact and zoom sheets of the final run (JPEG, each under 800 KB);
   - the zoom-matrix summary per theme;
   - `suite-final.txt`;
   - `contrast.txt`;
   - `blueprint-edits.diff`;
   - `xcheck-dry-all.txt`;
   - `frame-text-diff.txt`.

   No PNGs.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/7-6/**`;
  - `unit7/slides-7-6.html` (only through `build.py 7 6`);
  - `unit7/blueprint.html` (the eight edits only);
  - `tools/slides-kit/README.md` (additions only);
  - `tools/slides-kit/docs/handoff-7-6.md` (new);
  - `workshop/reports/02-final-7-6.md`;
  - `workshop/artifacts/02/**`.
- No change to `registry.json`, shared parts, the 7.1 or 7.4 parts, audits or `xcheck.js`. If one seems needed, stop and report.
- No git state changes; the orchestrator commits, merges and pushes.
- Never open anything under `unit4/old-slides/`, `unit5/old-slides/`, `unit6/old-slides/` or `unit7/old-slides/`. Never open `unit7/slides-7-5.html` or the 7.5 branch.
- Fix the animation, never the gate. Never run "playwright install".
- Do not use send_later or send_message.
- Keep `/tmp/claude-0/s/240194922473/scratchpad/impl01/progress.md` current under a heading "Step 02", and the report draft too, so the work can resume after a usage stop.

## Report
Write `workshop/reports/02-final-7-6.md` with:
- each item and its numbers;
- the 7.6 md5 and the 20 reference md5s;
- the suite table per theme, with the zoom-matrix counts;
- `git status --short`;
- any deviation and open question.

Stop and report.
