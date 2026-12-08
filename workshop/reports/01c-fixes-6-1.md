# Report 01c: Fixes to deck 6.1 (no moles, curved regroups, presses, slide 12, the named floor)

Step: 01c · Lesson: 6.1 · Commit: none (in-session run: no git state changes; working tree on `claude/intelligent-hypatia-vu8agw`)

Summary:
- All six items are built.
- chem passes (306 checks), and scratch-check passes (567 assertions), with no failure left by design.
- Two suite gates now fail because of wording the brief prescribes. Neither can pass without a change to a shared audit or to that wording, so both are left to the orchestrator (open questions 1 and 2):
  - **readability**: the new rule card on slide 8 grades 9.05 (limit 8).
  - **xcheck**: there are 18 failing rows. The 18th is the new "slide 9" mention in slide 11's notes, which has no entry in the audit's `MENTIONS` table.
- The seven other decks keep their md5s.

## Done

Files changed:
- in `tools/slides-kit/parts/lessons/6-1/`:
  - `gen_slides.py`, which also wrote `slides.html`;
  - `sims.html`;
  - `css.css`;
  - `gen_scratch.py`, which also wrote `scratch.html`;
  - `facts.js`;
  - `chem.js`;
  - `scratch-check.js`;
  - `zoomchecks.js`;
- `unit6/slides-6-1.html`, written by `build.py 6 1`.

`registry.json` is unchanged: no id it names changed, and `count/moles` is a stage, not a registry id.

### 1. No moles or molar mass: done
Every text in the brief is built word for word, with one exception: the slide 11 note (deviation 1). The full old → new list is in `artifacts/01c/text-record.txt`: 58 changes on slides 1, 5, 8, 9, 11, 12, 13, 21 and 22.
- **Cover note.** "Every molar mass and sum is computed from the formula with these masses." is removed. The sources line stays.
- **Slide 5.**
  - The coefficient card reads "the number in front of a formula: how many particles".
  - The legend has five entries: "grams (mass)", "particles (number)", "+ cation", "− anion", "atom (CPK color = element)".
  - The slide note and the notes of frames 2 and 5 are as the brief gives them.
- **Slide 8.**
  - Stage `count/moles` is renamed `count/molecules`. It draws the water equation and the `--e` line "2 H₂ molecules + 1 O₂ molecule → 2 H₂O molecules", with no mole line. Its zoom units are "the equation" and "in molecules".
  - The equation stays at 52 px (`EQPX_MOL=52`). The walk measures frame 4 as 8.3% empty, well under a third, so the 56 px allowance is not used.
  - The frame 4 band line, band label and note, the rule card, the frame 5 note, the slide note and the aria label are as given.
- **Slide 9.** The slide note's parenthesis now reads "(Lesson 6.4 shows how)".
- **Slide 11.**
  - `vinegar/mass` (frame 7) has no 3D. It draws:
    - the baking soda equation at 44 px;
    - the tally under "Atoms (left | right)", Na 1 | 1, H 5 | 5, C 3 | 3, O 5 | 5, each with `--ok` "=", drawn by the scenes' tally painter;
    - "Balance reading, sealed jar" (`--warm`), with the chips "before 171.20 g" and "after 171.20 g";
    - the "simulated readings" badge, drawn as `balanceCups` draws it.

    Its zoom units are "the equation", "the tally" and "the readings".
  - Frame 7's band line, band label and note are as given.
  - **The check**: stem, options A / B / C, answer line, three feedback lines, still answered C. The options are stacked: one row of three would need about 3 × 330 px, and the side column is about 690 px. Layout now counts 22 stacked lists and 6 in one row, none 2 + 1.
  - `water/massgiven` draws:
    - the equation at 44 px;
    - "Total mass" (`--warm`);
    - "Reactants" with the chip "36.04 g", and "Product" with the chip "? g".

    It has no 3D and no tally.
  - `water/mass` draws the same, with the product chip "36.04 g" and the tally H 4 | 4 =, O 2 | 2 =.
  - The notes of frames 9 and 10 (with `ans_note`), the slide note and the aria label are as given, except deviation 1.
