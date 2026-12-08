# Report 01a: Fixes to deck 6.1 from review 01

Step: 01a · Lesson: 6.1 · Commit: none (in-session agent; the orchestrator commits)

The brief's top line, as received, was "Item 6: yes", so item 6 was done. All seven items are done. Nothing else on the deck changed: the diff of `unit6/slides-6-1.html` against step 01's deck holds only the lines listed under item 7.

## Done

**1. Slide 12 f2 shows its sentence once (F1).** Done.
- `sims.html`, `pairPlan`: the sentence row is removed from both rooms, the band (f2) and the side column (f3, f4). These stay:
  - the three models;
  - their labels "2H₂O · water" and "H₂O₂ · hydrogen peroxide";
  - their chips "4 H, 2 O", "18.02 g/mol", "2 H, 2 O" and "34.01 g/mol".
- On f2 the band caption `s12-p1`, "Both have 2 O atoms. Only one is water.", is now the only copy. On f3 and f4 the card `s12-c1` and the rule card take the band, as before.
- `facts.js`, the `pair/oxygen` row: asserts the chips and the models, and that no canvas text holds "Both have" or "Only one is water".
- `scratch-check.js`: the same on both bench frames of `pair/oxygen` (band and side column), using the instrumented labels too.
- `chem.js`, new deck-wide assertion, over **189 frames**. It collects the current slide's visible DOM text and the visible canvas text (the painters' instrumented labels):
  - DOM text: leaf blocks, with subscripts as subscript characters; notes, scripts and icons are left out.
  - The rule: no sentence of six words or more appears twice.
  - A "sentence" is each sentence of a text, and also each whole text item (a leaf block or a canvas label). The F1 caption has 9 words but splits into sentences of 5 and 4, so a per-sentence rule alone would miss it. The whole-item rule catches it.
  - Negative test: run on step 01's deck (`ae2087bf…`), it fails on exactly `slide 12 frame 2: text "both have 2 o atoms. only one is water" ×2`. On the new deck it finds no duplicate.
- `zoomchecks.js`: the slide 12 row now asserts that the canvas has no "the sentence" unit on f2 to f4, and that the side-column units are "2H₂O: water" and "H₂O₂: hydrogen peroxide". The first suite run failed on the old row, which still expected the sentence unit (see Verification).

**2. Slide 17: the prediction's answer is off the screen (F2).** Done.
- `sims.html`, `WE['sodium/words']`: the chips are "Na: a metal, single atoms" and "hydrogen: a gas" (was "hydrogen gas: H₂").
- f4's step line is unchanged: "Hydrogen gas is H₂. Now H is 2 on the left, 3 on the right."
- `facts.js` and `scratch-check.js`: assert the two chips and that no canvas text holds "H₂".
- `chem.js`, new deck-wide assertion:
  - It finds every frame where a visible band caption, card or hook line starts with "Predict". Slide 4's "Predict now" is not counted.
  - That set must equal the list below, so a new prediction without a list makes the check fail.
  - On each such frame, no forbidden string (case ignored) may appear in the visible DOM text outside the prompt, a canvas label or a canvas `meta()` text.
  - **15 predictions covered, 43 forbidden strings:**

  | frame | prediction | forbidden strings |
  |---|---|---|
  | 2 f1 | Will the pan stay level? | stays level, still level, Still 4 white, Still 2 red |
  | 2 f4 | What will the beam do? | rises, left the pan, falls |
  | 6 f1 | will any atom be lost? | None is made or lost, 4 \| 4, still 4 hydrogen, no atom is lost |
  | 7 f1 | Which state is that? | (aq), aqueous |
  | 8 f0 | how many molecules? How many H atoms? | two molecules, 2 × 2 = 4, 4 H |
  | 9 f2 | where could the 0.52 g have gone? | carbon dioxide, escap, left the cup, into the room |
  | 10 f1 | Will the reading stay the same? | 25.86, buoyancy, pushes up, falls |
  | 11 f1 | where will the carbon in CO₂ come from? | from the baking soda, C–O bond of HCO₃, baking soda's carbon |
  | 11 f6 | will both sides have the same mass? | 144.06, Mass of 1 mol |
  | 12 f0 | Could we write H₂O₂ to get more oxygen? | hydrogen peroxide, new substance, 34.01 |
  | 15 f2 | which element should we balance first? | C: 1 on each side, Already balanced, carbon first |
  | 16 f1 | What goes in front of AgNO₃? | 2AgNO₃ |
  | 16 f4 | the atoms match. Is it finished? | N₂ + 3H₂ → 2NH₃, divides by 2, share no factor |
  | 17 f3 | how do we write hydrogen gas? | H₂ |
  | 18 f1 | How many MgO can one O₂ make? | 2MgO, two MgO, 2Mg + O₂ |

  A second assertion checks slide 17 f2's two chips and f4's step line. The f0 rule card that lists H₂ is hidden at f3, and the "H₂" check confirms that. Negative test on step 01's deck: the list assertion fails on `s17:3` "H₂" only.

