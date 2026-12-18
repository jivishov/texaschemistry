# Report 02: Final step for deck 6.5 (slide 8 footer, blueprint numbers, the C.9(C) rows, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Lesson: 6.5 · Commit: none (working tree on `claude/gifted-clarke-5610fz` at 73fea64; nothing staged or committed, as the brief asks)

## Done

### 1. R1, slide 8's footer: done
- `tools/slides-kit/parts/lessons/6-5/gen_slides.py`, slide `s08`: the reading reference "Reading §6.5.1" is now "Reading §6.5.1 and §6.5.2", in the form slide 14 uses. Nothing else on the slide changed.
- Neither `chem.js` nor `zoomchecks.js` asserts slide 8's footer: `chem.js` collects the footers but asserts none of slide 8's. So no assertion changed.
- `python3 build.py 6 5` rebuilt the deck. `unit6/slides-6-5.html` changed by one line, the `data-ref` of `s08`. The generated `parts/lessons/6-5/slides.html` also changed by one line.
- Deck: md5 `85edcf75683f673a0e3e4bdaa4a54035`, 345,604 bytes, 2,988 lines. The 01 deck was `06595600b39a5f47b3774bdc4bd675a1`.
- Effect in xcheck: slide 8 now carries 6.5.2. The two slide-8 lines pass:
  - "6.5.2 → slide 8 (Count the batches): exists and carries 6.5.2"
  - "6.5 C.9(D) → slide 8 …"
- A side effect is reported under Open questions 1: on slide 8's last frame (`s8f7`), the longer footer wraps to two lines beside the long cue "Next ▶ slide 9: Flask 2, calculated". The other seven frames of slide 8 keep it on one line.

### 2. Blueprint, numbers only: done
`unit6/blueprint.html` has exactly the ten edits on nine lines, made as byte-level line replacements. Line endings are LF, with no CR.

| Line | Edit |
|---|---|
| 109 | the `package` "Teach" line gains ", 26 in Lesson 6.5" |
| 287 to 289 | the `l65` Slides cells: 6.5.1 "6 to 7", 6.5.2 "8 to 12", 6.5.3 "15 to 18" |
| 306 | the `l65` card's first item: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." |
| 366 | the matrix row "C.9(C) mass relationships": "…; Deck 6.5, slides 15 to 17" |
| 367 | the matrix row "C.9(C) gas volume relationships": "Deck 6.5, slide 18; …" |
| 369 | the matrix row "C.9(D)": "Deck 6.5, slides 6 to 12" |
| 380 | the `assess` paragraph gains "slide 4 in deck 6.5" and "slide 24 in deck 6.5" (two edits) |

Line 336, the `l66` card, keeps its old deck line.

The 2f checks all pass:
- `git diff --numstat unit6/blueprint.html` gives `9	9`.
- md5 `69458feed2d42f067dd7bf3da0c94138`, 63,217 bytes.
- `diff <(git show HEAD:unit6/blueprint.html) unit6/blueprint.html` equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte (`cmp` is silent).
- `git diff unit6/blueprint.html` is saved as `artifacts/02/blueprint-diff.txt`.

### 3. xcheck reads several rows of one code together: done
- `tools/slides-kit/audits/xcheck.js`: I applied `xcheck-ref/xcheck-proposed.diff` exactly (three hunks) and added one header line under the `form "unit6"` lines:
  `//     When several rows carry the code and name the deck (6.5's two C.9(C) rows), their slide lists, first cells and objectives cells are read together.`
  Nothing else changed. To check this, I applied the proposed diff to a copy of HEAD's file; it differs from mine by that one comment line only. New md5 `aec96278efb424d8fa119018060bc84a`; HEAD's is `b0eb6d4b7c1147fac30a98e36a28c556`.
- **5.1 to 6.4 dry run** (new `xcheck.js`, edited blueprint), saved as `artifacts/02/xcheck-dry-51-64.txt`. Its 56 lines are byte-identical to the 5.1 to 6.4 part of `xcheck-ref/dry-before-current-blueprint.txt`, path included. The last line differs:
  - mine: "every item found" (exit 0)
  - the reference: "1 item(s) not found", because its run included 6.5 on the old numbers
