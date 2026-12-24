# Report 02: Deck 7.3, the final step (items 1 to 7)

Step: 02 · Lesson: 7.3 · Commit: c93fc18f (the base; nothing committed by me)

## Done

### Item 1. Blueprint (`unit7/blueprint.html`)
I applied the six edits of `workshop/artifacts/02/xcheck-ref/blueprint-edits.diff` with `patch -p1`, not a git command.
- md5 `6013229bd76fc7beddf3df49e3642d74`, as the brief expects.
- LF only (0 CR).
- `git diff --numstat`: 6 lines in, 6 out. The changed lines match the reference diff line for line.

The edits, all in section `l73`:
- **Deck line:** "Deck: 23 slides. Checkpoint 17 to 20, predictions revisited 21, CER exit ticket 21, self-rating 22."
- **Objectives' Slides cells:** 7.3.1 "6" and 7.3.3 "11 to 13". 7.3.2 stays "7 to 10".
- **Matrix rows:** C.10(A) "Deck 7.3, slide 6;" and C.10(B) "Deck 7.3, slides 6 to 13".
- **Unit-wide sentence:** "(slide 4 in decks 7.1 and 7.3) are revisited on slide 19 (slide 24 in deck 7.1, slide 21 in deck 7.3)".

### Item 2. xcheck, unchanged
**`suite.py 7 3 --only walk,xcheck --theme light`** (deck abe4d15d, edited blueprint):
- `walk light: 166 states, max empty 31% (s2f0), PASS`
- `xcheck: 104 of 104 pass`

Its `xcheck.log` is byte-identical to `xcheck-ref/xcheck.log`. The final suite's xcheck (item 4, deck dc327a29) also gives `xcheck: 104 of 104 pass`.

**Dry run of all 18 registered decks**, before and after the edits: `artifacts/02/xcheck-dry-before.txt` and `xcheck-dry-all.txt`, both exit 0.
- The two runs differ only in lines 103 to 108, the `l73` block. The other 17 decks' blocks are byte-identical.
- After: `section l73: deck 23, checkpoints 17 to 20, predictions 21, exit 21, rating 22`; `objectives: 7.3.1 "6", 7.3.2 "7 to 10", 7.3.3 "11 to 13"`; `matrix: C.10(A) "6", C.10(B) "6 to 13"`. Each matrix row is "(equal)" to the union of its objectives.
- Before: 21 slides; checkpoints 15 to 18; predictions 19; exit 20; rating 21; objectives "5, 6" and "11 to 14"; matrix "5, 6" and "5 to 14".

The README's new 7.3 dry-run example (item 6), run as written, exits 0. Its output equals the 7.3 block of the registry run.

### Item 3. Dark theme
**The dark suite first** (`suite.py 7 3 --theme dark`, matrix off, deck abe4d15d) passed 16 of 17. These passed:
- walk, 166 states, max empty 31%;
- back 166/166;
- fonts, keys 48, readability, print, render3d, extras;
- chem 205, timing, supgap;
- zoom dark, 589 states;
- click 43;
- layout dark: overlap 0 intersections on 0 frames, 3,336 boxes, no baseline;
- contact and zoomsheet.

The one FAIL was xcheck: `Error: ENOENT: no such file or directory, open '.../walk-light.json'`. xcheck reads the light walk, and a dark-only run does not make one; 7.1's handoff notes the same. This is how the kit behaves, not a deck failure. xcheck passes in the light and both-theme runs. Files: `artifacts/02/suite-dark-01a.txt` and `dark-01a/xcheck-dark-only.log`.

