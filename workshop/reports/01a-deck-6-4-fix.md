# Report 01a: Deck 6.4 fix round (slide 8 counts, slide 10 one-line setup, EPA's bar, two notes, step 5)

Step: 01a · Lesson: 6.4 · Commit: none from me (in-session implementer; the orchestrator commits). The working tree sits on d3faa40.

## Done

Only the 6-4 lesson parts changed: `gen_slides.py` (and the `slides.html` it writes), `sims.html`, `chem.js`, `facts.js`, `zoomchecks.js`. Then `unit6/slides-6-4.html` was rebuilt with `python3 tools/slides-kit/build.py 6 4`. No shared part, audit, `build.py`, `suite.py`, registry, blueprint, reading or other deck changed. `css.css`, `budget.json`, `gen_scratch.py`, `scratch.html` and `scratch-check.js` are unchanged.

### F1. Slide 8, the octane card (`gen_slides.py`)
- `s08-c1` now has the tag "Methane and octane" and two blocks, each its own `<p>`:
  - "Methane: 3 molecules in, 3 out."
  - "Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out."
- The octane line has no-break spaces everywhere except the one after "in,". Measured on frame 6 (48 px, lone card): line 1 is "Octane: 2 + 25 = 27 mol in,", line 2 is "16 + 18 = 34 mol out.". No line starts with "=" or with a number from the sum before it (`frames/s8f6.jpg`).
- On frames 7 and 8 the card collapses to "✓ Methane and octane" (`frames/s8f7.jpg`, `s8f8.jpg`).
- The scene is unchanged: every atom, and no tally beside the side column.
- The card keeps `data-label="octane"`, so the footer cue on frame 5 still reads "Next ▶ octane". The walk's 175 cues match step 01's one for one.
- The frame 6 note now reads: "Both counts side by side. Methane: 3 molecules in, 3 out; its counts happen to match. Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out; the number of moles changed. Slide 4's Q2: no, the number of moles can change."
- In `chem.js`, the amounts line that quoted the old card is now two lines: the methane line, checked against `facts.js` `MCOUNT` (3 and 3), and the octane line. `zoomchecks.js` did not quote the card.

### F2. Slide 10, frame 7 (`gen_slides.py`)
- The caption band `s10-row` has a seventh caption, `s10-p6`, with the cue "dimensional analysis": "Factors in one line let units cancel. This is dimensional analysis, as in Unit 5."
  - A `<br>` sits between its two sentences. Without it, "5." fell alone onto the second line (measured on the first build). The words are unchanged.
- Frame 7 is now `hide s10-p5, show s10-p6`, with no stage key. The panel keeps the wide room and `g1/check`, so the setup stays on one line, as on frame 6 (`frames/s10f7.jpg`).
- `s10-c1` is removed. Frame 8 is now `hide s10-row, show s10-check + s10-side`, stage `g1/given`. The check stands beside the narrow room as before (`frames/s10f8.jpg`). Frame 9 is unchanged.
- The slide still has 10 frames, and the minutes are unchanged (`budget.json` and `TIMES` untouched). The frame 7 note is unchanged.
- Re-checked:
  - walk empty area: f6 9.3%, f7 9.4%, f8 1.4%;
  - zoom on f7: 17 units, minimum fill 0.625, the new caption 0.93;
  - cues: f6 "Next ▶ dimensional analysis" and f7 "Next ▶ check", as in step 01.
- `zoomchecks.js`: slide 10's caption frames are now 1 to 7.

### F3. Slide 17, `gallon` `o2` and `prod` (`sims.html`, `facts.js`, `zoomchecks.js`)
- `GS['o2']` and `GS['prod']` have no `epa` key. EPA's bar is gone from these stages in every room. The `dim` fact is removed.
- Without the bar, slide 17's wide (band) room would keep an empty EPA row: about 140 px of blank panel between the products and the axis. The wide non-launch rooms now lay out the EPA row only for slide 18's stages, the same rule the side room already used: `use = wide && launch ? {R,P,E} : (C.R ? {R,P} : {P,E})`.
  - In a wide room with no EPA row, the axis sits 22 px under the products row (ticks 16 px under the bars).
  - The launch room (slide 3) is unchanged in kind.
  - See the deviations.