- **`suite.py 6 4 --only walk,xcheck --theme light`:**
  - walk light 175 states, PASS
  - **xcheck 123 of 123** (`artifacts/02/xcheck-64/`)
  - HEAD's `xcheck.js`, run on the same walk with the same `XCHECK` value, writes a log byte-identical to the new one (`xcheck-64/xcheck-log-with-HEAD-xcheck-js.log`). With one row per code, the labels and verdicts are unchanged.
- **6.5 dry run** (`artifacts/02/xcheck-dry-65.txt`): equal to the 6.5 part of `xcheck-ref/dry-after-scratch-blueprint.txt` apart from the blueprint path. It reads `C.9(C) "15 to 17, 18" (2 rows)`, the row "C.9(C) mass relationships + C.9(C) gas volume relationships", slides 15, 16, 17, 18 against the union of 6.5.3 15, 16, 17, 18 "(equal)", and ends "every item found", exit 0.
- **`suite.py 6 5 --only walk,xcheck --theme light`:** **xcheck 131 of 131** (`artifacts/02/xcheck-65/`).
  - 131 is the forecast's 130 plus the slide 18 line.
  - The two C.9(C) lines now pass: "matrix row C.9(C): 2 rows carry … and their objectives cells name 6.5.3" and "C.9(C) "slides 15 to 17, 18" equal the union …".
  - The two slide-8 lines also pass.
  - HEAD's `xcheck.js` on the same walk gives 128 of 130, and fails exactly the two C.9(C) lines (`xcheck-65/xcheck-log-with-HEAD-xcheck-js.log`).
- The registry's 6.5 `teks_rows` stays `{"C.9(D)": ["6.5.1", "6.5.2"], "C.9(C)": ["6.5.3"]}`.

### 4. Dark theme: done, no fix needed
- **`suite.py 6 5 --theme dark`** (`artifacts/02/dark-first/`): 16 of 17 PASS.
  - walk dark 168 states, back dark, fonts dark, keys, readability, print, render3d, extras, chem 235, timing, supgap, zoom dark (952 states, min fill 63%), click (55 assertions), layout dark (overlap 0), contact dark and zoomsheet dark all pass.
  - xcheck stopped, as the brief expected: `ENOENT … walk-light.json`, because a dark-only run has no light walk. It passes in item 5's run.
  - Nothing failed, so no lesson part changed for the dark theme.
- **Checks by eye** on the dark contact and zoom sheets and on full dark frames (`artifacts/02/frames/`, listed in `frames/frames.txt`). Everything below reads on the dark panel:
  - **`sandwich`:** the bread and cheese slices with their `--ink` outlines, the recipe line with its `--e` counts, the pile labels, and the chips "5 sandwiches", "bread: used up first" and "cheese: left over".
  - **`flasks`:** the `--acid` tint with the `--metal` ribbon and its `--ink` edge, the balloons with their outlines, the flask labels and `--warm` masses, "4.38 g HCl in every flask", the status chips on `--card2`, the volume labels, "at 25 °C and 1 atm", the caption and the badge.
  - **`batches`:** the Mg, Cl and H discs with their `#10201c` symbols and `--ink` outlines, the bonds, the row counts with `--e` numbers, the tally chips and the ring, the batch chip, the three caption lines and the badge. The divider is faint (see the contrast table).
  - **`limitBars`:** the table with `--warm` masses, `--accent` amounts and bold `--e` coefficients, the bars and their edges, the limiting bar's `--ink` outline, "runs out first" and "left over" on `--card2`, the "equal" bracket and chip, and the fuel cell's mass bars.
  - **`stoichMap`:** the stations and their fills, the arrows with `--muted` factors, the setup line's quantity colors, the 3 px `--bad` strikes, the ring, slide 15's wrong start with its `--bad` outline, its word and its struck 0.243 g, and the liters station with "× 24.5 L/mol" and "25 °C and 1 atm".
  - **The four safety badges.**
  - **Picks:** a wrong pick and a right pick on slide 6's check, and the Predict-now picked option.
- **Contrast** (`artifacts/02/contrast.txt` and `contrast.json`): measured on the final deck in both themes, with the deck's own tokens per theme and every DOM text element on every frame. Every group passes its minimum; the table is under Verification.

