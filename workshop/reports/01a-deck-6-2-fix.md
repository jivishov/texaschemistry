# Report 01a: deck 6.2 fix round (check frames, wording, slide 17 beakers, slide 18 badges)

Step: 01a · Lesson: 6.2 · Commit: none. This is the working tree on `workshop/unit6-6-2`, base 959eaa0; the orchestrator commits.

## Done

All changes are in `tools/slides-kit/parts/lessons/6-2/`. `unit6/slides-6-2.html` was written by `build.py` only. `registry.json` was not changed.

### 1. Check frames of slides 10, 11 and 18 (F1)

**`sims.html`, the rxnTypes stages**

- `silver/eqs` and `silver/solid` are now equation stages: no scene, no CAP, no captions.
  - `silver/eqs` draws "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)" alone.
  - `silver/solid` draws the same line with "(s)" outlined (`--ink`, 3 px) and labeled "solid".
  - Both use the same layout, with a thin space after each state. On the first build the outline touched the "+" (the scratch-check's motion check found it); the thin space clears it.
- New stage `thermite/eqs` after `thermite/form`: "Fe₂O₃(s) + 2Al(s) → Al₂O₃(l) + 2Fe(l)" alone, drawn by the equation painter. There are now 81 stages.
- `co/subject` and `co/answer` keep the `methane/form` picture.
  - `co/answer` adds the label "plenty of oxygen" over the picture and "too little oxygen" over the CO column.
  - The column holds the CO model, "CO, carbon monoxide" and the chip "no color, no smell".
  - Under both pictures is the canvas badge "No class activity makes CO.", in `railWeld`'s style (tag2, unit "the status badge").
- `meta()`: the rx stages report the equation, the type and the tally. Scene, charge and motion are null.
- The CO frames use the l1 band (room 749 × 587). To fit, the labels sit 6 px over the pictures, and the chip's fit check uses its real x (12 px from the picture).

**`gen_slides.py`**

- `s10-rowl` and `s18-rowl` are removed, and slide 11's answer frame no longer shows `s11-co`. The check and answer frames of slides 10, 11 and 18 have no status badge. Slides 9, 15 and 16 keep theirs.
- The model caption (`.lbl`) is in `s11-rowl`, the l1 band where the fuels badge stood.
- The checks of slides 10, 11 and 18 are exactly as the brief: stems, options, answers, reasons and feedback.
- Stages:
  - Slide 10: the check frame shows `silver/eqs`; the answer frame shows `silver/solid`.
  - Slide 11: the check frame shows `co/subject`; the answer frame shows `co/answer`.
  - Slide 18: the check and answer frames show `thermite/eqs`. The check-frame note says "The reverse: iron taking oxygen from aluminum oxide." The answer-frame note says "The reverse, iron taking oxygen from aluminum oxide, does not happen: iron is below aluminum."

**Checks and facts**

- `chem.js`:
  - `mass(?:es)?` is added to the banned words for slides, notes, canvas texts and zoom units; the old "mass" check block is removed. The deck has 0 "mass".
  - The plan rows for slides 10, 11, 15 and 18, the check expectations, the stage map and the stage count of 81 are updated.
- `facts.js`: new `rxEq()` facts for the three equation stages. `co/answer` now checks the canvas badge.
- `gen_scratch.py`: ORDER adds `thermite/eqs`. The scratch has 83 slides, with rooms as on the deck (eqs stages: side; co: l1).
- `zoomchecks.js`:
  - Slide 10 frames 6 to 8 and slide 18 frames 6 and 7 must show "the equation" and no "3D view".
  - Slide 11 frames 8 and 9 must add "the status badge".
  - Slide 18's 3D view is now checked on frames 4 and 5.

### 2. Other wording (F1)

Built exactly as the brief, except the slide 5 displacement meaning (deviation 1).

- Slide 11 rule: "Combustion: a fuel burns in O₂. With enough O₂, C, H and O fuels make CO₂ and H₂O."
- Slide 15 stem: "Balancing C₂H₅OH + O₂ → CO₂ + H₂O: which element goes last?"
- Slide 6 rule card, both copies: each pattern ends with a period.
- Rule cards:
  - Slide 8: "Decomposition: one reactant breaks apart. It makes two or more simpler products."
  - Slide 9: "Single replacement: one element takes another's place. The other one is set free."
  - Slide 10: "Double replacement: two compounds trade partners. Their positive ions swap."
- Slide 5: the six meanings as the brief.
- Slide 19:
  - Steps: "Name the type." "Never change formulas." "Other elements, then H, then O." "Single replacement? Check the series." "Smallest whole numbers. Count again."
  - I do: "Ethanol burns: combustion." "C: write 2CO₂." "H: write 3H₂O." "O: 4 + 3 = 7, so write 3O₂." "C 2, H 6, O 7 on each side."
  - The canvas step lines, we do and you do are unchanged.
- Slides 22 and 23: the prompt, the frames and the samples are as the brief. Slide 22's self-check lines ("the order C, H, O?", "why O goes last?", "the balanced equation?") already follow its three frames, so they are kept (the plan: "criteria and bank unchanged").
- Slide 24, second sample: as the brief.
- `chem.js` follows all of these: the plan rows, the frame-fill checks for slides 22 to 24, the glossary and the slide 19 checks.

### 3. Slide 17 beakers (F2)

- **Before:** `metalSwap` drew in the width left of a side column that never opens on slide 17.
- **Now:**
  - The drawing uses the whole room. The beakers sit 19% and 81% across.
  - Each beaker is 240 × 276 px (step 01: 190 × 230). The strip, the wire and the bubbles are 1.2 times larger.
  - The band room's height (572 px) allows no taller drawing.
  - The labels stay 36 px, and "Simulation only." stays on the canvas. The wire's leader now ends 2 px above the wire.
- **Measurement:** `tools/beakbox.js` boxes the canvas pixels that differ from the panel fill, inside the 16 px room margin of the 1472 px panel. The full output is in `artifacts/01a/beaker-box.txt`.

| frame | before (step 01 deck) | after (01a deck) |
|---|---|---|
| s17f0 zn/start | x 54 to 548, 34% | x 79 to 909, 56% (the badge sets the right edge) |
| s17f1, f2 zn/after | x 70 to 548, 32% | x 158 to 909, 51% |
| s17f3 cu/start | x 70 to 715, 44% | **x 158 to 1344, 81%** |
| s17f4 cu/after | x 70 to 659, 40% | **x 158 to 1313, 78%** |

The review's own measure on s17f3 was x 130 to 780; it used a different method.

### 4. Slide 18 badges (F3) and the badge-gap assertion

**How the rule is checked**

- `facts.js` `badgeGaps(scene, discs)` measures the gap from each painted badge disc to its own particle's spheres and to every other sphere, edge to edge.
- A badge passes when its own gap is at most one third of its gap to any other sphere.
- `badgeRuleFails` allows only the named `BADGE_EXC` entries, each at or under its recorded ratio.
- Two assertions use it:
  - `scratch-check.js`: 47 badges at 11 keys.
  - `chem.js`: 82 badges on 19 deck frames.
- Both also check that the number of badges drawn equals the number reported.

**What changed in `sims.html`**

- `badgesAt` is unchanged.
- The new `thirdPass` re-places each badge that misses the rule on 72 rays (5° steps). It keeps the same clearances and stays inside the step 01 scene box, so no sphere moves on screen.
- `BRAY` places the lower Fe³⁺ at `thermite/start` and `break` straight under its ion: (357, 391), ratio 0.18. In step 01 it sat at (385, 387), ratio 0.30.
- Halogen, silver and other thermite badges also moved (badges only).

**Result:** 42 of 47 badges pass. The five left are thermite badges whose passing place lies outside the scene box. Using it would shrink the scene and move every sphere on screen. They are named exceptions:

| key | badge | ratio | frames |
|---|---|---|---|
| thermite/start | top O²⁻ (4.0) | 0.61 | s18 f0, f1 |
| thermite/move | Al³⁺ (5.0) | 0.34 | s18 f2 |
| thermite/move | O²⁻ (4.0) | 0.37 | s18 f2 |
| thermite/form | Al³⁺ (5.0) | 0.43 | s18 f3 to f5 |
| thermite/form | O²⁻ (4.0) | 0.58 | s18 f3 to f5 |

**Negative test:** the new `scratch-check.js` run on the step 01 bench (`scratch62.html`).

- The badge assertion **FAILS**: 32 of 55 badges are over one third, and 27 of them are outside the named ceilings. Among those is the upper Fe³⁺ at `thermite/start` (0.39). See `artifacts/01a/scratch-check/negative-test-on-step01-bench.txt` and `badgegap-step01-bench.txt`.
- On step 01, the lower Fe³⁺ passed the rule (0.30); see deviation 3.
- Six more assertions fail on that build: the four changed stages, the motion count and the stage count, as expected for 80 stages and 82 slides.
- On the new bench, the same assertion **PASSES** (largest ratio met 0.33).

### 5. Bench

All checks ran on the scratch deck `scratch62a.html` (83 slides, 270870 bytes, md5 221862d2…, built from the final parts).

- **scratch-check:** PASS, 752 assertions.
- **Bench suite** (light), via `suite.py --only walk,back,fonts,render3d,layout,zoom`: 6 of 6 PASS.
  - Layout overlap 0, no baseline, 83 of 83 canvases instrumented.
  - Zoom: 263 states, min fill 63%.
- **extras:** PASS, run directly; see deviation 6.

### 6. Notes

- Notes follow the new wording.
- `SAFEN` lines unchanged.
- `TIMES` and `budget.json` unchanged.
- No "slide N" changed, so the registry is untouched.

## Verification

Deck suite: `suite.py 6 2 --theme light --out <scratch>/kit-out-62a`, matrix off, **16 of 17 PASS**.

| audit | verdict line |
|---|---|
| walk light | 194 states, max empty 15% (s3f6), PASS |
| back light | 194 forward, 194 back, PASS |
| fonts light | PASS |
| keys | PASS 48 checks |
| readability | **PASS** |
| print | PASS, 26 slides, 194 frame lines, 16 PDF pages |
| render3d | PASS |
| extras | PASS |
| chem | chem62 (deck): PASS 299 checks |
| timing | period 1 45.5 min, period 2 45.75 min, PASS |
| supgap | 186 pairs, PASS |
| zoom light | 784 zoomed states over 194 frames, min fill 61%, PASS |
| click | 11 graded checks, 3 Predict-now, 55 assertions, PASS |
| layout light | 194 frames, overlap 0 intersections, no baseline, 15 of 15 canvases, PASS |
| xcheck | 87 of 101, 14 FAIL: the same 14 lines as step 01 (diffed), all reading the blueprint's old 6.2 numbers |
| contact light | PASS |
| zoomsheet light | PASS |

**Readability of the changed frames** (words visible, limit 35):

| slide | frames | slide FK | max words |
|---|---|---|---|
| 10 | f6 25, f7 33 | 3.5 | 33 |
| 11 | f7 24, f8 33 | 4.7 | 33 |
| 18 | f6 25, f7 33 | 4.5 | 33 |
| 5 | f0 28 | 7.8 | 28 |
| 19 | f0 33, f5 31 | 1.9 | 33 |
| 22 | f5 34 | 1.5 | 34 |
| 23 | f5 33 | 4.7 | 33 |
| 24 | f0 33 | 6.1 | 33 |

- Rule-card grades: s08 6.4, s09 6.9, s10 7.6, s11 1.8, s06 5.5.
- Sample grades: s23 7.4, s24 7.9 and 7.4.
- No sentence is over 14 words.
- Every frame of slides 5, 6, 8 to 11, 15, 18, 19 and 22 to 24 is in `artifacts/01a/readability-frames.md`; the readability log is `readability.log`.

**Artifacts** in `workshop/artifacts/01a/`, JPEG only, no PNG, no per-press folders:

- `deck/`: the suite summary `suite-62a.txt`, `suite.json`, every audit's JSON and `logs/`, and `runsheet.pdf`.
- `bench/`: the bench suite, its JSON and logs, extras run directly with its command, and `bench-changed-stages.jpg`.
- `scratch-check/`: the 01a output and JSON, the negative test, and the step 01 badge list.
- `beaker-box.txt`.
- `sheets/`: `contact-s9-10-11.jpg` (770 KB), `contact-s17-18-19.jpg` (760 KB) and `contact-s22-23-24.jpg` (701 KB).
- `frames/`: s10f6, s10f7, s11f7, s11f8, s17f3, s18f0, s18f1, s18f6 and s18f7.

## Repo state

- `unit6/slides-6-2.html`: md5 **56cce258a3c590236fa1612792f4cca3**, 346950 bytes, 3085 lines.
- `build.py --all` left every deck unchanged (diffed). The eight reference decks match step 01:

| deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |

`git status --short` (before this report was written):

```
 M tools/slides-kit/parts/lessons/6-2/chem.js
 M tools/slides-kit/parts/lessons/6-2/facts.js
 M tools/slides-kit/parts/lessons/6-2/gen_scratch.py
 M tools/slides-kit/parts/lessons/6-2/gen_slides.py
 M tools/slides-kit/parts/lessons/6-2/scratch-check.js
 M tools/slides-kit/parts/lessons/6-2/scratch.html
 M tools/slides-kit/parts/lessons/6-2/sims.html
 M tools/slides-kit/parts/lessons/6-2/slides.html
 M tools/slides-kit/parts/lessons/6-2/zoomchecks.js
 M unit6/slides-6-2.html
?? workshop/artifacts/01a/
```

## Deviations

1. **Slide 5 frame 2, "displacement reaction".**
   - The plan's line is one sentence of 15 words for the audit, and the limit is 14.
   - Built as the nearest form, with every word kept: "Unit 3's word. A more reactive element takes the place of a less reactive one" (3 + 12 words).
   - Slide 5 FK is 7.8, and its frames have at most 28 words.
2. **Slide 18 f0 and f1: the lower Fe³⁺ "3+" is not beside its ion.**
   - With no particle move, nothing beside the lower Fe³⁺ (357, 283; r 62) clears the other spheres:
     - O²⁻ sits at its upper left and right, (289, 226) and (426, 220).
     - The Al atoms sit at its lower left and right, (194, 380) and (521, 366), r 57.
     - The upper Fe³⁺ is above it.
   - The best places beside it give ratios of 0.56 or more on the left and 0.83 or more on the right.
   - So the badge sits straight under its own ion, at ratio 0.18. It is still between the Al atoms and level with them, which F3 asked to avoid. See Open question 1.
3. **The negative test does not single out the lower Fe³⁺.**
   - On step 01 that badge meets the brief's rule: own gap 14.9 px against 49.3 px to Al, ratio 0.30.
   - The rule is measured edge to edge; measured from badge centers, no dense scene can meet it.
   - The test fails on step 01 for 27 other badges.
4. **`BADGE_EXC`: five thermite badges** are reported with their frames (the table in item 4) rather than moving particles.
5. **Badges moved on slides 9, 10 and 18** (halogen, silver and thermite keys) to meet the rule.
6. **Bench extras ran directly** with a bench `EXTRAS_CFG` (`{"hash":"#23.0","canvas":"#x23-sim canvas","block":"x23-side","slides":83}`), not through suite.py.
   - The registry's deck config names ids that the scratch deck lacks.
   - In step 01 the registry was swapped for this; in 01a it was not touched.
7. **The l1 band on slide 11 frames 7 to 9** shrinks the CO room to 587 px. Its labels sit 6 px over the pictures, instead of 12.
8. **Slide 17 frames 0 to 2 show one beaker,** so the ink spans 51 to 56% there. The 75% aim is met on frames 3 and 4.
9. **Slide 18 frames 6 and 7 keep the collapsed "✓ Rule" card** above the check, as in step 01 (the side column's rule card).
10. **md5sum covered decks outside the eight.** For the build `--all` comparison I hashed `unit*/slides-*.html` with a glob, which included 6.3 to 6.6 (and units 1 to 3 and 7). Their bytes were hashed only, not opened or read. All md5s are unchanged by the build.

## Open questions

1. **Slide 18's lower Fe³⁺ badge.** Its "3+" can only sit beside the ion if particles move. Options:
   - Lower the two Al atoms about 40 px at start, break and move, so a badge under the Fe clears the Al row.
   - Spread the Al atoms apart.
   - Accept the current place.
2. **Gap definition.** Should the badge rule stay edge to edge, or does the orchestrator want a different measure?
3. **The five thermite exceptions.** Accept them, let the thermite box grow (smaller spheres on slide 18), or allow particle moves?
4. **Time box.** This round ran well over the two hours, mostly because of a tool wait of about 1.5 hours.