- `facts.js` (the gallon row of `STAGES`, which both `chem.js` and `scratch-check.js` run):
  - it asserts that `meta().epa` equals the stage's expectation;
  - it asserts that EPA's bar is laid out exactly where expected;
  - its line now names "no EPA bar" on `o2` and `prod`.
- `zoomchecks.js` `GAL`: slide 17 frames 3 and 4 now expect no EPA unit.
- `chem.js` had no line listing EPA on these stages. The new check (F4) asserts "no EPA bar on o2 or prod".
- `scratch-check.js` had no list of its own: it runs the `facts.js` rows, which now carry the assertion. The file is unchanged.

### F4. `gallon`, EPA's bar against the axis (`sims.html`, `chem.js`, `facts.js`)
- The levers, in the brief's order:
  1. The gap under EPA's row before the axis, `EGAP`, goes from 10 to 22. The dashed bottom edge now ends 14.5 px above the tick tops in every room: 22 − 6 (tick top) − 1.5 (half the 3 px dash stroke).
  2. The launch room (slide 3, 474 px high) needed 12 px back. It takes them from the gaps between the rows: reactants to products 20 → 15, products zone to EPA 20 → 15. The band and side rooms had the height, and their row gaps are unchanged.
- No font, bar height or axis position changed. Every room still fits (`facts.fits`):
  - launch 474 of 474 px;
  - band 430 (slide 17) and 406 (slide 18) of 531 px;
  - side 454 to 588 of 655 px.
- `meta().facts.box` now reports the laid-out boxes:
  - `ticks` (top and bottom of the axis ticks);
  - `epa` (the bar with half its stroke);
  - `x3` (the bracket with its labels);
  - `fuel` (the reactants row).

EPA's bar, clearance from its bottom edge (dashes included) to the tops of the axis ticks:

| Room | Stage | Deck frames | Before (step 01) | After |
|---|---|---|---|---|
| wide, launch (1440 × 474) | epa | s3 f2 | 2.5 px | 14.5 px |
| wide, launch | x3 | s3 f3, f4 | 2.5 px | 14.5 px |
| wide, band (1440 × 531) | o2 (dim) | s17 f3 | 2.5 px | no bar (F3) |
| wide, band | prod (dim) | s17 f4 | 2.5 px | no bar (F3) |
| wide, band | s18/ask | s18 f0, f1 | 2.5 px | 14.5 px |
| wide, band | vsepa | s18 f2 | 2.5 px | 14.5 px |
| side (717 × 655) | vsepa | s18 f3, f4 (badge) | 2.5 px | 14.5 px |
| side | s18/ask, vsepa | s18 f5, f6 (no badge) | 2.5 px | 14.5 px |

- The bench gives the same figures in its own rooms:
  - launch: epa, x3;
  - band: o2, prod, vsepa, s18/ask;
  - side: vsepa, s18/ask (with and without the badge).
- Bench results: before, 2.5 px on every EPA stage, dim `o2` and `prod` included; after, 14.5 px, with no bar on `o2` and `prod` (`bench/epa-gap-bench-before.txt`, `-after.txt`).
- The x3 bracket (s3 f3, f4) is 21.5 px clear of the fuel bar and 21.5 px clear of EPA's bar. In step 01 it was 26.5 and 26.5.
- The "before" figures come from the step 01 geometry. The step 01 deck itself reports no boxes. Its 2.5 px agrees with review 01's pixel reading of 2 px.

**The new `chem.js` check (1b).** On every frame that shows a gallon host, it reads `meta().facts.box` and asserts five things:
- the boxes are there;
- EPA's bar is laid out on exactly `epa`, `x3`, `vsepa` and `s18/ask` (both `meta().epa` and the box), and never on `o2` or `prod`;
- the bar ends 12 px or more above the tick tops;
- the x3 bracket is 12 px or more clear of the fuel bar and of EPA's bar;
- at least 15 gallon frames, 10 of them with EPA.