**3. The coefficient icon (F3).** Done. `ic-coef` in `gen_slides.py`'s sprite draws "2H₂O" with four texts at their natural widths. It has no `textLength` and no `lengthAdjust`:

`<text x="13" y="66" text-anchor="middle" font-size="46" font-weight="700" class="f-e">2</text><text x="27" y="64" font-size="36" font-weight="700" class="f-ink">H</text><text x="52" y="76" font-size="30" font-weight="700" class="f-ink">2</text><text x="69" y="64" font-size="36" font-weight="700" class="f-ink">O</text>`

- The group shrank (the coefficient from 58 to 46, H and O from 40 to 36, the subscript kept at 30) and moved left.
- Boxes measured in the browser with DM Sans loaded, in the symbol's units: "2" 0.6 to 25.4, "H" 27.0 to 51.4, "₂" 52.0 to 68.4, "O" 69.0 to 97.0 (y 20.2 to 85.2). All lie inside 0 to 100.
- On slide 5 the icon is 120 px, so the texts are 55.2, 43.2, 36.0 and 43.2 px on screen. The O reads as a letter (`artifacts/01a/frames/frame-s05f1.jpg`).
- `chem.js`, two new assertions:
  - no `textLength` or `lengthAdjust` in any of the 27 sprite symbols;
  - the icon's texts read "2H2O", every box is inside the 100-unit box, and each text is 34 px or more on screen.

  (The `chem.js` line reports 66.2, 51.8, 43.2 and 51.8 px, because the audits run at a 1920 × 1080 viewport, 1.2 times the 1600 × 900 canvas.) The existing assertion "every visible icon's text 34 px or more" still passes.

**4. Slide 12 f3's card label (F4).** Done.
- `s12-c1`'s tag is "Safety" (was "H₂O₂").
- The sentence is unchanged: "H₂O₂ is hydrogen peroxide, a bleach. Never swallow it."
- The zoom-unit name (`data-label`) is "hydrogen peroxide". It never used the label, so it is unchanged.
- `chem.js` asserts the tag and the sentence.

**5. Zoom-unit labels with subscripts (F5).** Done.
- `sims.html`, the info items of `pairPlan`: the unit name is now `uniF(f)+': '+name`. The side-column units read "2H₂O: water" and "H₂O₂: hydrogen peroxide" (were "2H2O: water" and "H2O2: hydrogen peroxide"). In the band the two columns are the units "2H₂O" and "H₂O₂", as before.
- I searched every `units()` label and every `aria-label` in the lesson parts. One more had plain digits: the `aria-label` of the slide 8 animation (`s08-sim` in `gen_slides.py`) read "a large 2H2O … the atoms in 2H2O". It now reads "2H₂O" in both places.
- `chem.js`: no zoom-unit label on any frame has a plain-digit formula (28 distinct labels, 256 in all). The same holds for every `aria-label` and `data-label` in the slides (251), and the two slide 12 labels are present.
- `scratch-check.js`: the same check on every bench stage and frame finds 0 plain-digit labels.
- Not changed: the bench-only `scratch.html` label `aria-label="rxnAtoms at the stage count/2H2O"`. It names the stage id `count/2H2O` from plan section 4, not a formula (open question 1).

**6. Answer letters (item 6: yes).** Done.
- A scratch script (`impl01a/tools/reorder.py`, not in the repo) rewrote the eight reordered checks in `gen_slides.py`. For each one it moved every option together with its feedback line and changed three things:
  - the answer line's letter;
  - which option the answer frame's `cls` marks right (`sNN-b` or `sNN-c`);
  - the letters in the answer note, which lists the wrong options in letter order.
- I read the resulting diff line by line. Slides 10, 15 and 18 are unchanged (A).

