# Report 02: final step for deck 8.6 (blueprint, dark theme, zoom matrix, strict suites, README, handoff)

Step: 02 · Lesson: 8.6 · Commit: the commit that carries this report ("[implementer] 02: final step for deck 8.6 …; final suite 23 of 23"), after checkpoints 79de55d1 (items 1, 2 and 7) and 232411c1 (the fixes and the dark run); then a last commit removes `workshop/artifacts/`. Brief: `workshop/briefs/02-final-8-6.md`. Branch `claude/workshop-unit8-8-6`.

## The deck
- `unit8/slides-8-6.html`: md5 **dd1ab0b77da20ba9c7857fd53d55bc41**, 317,583 bytes, 2,695 lines. Accepted at the gate: f5d3bc6b2b14db121cd480f15ae9f48c, 317,403 bytes. It changed: two zoom fixes at projector and laptop size (below, item 3). No text changed.
- `build.py 8 6 --out` reproduces it byte for byte (`artifacts/02/build-all.txt`).

## Done

### 1. Blueprint, `unit8/blueprint.html` (checkpoint 79de55d1)
The six edits a to f, 8.6's part only; LF kept (0 CR), 449 lines as before; 10 lines changed. The diff is `artifacts/02/blueprint-edits.diff`:
- a, line 114: "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.6;".
- b, line 327 (section `l86` only; the identical heads of `l84` and `l85` untouched): `…<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr>`.
- c, lines 329 to 332: the last cells `<td>6 to 10</td>`, `<td>11, 12</td>`, `<td>15, 16</td>`, `<td>17, 18</td>`.
- d, line 349: `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>` before `</ul>`, on the same line (as 8.3's line 256).
- e, lines 386 and 387: `<td>Deck 8.6, slides 6 to 12, 15, 16</td>` (C.11(E)) and `<td>Deck 8.6, slides 17, 18</td>` (C.11(F)).
- f, line 390: "(Lessons 8.1, 8.2, 8.3 and 8.6 so far)".

Against step 01's scratch blueprint the only difference is that line break: the scratch copy put the deck line on a new line of its own; the brief's table puts it before `</ul>`, so it stays on line 349 and every later line keeps its number. HTML reads both the same.

### 2. xcheck, unchanged
- `XCHECK_DRY=1`, each of the 27 registered decks on its own, with the XCHECK entry as `suite.py` builds it (`xdry.py`): before, `artifacts/02/xcheck-dry-before.txt` (26 exit 0; 8.6 exit 1: deck line and both matrix rows not found); after, `xcheck-dry-after.txt`. Their diff is the `l86` block only (5 lines become 8): the deck line, the four Slides cells and both matrix rows found, each row's slides equal to the union of its objectives' slides, exit 0. Every other deck's block is byte-identical.
- On the edited blueprint (`artifacts/02/xcheck-8-6.txt`, `-8-1`, `-8-2`, `-8-3`):

| Deck | Command | walk | xcheck |
|---|---|---|---|
| 8.6 | `suite.py 8 6 --only walk,xcheck --theme light --strict-gaps --small-screens-warn` | PASS, 189 states, at rest 189 of 189, no gap warning | **115 of 115** (the scratch run's 115) |
| 8.1 | `suite.py 8 1 --only walk,xcheck --theme light` | PASS, 181 states, at rest 181 of 181 (9 waited past the floor, longest 1,652 ms), no gap warning | **107 of 107** |
| 8.2 | `suite.py 8 2 --only walk,xcheck --theme light` | PASS, 180 states, at rest 180 of 180, no gap warning | **111 of 111** |
| 8.3 | `suite.py 8 3 --only walk,xcheck --theme light` | PASS, 174 states, at rest 174 of 174, no gap warning | **106 of 106** |

Each equals the count in its own step 02 report (`02-final-8-2.md`, `02-final-8-3.md`). `workshop/reports/kit-audit-gaps.md` lists 0 walk findings (gap A) for 8.1, 8.2 and 8.3. Its one finding among them is a zoom one, on 8.3 (1 B), which a walk-and-xcheck run does not reach. So there is nothing to quote.

### 3. The strict light suite on the merged kit, and the fixes
`suite.py 8 6 --theme light --strict-gaps --small-screens-warn` (matrix off) on the accepted deck f5d3bc6b: **16 of 17**. The walk passed (gap A: 189 of 189 at rest, none past the 1,100 ms floor). The zoom audit failed with three gap B lines, all at the projector size (cell `main 1920x1080@1`) (`artifacts/02/suite-light-item3.txt`):
- `s9f3 unit 4 (caprow s09-p2 the working)`: "0.150 mol/L × 0.2500 L =" runs 1068 px past the slide edge (right);
- `s10f3 unit 7 (caprow s10-p2 the crystals)`: "0.01250 mol × 246.47 g/mol =" runs 38 px past the slide edge (right);
- `s17f6 unit 5 (caprow s17-p5 filled to the mark)`: "2.00 M × 25.00 mL ÷" runs 270 px past the slide edge (right).

The cause: `nb_text` joins every operator to its neighbours with no-break spaces, so each of these rows was one unbreakable run. Unzoomed it fits on one line, but the zoom could not wrap it. Before the kit change the zoom audit did not measure bare text (gap B), so the deck passed it at the gate.

**Fix 1** (`parts/lessons/8-6/gen_slides.py`, 3 lines; `slides.html` regenerated): the three rows go through the deck's own `eqline()`, which puts each piece up to and with its "=" in a no-wrap span (the teacher's equation rule: a working breaks only right after an "="). Frame by frame:
- s9f3 to s9f6 (`s09-p2`, shown from s9f3): `<span class="nw">0.150 mol/L × 0.2500 L =</span> <span class="nw">0.0375 mol. × 101.10 g/mol =</span> <span class="nw">3.79 g.</span>`;
- s10f3 to s10f8 (`s10-p2`): `<span class="nw">0.01250 mol × 246.47 g/mol =</span> <span class="nw">3.08 g of crystals.</span>`;
- s17f6 to s17f10 (`s17-p5`): `<span class="nw">2.00 M × 25.00 mL ÷ 500.0 mL =</span> <span class="nw">0.100 M.</span>`.

The light zoom audit with the matrix on the fixed deck (`suite.py 8 6 --only zoom --theme light --matrix --strict-gaps --small-screens-warn`, `artifacts/02/zoom-matrix-light-fix1.txt`): the main pass found 0 lines out. The matrix found one more line at laptop size: s9f6, the check's answer line `s09-ans` "A. 0.500 mol/L × 0.1000 L …", 2 px out of the zoomed unit (right). It showed in 1366x768 at x1, x1.25 and x1.5 (on the check unit and after the resize back), and in the projector cells' test that resizes to 1366x768 while zoomed.

**Fix 2** (`gen_slides.py`, 1 line): slide 9's answer is `'A. ' + eqline('0.500 mol/L × 0.1000 L = 0.0500 mol. × 74.55 g/mol = 3.73 g.')`, so s9f6 shows `A. <span class="nw">0.500 mol/L × 0.1000 L =</span> <span class="nw">0.0500 mol. × 74.55 g/mol =</span> <span class="nw">3.73 g.</span>`. The deck's CSS already carries `.check .ans .nw{display:inline}` for such answers.

**The projected slide is not worse.** Unzoomed at 1920 × 1080 and 1366 × 768, in both themes, each of the four lines is still one line in the same box: s9f3 `s09-p2` box 249,852,1671,919; s10f3 `s10-p2` 396,814,1524,881; s17f6 `s17-p5` 466,852,1454,919; s9f6 `s09-ans` 137,700,1783,758 and, at 1366, 98,498,1268,539 (`rowcmp.js`, `rowcmp2.js`). The s9f3 shots are pixel-identical. The other shots differ only inside the line, in a few hundred antialiased pixels: s10f3 in a 28 × 38 px box, s17f6 in 549 × 38, s9f6 in 99 × 44 at 1920 and 625 × 26 at 1366. Side by side the text is the same (`artifacts/02/projected-lines.txt`, run again after the final suite). In an earlier run, one dark s9f6 shot differed across all of its text, title and footer included. A rerun showed the small box only, so that was a rendering difference between runs, not the markup. Every play is unchanged (no animation was touched), so each stays 1,000 ms or less.

### 4. The dark theme
`suite.py 8 6 --theme dark --strict-gaps --small-screens-warn` (matrix off) on dd1ab0b7: **16 of 17** (`artifacts/02/suite-dark-item4.txt`). Zoom dark: 689 states, 0 bare-text lines out, min fill 63%. Layout dark: 0 overlaps on 3,540 boxes. chem: 436. The one fail is xcheck. A dark-only run writes no `walk-light.json`, and xcheck reads that file (ENOENT). xcheck passes in the final suite. **No dark fix was needed.**

By eye, in the dark walk shots (tiled four at a time), at full size where a tile raised a question, and on the final dark contact and zoom sheets. Every item reads, and every drawing still makes physical sense:
- **`pail`** (s2f1, f2, f4, f6): the buckets, rims and handles; the capful and its pour; the `--dye` liquid deep and pale; the chips.
- **`wells`** (s3f0, f2): the 48 icons, the 16 marked ones, and the chip. On `lab`: the three tinted flasks at the mark (1.00 darkest, 4.00 brightest, as the dark code runs), and the well-water bottle with its cap and label.
- **`bench`** (s6f0, f4, s8f3, s9f2, s10f3): the flasks, with the meniscus at the mark (s6f4 at full size), and the bulb labels on chips; the balance with its `--warm` readout and the boat; the crystals and the jar; the goal tags and their leaders; the arrow; the chips.
- **`flask`** (s11f0, f1, f4, f7, f9; s12f1 to f6, f8): the beaker's lines and "250 mL"; the stopper; the swirl and turn arrows; the inset circle, its leaders, "the mark" and "meniscus"; the `kg` beaker; the chips; 25 °C in `--temp`.
- **`ions`** (s15f1, f3; s16f3, f5): the axis, ticks and gridlines; "molarity (M)"; the `--solute`, `--cat` and `--an` blocks; the dashed empty columns; the chips.
- **`dil`** (s17f1, f3, f5, f6): the squares and dashed dividers; the particles; the pipette and its filler; the chips.
- **`serial`** (s18f0, f2 to f6, f9 to f11; s19f3, f5): the flasks in their tints; the arrows and volumes; the factor chips; the pipettes and their fillers; the acid flask with "acid into water, slowly".
- **The rest:**
  - slide 5's legend (s5f6) and word-card icons; slide 12's table (s12f5); slide 14's warm-up table (s14f1);
  - the word banks (s3f3, s14f1, s21f3, s24f4), the routine rails (s20f2, s21f3, s24f4) and the timers (s3f3, s14f1, s21f3);
  - the self-rating rows (s25f1); the Next cards with their icons (s26f0).
- **The picked-option style** (`picked.js`, s6f8, both themes): wrong option A first: red, with × and its feedback in red. Then B: green, with ✓ and "Right. …" in green.

Contrast, measured on dd1ab0b7 (`artifacts/02/contrast.txt`): `chem.js` with `VERBOSE=1`, once in each theme. It covers all 18 rows of `artifacts/01/contrast.txt`, every one a PASS, with the same values as step 01. Lowest text pair: `--temp` on `--slide` 4.97 (light). Lowest fill: `--dye` on `--slide` 4.23 (light; gate 4.2). `--conc` on `--solvent`: 4.41 and 4.22 (gate 3). Hues: `--conc` 1.9° and 2.4° from `--e`; `--dye` 61° and 53° from `--muted`.

### 5. The final suite
`python3 suite.py 8 6 --theme both --matrix --strict-gaps --small-screens-warn --out <scratchpad>/final` on dd1ab0b7, run in the background with a 7,200,000 ms timeout. It ran to the end: **23 of 23 pass, 0 fail, 2,537 s, exit 0** (`artifacts/02/final-suite.txt`, which holds suite.py's output and every audit log in full).

| Audit | Light | Dark |
|---|---|---|
| walk (strict gap A) | PASS, 189 states; at rest 189 of 189, 0 past the 1,100 ms floor (longest 1,108 ms, s17f4), 0 at the 6 s ceiling | PASS, 189 states; at rest 189 of 189, 0 past the floor (longest 1,106 ms, s1f0) |
| back | PASS, 189 forward, 189 back | PASS, 189 forward, 189 back |
| zoom (strict gap B, matrix) | PASS (3 gap warnings, tablet only); 689 states, min fill 63%; bare text measured in 2,113 re-flowed states, 3 out | PASS (3 gap warnings, tablet only); the same counts |
| layout | PASS, 0 intersections on 3,540 boxes, no baseline; 30 option lists (14 stacked, 16 row); 0 clipped | PASS, the same |
| contact / zoomsheet | 99 + 90 shots / 102 + 17 shots | 99 + 90 / 102 + 17 |

Run once, not per theme: fonts PASS; keys 48 checks; readability PASS; print 26 slides, 18 pages; render3d PASS; extras PASS; chem 436 checks; timing 44.25 and 46.5 min; supgap 124 pairs; click 12 graded checks, 59 assertions; **xcheck 115 of 115**. The suite runs chem without a theme argument, so in light. The dark count comes from `chem.js dark` on the same deck: **436 checks, PASS** (item 4, `contrast.txt`). The stack guard is among them in both themes.

**Zoom matrix counts** (`artifacts/02/matrix-light.txt`, `matrix-dark.txt`). There are 12 cells per theme, each with 229 zoomed states, 142 of them re-flowed. The two themes have the same counts:

| Screen class | Cells | States | Light findings | Dark findings |
|---|---|---|---|---|
| projector (1920 × 1080 at ×1, ×1.25, ×1.5; each includes a resize to 1366 × 768 while zoomed) | 3 | 687 | 0 | 0 |
| laptop (1366 × 768 and 1536 × 864, at ×1, ×1.25, ×1.5) | 6 | 1,374 | 0 | 0 |
| tablet (1024 × 768 at ×1, ×1.25, ×1.5) | 3 | 687 | 3 (warnings) | 3 (warnings) |

The light matrix of item 3 found slide 9's answer line at laptop and projector size. Here that cell is 0 in both themes, so fix 2 holds. Nothing at laptop or projector size is waived.

### 6. Rebuild check
- **Text diff against f5d3bc6b** (`artifacts/02/frame-text-diff.txt`):
  - The built decks differ in 4 lines, markup only: the three caption rows and the answer line above.
  - Every frame's cue and visible text (`frametext.js`, chem.js block B's test of shown, 189 frames): no difference.
  - The walk records (s, f, cue, on, sims, cls, overflow, errors) of item 2's walk on f5d3bc6b and the final light walk: equal on all 189 frames.
- **Every registered deck** built with `build.py <U> <L> --out` to the scratchpad (`artifacts/02/build-all.txt`): the 26 reference md5s equal `workshop/status.md`, 26 of 26; 8.6 dd1ab0b7, equal to the repo deck; `git status` clean after the builds.
- The bench: `build.py 8 6 --scratch` gives 67795ae9743933856b88fd6e5c415d43, the same as steps 01 and 01a (the bench's parts did not change), so its 597 checks and 2,778 geometry assertions stand.

### 7. README, `tools/slides-kit/README.md` (checkpoint 79de55d1)
Seven lines added and one changed, nothing reflowed (`artifacts/02/readme.diff`):
- line 16: the 8.6 sentence, on its own line after 8.3's;
- line 37: "as do 7.4, 8.1, 8.2, 8.3 and 8.6";
- line 70: the `docs/handoff-8-6.md` row after 8.3's;
- line 100: `python3 build.py 8 6 … # 8.6 -> unit8/slides-8-6.html`;
- line 148: the Lesson 8.6 markers line;
- lines 395 to 397: the 8.6 dry-run example (`"next": "case"`, the two TEKS rows, the four objectives). Run as written, it finds every item and exits 0.

### 8. Handoff, `tools/slides-kit/docs/handoff-8-6.md`
- the state line: the final md5 and size, the final suite;
- the contrast note: it points to `artifacts/02/contrast.txt` (both themes, the same values);
- "Blueprint lines this lesson added", which replaces "not yet added";
- the new heading **"For the kit's owner: an overlap the layout audit does not see"**:
  - why: the shared `.stack` puts every child in one grid cell, and the audit's containment rule skips the pair;
  - the two meetings: 8.6's slide 3, and 8.4's slide 3;
  - the guard's code lines, and that it guards this deck only;
  - the one-line test for `audits/layout.js`'s DOM pair loop.

  I tried the kit line on a scratch copy of the audit outside the repo; the kit's audit is not edited. On ffd0436 it fails with one intersection, `s3f2: text #s03-l0 "In 2001, 48 wells in Texas and …" ∩ text #s03-l1 "A lab compares each sample with…" (1408 × 129 px)`. On f5d3bc6b it passes, 0 intersections on 3,540 boxes;
- `chem.js` 436 checks (it said 435);
- layout lesson 11, a working keeps its break points: the step 02 fixes.

### 9. Registry
No change.

## Verification
The final suite on dd1ab0b7 (item 5), per theme:

| Deck 8.6 | Light | Dark |
|---|---|---|
| presses (walk states) | 189 | 189 |
| overflow, page errors (walk records) | 0, 0 | 0, 0 |
| min font (fonts audit) | text 34 px, sub/sup 34 px, canvas labels 36 px; 0 below the floor on 26 slides | not run (the suite runs fonts in light only) |
| zoom: states, min fill | 689 main + 12 matrix cells × 229; min fill 63% | 689 + 12 × 229; 63% |
| option lists | 30 (14 stacked, 16 row) | 30 (14 stacked, 16 row) |
| timing per period | 44.25 min, 46.5 min | (one run) |
| chemistry checks (`chem.js`) | 436 | 436 |
| cross-check (xcheck) | 115 of 115 | (one run) |

Paths, under `workshop/artifacts/02/`:

| File | What |
|---|---|
| `final-suite.txt` | the final suite: `suite.py`'s output and every audit log |
| `projected-lines.txt` | the four fixed lines unzoomed, the accepted deck against the final deck |
| `matrix-light.txt`, `matrix-dark.txt` | the zoom matrix per theme: each cell, the counts per screen class, the fails and warnings |
| `deck-contact-light-1.jpg`, `-2.jpg`, `deck-contact-dark-1.jpg`, `-2.jpg` | the final contact sheets |
| `deck-zoomsheet-light-1.jpg`, `-2.jpg`, `deck-zoomsheet-dark-1.jpg`, `-2.jpg` | the final zoom sheets |
| `zoomsheet-s3f2-light.jpg`, `zoomsheet-s3f2-dark.jpg` | every zoomed state of s3f2, from the final run's zoom screenshots (Deviations 3) |
| `contrast.txt` | contrast, both themes, the final deck |
| `blueprint-edits.diff`, `readme.diff` | the two diffs |
| `xcheck-dry-before.txt`, `xcheck-dry-after.txt` | the dry runs, 27 decks |
| `xcheck-8-6.txt`, `xcheck-8-1.txt`, `xcheck-8-2.txt`, `xcheck-8-3.txt` | walk and xcheck on the edited blueprint |
| `suite-light-item3.txt`, `zoom-matrix-light-fix1.txt`, `suite-dark-item4.txt` | the runs of items 3 and 4 |
| `frame-text-diff.txt` | item 6's text diff |
| `build-all.txt` | every deck built with `--out`, the md5 comparison |
| `progress.md` | resume notes |

Every JPEG is under 800 KB. No per-press folders.

## Repo state
- `unit8/slides-8-6.html`: md5 dd1ab0b77da20ba9c7857fd53d55bc41, 317,583 bytes, 2,695 lines (accepted f5d3bc6b, 317,403 bytes).
- Reference decks: unchanged, 26 of 26 equal to `workshop/status.md` (1.1 d14ff7e5, 2.1 3e47e582, 2.2 aecc460e, 3.1 fc71d7c2, 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d6bab391, 6.3 5a2509cc, 6.4 6304c51d, 6.5 c447f0ac, 6.6 0b10674d, 7.1 5cce4e8e, 7.2 150d619d, 7.3 dc327a29, 7.4 9acd0f50, 7.5 e9fea0b8, 7.6 c0ae6216, 8.1 7ccd1888, 8.2 7e523e22, 8.3 27d7f5a5).
- Changed in this step, all inside the brief's list:
  - `parts/lessons/8-6/gen_slides.py` (4 lines) and `slides.html` (regenerated, 4 lines);
  - `unit8/slides-8-6.html` (by `build.py 8 6`);
  - `unit8/blueprint.html` (a to f);
  - `tools/slides-kit/README.md` (item 7's lines);
  - `docs/handoff-8-6.md`;
  - this report and `workshop/artifacts/02/`.
- Not touched: `parts/shared`, any audit, `build.py`, `suite.py`, `registry.json`, another lesson's parts, the unit and lesson pages, `unit.json`, `status.md`, `log.md`.
- `git status --short` before the final commit: the handoff (modified), this report and the new files of `workshop/artifacts/02/` (untracked). Nothing else; every lesson's generated `slides.html` was unchanged by the `--out` builds.

## Deviations
1. **The deck changed after the gate.** Item 3's strict suite named three caption rows at the projector size, and the matrix named one answer line at laptop size. The brief says to fix those, so the deck is dd1ab0b7, not f5d3bc6b. The fixes add break points only; no text, picture or play changed (item 3, item 6).
2. **The deck line of blueprint edit d is on line 349**, as the brief's table and 8.3's line 256 have it. Step 01's scratch copy had it on a new line (item 1).
3. **The s3f2 zoom sheet.** The zoom audit's sheet keeps the first zoomed state of each unit type on each slide, so for slide 3 it shows s3f0's card ("In 2001, 48 wells …", `s3f0 card 4/4`), not s3f2's. To show s3f2 with one caption line, as the brief asks, `zoomsheet-s3f2-<theme>.jpg` tile all six zoomed states of s3f2 from the final run's own zoom screenshots (`0039-s3f2-u1-animation` to `0044-s3f2-u6-card`). Unit 6 of 6, the card, shows one caption line, "A lab compares each sample with standards of known concentration.", with the note under it, and no second line over it. The audit is not changed.
4. **The text diff** uses `frametext.js`, my scratch reader of each frame's visible text. The walk logs hold no frame text, only the walk records (s, f, cue, on, sims, cls, overflow, errors), which are compared too.
5. **The dark-only run's xcheck** fails on a missing `walk-light.json`, by the suite's design. It is not a deck fault. xcheck passes in the final suite.
6. **Extra artifacts:** `suite-light-item3.txt`, `zoom-matrix-light-fix1.txt`, `suite-dark-item4.txt`, `projected-lines.txt`, `frame-text-diff.txt` and the xcheck run logs. They are the evidence for items 2 to 6.
7. **Item 7 was done before item 3.** It touches no deck, and it went into the item 2 checkpoint.

## Small screen, waived by the teacher's rule
One line, in the tablet cells only, in both themes, not fixed:
- **zoom audit (gap B), slide 5 frame 6, unit 3 of 3 (the legend):** "a deeper tint: more concentrated (a" runs 3 px out of the zoomed unit (right).
- It shows in cells 1024x768@1, 1024x768@1.25 and 1024x768@1.5, light and dark, tagged `[small screen: tablet]`.
- No laptop or projector cell shows it, so it is listed and not fixed. Unzoomed at 1920 × 1080, the legend line reads in full (s5f6 in the dark walk shot).

## Open questions
1. **The layout audit and `.stack`.** The kit's owner may want the one-line test in the handoff's section "For the kit's owner" for `audits/layout.js`. It was tried only on 8.6 (ffd0436 fails, f5d3bc6b passes). Other decks with `.stack` were not run with it, 8.4 among them.
2. **`nb_text` in other lessons.** A caption row or answer that is a whole working, joined by `nb_text`, cannot wrap when zoomed. 8.6's four lines now break after each "=". Main's report lists the other decks' gap B findings. Whether other lessons' generators should use `eqline()` the same way is for the kit's owner.
3. **The unit page and `unit.json`.** They still have no 8.6 entry and no Slides link. The brief keeps them for merge prep.