`facts.js` adds the same 12 px assertion to the gallon row. It runs at every placed instance in `chem.js` and in every bench room in `scratch-check.js`.
- **On the 01a deck:** PASS. "s03 f2 epa full 14.5 px, s03 f3 x3 full 14.5 px, s03 f4 x3 full 14.5 px, s18 f0 s18/ask band 14.5 px, s18 f1 s18/ask band 14.5 px, s18 f2 vsepa band 14.5 px, s18 f3 vsepa side 14.5 px, s18 f4 vsepa side 14.5 px, s18 f5 s18/ask side 14.5 px, s18 f6 vsepa side 14.5 px; the x3 bracket … s03 f3 21.5 / 21.5 px, s03 f4 21.5 / 21.5 px; no EPA bar on o2 or prod (s17 f3 o2 band, s17 f4 prod band, s17 f5 prod side, s17 f7 prod side)".
- **Negative test A: the step 01 deck as committed (76e5abd3…).** chem64 FAIL (12).
  - Check 1b fails on every gallon frame with "no laid-out boxes in meta()". Its `meta()` has no boxes.
  - It also fails on "EPA's bar on o2" (s17 f3) and "on prod" (s17 f4, f5, f7).
  - The `facts.js` rows fail with "EPA bar laid out false" (s3 f2, f3; s18 f0, f2, f3, f5) and "EPA bar in meta true" (s17 f3, f4, f5).
  - The other two failures are the F1 and F6 text, which that deck does not carry.
- **Negative test B: the 01a deck with step 01's gallon geometry put back** (EGAP 10, launch gaps 20/20, the EPA row in every wide room, `epa: .35` on `o2` and `prod`). This variant measures the old bar. chem64 FAIL (10):
  - "s03 f2 epa full: EPA's bar 2.5 px above the ticks", likewise s03 f3, f4, s18 f0 to f6;
  - "s17 f3 o2 band: EPA's bar on o2; EPA's bar 2.5 px above the ticks", likewise s17 f4 prod;
  - the `facts.js` rows fail with "EPA bar 2.5 px above the ticks" at s3 f2, f3, s18 f0, f2, f3, f5;
  - every other check passes.
- All three runs: `logs/chem-epa-check.txt`. The full logs: `negative/chem-step01-deck.log` and `negative/chem-step01-geometry.log`.

