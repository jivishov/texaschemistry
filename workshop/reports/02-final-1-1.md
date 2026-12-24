# Report 02: Deck 1.1, final (the teacher's remarks, blueprint numbers, dark theme, final suites, README, handoff)

Step: 02 · Lesson: 1.1 · Commit: a8c798d (Part A, the orchestrator's commit); Part B is uncommitted, in the working tree on top of it

## Done

### Part A (committed as a8c798d, deck 63e574ef7446a7e0278aea04f9a680ef)
- **A1, R1 (no `"unit1"` form).**
  - `tools/slides-kit/registry.json`: the 1.1 entry's `"form": "unit1"` → `"form": "unit6"`, nothing else (numstat 1 1).
  - `tools/slides-kit/audits/xcheck.js`: restored with `git show 1b1b50e:tools/slides-kit/audits/xcheck.js > ...`. Its md5 is aec96278efb424d8fa119018060bc84a, the same as `git show 1b1b50e:... | md5sum`; `git diff 1b1b50e -- tools/slides-kit/audits/xcheck.js` is empty.
  - Before A6, `suite.py 1 1 --only walk,xcheck --theme light`: walk PASS, xcheck 92 of 116 (24 FAIL, every one an old 1.1 number). Its PASS and FAIL lines equal `xcheck-ref/xcheck-11-form-unit6-current-blueprint.txt` (the whole log is byte-identical). Saved as `artifacts/02/xcheck-before-blueprint.txt`.
- **A2, R2 (slide 5 frame 1).** Frame 1 hides rows `s05-t1` and `s05-t2` (they are not drawn) and shows `s05-t3` and `s05-t4`. Its note is now "The first two are in the notebooks. Read 1.1.3 and 1.1.4; students copy them." The `adone` cls is gone, and with it the rule `.ican li.adone`, which nothing else used. The block is centered vertically in the card and starts at the same place on frames 0 and 1 (tag at y 266, rows at 311 and 449, the notebook line at 589). Words: 30 and 32.
- **A3, R3 (side-column answer frames).** On 11.5, 12.9, 16.11 and 18.6 the stem steps back and the wrong options keep their text, dimmed by the shared `.check.done` rule. The frames' `hide` lists are now only the stem (`s11-q`, `s12-q`, `s16-q`, `s18-q`). Removed: the lesson rule `.opt>span.blk:not(.on){display:none}` and its comment's clause, and the helper `wrongs()` in `gen_slides.py` (used only for this step-back), with its comment rewritten. `.check>.q.blk:not(.on){display:none}` stays. The answer lines are the brief's, exactly:
  - slide 11: "C. Keep everything except the food the same." (33 words on the frame)
  - slide 12: "B. A later test could still show it wrong." (34)
  - slide 16: "A. The Texas Safety Standards call for 15 minutes of rinsing." (33)
  - slide 18: "C. The flame means flammable." (29)
  - `data-fb` and the notes keep the full reason. `chem.js` gains four `CUT` entries, one per new answer line, each mapped to the bank's wording with the reason "brief 02 R3: the answer line of slide N". The old entries stay, because the click feedback still uses those sentences.
- **A4 (slide 24's stems).** Frames 24.0, 24.1 and 24.2 show slide 4's stem first under the "Question N" tag ("“The water is cloudy because bacteria are growing.” Is this an observation?", "A test turns out as the hypothesis predicted. What does that show?", "Ethanol is in hand sanitizer. Do you need goggles to pour it?"), then the right option and its reason. Words: 35, 33 and 34. The answer card's content is a centered column (`#s24-A .check{display:flex;flex-direction:column;justify-content:center}`); the bands above and below are about 150 px each. Frame 0's note drops "(The stems are said, not shown: the 35-word budget.)".
- **A5 (slide 13's headings).** `.lstep` content starts at the top (`justify-content:flex-start`) with `padding:22px 20px 16px`. On frames 0 to 7 the headings of each row share one baseline (row 1 at 187.1 px; row 2 at 550.5 px on frames 0 to 5 and 473.3 px on 6 and 7, after the frame-6 shrink). The smallest text-to-border gap is 16.9 px. At a 16 px top padding the heading's glyphs stood closer than 16 px to the border, because they overflow the line box, so the padding is 22 px (accepted).
- **A6 (blueprint numbers).** The eleven edits on eleven lines, LF kept: numstat 11 11; md5 d1bd3c1449a6ec64a8fe4f83df0d68c5, 65,188 bytes. The diff equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte. Saved as `artifacts/02/blueprint-diff.txt`.
- **A7 (xcheck after A6).** The 1.1 dry run equals `xcheck-ref/dry-form-unit6-scratch-blueprint.txt` except the blueprint path on line 1 (`artifacts/02/xcheck-dry-11.txt`). `suite.py 1 1 --only walk,xcheck --theme light`: walk PASS, xcheck 120 of 120, the log identical to `xcheck-ref/xcheck-11-form-unit6-scratch-blueprint.txt` (`artifacts/02/xcheck-after-blueprint.txt`). A2 to A5 changed no "slide N" mention and no footer cue, so the registry's `mentions` are untouched.
- **A8 (Part A gate).** `build.py 1 1`, then `suite.py 1 1 --theme light --out <scratch>/a`: "== 1.1: 17 of 17 pass, 0 fail, 837.9 s". Light frames under `artifacts/02/frames-a/` (12 JPEG). `build.py --all`: the 13 reference md5s match `status.md`.

### Part B
- **B0 (the orchestrator's addition, `gen_slides.py` only).** On 11.5, 12.9, 16.11 and 18.6, each note's first sentence was "The stem and the wrong options' words step back for the answer (the 35-word budget); their letters stay." and is now "The stem steps back for the answer (the 35-word budget); the wrong options stay, dimmed." (4 occurrences; the deck has none of the old sentence). Rebuilt with `build.py 1 1`: md5 d14ff7e50b65f6c48fafa9e6b369e2a5, 330,160 bytes.
- **B1 (dark theme).** `suite.py 1 1 --theme dark --out <scratch>/b1`: "== 1.1: 16 of 17 pass, 1 fail, 828.1 s". The one fail is xcheck, which stopped with `ENOENT ... walk-light.json`: it reads the light walk's JSON, which a dark-only run does not write (6.6's step 02 saw the same). Every other audit passed: zoom dark 1139 states, min fill 61%; layout dark 0 overlaps. **No lesson change was needed**, so no dark fix exists.
  - By eye on the dark contact sheets (173 presses) and zoom sheets (113 states):
    - `phone`: the body, the battery level, "feels warm" and the waves.
    - `aquarium`: the water tints, the plants, the probe, its readout and the caption; the log table.
    - `studies`: the three lanes in both rooms.
    - `jarTest`: the `--iv` chips, the `--ink` readings, the `--dv` line, the `=` chips, the dashed control group, the window and the sun, the bars.
    - `lawTheory`: the closed boxes, the `--atomA` and `--atomB` discs with the ring, the tally and chips, the caption.
    - `safetyLab`: the eight markers in their fixed colors, the caption.
    - `sds`: the banner, the sections, the caption.
    - `ghs`: the nine pictograms (fixed red, white, black), the meanings, the caption.
    - `plan`: every stage.
    - Slide 5's legend and word cards, slide 13's tags, the cloze and the bank, the rate slide.
    - All read; nothing low, clipped or overlapping.
  - **The picked-option style, by a real click on slide 6's check (frame 6.7), in both themes.** Wrong option A: a `--bad` border on `--bad-soft`, a ✗ and the red feedback line. Then the right option B: an `--ok` border on `--ok-soft`, a ✓ and the green line "Correct. It reports what is seen, with no explanation." Screenshots: `frames/frame-6-7-dark-picked-wrong.jpg` and `frame-6-7-dark-picked-right.jpg`.
  - **Contrast**, measured on the final deck in both themes (`artifacts/02/contrast.txt`; the script is `artifacts/02/contrast.js`): 152 rows per theme, 103 gated, 0 FAIL in either theme. Table below.
- **B2 (final suite).** `suite.py 1 1 --theme both --matrix --out <scratch>/final`, started in the background with a two-hour limit. It ran to the end (exit 0, 3116.5 s): "== 1.1: 23 of 23 pass, 0 fail, 3116.5 s".
  - Every audit passes in both themes.
  - xcheck: 120 of 120.
  - The zoom matrix has 12 cells (four viewports at ×1, ×1.25 and ×1.5) of 360 zoomed states each. That is 4,320 states and 0 fails in light, and 4,320 states and 0 fails in dark (`artifacts/02/suite/matrix.txt`).
  - Layout: 0 overlaps and 0 clipped in either theme.
  - `chem.js` alone in dark (`DECK=../../unit1/slides-1-1.html OUT=<scratch>/chemdark node parts/lessons/1-1/chem.js dark`): "chem11 (deck): PASS 224 checks", after the one-line fix below. In the suite, which runs it light, before the fix: 224.
  - **`chem.js` fix (lesson part, not the deck).** Line 200 ended its color section with `Deck.theme('light')`, so a dark run went on in light for sections 7 to 11. It now restores the theme it was given (`Deck.theme(th)` with the run's `theme`); for the light run nothing changes.
    - Re-run after the fix: dark alone 224 PASS; light alone 224 PASS, its output identical to the final suite's `chem.log` (diff empty); `suite.py 1 1 --only chem --theme light` "1 of 1 pass", 224 checks.
    - The dark and light outputs are identical line for line: every message is theme-independent.
- **B3 (rebuild check).** A frame-text dump (every frame's visible slide text, with dimmed blocks marked; its stages; footer section and cue; minutes and timer; note) of the accepted deck a9933b963fbcb75008d6b201de9db305 (708da17, kept in scratch) against the final deck (`artifacts/02/b3-text-diff.txt`). Only these frames differ, all expected:
  - 5.1: rows 1.1.1 and 1.1.2 gone, and its note;
  - 11.5, 12.9, 16.11 and 18.6: the wrong options' text back (dimmed), the four answer lines, and the four notes' first sentence (B0);
  - 24.0, 24.1 and 24.2: the three stems, and frame 0's note.
  - No stage, footer, cue, minute or timer differs on any frame. There is no dark-theme fix. `sims.html` is unchanged since 708da17 (`git diff --stat 708da17` lists only `chem.js`, `css.css`, `gen_slides.py` and `slides.html` in the lesson folder), so the bench was not re-run (354 assertions at 01a stand).
- **B4 (README, `tools/slides-kit/README.md`).** 1.1 is added wherever 6.6 is listed, before 4.1 (numstat 9 4: four lines extended, five added, none removed):
  - line 3: `unit1/slides-1-1.html` first in the deck list;
  - line 6: "`docs/handoff-1-1.md` has the same for 1.1," right after the 4.1/4.2 clause, which stays the lead (so the 5.1 clause now reads "`docs/handoff-5-1.md` for 5.1,");
  - the `gen_scratch.py` row: "(1.1, 4.2, 5.1, …";
  - a docs-table row before the 4.1/4.2 row: "| `docs/handoff-1-1.md` | the 1.1 handoff (deck facts, timers, animations and stages, the Unit 1 color code, the aquarium, the studies lanes, the jar test, the law-and-theory model, the lab, the SDS and the pictograms, captions, limitations, blueprint form) |";
  - the build example `python3 build.py 1 1                                   # 1.1 -> unit1/slides-1-1.html` before 4.2's;
  - the markers paragraph: "Lesson 1.1 (built, `unit1/slides-1-1.html`): `01-head-11`, `02-runtime`, `02b-shared`, `sims-11`, `slides-11`, and the CSS marker `css-11` (it has a `css.css`)." before "Lesson 5.1";
  - the xcheck code block, first: the 1.1 dry run with `"lesson": "1.1"`, `"blueprint": "../../unit1/blueprint.html"`, `"section": "l11"`, `"next": "l12"`, `"form": "unit6"`, the four `teks_rows` and objectives 1.1.1 to 1.1.4, with the comment "# the same for 1.1 (the Unit 1 blueprint reads with the "unit6" form: "Checkpoint" singular)". Run as written from `tools/slides-kit`, it prints "every item found" (exit 0).
  - No other table or list names 6.6's lesson files.
- **B5 (handoff, `tools/slides-kit/docs/handoff-1-1.md`, new).** In `handoff-6-6.md`'s structure and about its length (359 lines; 6.6's has 353). Its sections:
  - **Deck facts:** 26 slides, 173 frames; the 11 checks, letters B, C, A, B, A, C, B, C, A, B, C; Predict now B, A, C; the periods with `budget.json`'s minutes; slides 20 to 25; the build and suite commands and the markers; the rejected deck, never read, and its README.
  - **Timers** (read from the deck): slide 3 60 s, 13 90 s, 14 90 s, 19 3 min, 21 to 23 30, 60 and 90 s, 24 3 min; the keys and extras settings.
  - **The nine animations:** a table of 36 stages; the bench (41 scratch slides, 354 assertions); report 01's motion table; the opening-at-rest rule; reduced motion; a section per animation, with the studies lanes of 01a and the lawTheory stages.
  - **Captions,** and why there are no badges.
  - **The Unit 1 color code in full:** roles, tokens, words and the legend; the values-are-`--ink` rule; the light and dark hexes; the reserved tokens for 1.2 to 1.6; the fixed GHS and sign colors; the lesson tints table; the picked option; the B1 ratios.
  - **Answer letters; checks and words:** the 35-word gate and report 01's cuts; the side-column answer frames with A3's cuts; slide 5's two frames; slide 24's stems; slide 25's short forms; the word cards.
  - **Zoom; known limitations; kit notes (no kit change).**
  - **For the next work:** slide 26's line, the misconceptions, the legend reuse, the hook pattern.
  - **Blueprint form:** `"unit6"`, no `"unit1"` (R1), the eleven edits, `next` `"l12"`, the 1.2 entry.

## Verification

### Suites on the final deck (d14ff7e50b65f6c48fafa9e6b369e2a5)
`suite.py 1 1 --theme both --matrix` (B2): "== 1.1: 23 of 23 pass, 0 fail, 3116.5 s" (`artifacts/02/suite-run.txt`). Each audit's line:

| Audit | Light | Dark |
|---|---|---|
| walk | 173 states, max empty 24% (s21f5), PASS | 173 states, max empty 24% (s21f5), PASS |
| back | 173 forward, 173 back, PASS | 173 forward, 173 back, PASS |
| zoom (overflow, zoom units, min fill) | 1139 zoomed states over 173 frames (re-flow 414, transform 725), min fill 61%, Back tests 26, explicit 24 of 24, PASS | the same, PASS |
| zoom matrix | 12 cells × 360 states = 4,320, 0 fails | 12 cells × 360 states = 4,320, 0 fails |
| layout (option lists, overlap) | 173 frames, 28 option lists (row 8, stacked 20), gate 33%, clipped 0, overlap 0 (4850 boxes), 13 of 13 animations instrumented, PASS | the same, PASS |
| contact sheets | contact-light-1 (95 shots), -2 (78) | contact-dark-1 (95 shots), -2 (78) |
| zoom sheets | zoomsheet-light-1 (102 shots), -2 (11) | zoomsheet-dark-1 (102 shots), -2 (11) |
| chem | 224 checks, PASS (the suite) | 224 checks, PASS (alone, `chem.js dark`) |

The one-theme audits:
- fonts (light): PASS, min text 34 px, 0 below the floor;
- keys: PASS 48 checks;
- readability: PASS;
- print: PASS, stage hidden, 26 slides, 173 frame lines, 20 PDF pages;
- render3d: PASS;
- extras: PASS;
- timing: period 1 45.5 min, period 2 46.5 min, PASS;
- supgap: 0 pairs, PASS;
- click: 11 graded checks, 3 Predict-now questions, 53 assertions, PASS;
- xcheck: 120 of 120.

The earlier runs:
- B1, dark only, on this deck: "== 1.1: 16 of 17 pass, 1 fail, 828.1 s". The one fail is xcheck on configuration: no `walk-light.json` in a dark-only run.
- A8, light, on deck 63e574ef (the same deck but for B0's four notes): "== 1.1: 17 of 17 pass, 0 fail, 837.9 s".

### The contrast table (B1; light / dark; `artifacts/02/contrast.txt`)
Minimums: text 4.5 : 1, large bold text 3 : 1, shapes and strokes 3 : 1 or an outline that reaches it. 0 FAIL in either theme.

| Pair | Light | Dark |
|---|---|---|
| `--iv` on `--card` / `--card2` / `--slide` (report 01's rows) | 5.58 / 5.07 / 5.47 | 8.76 / 9.27 / 9.94 |
| `--dv` on `--card` / `--card2` / `--slide` | 6.79 / 6.17 / 6.66 | 7.48 / 7.92 / 8.49 |
| `--e` on `--card` / `--card2` / `--slide` | 7.01 / 6.37 / 6.88 | 7.11 / 7.53 / 8.08 |
| `--accent` on `--card` / `--card2` / `--slide` | 8.20 / 7.45 / 8.04 | 7.85 / 8.31 / 8.91 |
| `--muted` on `--card` / `--card2` / `--slide` | 7.08 / 6.43 / 6.94 | 7.70 / 8.16 / 8.75 |
| slide 5 legend words on `--slide`: observation, inference, independent, dependent (the dots the same) | 8.04, 6.88, 5.47, 6.66 | 8.91, 8.08, 9.94, 8.49 |
| slide 13 tags on `--card`: "observation", "a possible reason", "supported" (`--ok`) | 8.20, 7.01, 6.17 | 7.85, 7.11, 8.60 |
| slide 13 chips on `--card2`: change (`--iv`), measure (`--dv`), "=" (`--muted`), control group (`--ink`, dashed) | 5.07, 6.17, 6.43, 12.65 | 9.27, 7.92, 8.16, 14.25 |
| slide 10 rule-card tags and borders `--iv`, `--dv` | 5.58, 6.79 | 8.76, 7.48 |
| slide 6 bins' borders `--accent`, `--e`; the entries `--ink` | 8.20, 7.01; 13.92 | 7.85, 7.11; 13.46 |
| canvas chips on their fills: `--iv`, `--dv`, "=" `--muted`, `--ink` | 4.58, 5.48, 5.75, 10.68 | 6.47, 5.64, 5.77, 8.99 |
| readings `--ink` on the panel; a readout slot on `--card`; the thermometer strip | 13.80; 13.92; 16.86 | 14.38; 13.46; 16.86 |
| label lines on the panel: `--iv`, `--dv`, `--muted` (captions) | 5.53, 6.73, 7.02 | 9.35, 7.99, 8.23 |
| the dashed control-group ring `--ink` on the panel | 13.80 | 14.38 |
| GHS diamond on the panel: its `#d8231f` border, its white field (the larger carries it) | 4.98, 1.01 | 3.32, 16.67 |
| GHS border on its white field; black symbol on white | 5.02; 21.00 | 5.02; 21.00 |
| equipment sign `--safe` on the panel; its white number | 5.27; 5.32 | 3.14; 5.32 |
| hazard sign on the panel: its black edge, its `--warnY` fill (the larger carries it); its black number | 20.82, 1.60; 13.03 | 1.26, 10.35; 13.03 |
| scene marker: its `--ink` edge on the panel; its number on `--card` | 13.80; 13.92 | 14.38; 13.46 |
| atom discs on the panel: `--atomA`, `--atomB` fills (carried by the `--ink` edge, 13.80 / 14.38) | 1.25, 1.72 | 2.94, 2.43 |
| the `--ink` edge on `--atomA`; the ring on `--atomB` | 11.00; 8.00 | 4.90; 5.91 |
| a closed box's edge on its fill; a bar's edge | 7.62; 6.01 | 5.38; 4.00 |
| picked wrong (6.7, A): text on `--bad-soft`; badge; feedback `--bad` | 11.55; 5.99; 6.11 | 13.12; 8.14; 7.17 |
| picked right (6.7, B): text on `--ok-soft`; badge; feedback `--ok` | 11.60; 6.17; 6.17 | 12.19; 9.13; 8.60 |
| Predict now picked: `--slide` on `--accent`; the inverted badge | 8.04; 8.04 | 8.91; 8.91 |
| dimmed options (A3 frames and every answer frame; Predict now's unpicked): text; badge (reported, shared style) | 2.23; 2.30 | 3.45; 3.56 |

Lowest gated: text, light an `--iv` chip on its canvas fill 4.58, dark an equipment sign's number 5.32; shape, light the GHS border 4.98, dark the equipment sign on the panel 3.14 (a fixed color, passing). Reported: the dimmed options (above) and slide 6's pending entry's shared dashed `--line` card border 1.56 / 1.67 (its text 13.92 / 13.46).

### Artifacts (`workshop/artifacts/02/`, JPEG only, each 800 KB or less, no PNG)
- `frames/`, dark full frames at 1600 × 900, each opened in a new page at `unit1/slides-1-1.html?theme=dark#S.F` after 3.5 s:
  - the last frames of slides 2, 3, 6, 9, 13 and 19 (`frame-2-7`, `3-4`, `6-8`, `9-6`, `13-7`, `19-11`);
  - slide 10's control-group frame (`10-5`), slide 12's results (`12-5`), slide 15's `theory` (`15-3`);
  - slides 16, 17 and 18 at their check frames (`16-10`, `17-5`, `18-5`);
  - a picked wrong option and the right option on slide 6's check (`frame-6-7-dark-picked-wrong.jpg`, `-picked-right.jpg`).
- `frames-a/`: Part A's 12 light frames.
- `sheets/`: the final contact and zoom sheets of B2 in both themes, cut into halves of 800 KB or less: `contact-light-1-a/b`, `contact-light-2-a/b`, `contact-dark-1-a/b`, `contact-dark-2-a/b`, `zoomsheet-light-1-a/b`, `zoomsheet-light-2`, `zoomsheet-dark-1-a/b`, `zoomsheet-dark-2` (14 JPEG, 140 to 722 KB).
- `suite/`: every audit's log (`suite/logs/`, 23 logs and `chem-dark-alone.log`) and JSON (`suite/json/`, with `overlap-light.txt`, `overlap-dark.txt` and `chem11-deck-dark-alone.json`), the matrix summary `suite/matrix.txt`, and `suite-run.txt`, the suite's own output. No per-press folders: the 173 + 173 shots and 1139 + 1139 zoom shots stay in scratch.
- `contrast.txt` and `contrast.js` (B1); `b3-text-diff.txt` (B3); `blueprint-diff.txt`, `xcheck-before-blueprint.txt`, `xcheck-after-blueprint.txt` and `xcheck-dry-11.txt` (Part A).

## Repo state
- `unit1/slides-1-1.html`: md5 d14ff7e50b65f6c48fafa9e6b369e2a5, 330,160 bytes, 2,824 lines (26 slides, 173 frames). `grep -c "…" unit1/slides-1-1.html`: 0.
- `unit1/blueprint.html`: md5 d1bd3c1449a6ec64a8fe4f83df0d68c5, 65,188 bytes (unchanged since a8c798d).
- `tools/slides-kit/audits/xcheck.js`: md5 aec96278efb424d8fa119018060bc84a, here and at `1b1b50e`; `git diff 1b1b50e` on it is empty.
- xcheck before the blueprint (A1): 92 of 116. After (A7): 120 of 120; in the final suite (B2) 120 of 120.
- The 13 reference decks, from `build.py --all` after Part B: every one matches `workshop/status.md`.

  | Deck | md5 |
  |---|---|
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

  The same run rebuilt 1.1 to d14ff7e50b65f6c48fafa9e6b369e2a5.
- `git status --short`:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/1-1/chem.js
 M tools/slides-kit/parts/lessons/1-1/gen_slides.py
 M tools/slides-kit/parts/lessons/1-1/slides.html
 M unit1/slides-1-1.html
?? tools/slides-kit/docs/handoff-1-1.md
?? workshop/artifacts/02/b3-text-diff.txt
?? workshop/artifacts/02/contrast.js
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-run.txt
?? workshop/artifacts/02/suite/
?? workshop/reports/02-final-1-1.md
```
  Against a8c798d: `README.md` 9 4, `chem.js` 1 1 (B2's fix), `gen_slides.py` 4 4 and `slides.html` 4 4 (B0's four notes; `slides.html` is the generated lesson part), the deck 4 4. No shared part, audit, `build.py`, `suite.py`, `unit1/index.html` or workshop record file changed. No process left running.

## Deviations
1. **B4, line 6.** The 1.1 handoff clause stands after the 4.1/4.2 lead clause ("`docs/handoff-4-1-4-2.md` has the clicker map, …"), not before it, so the sentence keeps its subject. The 5.1 clause then reads "`docs/handoff-5-1.md` for 5.1," like the ones after it. This is a wording change on one line.
2. **B1, the dark suite's xcheck.** It is the one fail of the dark-only run: it reads `walk-light.json`, which a dark-only run does not write. B2's both-theme run covers it: 120 of 120.
3. **B1, the contrast method.** `contrast.js` is my own scratch measurement, written for this step and kept in `artifacts/02/` so it can be re-run. It is not an audit. Shapes count as carried by their fill or their edge, whichever is larger: a GHS diamond on the light panel is carried by its red border, and a hazard sign on the dark panel by its yellow. The dimmed options and the shared `--line` card border are reported, not gated.
4. **B2, `chem.js` line 200.** The brief asked only to run `chem.js` in dark. The run showed that it fell back to light after its color section. I fixed that one line in the lesson part, which the brief allows, and re-ran `chem.js` in both themes and the suite's chem audit. The deck is unchanged. The final suite ran with the old line, which behaves the same in light.
5. Part A's deviations were accepted at the Part A gate: slide 13's padding (22px 20px 16px), slide 5's centered block, slide 24's centered columns, the R3 clean-up (with `wrongs()`), and the four `chem.js` entries.

## Open questions
- None that block the merge.
- For the teacher, unchanged from 6.6: the options dimmed to 0.4 read 2.23 : 1 in light and 3.45 : 1 in dark (the shared `.check.done` rule, the same in every deck). Raising them would be a shared change.