**One fix, found by measuring.** No audit checks canvas colors, so no gate caught it. On slide 13 (`taut` and `held`), the bag's inside arrows were drawn in `--ink`. In dark that is near white on the gold film, 1.57:1, with no outline to carry them.
- Fixed in `parts/lessons/7-3/sims.html` only. The arrows on the gold now take `--ink` where it reads 3:1 or more on the gold (light, unchanged, 7.62). Otherwise they take the film's own dark ink `#3d2a00`, the color of "CHIPS" (dark, 7.52).
- The bag's `meta()` now reports the color it drew (`arrowsInColor`).
- Diff: 9 lines in, 2 out. No caption, label, size or position changed.

**Eye check on the dark sheets.** I looked at `artifacts/02/eye-dark/eye-dark-1.jpg` to `-4.jpg` (22 frames at 1920 × 1080 from the fixed deck) and at the final run's dark contact and zoom sheets. Everything below reads:
- **seal** (2.0, 2.2, 2.4): barrel, finger, plunger, both arrows and their labels.
- **trip** (3.3): road, skyline, the ridge with its `--ink` edge, the car, the gold bag with "CHIPS", the place labels, the temperature chip.
- **piston** (6.6, 14.6): cylinder, the N₂ discs and their outlines, the hit marks, the three chips, the nitrogen key.
- **lab** (7.6, 7.9, 9.4, 16.3): scale, plunger, sensor window and digits, the tube bracket, the readings table.
- **plot** (8.8, 8.9, 9.11): the rings, the dashed fit, the arrowhead with "about 8 kPa", and "close to zero".
- **jtube** (10.5): glass, mercury, the trapped air, every label.
- **boyle** (11.8, 11.10): the barrel and its four chips, the answer card.
- **pump** (12.9): gauge, needle, syringe, the bar and its labels.
- **bag** (13.0, 13.6, 13.8, 13.11):
  - 13.0: the new skyline (`--line` fill with an `--ink` edge) and the ground line;
  - 13.6 to 13.11: the mountain ridge, faint as 01a left it;
  - the dashed free outline;
  - the inside arrows, now dark brown on the gold.
- **Picked options** (`artifacts/02/picked-options.jpg`, both themes):
  - slide 6, a wrong option clicked: red with ✗ and its feedback;
  - then the right option: green with ✓ and its feedback;
  - slide 4, a Predict-now pick: filled.

**Contrast**, measured on the final repo deck in both themes: `artifacts/02/contrast.txt`. It has report 01's rows plus the skylines, ridges, ground line, the bag's arrows and outline, and the picked options. The minimums are text 4.5 and shapes 3. Light / dark:
- **Text:**
  - `--temp`, `--an`, `--e` on `--slide`, `--card`, `--card2`: 4.60 to 7.01 / 7.11 to 8.49;
  - canvas `--ink` and `--muted`: 13.80, 7.02 / 14.38, 8.23;
  - the gauge labels 12.65 / 14.25 and the bar labels 6.73 / 7.99;
  - "CHIPS" 7.52 in both themes;
  - picked option wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now 8.04 / 8.91.
- **Shapes:**
  - hit marks 6.17, 6.79 / 7.92, 7.48;
  - disc outline on the cylinder 13.92 / 13.46;
  - needle 6.17 / 7.92;
  - gauge segment 6.73 / 7.99 and the air segment's edge 4.61 / 4.45;
  - mercury on the panel 4.97 / 7.69 and against the air 4.56 / 7.62;
  - the skylines' `--ink` edge 13.80 / 14.38, and 8.94 / 8.06 on their own fill;
  - the bag's ground line 13.80 / 14.38;
  - trip's ridge edge 13.80 / 14.38 and its road 12.65 / 14.25;
  - the bag's outside arrows 13.80 / 14.38 and inside arrows 7.62 / 7.52;
  - the dashed free outline 7.02 / 8.23.