- **Slide 12.**
  - `pair/oxygen` draws each label line with its count chip only: "4 H, 2 O" and "2 H, 2 O". There is no g/mol chip.
  - Frame 2's note, the slide note and the aria label ("their atom counts") are as given.
- **Slide 13.** The Evidence row's Equation cell reads "The tally: H 4 | 4, O 2 | 2.", and frame 5's note ends with the tally.
- **Slide 21.** The sentence frames, word bank, self-check, sample and compare note are as given.
- **Slide 22.** The compare note reads "(H₂O₂, hydrogen peroxide)".
- **Search for anything else.** A grep of the built deck finds none of the terms outside these places. The only hits left:
  - "molécula" (Spanish, slide 5's "diatomic molecule" card), which is not one of the terms;
  - `chem.js`'s own regex, which is not in the deck.

  No numbers from the forbidden list remain in the built file.
- **Code removed.** Only code that fed the removed drawings: `AMS`, `AMI`, `molarI`, `M2`, `qsum`, `massSums`, `MS`, the mole line, the g/mol chips, and the CSS classes `.i-mol` and `.chip.mol`. Frame counts and minutes are unchanged: timing reads 44.5 and 45.0 min.
- **Assertions, in `chem.js`.**
  - None of the terms appears in the visible text, feedback, canvas texts and zoom units of every frame, aria labels, titles, data labels, notes or run-sheet. The regex is `/(?<!\p{L})(?:mol|moles?)(?!\p{L})|molar|g\/mol|avogadro|6\.022/iu`.
  - None of the numbers 84.01, 60.05, 82.03, 44.01, 18.02, 34.01, 34.02, 2.02, 32.00, 144.06, 100.04 and 126.04 appears anywhere in the file. The list also holds 100.05, the value `facts.js` recomputes; see deviation 3.
  - 36.04 appears only on slide 11's check frames 9 and 10 and their notes.
  - The legend has exactly the five entries.
  - Every assertion that checked the removed content changes with it:
    - the coefficient cognate, the check table and the right letters;
    - the summary cell and checkpoint 1;
    - the STAGES rows `count/molecules`, `vinegar/mass`, `water/massgiven`, `water/mass` and `pair/oxygen`;
    - the zoom checks of slides 8 and 11;
    - the chain list, now 9 distinct chains (`CHAINS_MIN=9`; 01b had 10 or more).
- **`facts.js`.** It recomputes the jar's readings (171.20 → 171.20, change 0.00). `S8_TOTAL()` computes 2 × H₂ + O₂ and 2 × H₂O from the course's masses and throws unless both are 36.04. `NO_NUMBERS` recomputes every listed molar mass and sum.

### 2. Curved regroup paths: done
- **Method** (`sims.html`, block "regrouping"):
  - The atoms joined by bonds that survive a segment move as one rigid group.
  - The group's pivot runs key to key on a cubic, lerp(a, b, u) + 3u(1 − u)²·o₁ + 3u²(1 − u)·o₂.
  - The other atoms of the group keep their distance to the pivot and turn about it evenly: the group's best-fit turn plus their own share.
  - Depth runs straight, and screen positions go back to 3D before `D.spheres`.
- **The offsets.** I searched for the offsets (`SCN.*.bends`) offline, with no growth of the scene's box. They are stored by segment and pivot. A path that keeps the rule straight has no entry.
- **Durations.** Each segment's duration comes from its fastest atom's peak speed along the curve: 1.0 s or more, 380 px/s design target, rounded up to 50 ms. The keys, scene boxes and placements are identical to 01b.
- **Assertions.** The overlap rule is asserted at every 16 ms sample in `scratch-check.js` (bench) and `chem.js` (deck), next to 01b's rules: peak, key speeds, durations and rests.

Bench, `artifacts/01c/bench/scratch-check-61.json`; before = 01b bench, `artifacts/01c/motion/overlap-pairs-01b-vs-01c.json`:

| Scene | Segment | Longest path (px, as drawn) | Duration | Peak px/s | Pairs that broke the rule before (worst overlap px) | Worst excess after (px) |
|---|---|---|---|---|---|---|
| water | start → break | 15.3 (2.1 O) | 1000 ms | 24.1 | none | 0 |
| water | break → move | 563.6 (1.1 H), curved: all 6 atoms bent | 2850 ms (01b 2300) | 378.6 | 0.0 H / 0.1 H 57.5; 1.0 H / 1.1 H 57.5; 1.1 H / 2.0 O 48.2; 0.0 H / 2.0 O 26.9; 1.1 H / 2.1 O 26.6; 1.0 H / 2.1 O 18.2; 0.1 H / 2.0 O 18.1 | −8.5 |
| water | move → form | 14.7 (0.1 H) | 1000 ms | 23.2 | none | 0 |
| vinegar | start → break | 36.6 (0.7 H) | 1000 ms | 57.4 | none | 0 |
| vinegar | break → move | 515.5 (0.7 H), curved: 4 groups bent, CO₂ part turns −122.5°, OH turns 86.3° | 2350 ms (01b 2000) | 372.4 | 1.0 C / 1.2 O 105.3 (keys 23.7); 0.0 O / 0.7 H 75.5; 1.0 C / 1.1 O 55.7 (keys 23.7); 1.3 O / 1.4 H 25.7 (keys 1.7); 1.1 O / 1.2 O 24.0; 0.7 H / 1.3 O 19.4; 1.2 O / 1.3 O 11.7; 1.0 C / 1.3 O 2.8 | 0 |
| vinegar | move → form | 19.3 (0.7 H) | 1000 ms | 30.3 | none | 0 |
| sodium | start → break | 19.3 (2.2 H) | 1000 ms | 30.3 | none | 0 |
| sodium | break → move | 163.0 (3.1 H), straight, the two OH groups turn −52.6° and −127.4° as rigid groups | 1000 ms | 252.7 | 3.0 O / 3.1 H 52.9 (keys 1.7); 2.0 O / 2.1 H 11.1 (keys 1.7) | 0 |
| sodium | move → form | 3.3 (2.2 H) | 1000 ms | 5.2 | none | 0 |
| mgo | start → break | 15.3 (2.0 O) | 1000 ms | 24.1 | none | 0 |
| mgo | break → move | 296.3 (2.1 O), curved: all 4 atoms bent | 1400 ms (01b 1000) | 377.5 | 2.0 O / 2.1 O 117.0 | −7.99 |
| mgo | move → form | 7.5 (2.1 O) | 1000 ms | 11.9 | none (−0.95) | −0.95 |

- **The deck** (chem): the same segments measure the same values, within one frame of their schedule.
- **Slide 6's move:** `motion/strip-s06-move.jpg` has the moment at 814 ms, inside 657 to 986 ms. The H atoms pass around the O atoms, not through them.
- **Keys and rests.** Speeds at the keys are 5.3 px/s or less. The glides keep their rests (288 ms measured, 300 scheduled), and the badges still cross-fade.
- **Reduced motion and Back** go to the end state at once: walk, back and the reduced scratch-check rows pass.

### 3. A press during a regroup: done (lesson files only)
- **Approach: the preferred one.** The running segment goes on at its own pace, rests 0.3 s at its key, then the remaining segments run as scheduled.
- `regroup(DUR, keyOf)` in `sims.html` wraps the animation's `set` and `active`:
  - A press to a key of the same scene keeps the plan's start time T0 and the running segment. It appends a 300 ms rest and the segments from that key to the new stage's key.
  - A press during a rest starts no earlier than the rest's end.
  - The runtime's tween length is set to the plan's remaining time.
- **The drawn key** comes from the paint's own clock less T0 while the runtime's tween runs. The plan time therefore runs on unbroken through a press, even though the runtime restarts its tween at each `set`. Without this, the deck's presses showed a one-frame stall that the sampler read as a rest.
- **The deck's frame after the press** does not name the animation, so it re-sets the same stage at once. While a plan runs, that set is held. A microtask then checks `D.cur`: if the frame went back, Back applies the exact state at once.
- **Unchanged:** reduced motion, and a press to a stage that is not a key of the same scene (it fades).

Bench (`scratch-check.js`, `artifacts/01c/bench/scratch-check-61.json`). Each test asserts:
- no jump (a change with no time between paints) and no snap;
- every run 1.0 s or more, eased (20 px/s or less at each key);
- 400 px/s or less;
- rests of 0.3 s or more (two frames' tolerance);
- the overlap rule;
- the first run as long as its schedule;
- the plan's segments.

| Test | Runs (ms) | Rest (ms) | Peak px/s | Key speeds px/s | Jumps / snaps | Overlap excess | 01b bench (same test) |
|---|---|---|---|---|---|---|---|
| water break → move, press at 0.3 s to form | 2853, 1008 | 288 | 378.6 | 1.4/2.3, 0.1/0.7 | 0 / 0 | 0 | one 1300 ms run, peak 2961, overlap 56.1 |
| same, press at 0.7 s | 2853, 1008 | 288 | 378.6 | same | 0 / 0 | 0 | 1700 ms, peak 2529.9, overlap 57.2 |
| same, press at 1.5 s | 2853, 1008 | 288 | 378.6 | same | 0 / 0 | 0 | 2500 ms, peak 1131.7, overlap 57.7 |
| vinegar start → break, press at 0.5 s to move | 1013, 2368 | 272 | 372.4 | 0.5/0.1, 0/2.7 | 0 / 0 | 0 | runs 484, 2000, rest 16, peak 1095.5, overlap 81.6 |
| water break → move, double press (form at 0.3 s, then the next frame's instant set at 0.5 s) | 2853, 1008 | 288 | 378.6 | 1.4/2.3, 0.1/0.7 | 0 / 0 | 0 | one 500 ms run, peak 30554.7 (snap) |
| vinegar, two presses (move at 0.5 s, form at 1.2 s, during the catch-up), extra | 1013, 2368, 1008 | 272, 288 | 372.4 | all ≤ 2.7 | 0 / 0 | 0 | peak 3192.6, rests 16 |

The deck (`chem.js`, real `Deck.go` presses, 16 ms samples):

| Test | Runs (ms) | Rest | Peak | Jumps / snaps | Overlap |
|---|---|---|---|---|---|
| slide 6 f3, press at 0.7 s | 2864, 1024 | 272 | 378.6 | 0 / 0 | 0 |
| slide 6 f3, double press (f4 at 0.3 s, f5 at 0.5 s) | 2864, 1024 | 272 | 378.6 | 0 / 0 | 0 |
| slide 11 f2, press at 0.5 s | 1008, 2368 | 288 | 372.4 | 0 / 0 | 0 |

`motion/strip-s06-press.jpg` shows the press: eight evenly spaced moments over 4150 ms.

### 4. Slide 12 wording: done
- The aria label reads "…in 3D, each rocking gently; their atom counts; …".
- Frame 1's note ends "Each rocks gently: look at the shapes."
- chem asserts both, and asserts no "turning" in the label or notes.

### 5. The named floor: done
- `facts.js` has `FLOOR_EXC = [{scene:'vinegar', key:'start', atom:'0.7 H', disc:.78, ink:1, cite:'brief 01c item 5 (review 01b F1)'}]`.
- `floorOf` and `floorFails` apply it. `sceneCheck`, `scratch-check.js` and `chem.js` all read it from there.
- Every other sphere keeps 85% of its disc and 100% of its ink.
- **Measured:** vinegar start, atom 0.7 H shows **0.788** of its disc and ink 1. That is the same on the bench and on the deck (slide 11 frames 0 and 1), because item 2 did not move the keys.

### 6. Record: done
- **`artifacts/01c/text-record.txt`.** It lists every changed text, old (01b) → new (01c): visible, feedback, zoom labels, canvas, aria, titles, slide and frame notes, 58 changes. A re-dump of the final deck is identical.
- **Changed drawings:**
  - `count/molecules`: the equation and the molecule line only;
  - `vinegar/mass`: no 3D; the equation, the tally, the jar's readings and the badge;
  - `water/massgiven` and `water/mass`: no 3D; the equation and the "Total mass" chips, plus the tally on `water/mass`;
  - `pair/oxygen`: the count chips only.
- **Renamed stage:** `count/moles` → `count/molecules`, on the deck and the bench.
- **Regroup paths:** the paths of `water/move`, `vinegar/move` and `mgo/form` are curved, and their durations are 2850, 2350 and 1400 ms.

## Verification

**Bench.**
- `gen_scratch.py` was run, and `build.py 6 1 --scratch` built the bench: 69 stages, md5 `399ebe97e03312138b4ead98630b018d`.
- **scratch-check:** PASS, 567 assertions (01b: 562), 18 of them citing 01c.
- **Bench suite**, light: `suite.py 6 1 --deck … --theme light --only walk,back,fonts,render3d,zoom,layout`, the same set as 01b's bench.

| Audit | Result |
|---|---|
| walk light | PASS, 76 states, max empty 15% |
| back light | PASS, 76 forward, 76 back |
| fonts light | PASS |
| render3d | PASS |
| zoom light | PASS, 254 states over 76 frames, min fill 64%, Back tests 69 |
| layout light | PASS, 0 intersections, 0 clipped |
| verdict | 6 of 6 pass |

- **Bench sheet:** `bench/bench-sheet.jpg` shows:
  - `count/molecules`, `vinegar/mass`, `water/massgiven`, `water/mass` and `pair/oxygen`;
  - the water and vinegar start, break, move and form keys;
  - the sodium and mgo start and form keys.

**Deck.** `build.py 6 1` gives md5 `1382bc6d984f87c9d35723375a7495ca`, 326706 bytes. The full light suite (`suite.py 6 1 --theme light`, matrix off, 814 s):

| Audit | Result |
|---|---|
| walk light | PASS, 188 states, max empty 25% (s13f8) |
| back light | PASS, 188 forward, 188 back |
| fonts light | PASS |
| keys | PASS, 48 checks |
| readability | **FAIL**: `slide 8 s08-rule: register grade 9.1 > 8`. This is the brief's rule card "A coefficient counts particles, such as molecules. It multiplies each atom in its formula." (01b's card graded 7.8). Open question 1 |
| print | PASS, 26 slides, 188 frame lines, 15 PDF pages |
| render3d | PASS |
| extras | PASS |
| chem | **PASS, 306 checks** |
| timing | PASS, period 1 44.5 min, period 2 45 min |
| supgap | PASS, 186 pairs |
| zoom light | PASS, 774 states over 188 frames, min fill 62%, Back tests 25 |
| click | PASS, 11 graded checks, 3 Predict-now questions, 55 assertions |
| layout light | PASS, 0 intersections, 0 clipped, 28 option lists (22 stacked, 6 in one row), none 2 + 1 |
| xcheck | **FAIL, 64 of 82**: 01b's 17 rows unchanged, plus `6.1 s11 mentions slide 9 ("…The evidence is the sealed jar on slide 9") (no expected target listed)`. Open question 2 |
| contact, zoomsheet | PASS |
| verdict | 15 of 17 pass, 2 fail |

**Negative test.** I built 01b's deck from `git show HEAD:` (md5 `199baa7542e4704ce7e051f497189360`) and used 01b's bench (md5 `c170ff9eefef779d58478dd9d19db985`).
- **`chem.js` on the 01b deck: FAIL (25) of 306.** The failures:
  - **Item 1:** the terms, the numbers, the 36.04 locations (slide 21's text and note) and the legend. Also every rewritten row: the `count/molecules` placement, the STAGES rows of `vinegar/mass`, `water/massgiven`, `water/mass` and `pair/oxygen`, the check table, the letters and feedback, the summary, checkpoint 1, the checkpoint samples and the word cards.
  - **Item 4:** the slide 12 rock row.
  - **Item 2:** the overlap rule on slides 6, 11, 17 and 18.
  - **Item 3:** all three deck presses. Peaks were 2550.2, 407.3 and 1092.7 px/s, with runs of 694 and 486 ms and rests of 6 and 16 ms.
- **`scratch-check.js` on the 01b bench: FAIL (16) of 567.**
  - Item 1: the five drawing rows, and the bench-wide canvas term and number scan.
  - Item 2: the overlap rule on water/move (57.73), vinegar/move (81.69), sodium/form (51.27) and mgo/form (116.93).
  - Item 3: all six press tests (peaks 2961, 2529.9, 1131.7, 1095.5, 30554.7 and 3192.6 px/s).
- **New assertions that do not fail on their target, and why:**
  - **The item 5 floor row**, in chem and scratch-check. It passes on 01b because the fix is the named exception in `facts.js`, not a deck change. The 01b deck has the same 0.788.
  - **The jar and S8 facts row.** It recomputes 171.20 and 36.04 = 36.04 from the course's masses, which do not depend on the deck. On 01b the jar readings exist and both sides compute to 36.04.
  - **The chain row** passes because 01b's 15 distinct chains are at least `CHAINS_MIN=9`. Its molar-mass chains (for example "2 × 18.02 = 36.04 g") are caught by the numbers row instead.

**Other decks:** `build.py --all` (`artifacts/01c/build-all.txt`). 6.1 rebuilds to `1382bc6d…`, and the seven others keep their md5s.

**Sheets and logs, under `workshop/artifacts/01c/`.** Every JPEG is 800 KB or less (largest 760 KB); 8.8 MB in all.
- `deck/`:
  - `contact-light-1..4.jpg` (all 188 frames) and `zoomsheet-light-1..3.jpg`;
  - the suite's JSON and `logs/*.log`, plus `suite-61.txt`, `chem-61.txt`, `chem61-deck.json` and `xcheck-fail-rows.txt`.
- `bench/`:
  - `bench-sheet.jpg`;
  - the bench suite's JSON and `bench-suite.txt`;
  - `scratch-check.txt` and `scratch-check-61.json`, with the motion, press and floor tables.
- `frames/`, at 1600 × 900:
  - `frame-s05f4` (legend);
  - `s08f4` and `s08f5`;
  - `s11f7`, `s11f9`, `s11f10` and `s11f10-A-clicked`;
  - `s12f2`, `s13f8` (last) and `s21f5` (sample).
- `motion/`:
  - `strip-s06-move` (moment 814 ms), `strip-s11-move`, `strip-s17-glide`, `strip-s18-glide` and `strip-s06-press`, each 8 evenly spaced moments in one row;
  - `strips.json`;
  - `overlap-pairs-01b-vs-01c.json`.
- `negative/`: `chem-on-01b-deck.txt`, `scratch-check-on-01b-bench.txt` and its JSON.
- `text-record.txt` and `build-all.txt`.

## Repo state
- `unit6/slides-6-1.html`: md5 `1382bc6d984f87c9d35723375a7495ca`, 326706 bytes, 2964 lines.
- Other decks, unchanged:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
  - 5.5 `4c00c2f2362c353084281678d3145498`
- `git status --short`, plus this report:

```
 M tools/slides-kit/parts/lessons/6-1/chem.js
 M tools/slides-kit/parts/lessons/6-1/css.css
 M tools/slides-kit/parts/lessons/6-1/facts.js
 M tools/slides-kit/parts/lessons/6-1/gen_scratch.py
 M tools/slides-kit/parts/lessons/6-1/gen_slides.py
 M tools/slides-kit/parts/lessons/6-1/scratch-check.js
 M tools/slides-kit/parts/lessons/6-1/scratch.html
 M tools/slides-kit/parts/lessons/6-1/sims.html
 M tools/slides-kit/parts/lessons/6-1/slides.html
 M tools/slides-kit/parts/lessons/6-1/zoomchecks.js
 M unit6/slides-6-1.html
?? workshop/artifacts/01c/
?? workshop/reports/01c-fixes-6-1.md
```

No shared part, audit, `build.py`, `suite.py`, `registry.json`, reading or other deck changed.

## Deviations
1. **Slide 11's slide note.** The brief's sentence "The check is the item bank's s8, asked without molar masses." contains "molar", which item 1 forbids everywhere. It reads "The check is the item bank's s8, asked with the reactants' total mass only."
2. **The CSS classes** `.i-mol` and `.chip.mol` are removed with the drawings they styled.
3. **`NO_NUMBERS`** holds the brief's 100.04 and also 100.05, the value `facts.js` recomputes for the same sum.
4. **The bench double press** emulates the deck's second frame as an instant `set` of the same stage at 0.5 s, which is what `Deck.go` does for a frame that does not name the animation. The deck itself is also tested with real `Deck.go` presses in `chem.js`.
5. **Extra tests:**
   - two presses on vinegar during the catch-up, on the bench;
   - three press tests on the deck in `chem.js`.
6. **The 01b sampler in `facts.js`** now judges a snap on steps scaled to a 16 ms frame. A deck press paints at once, between two animation frames, so the next step was short rather than slow, and the step rule read it as a snap. On evenly spaced frames the rule is unchanged.
   - `tallyEq` now returns false rather than throwing when a meta has no tally. Without this, `chem.js` crashed on the 01b deck in the negative test.
7. **`CHAINS_MIN`** is 9, the count after the molar-mass sums left (01b asserted 10 or more).
8. **Item 2's method.** A rigid group bends on its pivot's cubic and turns about the pivot, rather than a quadratic Bézier for each atom. Groups stay rigid, and the rule holds with an 8 px or larger gap where straight paths crossed.

## Open questions
1. **Readability fails on the brief's slide 8 rule card.**
   - "A coefficient counts particles, such as molecules. It multiplies each atom in its formula." grades 9.05 in the audit's Flesch-Kincaid. The limit is 8; 01b's "…counts particles or moles. …" graded 7.8.
   - I kept the brief's words. Passing wordings, graded with the audit's own syllable counter:
     - "A coefficient counts particles, such as molecules. It multiplies each atom in its formula, so 2H₂O has 4 H." (7.59);
     - nothing I tried that adds no new content grades 8 or less. "…in the formula that comes after it." grades 8.24.
   - Alternatively, accept the register above 8 for this card.
2. **xcheck's 18th row.**
   - The brief's frame 7 note ("The evidence is the sealed jar on slide 9.") and slide note ("…the sealed jar on slide 9 stayed at 171.20 g.") add a "slide 9" mention to slide 11.
   - `audits/xcheck.js`'s `MENTIONS` table has no entry for it, so the row fails with "no expected target listed". The target, slide 9 "Where did the mass go?", is correct.
   - The fix is either:
     - a one-line shared-audit change: add `'s11:9': 'Where did the mass go?'` to `MENTIONS['6.1']`;
     - or drop "on slide 9" from both notes.

     I did neither: the first is an audit change, and the second departs from the brief's wording.
3. **Slide 8 frame 4.** It looks sparse: two lines in a full-width panel. The walk measures it at 8.3% empty, so the 56 px allowance does not apply, and I left the equation at 52 px.