| slide | right | options as built (A / B / C) | answer line | answer note (start) |
|---|---|---|---|---|
| 6 | B | NaHCO₃ and CH₃COOH / NaCH₃COO, H₂O and CO₂ / CO₂ only | B. Everything right of the arrow is made. | B is right: …; A (NaHCO₃ and CH₃COOH): …; C (CO₂ only): … |
| 7 | C | NaHCO₃(aq) / NaHCO₃(l) / NaHCO₃(s) | C. A powder is a solid, so (s). | C is right: …; A (NaHCO₃(aq)): …; B (NaHCO₃(l)): … |
| 8 | C | 3 / 4 / 5 | C. NaCH₃COO 2, H₂O 1, CO₂ 2: 5 O atoms. Every coefficient here is 1, not written. | C is right: …; A (3): …; B (4): … |
| 9 | B | Some mass was destroyed. / Carbon dioxide gas left the cup, carrying its mass. / The bubbles made the liquid lighter. | B. The gas carried 0.52 g into the room. | B is right: …; A (some mass was destroyed): …; C (the bubbles …): … |
| 10 | A | unchanged | A. The bag pushes air aside (buoyancy). | unchanged |
| 11 | C | 18.02 g / 34.02 g / 36.04 g | C. 2 × 18.02 = 36.04 g. Multiply each molar mass by its coefficient. | C is right: …; A (18.02 g): …; B (34.02 g): … |
| 12 | B | Nothing. The atoms now match. / A subscript changed, making hydrogen peroxide. / A coefficient was changed. | B. Use coefficients: 2H₂ + O₂ → 2H₂O. | B is right: …; A (nothing): …; C (a coefficient was changed): … |
| 15 | A | unchanged | unchanged | unchanged |
| 16 | C | H₂O₂ → H₂O + O₂ / H₂O₂ → H₂ + O₂ / 2H₂O₂ → 2H₂O + O₂ | C. 4 H and 4 O on each side. | C is right: …; A (H₂O₂ → H₂O + O₂): …; B (H₂O₂ → H₂ + O₂): … |
| 17 | B | H + Cl → HCl / H₂ + Cl₂ → 2HCl / H₂ + Cl₂ → H₂Cl₂ | B. Both gases are diatomic. 2 H and 2 Cl on each side. | B is right: …; A (H + Cl → HCl): …; C (H₂ + Cl₂ → H₂Cl₂): … |
| 18 | A | unchanged | unchanged | unchanged |

Across the eleven checks the right answer is A three times, B four times and C four times. Every feedback line keeps its words and now sits with its option.

Predict now and its return:
- Slide 4: Q1 is unchanged (B). Q2, stacked: A "Yes, if the atoms then match." / B "Yes, but only on the product side." / **C "No: a new subscript makes a new substance."** Q3, one row: **A "O₂"** / B "O" / C "2O".
- Slide 24 shows "B" with Q1's answer, "C" with Q2's and "A" with Q3's. The notes read "Answer 1: B, no: a gas carries some mass away. …", "Answer 2: C, no: a new subscript makes a new substance. H₂O is water; H₂O₂ is hydrogen peroxide." and "Answer 3: A, O₂. Oxygen gas is diatomic, like H₂, N₂, F₂, Cl₂, Br₂ and I₂. "O" was the common idea."
- Every list keeps its layout. Slides 7, 8, 11, 15 and 17 stay `data-lay="row"` and the rest stacked; slide 4 Q1 and Q2 are stacked and Q3 is one row. The layout audit counts 28 visible option lists (20 stacked, 8 in one row), none 2 + 1, as in step 01.
- `chem.js` asserts:
  - the right letter of each check against the table: `data-ok` on that option only, its text the plan's right answer, the answer line's letter;
  - every feedback line with its option's plan line;
  - the letters in each answer note;
  - slide 4's option orders;
  - slide 24's letters and notes.

  The existing check, answer-frame and slide 7 assertions now read the letter from the table.
- The click audit (which reads `data-ok`) ran unchanged: `click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS`.

**7. Record: the changed text, as built.**

| where | step 01 | step 01a |
|---|---|---|
| slide 12 f2 canvas (`pair/oxygen`, band) | the line "Both have 2 O atoms. Only one is water." under the chips | no sentence; the band caption is the only copy |
| slide 12 f3, f4 canvas (`pair/oxygen`, side column) | the same line under the chips | no sentence |
| slide 12 f3 card `s12-c1` tag | H₂O₂ | Safety |
| slide 12 side-column zoom units | 2H2O: water; H2O2: hydrogen peroxide | 2H₂O: water; H₂O₂: hydrogen peroxide |
| slide 17 f2, f3 canvas chip (`sodium/words`) | hydrogen gas: H₂ | hydrogen: a gas |
| slide 5 f1 icon `ic-coef` | "2H₂O" with the O squeezed to 19 units (read "2H₂0") | "2H₂O" at natural widths (geometry above) |
| slide 8 `s08-sim` aria-label | … a large 2H2O … the atoms in 2H2O … | … a large 2H₂O … the atoms in 2H₂O … |
| checks on slides 6, 7, 8, 9, 11, 12, 16, 17 | right answer at A | options, feedback, answer line, answer-frame mark and note as in the item 6 table |
| slide 4 Q2, Q3 option order | Q2 right at B; Q3 "O / O₂ / 2O" | Q2 right at C; Q3 "O₂ / O / 2O" |
| slide 24 letters and notes 2, 3 | B, B | C, A |