- **LOW, carried by the other edge** (8 rows; fills kept):
  - N₂ disc on the cylinder: dark 2.70, carried by its `--ink` outline at 13.46. The outline on the disc itself is light 2.40, carried by the disc fill at 5.79.
  - The J-tube's glass on the mercury: 2.78 / 1.87. The mercury meets the panel at 4.97 / 7.69.
  - The gold film: on the panel in light 1.81, carried by its `--ink` outline at 7.62 on the film and 13.80 on the panel. Its outline on the film in dark is 1.57, carried by the film against the panel at 9.13.
  - The skylines' `--line` fill: 1.54 / 1.78, carried by their `--ink` edge at 13.80 / 14.38.
- **Decoration (not gated):** the film's darker edge 2.77; the bag's mountain ridge 1.54 / 1.78; trip's `--card2` ridge 1.09 / 1.01.

The scratch build of the same md5 gave identical numbers.

### Item 4. The final suite
`suite.py 7 3 --theme both --matrix --out <scratch>/final` on deck dc327a29: `== 7.3: 23 of 23 pass, 0 fail, 2345.1 s`. The run finished (exit 0) and every line is a PASS; the table is under Verification.
- **Zoom matrix:** 2,664 zoomed states measured and 0 fails in each theme.
- **Layout:** overlap 0 in both themes, live moments included, no baseline.
- **`chem.js`:** in the suite (light), `PASS 205 checks`. Alone in dark (`DECK=unit7/slides-7-3.html node parts/lessons/7-3/chem.js dark`), `chem73 (deck): PASS 205 checks`.

### Item 5. Rebuild check
**Text of every frame**, the 01a deck (abe4d15d) against the final deck (dc327a29):
- 166 frames each;
- the visible DOM text differs on 0 frames (40,414 characters each);
- the canvas texts differ on 0 frames (`meta().cur.texts` of every shown host, on 67 frames).

No text changed. The kit's walk JSON holds no frame text, so I walked both decks with my own script: every frame by `Deck.go`, light theme, reduced motion. Output in `artifacts/02/frametext/`.

**Bench:** `sims.html` changed, so I reran it. The scratch deck is `fd1387c46242b6b91a44b3f13118acbc`, and `scratch-check 7.3: PASS 367 assertions` (01a: 367). Files in `artifacts/02/bench/`.

**`build.py --all`:** 18 decks built, exit 0. The 17 other decks keep their md5s (table under Repo state). File: `artifacts/02/rebuild/build-all.txt`.

### Item 6. README (`tools/slides-kit/README.md`)
I added 7.3 after 7.1 in each of the seven places where 7.1 is listed, as new text with no reflow. `git diff --numstat` shows 9 in, 3 out. The three "out" lines are lines that gained inline text; their old text is kept whole. The seven places:
1. **Deck list:** "and Unit 7's `unit7/slides-7-1.html` and `unit7/slides-7-3.html`)".
2. **Handoff sentence:** "`docs/handoff-7-3.md` has the same for 7.3, with the piston on 7.1's `pbox`.", after 7.1's.
3. **`gen_scratch.py` row:** "and so do 7.1, 7.3 and 3.1".
4. **Docs table:** a `docs/handoff-7-3.md` row after 7.1's.
5. **Build lines:** `python3 build.py 7 3   # 7.3 -> unit7/slides-7-3.html`.
6. **Markers:** "Lesson 7.3 (built, `unit7/slides-7-3.html`): `01-head-73`, `02-runtime`, `02b-shared`, `sims-73`, `slides-73`, and the CSS marker `css-73` (it has a `css.css`)."
7. **xcheck dry-run examples:** the 7.3 example, with section `l73`, next `l74`, form `unit6`, and rows C.10(A) [7.3.1] and C.10(B) [7.3.1 to 7.3.3]. I ran it as written (item 2).

