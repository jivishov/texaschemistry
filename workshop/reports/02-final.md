# Report 02: Final step for deck 5.3 (the angled cell, two cosmetics, blueprint numbers, both themes, the zoom matrix, records)

Step: 02 · Lesson: 5.3 · Commit: uncommitted (in-session; the orchestrator commits). The orchestrator took two work-in-progress snapshots while this agent worked (8f767b2: the lesson parts, the deck, the blueprint, the README and the handoff as they stand here; 2db23f2: the crops, the bench logs and a draft of this report); the working tree adds the final run's logs, JSON and sheets and this report.

## Done

Files changed since the brief's commit 8037c9b: `tools/slides-kit/parts/lessons/5-3/` `sims.html`, `css.css`, `gen_slides.py` (→ `slides.html`), `scratch-check.js`, `chem.js`; `unit5/slides-5-3.html` (by `build.py 5 3` only); `unit5/blueprint.html` (item 4); `tools/slides-kit/README.md` (item 5); `tools/slides-kit/docs/handoff-5-3.md` (new); `workshop/artifacts/02/**`; this report. No shared part, audit, `build.py`, `suite.py`, registry entry, index or other deck changed.

**Item 1, the diamond cell at an angle** (`sims.html`, `diamondStone`; crops `crops/item1-s10f5-cell-{light,dark}.jpg`, `crops/item1-s10f7-across-{light,dark}.jpg`).
- `cell` and `across` are drawn in a three-quarter view: yaw −0.505 rad, pitch 0.335 rad (step 01 used −0.6 and 0.25), 236 px per cell edge (`CELL={scale:236,yaw:-.505,pitch:.335}`; was 0.04, 0.3, 250). The faces z+, x+ and the top are in sight: 207, 114 and 105 px across (`meta().close.faces`), so the cell reads as a cube with its depth. Everything else 01a gave these stages stays: the 18 atoms that touch the cell, its 16 bonds, its 12 edges, no ghost atoms, no rings, ball and stick at 0.6 × 76 pm = 45.6 pm with every sphere 60 px or more (smallest 60.1 px), the edge bar 46 px below the front lower edge with its two ticks, the chips and the two lines unchanged, `across` with the stone's top view beside the cell. `four` is unchanged: a byte comparison of every bench stage's canvas before and after (`logs/item1-pixel-compare.txt`) differs on `cell` and `across` only.
- The view was found numerically (`logs/item1-view-search.txt`): a model of `D.spheres` (projection, painter order, the bond sticks from each sphere's surface with their 4 px outline) tested the ink of each "C" (the glyph's mask from Chromium, 700 36 px DM Sans) against everything painted after it. In this view the "C" of each of the 9 atoms nearest the viewer is wholly visible with 3 px to spare, no bond (another atom's or its own), ring, chip or the edge bar lies over any ink of any "C", and 6 back atoms have their "C" partly under a nearer sphere. Step 01's own direction (−0.6, 0.25) fails the rule: the bond face (½, ½, 1) to inside (¾, ¼, ¾) lies over 7% of the "C" of inside (¼, ¼, ¼), and three back face atoms are touched by their own bond. No view in the search is clean and fits the panel with its bar inside the 12 px margin (Deviation 1).
- `cellView` keeps the cell centred in the panel's height unless the cell and its bar need more than the panel gives inside its 12 px margins; then the top spheres stay 12 px below the panel's top border (smallest margin 12.9 px, all 74 bench stages and 77 placed stages pass the unchanged panel-margin assertion) and the bar takes the rest: its tick ends come about 4 px inside the panel's bottom border.
- `meta().close` (both close-up functions) now reports, from an ink-level test run in the animation (`hidden()` and `sumUp()`): `view`, `faces` (cell), `front` {atoms 9, hidden 0}, `covered` (labels with any ink hidden), `coveredAtoms` (each by its place, its half, the share of its ink under a sphere, another atom's bond, its own bond, a ring, the edge bar, and the item over it), `bySphere`, `byBond`, `byOwnBond`, `byRing`, `byLine`, `maxHidden` and `chipGap` (the gap from the drawing to the text and chip column on the right). On `cell` and `across`: covered 6, all back atoms, all by a sphere only: corner (0, 0, 0) 67% under face (½, ½, 1); face (½, ½, 0) 66% under corner (1, 1, 1); inside (¾, ¾, ¼) 43% under corner (1, 1, 1); inside (¼, ¼, ¼) 41% under face (½, ½, 1); face (0, ½, ½) 27% under inside (¼, ¾, ¾); face (½, 0, ½) 27% under inside (¾, ¼, ¾); byBond 0, byOwnBond 0, byRing 0, byLine 0; chipGap 208 px (`cell`) and 238 px (`across`). On `four`: no "C" under a sphere, another atom's bond, a ring or a chip; the new count also sees what 01a's count left out, the lit atom's own bond (the stick toward neighbor 2) over 3% of its "C" ink (`four` is unchanged; Deviation 2).
- Assertions (`scratch-check.js` and `chem.js`, the same conditions): `four` "5 atoms drawn, no ghost atoms, ball and stick (45.6 pm, 30 px or more), rings 3 px or less; no "C" under a nearer sphere, another atom's bond, a ring or a chip (the lit atom's own bond may touch its own "C", as in the accepted step 01a)"; `cell` and `across` each "the 18 atoms that touch the cell, its 16 bonds and 12 edges, no ghost atoms, ball and stick (45.6 pm, 30 px or more), no rings; a three-quarter view (0.4 rad or more off a cube axis, 0.3 rad or more from above; each of the three faces in sight 100 px or more)" and "the "C" of each of the 9 atoms nearer the viewer wholly visible; no "C" under a bond (its own included), a ring, the edge bar or a chip; only back atoms have a "C" partly under a nearer sphere, each keeping a quarter of its ink or more". The 12 px panel-margin assertion (`PANEL53`) is unchanged.

**Item 2, exponents in check options** (`css.css`; crops `crops/item2-s15f5-optionA-{light,dark}.jpg`, `item2-s15f6-optionA-answer-*.jpg`, `item2-s15f5-check-*.jpg`): `.opt:has(sup){padding-top:8px}`, `.acc .check.c36 .opts.col1 .opt:has(sup){padding-top:12px}` (slide 15's narrow column, where option A wraps), `.check.tight .opts.col1 .opt:has(sup){padding-top:8px}` (slide 7's setups, whose own rule set 2 px). Measured on every frame in both themes (the sup's ink top from the font metrics against the inner edge of the option's top border, `logs/item2-exponent-clearance.txt`): every option with a `sup` now clears its border by 5.0 px or more (slide 15 option A 5.0, was −3.0; slide 7 options A and B 5.1, were −0.9; the one-line options on slides 4, 6, 8 to 11, 16, 17 and 23 5.0, were 1.0); the bank chips stay at 4.0.

**Item 3, slide 2's footer** (`gen_slides.py`: `data-ref` "Reading §5.3 opener", was "Reading §5.3 opener (Lesson 5.1's nickels)"; crops `crops/item3-s02f4-footer-*.jpg`, `item3-s02f6-footer-*.jpg`): the footer label "Hook · Reading §5.3 opener" is on one line on all 7 frames of slide 2 (it wrapped on s02f4 and s02f6), and no footer label of the deck wraps on any of the 179 frames in either theme (`logs/item3-footer-lines.txt`). Slide 3 uses the same reference.

**Item 4, blueprint numbers** (`unit5/blueprint.html`): the deck's slide numbers after item 1 are those of the brief (25 slides; Checkpoint routine 19, Checkpoints 1 to 3 on 20 to 22; Predictions and exit ticket 23; Rate your learning 24), so the changes are made as listed, numbers only. `git diff 8037c9b -- unit5/blueprint.html` (six lines; only digits, "to" and commas change):
```
@@ section l53, objectives table
-…<td>5.3.1</td>…<td>5 to 8</td></tr>
+…<td>5.3.1</td>…<td>6 to 10, 18</td></tr>
-…<td>5.3.2</td>…<td>9 to 11</td></tr>
+…<td>5.3.2</td>…<td>11, 14, 15</td></tr>
-…<td>5.3.3</td>…<td>12 to 14</td></tr>
+…<td>5.3.3</td>…<td>16 to 18</td></tr>
@@ line 246, Slides and missions
-<li>Deck: 21 slides. Checkpoints 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21.</li>
+<li>Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.</li>
@@ line 338, C.8(A) molar mass and grams
-<td>Deck 5.2, slides 5 to 15; Deck 5.3, slides 5 to 8</td>
+<td>Deck 5.2, slides 5 to 15; Deck 5.3, slides 6 to 10, 18</td>
@@ line 339, C.8(B)
-<td>Deck 5.1, slides 16 to 20; Deck 5.3, slides 5 to 14</td>
+<td>Deck 5.1, slides 16 to 20; Deck 5.3, slides 6 to 11, 14 to 18</td>
```
(the full diff is `logs/blueprint.diff`; the word diff shows the replaced tokens only: 5→6, 8→10, 18; 9 to 11→11, 14, 15; 12→16, 14→18; 21→25, 15→19, 18→22, 19→23, 20→23, 21→24; 5→6, 8→10, 18; 5→6 to 11, 14, 14→18). xcheck's dry run reads them back: deck 25, checkpoints 19 to 22, predictions 23, exit 23, rating 24; C.8(A) slides 6, 7, 8, 9, 10, 18 equal to the union of 5.3.1; C.8(B) 6 to 11, 14 to 18 equal to the union of 5.3.1 to 5.3.3.

**Item 5, kit records.**
- `tools/slides-kit/README.md`: the deck list names `unit5/slides-5-3.html`; the opening paragraph names `docs/handoff-5-3.md` for 5.3; the layout table says 5.3 has a `gen_scratch.py` and lists `docs/handoff-5-3.md`; the build block has `python3 build.py 5 3  # 5.3 -> unit5/slides-5-3.html`; the marker convention names lesson 5.3's markers (`01-head-53`, `02-runtime`, `02b-shared`, `sims-53`, `slides-53`, CSS `css-53`); "Add a lesson" step 2 gives 5.3's `file`, `blueprint` and `matrix` (and that it carried `"built": false` until its deck step), step 4 names `python3 build.py 5 3` and the rejected 5.3 deck. Nothing else in the README changed (the xcheck form description and its dry-run example keep 5.1 as their example).
- `tools/slides-kit/docs/handoff-5-3.md` (new, in the pattern of `handoff-5-1.md`): the deck line, running it and the clicker map (by reference to `handoff-4-1-4-2.md`) with 5.3's timers, the 25 slides by period (title, template, footer reference, frames, minutes, check), the six animations with their stages per slide, live stages and reduced motion, the Unit 5 color code and the four lesson tokens (light and dark), the lesson's own checks (`chem.js` with the panel-margin assertion and the diamond's label rule, `scratch-check.js`, `zoomchecks.js`, `budget.json`), the known limitations (the `.zflow` dependency, the 250 × 130 px zoom-unit minimum, slide 12's table zoomed by column, covered back labels on the crystal and the cell, the cell's edge bar near the panel's bottom border, lines not recorded by the overlap instrumentation, the 4.1/4.2 handoff's limitations) and the blueprint form.
- `registry.json`: no value is wrong, so it is unchanged (checked: file, title, description, periods [[1, 12], [13, 25]], checks 10, markers, css, keys_cfg (s13's frame 1 starts its 90 s timer, s02 has no timer, s06-c2 exists, notes at s10 frame 3), extras_cfg (`#10.3` is the turning crystal, frame 4 shows `s10-p4`, 25 slides), blueprint, matrix and mentions; the keys, extras and xcheck audits pass with them).

## Verification

**Bench** (`build.py 5 3 --scratch --out <scratch>/scratch53.html`, 212,111 B, md5 4f2d976b2eb18ccaccf98ce9b40cb497, built with every change of this step): `suite.py 5 3 --deck <that file> --only walk,back,fonts,layout,render3d,zoom --theme light` 6 of 6 PASS (476 s); extras by hand with the bench's crystal in `EXTRAS_CFG` (`#40.0`, `#x40-sim canvas`, `x41-lab`, 74; the registry is not touched) PASS; `scratch-check.js` PASS 557 of 557 (555 in 01a, + 2: the cell's and across's label rule now has its own assertion beside the view assertion). Logs `logs/bench-*`.

| Bench audit | Verdict | Line |
|---|---|---|
| walk | PASS | walk light: 74 states, max empty 22% (s42f0), PASS |
| back | PASS | back: 74 forward, 74 back, PASS |
| fonts | PASS | fonts: PASS |
| render3d | PASS | render3d: PASS |
| zoom | PASS | 583 zoomed states over 74 frames (re-flow 9, transform 574), min fill 63%, Back tests 74, PASS |
| layout | PASS | 74 frames, overlap 0 intersections, no baseline, 2975 boxes, 11 covered canvas labels, 74 of 74 canvases instrumented, live 1 frame at two moments, PASS |
| extras (by hand) | PASS | extras: PASS |
| scratch-check | PASS | scratch-check 5.3: PASS 557 assertions (smallest panel margin 12.9 px on cell and across, 60.1 px smallest sphere) |

**Deck** (`build.py 5 3`, then `python3 tools/slides-kit/suite.py 5 3 --theme both --matrix --out <scratch>/kit-out-53-final`, 3,430 s): **23 of 23 PASS, 0 fail** (`logs/suite-both-matrix-final.txt`, `json/suite.json`).

| Audit | Light | Dark | Verdict line |
|---|---|---|---|
| walk | PASS | PASS | 179 states, max empty 22% (s12f8), both themes |
| back | PASS | PASS | 179 forward, 179 back |
| fonts | PASS | (run once, light) | fonts: PASS |
| keys | PASS | | keys: PASS 48 checks |
| readability | PASS | | readability: PASS |
| print | PASS | | stage hidden=true, 25 slides, 179 frame lines, 13 PDF page(s) (`sheets/runsheet-5-3.pdf`) |
| render3d | PASS | | render3d: PASS (both themes in one run) |
| extras | PASS | | extras: PASS |
| chem | PASS | | chem53 (deck): PASS 346 checks (344 in 01a, + 2: the label rule of cell and across) |
| timing | PASS | | period 1 39.5 min, period 2 46.75 min |
| supgap | PASS | | 141 symbol+charge pairs checked |
| zoom (matrix on) | PASS | PASS | 1257 zoomed states over 179 frames (re-flow 401, transform 856), min fill 63%, Back tests 25, the 2 generic and the lesson's 21 zoom checks PASS; matrix below |
| click | PASS | | 10 graded checks, 3 Predict-now questions, 51 assertions |
| layout | PASS | PASS | 179 frames, 26 visible option lists (row 8, stacked 18), max empty 22%, clipped or ellipsized text 0, **overlap 0 intersections on 0 frames, no baseline**, 5927 boxes, 11 covered canvas labels (all the turning block's back atoms on s10f3 and s10f3@live1; none on cell or across), 27 spheres scenes, 12 of 12 canvases instrumented, live 1 frame at two moments |
| xcheck | PASS | | **xcheck: 75 of 75 pass** (no failing line; was 55 of 70 with the old numbers) |
| contact | PASS | PASS | contact-{light,dark}-1.png (99 shots), -2.png (80 shots) |
| zoomsheet | PASS | PASS | zoomsheet-{light,dark}-1.png (95 shots) |

**The zoom matrix** (`logs/zoom-matrix-summary.txt`), in each theme: 12 cells, the viewports 1024 × 768, 1366 × 768, 1536 × 864 and 1920 × 1080, each at scale 1, 1.25 and 1.5 (each loaded at another size and resized before zooming), 415 zoomed states measured per cell (4,980 per theme), **0 fails** in every cell, PASS in both themes; the main pass's minimum fill is 63% in both themes (1,257 zoomed states); `zoom-*-matrix/` holds no failure shots.

**5.1 cross-check** (`logs/suite-5-1-xcheck.txt`, `logs/xcheck-5-1.log`): `suite.py 5 1 --only xcheck --out <scratch>/kit-out-51-xcheck` first stopped on a missing `walk-light.json` (xcheck reads the walk's footer cues from the same folder; the README says to run walk in light theme first); after `suite.py 5 1 --only walk --theme light` into the same folder (197 states, PASS), the same command gives **xcheck: 60 of 60 pass**, among them "5.1 matrix row C.8(B): one row carries "Deck 5.1, slides …" … slides "16 to 20"" and "5.1 C.8(B) "slides 16 to 20" equal the union of the slides of 5.1.3, 5.1.4".

**Rebuild**: `build.py --all`: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98 (unchanged), 5.3 44876806ce72dfde1cc9639f00d621d2 (the audited deck).

**Readability, layout and ellipsis (step 01 V6), both themes**: readability PASS (FK, sentence length and the 35-word frame budget; theme-independent); layout PASS in light and dark (no 2 + 1 option list, no clipped or ellipsized text, no frame more than one third empty, 0 overlaps in the DOM and on every canvas); the built deck holds no "…" character anywhere, and "..." only inside the runtime's code comments and JavaScript spread syntax (none in the slides part, the notes or any drawn string).

**Item checks**: item 1, `meta()` of the placed `cell` and `across` as listed under Done (chem lines 273, 274, 276, 277) and the crops; item 2, `logs/item2-exponent-clearance.txt` (every option with a `sup` 5.0 px or more in both themes); item 3, `logs/item3-footer-lines.txt` (no footer label on two lines on any of the 179 frames, both themes).

Artifacts (`workshop/artifacts/02/`, JPEG and text only besides the run-sheet PDF): `crops/` (14: items 1 to 3 in both themes), `sheets/contact-{light,dark}-{1,2}-{1,2}.jpg` (each sheet cut in two to stay under 800 KB; 580 to 742 KB), `sheets/zoomsheet-{light,dark}-1-{1,2}.jpg` (566 to 587 KB), `sheets/runsheet-5-3.pdf`; `logs/` every audit log of the final run (both themes), `suite-both-matrix-final.txt`, `overlap-{light,dark}.txt`, `zoom-matrix-summary.txt`, the bench logs, the 5.1 xcheck logs, `blueprint.diff`, `item1-view-search.txt`, `item1-pixel-compare.txt`, `item2-exponent-clearance.txt`, `item3-footer-lines.txt`; `json/` the final run's JSON (both themes) and `xcheck-5-1.json`.

## Repo state

- `unit5/slides-5-3.html`: 281,102 bytes, 2,560 lines, md5 **44876806ce72dfde1cc9639f00d621d2** (was 60cbc58edc70c72f21207270d2c4c6cd), built by `build.py 5 3`; `build.py --all` reproduces it.
- Reference decks after `build.py --all`, unchanged: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98.
- `unit5/blueprint.html`: md5 **6d83b925afd23ae20e049d4fc252458b** (was 5975fb9cdfa6f57cef0cdb26a5f623be); six lines changed, numbers only (Item 4).
- `unit5/index.html` untouched (the 5.3 Slides link is switched on at the merge, on the teacher's word); `registry.json` untouched.
- Since the brief's commit 8037c9b: `tools/slides-kit/parts/lessons/5-3/` (`sims.html`, `css.css`, `gen_slides.py`, `slides.html`, `scratch-check.js`, `chem.js`), `unit5/slides-5-3.html`, `unit5/blueprint.html`, `tools/slides-kit/README.md`, `tools/slides-kit/docs/handoff-5-3.md` (new), `workshop/artifacts/02/**`, this report.
- `git status --short` (over HEAD 2db23f2, the orchestrator's second snapshot, which already holds every part, the deck, the blueprint, the README, the handoff, the crops, the bench logs and a draft of this report):
```
 M workshop/reports/02-final.md
?? workshop/artifacts/02/json/
?? workshop/artifacts/02/logs/back-dark.log … zoomsheet-light.log (the final run's audit logs, overlap texts, the suite and matrix summaries, the 5.1 xcheck logs)
?? workshop/artifacts/02/sheets/
```

## Deviations
1. **The edge bar of the angled cell comes about 4 px inside the panel's bottom border.** With the bar unchanged (46 px below the front lower edge, ticks to 1.4 × that) and spheres of 60 px, the clean view needs about 426 px for the cell and its bar; the panel gives 419 px inside its 12 px margins (y 16 to 435 of a 451 px panel above the 236 px band). The spheres and every label keep 12.9 px or more (the panel-margin assertion, which covers labels and shapes, passes unchanged); the bar is a line and is not covered by it. The alternative that fits every margin (yaw −1.07, pitch 0.33) puts the bar under the cell's narrow face (113 px) and lets the own bond of two back face atoms lie over 2.4% of their "C"; the search found no view that is clean, keeps the bar under the wide face and fits (logs/item1-view-search.txt). I chose the view that meets the brief's label rule in full.
2. **The label test is stricter than 01a's.** It works on the glyph's ink and counts every item painted after the label, an atom's own bond included (01a's count used the em box and left own bonds out). The cell's view is clean under it, own bonds included. `four`, unchanged, shows under it the lit atom's own bond over 3% of its "C"; its assertion keeps 01a's condition (no "C" under a sphere, another atom's bond, a ring or a chip) and bounds that own-bond touch at 5% on the lit atom only.
3. **The brief counts "seven changes" in the blueprint; its list names six** (line 246, the three Slides cells of `l53`, the 5.3 parts of lines 338 and 339). The diff holds exactly those, on six lines, and nothing else.
4. **The 5.1 xcheck needed a light walk first** in its output folder (Open question 2): the brief's command alone stopped on the missing `walk-light.json`; with the walk run there first, the same command passes 60 of 60.

## Open questions
1. **The cell's edge bar** (Deviation 1): keep the angled view with the bar's ticks about 4 px inside the panel's bottom border, or take the alternative that keeps every margin (yaw −1.07: the bar under the narrow face, two back "C" touched by their own bond)? A third way, not taken because the brief keeps them unchanged, would be a shorter tick below the bar or a smaller band under the panel.
2. **`suite.py <U> <L> --only xcheck` needs a `walk-light.json` in its output folder**; on a fresh folder it stops with a file error instead of a FAIL line. The README says to run walk first; the suite could run (or demand) the light walk when xcheck is asked alone. A kit change, not made.
3. **`four` under the stricter label count**: the lit atom's own bond covers 3% of its "C" (unchanged since 01a, which the teacher accepted). Keep, or ask for a `four` view that clears it in a later step?
4. Carried, kit round (in the handoff): the 250 × 130 px zoom-unit minimum (neighbor fragments in small zoomed part units), the `.zflow` dependency, slide 12's table zoomed by column.