### 5. Final suite: done
`suite.py 6 5 --theme both --matrix --out <scratch>/final` ran in the background to the end: **"== 6.5: 23 of 23 pass, 0 fail, 2891.2 s"**, exit 0.
- Every audit's line is under Verification.
- **xcheck:** 131 of 131.
- **Zoom matrix:** 12 of 12 viewport and scale combinations pass in each theme.
  - Viewports 1024×768, 1366×768, 1536×864 and 1920×1080, each at ×1, ×1.25 and ×1.5, each loaded at another size first.
  - 303 zoomed states per combination: 3,636 per theme, 0 fails.
- **Layout:** overlap 0 intersections on 0 frames in both themes, no baseline; clipped or ellipsized text 0.
- **chem.js:** the suite runs it light, PASS 235 checks. On its own in the dark theme (`DECK=… OUT=… node parts/lessons/6-5/chem.js dark`, from the kit folder, as `suite.py` runs it), it also gives PASS 235 checks (`artifacts/02/chem-dark/`).
- **`build.py --all`:** the eleven reference decks are byte-identical, and 6.5 stays `85edcf75…` (`artifacts/02/build-all.txt`; md5s under Repo state).

### 6. Rebuild check: done
- What I compared:
  - the 01 deck, taken as `git show HEAD:unit6/slides-6-5.html` (md5 `06595600b39a5f47b3774bdc4bd675a1`, the deck report 01 built), against the current deck
  - each frame's text, dumped by a scratch tool: title, `data-ref`, footer `#sec`, `#cue` and `#count`, the visible DOM text of the slide, the frame's note, and every visible animation's `meta()` texts (168 frames)
- The diff (`artifacts/02/frametext/frametext-diff-01-02.txt`, 48 lines) shows only slide 8's `ref` and `sec` lines, on its 8 frames (`s8f0` to `s8f7`): "Reading §6.5.1" → "Reading §6.5.1 and §6.5.2". Nothing else differs.
- The current deck's frame texts are identical in the light and dark themes (`frametext-02-deck-light.txt`, `frametext-02-deck-dark.txt`).
- `sims.html` did not change, so the bench was not re-run (01: 521 assertions).

### 7. README: done
`tools/slides-kit/README.md`: 11 lines added, 3 changed, every other line kept.
- The opening deck list gains `unit6/slides-6-5.html`.
- The handoff sentence gains "`docs/handoff-6-5.md` for 6.5".
- The `gen_scratch.py` row reads "… 6.3, 6.4 and 6.5 have one".
- The docs table gains the row "`docs/handoff-6-5.md` | the 6.5 handoff (deck facts, timers, animations and stages, the sandwich hook, the flasks and their balloon scale, the particle model and its sizes, the amount ÷ coefficient bars, the conversion map grown for limits, excess and liters, safety badges, limitations, blueprint form)".
- The build line is `python3 build.py 6 5                                   # 6.5 -> unit6/slides-6-5.html`.
- The markers paragraph gains "Lesson 6.5 (built, `unit6/slides-6-5.html`): `01-head-65`, `02-runtime`, `02b-shared`, `sims-65`, `slides-65`, and the CSS marker `css-65` (it has a `css.css`)."
- The xcheck section gains a bullet: "Forms `"unit5"` and `"unit6"`: the rows of one code that name the deck are read together (6.5's C.9(C) mass and gas volume rows), so their slide lists together equal the union of the code's objective slides and their objectives cells together name the objectives."
- The xcheck section also gains the 6.5 dry-run example, `"lesson": "6.5"`, `"section": "l65"`, `"next": "l66"`, `"form": "unit6"`, the `teks_rows`, three objectives, with the comment "# the same for 6.5 (its two C.9(C) rows read together)". It runs and exits 0.
- No other README list names a 6.4 lesson file without its 6.5 counterpart (`grep`).

