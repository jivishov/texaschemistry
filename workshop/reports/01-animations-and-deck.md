# Report 01: The 5.3 animations and the 5.3 deck

Step: 01 · Lesson: 5.3 · Commit: uncommitted (in-session; the orchestrator commits)

Resumed step: a container restart stopped the first implementer agent mid-step; this agent resumed it from the orchestrator's work-in-progress snapshots (f04a662 and before), verified the inherited state, finished B2 to B11 and V1 to V6, and wrote this report. The orchestrator committed further snapshots while this agent worked (f0101b9, d44a232, d416739); the working tree described here is HEAD plus the final artifacts and this report.

## Done

**Inherited and verified (kept).** `tools/slides-kit/parts/lessons/5-3/`: `sims.html` (the six animations), `gen_scratch.py` → `scratch.html`, `scratch-check.js`, `gen_slides.py` → `slides.html`, `css.css`, `budget.json`, `chem.js`, `zoomchecks.js`; the 5.3 registry entry; B1 (the rejected deck at `unit5/old-slides/slides-5-3.html`, never opened; the README's last line reads "The active decks live in `unit5/` (`unit5/slides-5-1.html`, `unit5/slides-5-3.html`)."). The first agent's last complete suite try (try3, an older build) failed walk on an overflow at s23f5 (`#s23-fr` 14 px out of its container; the "max empty 30% at s12f8" was under the 33% gate, not the failure) and zoom on a slide 17 zoom cycle stuck at unit 2, slide 13 and 18 table rows re-flowed beyond the 60 px margins, and two explicit checks; its later edits (in the snapshot) had already fixed s23, s17, s13 and slide 10's units. A fresh build of the snapshot still failed walk (s12f8: two `<sup>` 11 px above their summary-table cells) and zoom (s18f10 to f13: the you-do rows re-flowed at x1.00 beyond the margins).

**Changed by this agent (all in `parts/lessons/5-3/` and the registry):**
- `css.css`: slide 12's word bank on one line beside the timer (`.s3 .qrow .bank span{font-size:34px;padding:10px 16px 4px}`), so the table rows keep the room their raised exponents need (walk fix); the warm-up and you-do rows stack question over answer in the runtime's re-flowed copy (`.zflow .tbl.wu tr, .zflow .tbl.yd tr {display:block}`, cells `display:block; max-width:18em`), so each row zooms to 2.2x inside the margins (zoom fix; slide 13's rows had passed at x1.09 to x1.44); the band check stem of slide 10 at 36 px (`.ptrow .checkrow .q`, was 40 px) so the plan's full stem fits the 236 px band.
- `gen_slides.py`: slide 10's check stem restored to the plan's wording, "A two-carat diamond is 0.400 g of carbon. About how many atoms does it hold?" (the inherited stem ended "About how many atoms?"). Restoring the plan's exact wording on slides 14 and 15 was tried and reverted (Deviations 2).
- `sims.html`: one comment in `sizeLine` corrected (every pin chip sits below the line); no code change. `gen_scratch.py`: one comment (the template list); `scratch.html` unchanged.
- `registry.json` (5.3 entry): `extras_cfg` pointed at the bench's crystal for the two bench runs and restored; `built` set to `true` as the last registry change, then `python3 tools/slides-kit/build.py 5 3`.

**A1 animations** (`sims.html`, marker `sims-53`; lesson data as constants from the lesson sheet, every printed number computed and every printed molar mass checked against its formula in code): `nickelChain` (bag, roll, rolls, nickels, middle), `convMap` (the 32 stages of plan section 4), `diamondStone` (scale, count, crystal live, four, cell, across), `calcKeys` (notation, small, key, type, neg, diamond, read, ask10, tenEE, paren, fix; screens from the stage's own evaluator and 10-digit formatter), `sizeLine` (line, right, divided, ask12, ask12/x, zones, clip/ask, clip, careful, timesM, moles46), `atomCount` (H2O/formula, H2O/molecules, H2O/H, H2O/all, CH4/H, NaCl/units, NaCl/ions, glu/formula, glu/C). 74 stages; `live` only on `diamondStone` `crystal`.

**B. The deck** `unit5/slides-5-3.html`, built by `build.py 5 3` only: 25 slides, 179 frames, ids `s01` to `s25`, hosts `s<NN>-sim`, `data-period` 1 on 1 to 12 and 2 on 13 to 25, ten checks on 6, 7, 8, 9, 10, 11, 14, 15, 16, 17; period 1 39.5 min, period 2 46.75 min.

| # | Title | Template | Frames | Min | Check | Animation instance: stages in order |
|---|---|---|---|---|---|---|
| 1 | Converting mass, moles and particles | `t-cover` | 1 | 0.5 |  |  |
| 2 | Count by the roll | `t-hook` | 7 | 2.5 |  | `s02-sim` nickelChain: bag, roll, rolls, nickels, middle |
| 3 | One carat | `t-launch` | 5 | 3.0 |  |  |
| 4 | Predict now | `t-routine pn` | 3 | 2.0 |  |  |
| 5 | Targets and words | `t-words` | 4 | 2.5 |  |  |
| 6 | From grams to particles | `t-concept cw` | 10 | 4.5 | yes | `s06-sim` convMap: map, C/given, C/f1, C/mol, C/f2, C/result, NH3/given, NH3/result |
| 7 | Let the units decide | `t-concept cw c46` | 9 | 4.5 | yes | `s07-sim` convMap: C/result, C/wrongM, C/wrongNA, C/combined, suc/given, suc/result |
| 8 | From particles to grams | `t-concept cw` | 9 | 4.0 | yes | `s08-sim` convMap: H2Ob/given, H2Ob/f1, H2Ob/mol, H2Ob/f2, H2Ob/result, Al/given, Al/result |
| 9 | The mass of one particle | `t-concept cw` | 8 | 3.5 | yes | `s09-sim` convMap: one/ask, one/H2O, one/Cu |
| 10 | The one-carat diamond | `t-concept wide` | 11 | 5.0 | yes | `s10-sim` diamondStone: scale, count, crystal, four, cell, across (check on count) |
| 11 | Scientific notation on a calculator | `t-concept cw` | 10 | 4.0 | yes | `s11-sim` calcKeys: notation, small, key, type, neg, diamond, read |
| 12 | One picture: grams, moles, particles | `t-summary s3` | 9 | 3.5 |  |  |
| 13 | Warm-up | `t-turn two` | 5 | 2.5 |  |  |
| 14 | Two entry errors | `t-concept cw` | 8 | 3.5 | yes | `s14-sim` calcKeys: type, tenEE, paren, fix, ask10, (answer) tenEE |
| 15 | Divide or multiply? | `t-concept` (58/42) | 7 | 3.5 | yes | `s15-sim` sizeLine: line, right, divided, ask12, ask12/x |
| 16 | Atoms in a sample of a compound | `t-concept cw` | 11 | 4.5 | yes | `s16-sim` atomCount: H2O/formula, H2O/molecules, H2O/H, H2O/all, CH4/H, NaCl/units, NaCl/ions, glu/formula, glu/C |
| 17 | Is the answer reasonable? | `t-concept` (58/42) | 11 | 4.5 | yes | `s17-sim` sizeLine: zones, clip/ask, clip, careful, timesM, moles46, (check) clip/ask, (answer) clip |
| 18 | Convert: I do, we do, you do | `t-example w52` | 14 | 6.25 |  | `s18-sim` convMap: map, CO2/given, CO2/mol, CO2/molec, CO2/O, CO2/check, Alf/given, Alf/f1, Alf/f2, Alf/result |
| 19 | Checkpoint routine | `t-routine` | 6 | 1.0 |  |  |
| 20 | Checkpoint 1 | `t-routine` | 6 | 4.5 |  |  |
| 21 | Checkpoint 2 | `t-routine` | 6 | 4.5 |  |  |
| 22 | Checkpoint 3 | `t-routine` | 6 | 4.5 |  |  |
| 23 | Predictions and exit ticket | `t-routine t-exit` | 8 | 5.5 |  |  |
| 24 | Rate your learning | `t-routine` | 4 | 1.5 |  |  |
| 25 | Next | `t-summary tnext` | 1 | 0.5 |  |  |

Every rule card, check stem, option list, reason and feedback line is the plan's wording except these (as built):
- Slide 14 check: stem "A student types 6.022 × 10 EE 23. Why is it ten times too large?" (plan: "Why is the answer ten times too large?"); option C "EE means "to the power of"" (plan adds ", so the answer is 6.022²³").
- Slide 15 check: options "divided by 6.022 × 10²³ instead of multiplying" / "should have multiplied by 12.011" / "nothing: atoms are tiny, so the count is small" (plan: A and B start with "they"); answer "12.0 g is about one mole: 6.02 × 10²³ atoms." (plan: "… about one mole: about 6.02 × 10²³ atoms.").
- Checkpoint 1 prompt "A student counts the atoms in 5.00 g of copper (63.546 g/mol): 5.00 × 63.546 × 6.022 × 10²³ = 1.91 × 10²⁶ atoms. Find and fix the error." (plan: "… (63.546 g/mol). They write … atoms. Find the error. Then fix it."); sample "The student multiplied by the molar mass instead of dividing. Grams do not cancel. 5.00 g ÷ 63.546 g/mol = 0.07868 mol. × 6.022 × 10²³ = 4.74 × 10²² Cu atoms." (plan: "The grams do not cancel." and "Then × …").
- Checkpoint 2 prompt "… They type 18.02 ÷ 6.022 × 10 ^ 23 = and get 2.992361342E23. What went wrong? Fix the keys." (plan: "They type 18.02 ÷ 6.022 × 10 ^ 23 =. The screen shows 2.992361342E23."); sample ends "The mass is 2.99 × 10⁻²³ g." (plan: "One molecule has a mass of 2.99 × 10⁻²³ g.").
- Checkpoint 3 sample ends "Two H atoms per molecule: 6.02 × 10²³ H atoms." (plan: "Each molecule has two H atoms, so 6.02 × 10²³ H atoms.").
All other ten rule cards ("Grams to particles: divide by the molar mass. Then multiply by 6.022 × 10²³." … "Check before you report. A visible sample: a huge count, a small number of moles."), the other check stems, options, reasons and all 30 feedback lines are verbatim.

**B9 registry entry** (5.3): unit 5, lesson 3, `built: true`, file `unit5/slides-5-3.html`, the brief's title and description, periods `[[1, 12], [13, 25]]`, checks 10, markers `["01-head-53", "02-runtime", "02b-shared", "sims-53", "slides-53"]`, css `css-53`, `keys_cfg {"cr": "s06", "sim": "s06-sim", "card": "s06-c2", "tm": "s13", "ex": "s03", "hk": "s02", "notes": ["s10", 3]}`, `extras_cfg {"hash": "#10.3", "canvas": "#s10-sim canvas", "block": "s10-p4", "slides": 25}`, budget, chem, zoom_checks under `parts/lessons/5-3/`, blueprint `{"section": "l53", "next": "l54", "form": "unit5", "teks_rows": {"C.8(A)": ["5.3.1"], "C.8(B)": ["5.3.1", "5.3.2", "5.3.3"]}}`, matrix 5.3.1 to 5.3.3, no `overlap_baseline`, 26 `mentions` (xcheck finds all 26 and every one names the right slide), `extra_audits []`, `extra_slides null`.

**xcheck dry run** (`workshop/artifacts/01/logs/xcheck-dry.log`), the blueprint as it is: deck line "Deck: 21 slides. Checkpoints 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21."; objective cells 5.3.1 "5 to 8", 5.3.2 "9 to 11", 5.3.3 "12 to 14"; matrix C.8(A) picks the row "C.8(A) molar mass and grams" (objectives cell "§5.2.1 to §5.2.3, §5.3.1", its "Deck 5.3, slides 5 to 8" part; the other C.8(A) row names only Deck 5.1), C.8(B) the row "C.8(B)" (objectives cell "§5.1.3, §5.1.4, §5.3.1 to §5.3.3", its "Deck 5.3, slides 5 to 14" part); "every item found". With a scratch copy of the blueprint carrying step 02's numbers (`xcheck-dry-comma.log`: deck line "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.", cells "6 to 10, 18", "11, 14, 15", "16 to 18", matrix parts "Deck 5.3, slides 6 to 10, 18" and "Deck 5.3, slides 6 to 11, 14 to 18"): the parser reads every one, comma parts included, picks the "Deck 5.3" part beside "Deck 5.2" and "Deck 5.1" parts, and the two unions are equal. No xcheck change is needed for step 02.

## Verification

**Step 0 / V5 kit check**: `build.py --all` before the step and again at the end: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98, unchanged; at the end it also builds 5.3 (50387fca930af97386f2905915ad3b36, unchanged).

**Bench (A4)**: scratch deck `build.py 5 3 --scratch` (199,866 B, md5 78c84fb606849555e7f00a2ebad3e8c8, 74 scratch slides); `suite.py --deck … --only walk,back,fonts,layout,render3d,extras,zoom --theme light`: **7 of 7 PASS** (walk 74 states; back 74/74; fonts PASS; render3d PASS; extras PASS on the bench crystal; zoom 591 zoomed states, min fill 63%; layout 0 intersections, 3,329 boxes, 74 of 74 canvases instrumented, 1 live frame at two moments). `scratch-check.js`: **PASS 478 of 478**. Sheets: `workshop/artifacts/01/bench/bench-light-1.jpg` to `-4.jpg` (one tile per stage, 246 to 368 KB); logs and JSON under `bench/logs/` and `bench/json/`.

| Animation | Stages | Deck slides | Light theme (bench audits) | Reduced motion | scratch-check |
|---|---|---|---|---|---|
| nickelChain | 5 | 2 | PASS | end states | 30 |
| convMap | 32 | 6, 7, 8, 9, 18 | PASS | end states | 191 |
| diamondStone | 6 (crystal live) | 10 | PASS | fixed three-quarter view (extras, scratch-check); turns with motion on | 39 |
| calcKeys | 11 | 11, 14 | PASS | all pressed caps lit at once | 78 |
| sizeLine | 11 | 15, 17 | PASS | end states | 77 |
| atomCount | 9 | 16 | PASS | end states | 61 |
(plus 2 whole-bench assertions: 74 stages covered, no console errors)

**V1 suite** (`suite.py 5 3 --theme light --out <scratchpad>/kit-out-53`, matrix off, 859 s): **16 of 17 PASS**, xcheck fails on the blueprint's old 5.3 numbers only.

| Audit | Verdict | Verdict line |
|---|---|---|
| walk | PASS | walk light: 179 states, max empty 21% (s10f7), PASS |
| back | PASS | back: 179 forward, 179 back, PASS |
| fonts | PASS | fonts: PASS |
| keys | PASS | keys: PASS 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | print: PASS stage hidden=true, 25 slides, 179 frame lines, 13 PDF page(s) |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem53 (deck): PASS 264 checks |
| timing | PASS | timing: period 1 39.5 min, period 2 46.75 min, PASS |
| supgap | PASS | supgap: 141 symbol+charge pairs checked, PASS |
| zoom | PASS | zoom light: 1275 zoomed states over 179 frames (re-flow 401, transform 874), …; min fill 63%; Back tests 25; PASS (2 generic + 21 lesson checks) |
| click | PASS | click: 10 graded checks, 3 Predict-now questions, 51 assertions, PASS |
| layout | PASS | layout light: 179 frames, 26 visible option lists (row 8, stacked 18), max empty 21% (s10f7), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (6625 boxes (2351 DOM boxes, 2032 canvas labels, 2242 canvas shapes), 107 covered canvas labels, 27 spheres scenes …, 12 of 12 canvas animations instrumented), live: 1 frames at two moments, PASS |
| xcheck | FAIL | xcheck: 55 of 70 pass, 15 FAIL |
| contact | PASS | contact sheets light: contact-light-1.png (99 shots), contact-light-2.png (80 shots) |
| zoomsheet | PASS | zoom sheet light: zoomsheet-light-1.png (95 shots) |

**xcheck's 15 failing lines**, each reading the blueprint's old 5.3 numbers (step 02 updates them): (1) "Deck: 21 slides": deck has 25; (2) "Checkpoints 15 to 18" (slides 15 to 18 are not the routine and checkpoints); (3) "predictions revisited 19, CER exit ticket 20"; (4) "self-rating 21"; (5) the 5.3.1 cell "5 to 8": slide 5 does not carry 5.3.1; (6, 7) the 5.3.2 cell "9 to 11": slides 9 and 10 do not carry 5.3.2; (8 to 10) the 5.3.3 cell "12 to 14": slides 12, 13, 14 do not carry 5.3.3; (11) the C.8(A) part "Deck 5.3, slides 5 to 8": slide 5; (12) the C.8(B) part "Deck 5.3, slides 5 to 14": slide 5; (13 to 15) the rate slide's three review lines ("6 to 10 and 18", "11, 14 and 15", "16 to 18") against the old cells. Every other line passes: the deck line is found, checks 10 and both periods against the registry, the three objective rows and both matrix rows are found (the right row per code), slides 6 to 8 and 11 carry their objectives, the C.8(B) slides 6 to 14 and the old unions, all 26 "slide N" mentions with their targets, every listed mention found, 24 footer cues "slide N: title". Log: `workshop/artifacts/01/logs/xcheck.log`.

**V2 chem.js** 264 of 264 (meta() of every placed instance at the deck's own stages, label and shape floors per placed stage, molar masses against formulas, every conversion with middle value and result, wrong values flagged, the calculator screens against an independent evaluator, the diamond's proportions and profile, the size line's pins and bands, check stages without answers, answer stages, results naming their particle, ions only on the NaCl stages, warm-up, you-do, summary keys row, review lines, slide 23, cognates against the lesson sheet and the reading's glossary, legend, caption, check slides, periods and checks against the registry, the color tokens in both themes, no console errors). **V3 zoomchecks.js** 21 of 21 (list in `logs/zoom-light.log`). **V6** readability PASS (every `.reg` block FK 8 or less, no sentence over 14 words, at most 35 prose words per frame: slides 4, 14, 15, 20, 21 reach 35); layout PASS (no 2 + 1, nothing clipped or ellipsized, emptiness at most 21%, 0 overlaps DOM and canvas); grep of the built deck: 0 "…" in the slides part, the sims part and the student-facing text.

**V4 artifacts** (`workshop/artifacts/01/`, 6.4 MB, no PNG, no per-press folder): `bench/` (4 JPEG sheets, `logs/`, `json/`); `sheets/` contact sheets `contact-light-1-1.jpg` to `contact-light-2-2.jpg` (557 to 709 KB), zoom sheets `zoomsheet-light-1-1.jpg`, `-1-2.jpg` (538, 557 KB), the run-sheet `runsheet-5-3.pdf` (13 pages, period totals); `logs/` every audit log of the final run, `suite-light-final.txt`, `overlap-light.txt`, `timing-table.md`, `readability-table.md`, `xcheck.log`, `xcheck-dry.log`, `xcheck-dry-comma.log`; `json/` every audit's JSON of the final run.

## Repo state
- `unit5/slides-5-3.html`: 268,876 bytes, 2,462 lines, md5 50387fca930af97386f2905915ad3b36 (built by `build.py 5 3`; `build.py --all` reproduces it).
- Reference decks unchanged: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98.
- Since the brief's commit 236ac59 the step changes only `tools/slides-kit/parts/lessons/5-3/**`, `tools/slides-kit/registry.json` (the 5.3 entry), `unit5/slides-5-3.html`, `unit5/old-slides/slides-5-3.html` and `README.md` (last line), `workshop/artifacts/01/**` and this report.
- `git status --short` (over HEAD d416739, which already holds the parts, the registry and the deck): only the final run's artifacts and this report are new: `?? workshop/artifacts/01/json/`, `?? workshop/artifacts/01/logs/` (the final run's logs and tables beside the committed dry-run logs), `?? workshop/artifacts/01/sheets/`, `?? workshop/reports/01-animations-and-deck.md`.

## Deviations
1. **Column splits.** Slides 15 and 17 on `t-concept` (58/42) instead of the plan's `t-concept cw`: tried at 52/48 in this step, the size line's `timesM` label "fails check 2: 0.200 g is under one molar mass" wraps to a second line below the canvas edge (a measured overlap with the panel) and the pin chips crowd; RULES 3 allows 58/42 when the animation needs width. Slide 7 on `t-concept cw c46` (46/54) so each setup option keeps its stacked fractions on one line at 36 px; slide 18 on `t-example w52` (52/48, not 40/60) so the three-station map keeps the width it has on slides 6 to 9; during the you-do the map steps aside and the table takes the full width.
2. **Check wording (B3 "exactly") against the 35-word budget (V6).** The plan's exact stem and option C on slide 14 give 40 prose words on the answer frame, the plan's options and reason on slide 15 give 38 (measured in this step; readability FAIL); the tightened forms quoted above give 35 each. The same budget explains the checkpoint tightenings (frame 5 shows prompt and sample: 35, 35 and 34 words). Slide 10's stem is the plan's (31 words).
3. **Minutes.** Slide 18 is 6.25 min (plan 5.5): 13 reveals at 0.25 plus the 3-minute timer, honest per RULES 9; slide 16 is 4.5 (plan 4.75: 11 frames, the prediction at 0.5, eight reveals at 0.25, a rule card and a check at 1). Period 2 is 46.75 min (plan 46.25), within 47.
4. **Crystal sphere size.** In `crystal`, `cell` and `across` the carbon spheres use the full Cordero radius 76 pm, as 5.1's `siliconSphere` draws its crystal; the brief asks for 5.1's ball-and-stick factor (0.6 × 76 pm), which draws the 2 × 2 × 2 block's spheres about 37 px across, under the 60 px shape floor, and the block cannot be drawn larger above the wide slide's 236 px band. The `four` close-up uses the factor 0.6. `meta()` reports which radius each stage uses.
5. **Size-line chips.** All pin chips sit in one row below the line, each with a leader to its dot (the plan: "chips in rows above and below"), because the decade labels and the stage's sample hold the room above the line; at most three pins per stage and no two chips meeting are asserted (meta, layout).
6. **Re-flowed table rows.** `css-53` styles the runtime's re-flow overlay (`.zflow`) for the warm-up and you-do tables (question over answer), so a row zooms to 2.2x inside the 60 px margins; without it the you-do rows re-flow at x1.00 past the margins (zoom FAIL). No shared part changed.
7. **Slide 10's band check stem at 36 px** (40 px elsewhere), so the plan's full stem fits the 236 px band (at 40 px it overflowed the band by 20 px).
8. **Bench extras.** The registry's `extras_cfg` describes slide 10 of the deck, which the 74-slide bench does not have; for the two bench runs it pointed at the bench's crystal (`#40.0`, `#x40-sim canvas`, `x41-lab`, 74 slides), as 5.1's bench did, and was set back before `built: true` and the deck build. The final registry holds the brief's values.

## Open questions
1. Slide 12's summary table: the runtime zooms a `.g3` table by column only, so its rows are not zoom units (V3 asks for each column and row); columns are checked (3). A row unit needs a runtime change.
2. The `.zflow` rule in `css-53` depends on the runtime's overlay class name; a shared re-flow option for table rows that cannot fit side by side would replace it (a shared change, so not made here).
3. B3's "exactly as plan section 5 prints them" and V6's 35-word budget conflict on slides 14 and 15 (Deviation 2): keep the tightened forms, or cut elsewhere on those answer frames?
4. The crystal's sphere radius (Deviation 4) and the 58/42 split of slides 15 and 17 (Deviation 1) against the brief and the plan: accept, or ask for another layout?
5. Cosmetic, not audited: a raised exponent inside an inline chip (slide 12's bank chip "6.022 × 10²³", checkpoint banks) touches the chip's top border; the footer section label wraps to two lines on slide 13 and on slide 15's last frame when the cue is long (as 5.1's warm-up does).