### F5. Slide 17 notes (`gen_slides.py`)
- "The full cup of slide 2: the added grapes are the oxygen." now reads "The last scale of slide 2: the added grapes are the oxygen." (the slide's notes aside).
- "Recall the full cup of slide 2: the grapes added mass." now reads "Recall the last scale of slide 2: the grapes added mass." (frame 4).
- Grep of `gen_slides.py`: "full cup" now has 0 hits. "cup recipe" has 2 hits, both kept: the notes of slide 2 ("slide 6 maps the cup recipe to the coefficients") and slide 6 ("The cup recipe of slide 2 counted pieces the same way"). Both mean the recipe line of slide 2.
- The mentions are unchanged: both phrases still name slide 2, and xcheck's "every listed mention was found" passes.

### F6. Slide 19, step 5 (`gen_slides.py`, `chem.js`): built in its nearest form, see the deviations
- With the plan's "Check that only the wanted unit is left.", the readability audit failed: "slide 19: 39 words of prose visible at frame 0 (budget 35)". On frame 0 the steps card is the only prose, and steps 1 to 4 already hold 31 words.
- Step 5 now reads "Only wanted unit left?". These four words keep "only", "wanted unit" and "left", as in the reading's "Only g CO₂ is left after cancelling". Frame 0 now has 35 words, and readability passes.
- The frame 0 note keeps the plan's full sentence.
- On frame 0 step 5 takes one line (36 px). On frames 1 and 2 the card is compact ("✓ Steps"). Re-checked on s19 f0 to f2:
  - layout: 0 intersections, nothing clipped;
  - walk empty area: 1.4%;
  - B12 line heights: 64 block-frames, lowest 1.15;
  - zoom: the steps card is a unit on frames 0 to 2.
- `chem.js`'s steps line expects the new text.

### Item 7. Build, bench and suite
- `sims.html` changed, so the bench ran again on a fresh scratch build: `build.py 6 4 --scratch`, 278721 bytes, md5 aed5685ee2b2d125705bac46bfe9f647. `scratch.html` came out unchanged.
  - scratch-check 6.4: PASS, 645 assertions (`bench/scratch-check.log`).
  - Bench suite (walk, back, fonts, render3d, layout, zoom): 6 of 6 pass (`bench/suite-bench.txt`).
    - walk: 80 states.
    - back: 80 forward, 80 back.
    - layout: 0 intersections, 65 of 65 animations instrumented.
    - zoom: 613 states, minimum fill 63%. Step 01 had 615; the two dim-EPA units on the `o2` and `prod` bench slides are gone.
  - Bench sheets were regenerated: `bench/bench-light-1..4.jpg` (335 to 379 KB).
- `python3 tools/slides-kit/build.py 6 4`: 357620 bytes, 3223 lines, md5 d75599b64fad652bf426d1c8c450b51b.
- `python3 tools/slides-kit/build.py --all`: the ten other decks keep their md5s (table below).

## Verification

Run: `python3 tools/slides-kit/suite.py 6 4 --theme light --out <scratch>/kit-out-64a` (matrix off). Result: 16 of 17 audits pass; xcheck fails on the same 15 lines (`logs/suite-64a.txt`).

| Audit | Result |
|---|---|
| walk | PASS. 175 states, no overflow, max empty 29% (s13 f2). Every cue the same as step 01 (175 of 175) |
| back | PASS. 175 forward, 175 back |
| fonts | PASS. Text 34 px or more, canvas labels 36 px or more, 0 below the floor |
| keys | PASS. 48 checks |
| readability | PASS. Slide 19 max 35 prose words (f0), slide 8 35 (f10), slide 10 35 (f9) |
| print | PASS. 26 slides, 175 frame lines, 18 PDF pages |
| render3d | PASS. Depth order ok in both themes, min label 44 px |
| extras | PASS |
| chem (chem64) | PASS. 286 checks, new check 1b included (one placed instance fewer: slide 10's `g1/check` no longer stands in the side room) |
| timing | PASS. Period 1 45.75 min, period 2 44.25 min |
| supgap | PASS. 170 pairs |
| zoom | PASS. 1196 zoomed states over 175 frames (reflow 350, transform 846), min fill 63%, Back tests 25, the 17 lesson checks pass |
| click | PASS. 11 graded checks, 3 Predict-now questions, 56 assertions |
| layout | PASS. 175 frames, 28 option lists (21 stacked, 7 in a row, no 2 + 1), 0 clipped or ellipsized, max empty 21%. Overlap: 0 intersections on 0 frames, 6393 boxes, 17 of 17 canvas animations instrumented, live moments included |
| xcheck | FAIL as allowed. 106 of 121 pass. The same 15 lines as step 01 (diffed line for line): the blueprint's old 6.4 numbers |
| contact | PASS |
| zoomsheet | PASS |

B12 (`chem.js`): 64 block-frames, 36 blocks, lowest line-height 1.15.

Artifacts, under `workshop/artifacts/01a/` (JPEG only, no PNG, no per-press folders; frames 126 to 196 KB, sheets at most 636 KB):
- `logs/`:
  - every audit log;
  - `suite-64a.txt` and `overlap-light.txt`;
  - `chem-epa-check.txt` (the new check on three decks);
  - `epa-gap-deck-before.txt` and `-after.txt` (every gallon frame: room, height, clearance, x3).
- `json/`: every audit's JSON. `chem64-deck.json` has `epaGaps`.
- `negative/`: both negative chem runs (logs and suite lines).
- `frames/`: s8 f6 to f8, s10 f6 to f8, s17 f3 and f4, s3 f3, s18 f2 and f5, s19 f0 to f2 (the frames that show the steps card).
- `deck/`: `contact-light-1-a/b.jpg`, `contact-light-2-a/b.jpg`, `zoomsheet-light-1-a/b.jpg`, `zoomsheet-light-2.jpg`.
- `bench/`:
  - `scratch-check.log` and `scratch-check-64.json`;
  - `suite-bench.txt`, `logs/` and `json/`;
  - `bench-light-1..4.jpg`;
  - `epa-gap-bench-before.txt` and `-after.txt`.
- Scratch paths in the logs read `<scratch>`.

## Repo state

- `unit6/slides-6-4.html`, written by `build.py`: 357620 bytes, 3223 lines, md5 d75599b64fad652bf426d1c8c450b51b. Step 01's deck was 76e5abd3a66c91961c71eb6c8c7a4f5c.

The ten other registered decks, after `build.py --all`, unchanged:

| Deck | md5 |
|---|---|
| unit4/slides-4-1.html | ebd342f1ee0e11c47157141cf3b2a59b |
| unit4/slides-4-2.html | c3fa219a806963f9a66c3baf643153f4 |
| unit5/slides-5-1.html | f5bdd830591d8d23583af5409ad4dc98 |
| unit5/slides-5-2.html | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| unit5/slides-5-3.html | 44876806ce72dfde1cc9639f00d621d2 |
| unit5/slides-5-4.html | adb1eab7fade3e6f2f0b30fe42d89e43 |
| unit5/slides-5-5.html | 4c00c2f2362c353084281678d3145498 |
| unit6/slides-6-1.html | be282a45170bddce53d8933fc9af9d36 |
| unit6/slides-6-2.html | d6bab391e43f70dd5f4ff86cb0fa5896 |
| unit6/slides-6-3.html | 5a2509cce625d89cd171bbe7ccbf23be |

`git status --short`, before this report was written:
```
 M tools/slides-kit/parts/lessons/6-4/chem.js
 M tools/slides-kit/parts/lessons/6-4/facts.js
 M tools/slides-kit/parts/lessons/6-4/gen_slides.py
 M tools/slides-kit/parts/lessons/6-4/sims.html
 M tools/slides-kit/parts/lessons/6-4/slides.html
 M tools/slides-kit/parts/lessons/6-4/zoomchecks.js
 M unit6/slides-6-4.html
?? workshop/artifacts/01a/
```
This report adds `workshop/reports/01a-deck-6-4-fix.md`.

## Deviations

1. **F6, step 5 wording.**
   - The brief's "Check that only the wanted unit is left." puts 39 prose words on slide 19 frame 0. The readability gate allows 35: "slide 19: 39 words of prose visible at frame 0 (budget 35)".
   - Steps 1 to 4 already hold 31 words, and they stay as built.
   - The nearest form that keeps the gate is "Only wanted unit left?" (4 words; frame 0 at 35).
   - Step 01 cut this step to "Check the units." for the same reason (its deviation 10).
   - See open question 1.
2. **F3, slide 17's wide room.**
   - With EPA's bar gone from `o2` and `prod`, slide 17's band room drew no EPA on any stage. Its reserved EPA row left about 140 px of blank panel above the axis on s17 f0 to f4.
   - A wide room outside the launch room now lays out the EPA row only for stages without reactants (slide 18's). This is the rule the side room already followed.
   - On slide 17's wide frames the rows and axis move up and centre (content 430 of 531 px). Bars, scale (kx), labels and stages are unchanged.
   - Slide 18 and the launch room keep their EPA row.
3. **F4, the launch room.**
   - The 12 px cost 12 px of height that slide 3's 474 px room did not have. They come from the first lever, the gaps between the rows (20 → 15 twice).
   - The x3 bracket's clearance from the fuel bar and from EPA's bar goes from 26.5 to 21.5 px each. It is still asserted at 12 px or more.
   - I set the bar 14.5 px clear, not 12.5, so a pixel reading of the antialiased dashes still shows 12 or more.
4. **F2, the caption's line break.** A `<br>` splits `s10-p6` between its two sentences. Without it, "5." of "Unit 5." wrapped alone onto the second line. No word changed.
5. **F1, the card's `data-label`.** The label stays "octane", so frame 5's footer cue ("Next ▶ octane") is unchanged, as the brief keeps footer cues. Only the card's visible tag is "Methane and octane".
6. **F4, the negative test on "the step 01 build".** The committed step 01 deck predates `facts.box`, so on it the check fails with "no laid-out boxes" and cannot print 2.5 px. To show the measurement, I also ran the check on the 01a deck with step 01's gallon geometry restored by a text patch of a scratch copy. That copy never went into the repo. Both runs are reported.

## Open questions

1. **Slide 19, step 5.** The plan's full sentence needs 4 more words than frame 0's budget allows. Which do you want?
   - Keep "Only wanted unit left?".
   - Shorten another step to make room. Steps 1 to 4 are the reading's words.
   - Reveal the steps card in two presses. That changes frames and minutes.