### Item 7. Handoff (`tools/slides-kit/docs/handoff-7-3.md`, new, 236 lines)
It follows the structure of `handoff-7-1.md`:
- **The deck:** slides, frames, checks and their letters, Predict now, periods and minutes per slide, the markers, step 02's run with this md5, the old-slides note.
- **Running it,** with the timers.
- **The animations table:** 9 animations, 37 stages, 13 hosts on 12 slides, with each move's length and ease.
- **The piston on 7.1's `pbox`:** what is copied, the model, sizes and the slowdown, the hit ratio, the probe, where it lives.
- **The lesson modules and the numbers:** `facts.js`, `chem.js`, the reading's own code.
- **The Unit 7 color code:** the badge, and the contrast figures for both themes.
- **Motion, the bench and its clock.**
- **Readability, checks and answers:** the prose cuts of report 01, hyphens and caption lines, zoom.
- **Known limitations:** the reviews' items, the colors carried by the other edge, the dark theme.
- **For 7.4 to 7.6.**
- **The blueprint form,** with the six edits.

## Verification

**Final suite**, `suite.py 7 3 --theme both --matrix` on dc327a29: 23 of 23 pass (`artifacts/02/suite-final.txt`).

| Audit | Light | Dark |
|---|---|---|
| walk (presses) | 166 states, max empty 31% (s2f0), PASS | 166 states, max empty 31% (s2f0), PASS |
| back | 166 forward, 166 back, PASS | 166 forward, 166 back, PASS |
| fonts | PASS: min text 34 px, canvas labels 36 px or more, 0 below floor | PASS in the dark-only run (deck abe4d15d) |
| zoom (1920 × 1080) | 589 zoomed states (re-flow 420, transform 169), min fill 61%, 20 of 20 explicit checks, Back tests 20, PASS | the same, PASS |
| zoom matrix | 12 view and scale pairs × 222 states = 2,664 measured, 0 fails | 2,664 measured, 0 fails |
| layout | 166 frames; 22 option lists (stacked 15, row 7); max empty 31%, gate 33%; clipped or ellipsized 0; overlap 0 on 0 frames over 3,336 boxes (2,148 DOM, 507 canvas labels, 681 canvas shapes); 0 covered labels; 13 of 13 animations instrumented; live: 10 frames at two moments, 0 intersections; no baseline; PASS | the same, PASS |
| contact | 2 sheets (93 + 73 shots), PASS | 2 sheets (93 + 73 shots), PASS |
| zoomsheet | 2 sheets (102 + 1 shots), PASS | 2 sheets (102 + 1 shots), PASS |

These audits run once, not per theme:

| Audit | Result |
|---|---|
| keys | PASS, 48 checks |
| readability | PASS |
| print | 23 slides, 166 frame lines, 17 PDF pages |
| render3d | PASS |
| extras | PASS |
| chem | 205 checks in the suite; 205 alone in dark |
| timing | period 1 46.25 min, period 2 28 min |
| supgap | 2 pairs |
| click | 8 checks, 3 Predict-now, 43 assertions |
| xcheck | 104 of 104 |

The zoom matrix is the same in both themes. In each of the 12 pairs, 222 states and 0 fails: 1024×768, 1366×768, 1536×864 and 1920×1080, each at ×1, ×1.25 and ×1.5 (`artifacts/02/zoom-matrix-summary.txt`).

**Bench:** `scratch-check 7.3: PASS 367 assertions`.