Lesson files changed: `sims.html`, `gen_slides.py` (and its output `slides.html`), `facts.js`, `scratch-check.js`, `chem.js` and `zoomchecks.js`. `registry.json` is unchanged: no id it names changed, and no note gained a "slide N" mention. `scratch.html` is regenerated by `build.py 6 1 --scratch`, and the result is byte-identical.

## Verification

**Bench** (`gen_scratch.py` → `<scratch>/impl01a/scratch61.html`, md5 4a5c22a2…; `artifacts/01a/bench/`):

| audit | result |
|---|---|
| `scratch-check.js` | PASS 547 assertions (step 01: 543; +4: `pair/oxygen` no sentence in band and side column, `sodium/words` chips with no "H₂", every zoom-unit label with subscripts) |
| walk light | PASS, 76 states, max empty 15% (s66f0) |
| back light | PASS, 76 forward, 76 back |
| fonts light | PASS |
| render3d | PASS |
| zoom light | PASS, 253 zoomed states over 76 frames (step 01: 255; the two removed sentence units), min fill 79%, Back tests 69 |
| layout light | PASS, 0 intersections, 0 covered canvas labels, 36 sphere scenes, 69 of 69 animations instrumented, live 3 frames at two moments |
| extras | the suite step fails on the scratch deck as in step 01 (it reads the deck's ids); run by hand with the bench's ids: PASS |

The bench sheet for the changed stages is `bench/bench-changed-stages.jpg`. It shows `pair/models` for context, `pair/oxygen` in the band and in its side column, and `sodium/words`.

**Build**: `python3 tools/slides-kit/build.py 6 1` → `unit6/slides-6-1.html`, 307,988 bytes, 2797 lines, md5 `2070798295f305064033e0a58a7f184a`.

**Suite** `python3 tools/slides-kit/suite.py 6 1 --theme light` (matrix off), run 2 (`artifacts/01a/deck/suite-61.txt`):

| audit | verdict line |
|---|---|
| walk light | PASS walk light: 189 states, max empty 25% (s13f8), PASS |
| back light | PASS back: 189 forward, 189 back, PASS |
| fonts light | PASS fonts: PASS |
| keys | PASS keys: PASS 48 checks |
| readability | PASS readability: PASS |
| print | PASS print: PASS stage hidden=true, 26 slides, 189 frame lines, 15 PDF page(s) |
| render3d | PASS render3d: PASS |
| extras | PASS extras: PASS |
| chem | PASS chem61 (deck): PASS 289 checks |
| timing | PASS timing: period 1 44.5 min, period 2 45 min, PASS |
| supgap | PASS supgap: 185 symbol+charge pairs checked, PASS |
| zoom light | PASS zoom light: 781 zoomed states over 189 frames (re-flow 406, transform 375), … min fill 62%; Back tests 25; PASS |
| click | PASS click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout light | PASS layout light: 189 frames, 28 visible option lists (stacked 20, row 8), max empty 25% (s13f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5001 boxes …, 0 covered canvas labels, 44 spheres scenes …, 12 of 12 canvas animations instrumented), live: 4 frames at two moments, PASS |
| xcheck | FAIL xcheck: 64 of 81 pass, 17 FAIL |
| contact light | PASS contact sheets light: contact-light-1.png (99 shots), contact-light-2.png (90 shots) |
| zoomsheet light | PASS zoom sheet light: zoomsheet-light-1.png (102 shots), zoomsheet-light-2.png (2 shots) |

16 of 17 pass. Some counts differ from step 01, and each follows from a fix:
- zoom: 781 states (was 784), part units 246 (was 249). The sentence unit on f2 to f4 is gone.
- supgap: 185 pairs (was 187). The two subscripts of the old "H₂O₂" tag are gone.
- layout: 1708 canvas labels (was 1715).

**xcheck** fails on the same 17 rows as step 01 and on no others: `diff` of the sorted FAIL lines against `artifacts/01/deck/logs/xcheck.log` is empty (`deck/xcheck-fail-rows.txt`). All 17 are the blueprint's old 6.1 numbers, which step 02 writes.

Suite run 1 went 15 of 17: zoom failed, besides xcheck. The `zoomchecks.js` row for slide 12 still expected a "the sentence" unit and the plain-digit labels. After that row was updated (item 1), run 2 passed zoom. The deck did not change between the runs.

**New assertion counts:**
- `chem.js`: 289 checks (step 01: 279; ten new):
  - item 1: duplicates over 189 frames;
  - item 2: 15 predictions with 43 forbidden strings, plus slide 17's chips and step line;
  - item 3: 27 symbols with no `textLength`, plus the icon's geometry;
  - item 4: the card label;
  - item 5: 256 zoom-unit labels and 251 aria and data labels;
  - item 6: three assertions (letters, feedback lines, notes).

  The check, slide 7, slide 4 and slide 24 assertions were updated to the new letters.
- `scratch-check.js`: 547 (+4).
- `zoomchecks.js`: the slide 12 row was rewritten. Every row passes inside the zoom audit (23 PASS lines in `deck/logs/zoom-light.log`).

Negative test: run on step 01's deck (`artifacts/01a/chem-on-step01-deck.txt`), every new assertion fails as it should.

**Other decks** (`build.py --all`, `artifacts/01a/build-all.txt`): all seven byte-identical:

| deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |

**Sheets** (`workshop/artifacts/01a/`; every JPEG 800 KB or less, the largest 568 KB):
- `deck/contact-light-1.jpg` to `-4.jpg`: all 189 frames.
- `deck/zoomsheet-light-1.jpg` to `-3.jpg`: the zoom sheet.
- `bench/bench-changed-stages.jpg`: the changed bench stages.
- `frames/frame-sNNfM.jpg` (1600 × 900, 26 frames):
  - slide 5 f1;
  - slide 12 f1 to f6;
  - slide 17 f2 to f4;
  - the eleven answer frames: 6 f9, 7 f8, 8 f8, 9 f6, 10 f4, 11 f10, 12 f6, 15 f9, 16 f8, 17 f9, 18 f8 (the deck's own `-ans` frames, which match the brief's list);
  - slide 4 f0 to f2;
  - slide 24 f0 to f2.

**Logs and JSON**:
- `deck/`: every audit's JSON, `logs/*.log`, `runsheet.pdf`, `overlap-light.txt`, `suite-61.txt`, and `chem-scratch-build.txt` (`chem.js` on the identical `--out` build).
- `bench/`: the bench JSON and logs, `scratch-check.txt` and `scratch-check-61.json`.

## Repo state

- `unit6/slides-6-1.html`: md5 `2070798295f305064033e0a58a7f184a`, 307,988 bytes, 2797 lines.
- The other seven decks are unchanged (table above).
- `git status --short`:

```
 M tools/slides-kit/parts/lessons/6-1/chem.js
 M tools/slides-kit/parts/lessons/6-1/facts.js
 M tools/slides-kit/parts/lessons/6-1/gen_slides.py
 M tools/slides-kit/parts/lessons/6-1/scratch-check.js
 M tools/slides-kit/parts/lessons/6-1/sims.html
 M tools/slides-kit/parts/lessons/6-1/slides.html
 M tools/slides-kit/parts/lessons/6-1/zoomchecks.js
 M unit6/slides-6-1.html
?? workshop/artifacts/01a/
?? workshop/reports/01a-fixes-6-1.md
```

## Deviations

1. **The duplicate rule also counts whole text items.** Read literally, item 1 compares only sentences of six words or more. The F1 caption is two sentences of 5 and 4 words, so a literal check would pass step 01's deck. The assertion therefore also counts each whole leaf block or canvas label of six words or more. It catches F1 (negative test) and finds no other duplicate on the deck.
2. **`zoomchecks.js` changed.** The brief names `facts.js`, `scratch-check.js` and `chem.js` for item 1. The slide 12 zoom row asserted the removed sentence unit, so it had to change too. It is a lesson part, inside the allowed files.
3. **One more plain-digit label fixed under item 5**: the slide 8 animation's `aria-label`, found by the item's own search.

## Open questions

1. `scratch.html` (bench only) has `aria-label="rxnAtoms at the stage count/2H2O"`. It names the plan's stage id, so I left it as written. Writing "count/2H₂O" would mean renaming the stage id across the plan, the bench and the deck.
2. The prediction lists in `chem.js` are my reading of each prediction's answer, taken from the frames that follow it. Some predictions have answers that could be phrased more ways (slide 6 f1, slide 11 f1). The orchestrator may want to extend those lists.