### 8. Handoff: done
`tools/slides-kit/docs/handoff-6-5.md` (new): 296 lines, 33,757 bytes, md5 `fbe82f2cf86ba875c596ee56ab7fc836`. It follows `handoff-6-4.md`'s structure and length (296 lines).
- **Deck facts:** 26 slides, 168 frames, 11 checks C A B A C B A C B A C, Predict now B C A, periods and minutes from `budget.json`, the build and suite commands, the markers, step 02's final run, the rejected old deck never read, and the README's active-deck line.
- **Timers,** read from the deck: s3 60 s, s12 90 s, s13 90 s, s14 90 s, s19 4 min, s21 to s23 30/60/90 s, s24 3 min.
- **The five animations:** a 57-stage table, the bench counts (58 frames, 521 assertions), the motion numbers (segments, rests, peak 379.8 px/s, the 6.75 s, 39.8 s and 30.65 s plays and their frame minutes) and reduced motion.
- **Models:**
  - the particle model: sizes and why, bonds, rows, counts, tally, the rounding caption on `f4` only, the three caption lines
  - the flasks: balloon scale 51 px × ∛(V ÷ 1.47 L), flat 30 px, ribbon scale, the caption, badge
  - the bars and the map: the four growths, the wrong start's computed 0.243 g, the liters station with "25 °C and 1 atm"
  - the sandwich hook