**Artifacts** in `workshop/artifacts/02/`. There are no PNGs, every JPEG is under 800 KB (the largest is 561 KB), and `xcheck-ref/` is untouched.
- `sheets/`: the final run's contact and zoom sheets, 10 JPEGs per theme.
- `eye-dark/`: four dark eye-check sheets.
- `picked-options.jpg`.
- `contrast.txt`.
- `suite-final.txt` and `zoom-matrix-summary.txt`.
- `final/`: every audit's log and JSON, the overlap lists, `runsheet.pdf`.
- `suite-walk-xcheck.txt` (item 2).
- `xcheck-dry-before.txt` and `xcheck-dry-all.txt`.
- `suite-dark-01a.txt` and `dark-01a/` (item 3's first run).
- `chem-dark/`.
- `bench/`.
- `rebuild/build-all.txt`.
- `frametext/`: both walks and the diff summary.

## Repo state

**`unit7/slides-7-3.html`:** md5 `dc327a29a4d8611327a7ff659e15eb22`, 332,686 bytes, 2,900 lines.
- Before (01a): `abe4d15d2935b7632bc1abea5227276c`, 331,932 bytes, 2,893 lines.
- Written by `build.py 7 3` only. The 9-in, 2-out diff is item 3's change to `sims-73`.

**`unit7/blueprint.html`:** md5 `6013229bd76fc7beddf3df49e3642d74`.

**`build.py --all`:** each of the 17 other decks equals its reference md5:

| Deck | md5 |
|---|---|
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 |
| 3.1 | fc71d7c28273a4482df585531946a64c |
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 6.4 | 6304c51deec914c3d57f4e020f518264 |
| 6.5 | c447f0ac53818b335719ec7ec65df645 |
| 6.6 | 0b10674de0ee21a70fd5026821398223 |
| 7.1 | 5cce4e8e802a15ef79aaeb615c79b0d4 |

`git status --short`, before this report was written:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/7-3/sims.html
 M unit7/blueprint.html
 M unit7/slides-7-3.html
?? tools/slides-kit/docs/handoff-7-3.md
?? workshop/artifacts/02/bench/
?? workshop/artifacts/02/chem-dark/
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/dark-01a/
?? workshop/artifacts/02/eye-dark/
?? workshop/artifacts/02/final/
?? workshop/artifacts/02/frametext/
?? workshop/artifacts/02/picked-options.jpg
?? workshop/artifacts/02/rebuild/
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-dark-01a.txt
?? workshop/artifacts/02/suite-final.txt
?? workshop/artifacts/02/suite-walk-xcheck.txt
?? workshop/artifacts/02/xcheck-dry-all.txt
?? workshop/artifacts/02/xcheck-dry-before.txt
?? workshop/artifacts/02/zoom-matrix-summary.txt
```
This report, `workshop/reports/02-final-7-3.md`, is added to that list. Every path is within the brief's list. `registry.json`, the shared parts, the audits and `xcheck.js` are unchanged, and I made no git change.

## Deviations
1. **Item 3 changed the deck for dark.** The bag's inside arrows on the gold film take the film's dark ink `#3d2a00` wherever `--ink` reads under 3:1 on the gold, which happens only in dark. The brief allows fixes in lesson parts. I list it because it changes the deck's md5 (abe4d15d → dc327a29) without changing any text. Light draws exactly as before.
2. **Item 5's frame-text diff uses my own walk.** The kit's walk JSON has no frame text, so a scratch script walks both decks and compares the DOM text and the canvas texts frame by frame. The results are in `artifacts/02/frametext/`.
3. **Item 3's dark-only xcheck FAIL is not a deck failure.** It is the kit's ENOENT on `walk-light.json`. I did not change the audit.

## Open questions
1. **The old-slides README line.** The handoff does not quote the active-deck line of `unit7/old-slides/README.md`, because this workshop never opens `unit7/old-slides/`. Whether that line should now name `unit7/slides-7-3.html` is for the managing session to decide.
2. **"about 815 m".** A code comment in `sims.html`, by the `BAG` model, says the bag goes taut at about 815 m. The bench measures 811 m, and the handoff says 811 m. The comment is never shown. I left it because this step changes lesson code only for what fails.
3. **Colors under the minimum, kept as the brief says.** The 8 LOW rows of item 3 are each carried by their other edge and are reported in `contrast.txt` and the handoff. The faint mountain ridge on the bag (1.54 / 1.78) is scenery, kept as fix round 01a left it.
4. **No audit measures canvas colors against their real backgrounds.** The suite passed the dark deck with the inside arrows at 1.57; only a hand measurement found it. Whether the kit should gain such a check is for the managing session to decide. I changed no audit.