- **Safety and color:** the four safety badges and where each goes (76 frames); the color code in light and dark with item 4's measured ratios; the `--acid` tint.
- **Teaching choices:** answer letters; readability and report 01's prose cuts.
- **Known limitations:** those of review 01, plus two from step 02 (the dark theme, slide 8's last-frame footer).
- **For 6.6:** slide 26's line, slide 18's liters station and its Unit 7 card, the gas row "Deck 6.5, slide 18; Deck 6.6, …", the 6.6 deck moving to `old-slides/`, the `l66` card's old line 336, and the several-rows rule.
- **The blueprint form:** the ten edits and the xcheck change.

### 9. Registry: no change
`tools/slides-kit/registry.json` is unchanged (md5 `592a78364399d1b09594117df729befd`). No test needed a change; `built` stays true.

## Verification

### Final suite, both themes, matrix on
`== 6.5: 23 of 23 pass, 0 fail, 2891.2 s` (`artifacts/02/final/suite-run.txt`). Each audit's line:

| Audit | Light | Dark |
|---|---|---|
| walk | PASS 168 states, max empty 29% (s13f3) | PASS 168 states, max empty 29% (s13f3) |
| back | PASS 168 forward, 168 back | PASS 168 forward, 168 back |
| fonts | PASS (the suite runs fonts once, light) | PASS in the dark-only run (`dark-first/`) |
| zoom | PASS 952 zoomed states over 168 frames, min fill 63%, Back tests 21; matrix 12 of 12, 3,636 states, 0 fails | PASS, the same counts; matrix 12 of 12, 3,636 states, 0 fails |
| layout | PASS 168 frames, 28 option lists (17 stacked, 11 row), max empty 28% (s19f7), clipped 0, overlap 0 intersections on 0 frames, no baseline, 5,361 boxes, 16 of 16 animations instrumented | PASS, the same counts |
| contact | PASS 102 + 66 shots | PASS 102 + 66 shots |
| zoomsheet | PASS 102 + 14 shots | PASS 102 + 14 shots |

The audits that run once:

| Audit | Result |
|---|---|
| keys | PASS 48 checks |
| readability | PASS |
| print | PASS, stage hidden, 26 slides, 168 frame lines, 20 PDF pages |
| render3d | PASS |
| extras | PASS |
| chem | PASS 235 checks (light); dark on its own: PASS 235 checks |
| timing | period 1 44.5 min, period 2 45.75 min, PASS |
| supgap | 73 symbol+charge pairs, PASS |
| click | 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| xcheck | 131 of 131 pass |

The zoom matrix per theme (`artifacts/02/final/matrix-summary.txt`):

| Viewport | Loaded at | ×1 | ×1.25 | ×1.5 |
|---|---|---|---|---|
| 1024×768 | 1366×768 | 303, 0 fails | 303, 0 fails | 303, 0 fails |
| 1366×768 | 1536×864 | 303, 0 fails | 303, 0 fails | 303, 0 fails |
| 1536×864 | 1920×1080 | 303, 0 fails | 303, 0 fails | 303, 0 fails |
| 1920×1080 | 1024×768 | 303, 0 fails | 303, 0 fails | 303, 0 fails |

The light and dark matrices are the same: 12 of 12, 3,636 zoomed states, 0 fails each.

### Contrast (item 4), light / dark, WCAG ratio
Minimums: text 4.5; disc symbols 3; shapes and strokes 3, or an outline that reaches it.

| Row | Light | Dark |
|---|---|---|
| Canvas labels, formulas, flask and volume labels `--ink` on the panel | 13.80 | 14.38 |
| Factor text, captions, the bar labels ("Mass", "Batches"), the model's headers, "25 °C and 1 atm" `--muted` on the panel | 7.02 | 8.23 |
| The `--e` coefficients and counts on the panel | 6.95 | 7.60 |
| Masses `--warm` / amounts `--accent` on the panel | 6.18 / 8.13 | 9.42 / 8.38 |
| The mistake's word "from the excess reactant" `--bad` | 6.05 | 7.66 |
| Station text on its fill: gram / mole | 5.12 / 6.55 | 6.50 / 5.85 |
| The liters station's text `--ink` on `--card2` | 12.65 | 14.25 |
| Status chips' text ("used up", "left over", "runs out first", "equal") on `--card2` | 12.65 | 14.25 |
| Tally and batch chip text `--e` on their tint | 5.60 | 5.48 |
| Canvas safety badge text on its fill | 6.13 | 6.30 |
| Bars table on `--card`: heads and molar masses / formulas / masses / amounts / coefficients | 7.08 / 13.92 / 6.23 / 8.20 / 7.01 | 7.70 / 13.46 / 8.82 / 7.85 / 7.11 |
| The 3 px `--bad` strike, the wrong-path outline and the struck result, on the panel | 6.05 | 7.66 |
| The ring: `--warm` / `--accent` / `--ink` | 6.18 / 8.13 / 13.80 | 9.42 / 8.38 / 14.38 |
| Station outlines and arrows (`--muted`) | 6.18 to 13.80; arrows 7.02 | 8.38 to 14.38; arrows 8.23 |
| Bar edges: mass / batch / the limiting bar's 4 px `--ink` | 6.18 / 8.13 / 13.80 | 9.42 / 8.38 / 14.38 |
| Disc outlines (H's included), glass, balloon outline `--ink` on the panel | 13.80 | 14.38 |
| Balloon outline on its tint | 8.44 | 6.03 |
| Ribbon `--metal` on the acid / on the panel; its `--ink` edge on the acid | 4.03 / 4.97; 11.19 | 4.52 / 7.69; 8.46 |
| Bread / cheese `--ink` outline on its tint | 9.72 / 10.95 | 5.11 / 4.61 |
| Disc symbols `#10201c` on Mg / Cl / H | 7.14 / 7.45 / 15.33 | the same |
| Discs on the panel: Mg / Cl / H (reported; their outline carries them) | 2.34 / 2.24 / 1.09 | 7.06 / 7.37 / 15.16 |
| Tints on the panel: balloon / acid / bread / cheese (reported; outlines carry them) | 1.63 / 1.23 / 1.42 / 1.26 | 2.38 / 1.70 / 2.81 / 3.12 |
| The balloon tint on the acid (reported) | 1.33 | 1.40 |
| Bar tints on the panel (reported; edges carry them) | 1.37 to 1.43 | 1.71 to 1.76 |
| The `--line` divider, table rules and the empty pile's dashed outline (reported; separators, see Open question 2) | 1.54 | 1.78 |
| DOM text at full opacity, every frame (1,852 of 1,899 elements per theme) | lowest 5.61 (s19f7 you-do answer, `--ok` on `--card2`), 0 under 4.5 | lowest 6.96 (s19f5 word bank), 0 under 4.5 |
| HTML safety badge `.sbadge` and `.simcap` | 6.94 | 7.70 |
| Picked wrong (slide 6, B): text on fill / letter / feedback line (36 px) | 11.55 / 5.99 / 6.11 | 13.12 / 8.14 / 7.17 |
| Picked right (slide 6, C): text on fill / letter / feedback line | 11.60 / 6.17 / 6.17 | 12.19 / 9.13 / 8.60 |
| Predict now, picked option (`--slide` text on `--accent`) | 8.04 | 8.91 |
| Dimmed options at 0.4 (unpicked in Predict now, not-the-answer on answer frames; shared style; reported) | 2.27 blended | 2.47 to 3.41 blended |

Every group passes its minimum in both themes. The lowest values are:
- canvas text: 5.12 light (gram station), 5.48 dark (chip)
- marks: 4.03 / 4.52 (the ribbon on the acid)
- disc symbols: 7.14

No disc fails on the dark panel.

### Frames and sheets
- **`artifacts/02/frames/`:** 25 JPEG at 1600 × 900, captured settled under reduced motion; `frames.txt` lists each one's frame and stages.
  - The 14 dark frames the brief lists:
    - the last frames of slides 2, 3, 6, 13, 15, 17 and 18
    - s7 `f4/tally` (f4)
    - s8 last (`s7/end`)
    - s10 `fc/div` (f3)
    - s15 `h2/wrong` (f7)
    - s19 last you-do frame (f9)
    - slide 6's check picked wrong (B) and right (C)
  - Light, for the new footer: `light-s08-f0-footer.jpg`, `#sec` "Limiting reactants · Reading §6.5.1 and §6.5.2".
  - 10 extra dark frames for the eye check (prefix `extra-`): the flasks at `b6`, `left` and `vol`, the liters station, the burner, fuel cell and light badges, `fl2/check`, `fl4/mol`, and the Predict-now pick.
- **`artifacts/02/sheets/`:** the final contact and zoom sheets of both themes, split at row boundaries into 18 JPEG, 177 to 539 KB each.
- **`artifacts/02/final/`:** `suite-run.txt`, `matrix-summary.txt`, `logs/` (every audit's log, plus `overlap-light.txt` and `overlap-dark.txt`) and `json/` (every audit's JSON, `suite.json`).
- **No PNG** anywhere under `artifacts/02/`, no per-press folders, nothing over 800 KB.
- **Other artifacts:**
  - `dark-first/`: item 4's dark run
  - `xcheck-64/`, `xcheck-65/`: item 3's runs
  - `chem-dark/`
  - `frametext/`: item 6
  - `contrast.txt`, `contrast.json`
  - `footer-wrap.txt`
  - `build-all.txt`
  - `blueprint-diff.txt`, `xcheck-dry-51-64.txt`, `xcheck-dry-65.txt`
- `workshop/artifacts/02/xcheck-ref/` was not touched.

### Other checks
- `grep -c "…" unit6/slides-6-5.html`: **0**.
- **xcheck:** 6.4 123 of 123; 6.5 131 of 131 in both its runs. The dry-run comparisons are under item 3.

## Repo state

**Changed decks:**
- `unit6/slides-6-5.html`: md5 `85edcf75683f673a0e3e4bdaa4a54035`, 345,604 bytes. It was `06595600b39a5f47b3774bdc4bd675a1`, 345,592 bytes.
- `unit6/blueprint.html`: md5 `69458feed2d42f067dd7bf3da0c94138`, 63,217 bytes. It was `1aaeaa3aacb9f3ca3a828aeb13f78a5c`, 63,156 bytes.

**Reference decks from `build.py --all`, all unchanged:**

| Deck | md5 |
|---|---|
| 4.1 | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `4c00c2f2362c353084281678d3145498` |
| 6.1 | `be282a45170bddce53d8933fc9af9d36` |
| 6.2 | `d6bab391e43f70dd5f4ff86cb0fa5896` |
| 6.3 | `5a2509cce625d89cd171bbe7ccbf23be` |
| 6.4 | `6304c51deec914c3d57f4e020f518264` |

**Other changed files:**
- `tools/slides-kit/audits/xcheck.js`: `aec96278efb424d8fa119018060bc84a`
- `tools/slides-kit/README.md`: `d522cb2e416dddfa4340e39654336df8`
- `tools/slides-kit/docs/handoff-6-5.md`: `fbe82f2cf86ba875c596ee56ab7fc836`
- `parts/lessons/6-5/gen_slides.py`: `45ae02fbca511b2af5a4620b61206396`
- `parts/lessons/6-5/slides.html`: `b4161879d2ef1ccd9d772d8c834a9d60`
- `registry.json`: unchanged, `592a78364399d1b09594117df729befd`

`git status --short`:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/audits/xcheck.js
 M tools/slides-kit/parts/lessons/6-5/gen_slides.py
 M tools/slides-kit/parts/lessons/6-5/slides.html
 M unit6/blueprint.html
 M unit6/slides-6-5.html
?? tools/slides-kit/docs/handoff-6-5.md
?? workshop/artifacts/02/blueprint-diff.txt
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/chem-dark/
?? workshop/artifacts/02/contrast.json
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/dark-first/
?? workshop/artifacts/02/final/
?? workshop/artifacts/02/footer-wrap.txt
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/frametext/
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/xcheck-64/
?? workshop/artifacts/02/xcheck-65/
?? workshop/artifacts/02/xcheck-dry-51-64.txt
?? workshop/artifacts/02/xcheck-dry-65.txt
?? workshop/reports/02-final-6-5.md
```

`workshop/artifacts/02/xcheck-ref/` and `workshop/briefs/02-final-6-5.md` are the orchestrator's and already committed. `unit6/index.html` is unchanged.

No stray processes are left. The scratch files stay under `/tmp/claude-0/s/848291009193/scratchpad/impl02` (`progress.md` there).

## Deviations
1. **Item 6 compared the committed 01 deck directly.** The brief offers two ways: rebuild the 01 deck from `git show HEAD:` copies of my parts, or compare the walk logs' frame texts. I took `git show HEAD:unit6/slides-6-5.html` itself, which is the 01 deck (`06595600…`), and compared full frame texts dumped by a scratch tool. These cover the footer, the visible DOM text, the notes and the canvas texts, which is more than the walk logs hold. The result is the same: only slide 8's footer on its 8 frames.
2. **Extra frames.** Beyond the brief's 15 frames, `frames/` holds 10 extra dark frames (prefix `extra-`). The brief's "last frames" of slides 3, 6 and 18 show no flasks, so these extras are what made the flasks, liters station and badge checks possible. All frames are captured settled, with reduced motion so that each stage is at its end state.
3. **Sheets are split.** The suite writes 3,710 px tall PNG sheets. They are converted to JPEG and cut at row boundaries into pieces of at most 1,337 px, so that each is under 800 KB.

There are no deviations in the deck, blueprint, `xcheck.js`, README or registry work.

## Open questions
1. **Slide 8's last frame now wraps its footer section line to two lines.** On `s8f7`, "Limiting reactants · Reading §6.5.1 and §6.5.2" wraps beside the cue "Next ▶ slide 9: Flask 2, calculated". The second line's bottom is at 898 of 900 px.
   - Nothing is clipped and no audit flags it (layout: clipped text 0; fonts PASS). The 01 deck had no wrapped footer.
   - The same wrap is already in accepted decks: 6.2's `s18f10` and 5.1's `s15f4` (`artifacts/02/footer-wrap.txt`).
   - R1 fixes the wording, and "Nothing else on the slide changes". So I left the section label "Limiting reactants" and the cue as they are.
   - If the teacher wants one line, shortening slide 8's section label or its last cue would do it. That is a one-word change in `gen_slides.py`.
2. **The `--line` separators measure 1.54 light and 1.78 dark against the panel.** These are the particle model's divider, the bars table's rules and the empty bread pile's dashed outline.
   - I read them as separators, not content: the headers "Reactants left" and "Products made", the table's heads and "0 bread" name what they separate. The kit draws every card border in the same token. The light theme was accepted in review 01 at the same ratio.
   - I reported them and did not change them, because no gate fails and the brief says to fix only what fails.
   - If the teacher counts the divider as a stroke under the 3:1 rule, `--muted` (7.02 / 8.23) would carry it. That is a one-token change in `sims.html`, followed by a bench re-run.
3. **The dimmed options are 2.27 light and 2.47 to 3.41 dark when blended.** These are the not-picked options in Predict now and the not-the-answer options on answer frames, at opacity 0.4. They come from the shared runtime's style, used the same way in 6.1 to 6.4. They are reported as a dimming rather than text read at that moment. I did not act on them; a change would be a shared one.
