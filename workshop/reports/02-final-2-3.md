# Report 02: Deck 2.3, final step (reference md5s, the blueprint number, the Slides links, dark theme, final suite, two fixes, rebuild check, handoff, README)

Step: 02 · Lesson: 2.3 · Brief: `workshop/briefs/02-final-2-3.md` · Branch: `claude/workshop-unit2-2-3` (started at bc656576) ·
Checkpoints: 6a929c72 (item 0), cf15f7a6 (item 1), 1d849a5e (item 2), 0706f936 (item 3 and fix 1), 98635ca5 (item 4, first final
suite), 472f72e0 (fix 2), a9561511 (progress), 81b7e255 (items 4 to 6, final suite on the final deck); the final commit holds item 7
and this report.

All items 0 to 7 are done. The final suite, `suite.py 2 3 --theme both --matrix --strict-gaps --small-screens-warn`, passes **23 of 23**
on the final deck, md5 **a79b1c777fd90221c2c0d9db35c74053** (276,223 bytes, 2,464 lines, 19 slides, 95 frames; step 01a's deck was
5869256e…, 275,577 bytes). The zoom matrix has **0 fails and 0 warnings** in each theme, so no small-screen finding is waived. Two
laptop and projector faults were found by eye and by the hand zoom, not by any audit, and fixed in `parts/lessons/2-3/css.css`, with
the words unchanged: a second pill round isotope names in the word banks, and option rows reaching the card's border in four zoomed
cards. No shared part, audit, `build.py`, `suite.py` or registry entry changed. The other 32 decks keep their item 0 md5s.

## Done

### Item 0. Reference md5s
`python3 tools/slides-kit/build.py --all`: exit 0, 33 decks. The 33 `md5  path` lines are in `artifacts/02/md5-merged.txt`.
`md5sum -c` gave 33 OK. 2.3 was `5869256e27cef0334d5c8ce315d6b900`, and the tree was clean.

### Item 1. The blueprint number
`unit2/blueprint.html`, section `l25`, line 251: `<li>Deck: 21 slides</li>` → `<li>Deck: 19 slides</li>`. One line, one number
(`artifacts/02/blueprint-diff.txt`: the diff and its word diff, −21 +19). Then, in light, `--only walk,xcheck`:

| Deck | walk | xcheck |
|---|---|---|
| 2.3 | 95 of 95 at rest | **61 of 61** |
| 2.1 | 180 states, 179 of 180 at rest; 1 gap warning (s18f3 at the 6,000 ms ceiling; 2.1's own deck, unchanged, not a fail) | **137 of 137** |
| 2.2 | 140 of 140 at rest | **92 of 92** |

The XCHECK_DRY runs find every item:
- 2.3 reads "Deck: 19 slides";
- 2.4 reads "Deck: 25 slides", two periods, C.6(C);
- 2.5 reads "Deck: 23 slides", two periods, C.6(E) and C.5(B).

Logs: `artifacts/02/xcheck/`.

### Item 2. The Slides links (mirrors 2.2's 31c77ed2)
- `mockups/ui2/units/2/unit.json` line 4: `"slides": {"2.1": "slides-2-1.html", "2.2": "slides-2-2.html", "2.3": "slides-2-3.html"},`
  (it parses).
- `bash mockups/ui2/build.sh 2` exited 0, and every gate passes:
  - the audit;
  - 6 pages load in all three ways;
  - 2 openers;
  - leaks 0;
  - `hub.py` writes the root `index.html` unchanged.

  It changed exactly two pages, one link each:
  - `unit2/index.html`, the 2.3 tile: `aria-disabled="true" title="Slides unavailable"` → `<a class="go-slides" href="slides-2-3.html">`;
  - `unit2/lesson-2-3.html`, the top bar: `<a class="slides" href="slides-2-3.html" title="This lesson's slide deck">`.
- Chromium at 1366 × 768: both links are visible. Each click opens `slides-2-3.html#1.0`: the title is "Average Atomic Mass Slides", 19
  slides, the first slide "Average atomic mass", no page error. See `artifacts/02/links/` (four JPEGs and `links-check.txt`).
- Diffs: `artifacts/02/links-diff.txt` (the stat and the diff) and `artifacts/02/build-sh-2.txt`.

### Item 3. Dark theme
- **Dark suite** on 5869256e (matrix off): **17 of 17**, 551.1 s (`artifacts/02/dark-suite.txt`). `chem.js` alone in dark: PASS 149.
- **By eye**, full size at 1920 × 1080 in dark (34 frames), and on the dark contact and zoom sheets. Nothing was wrong with:
  - `baskets`: the hoop in front view, the backboard, the balls, the point chips, the 9 : 3 tally, 2.25, and the halfway mark with both
    labels;
  - `tile`: the chlorine tile and its 35.45. Slide 3 has no cognate; slide 5's cards carry them;
  - `amu`: carbon-12, the 12 u bar, the marked 1 u segment with its bracket, and "the whole carbon-12 atom: exactly 12 u";
  - `massSpec`: the chamber, the beam straight through the hole and slits, the paths curved only inside the magnet, the detector with
    two spots, the labels, the 10,000 / 7,576 / 2,424 chips, the caption and the "Simulation only." badge;
  - `spectrum`: the axes, ticks, bars and percents of Cl, Cu, Mg and B, and the average arrow above the axis;
  - `isoJar`: the jar, the plain and ringed discs (white `--ink` ring), the key naming both, the sorted rows, the counts, 3,544.81 u
    and 35.45 u;
  - `massLine`: the line, the isotope marks, `cu-q` "average = ?" at the top left, and the plain mean and pointer;
  - the rest: slide 5's legend and word cards, the check cards, the `.term` chips, the timers, the rails, the CER exit ticket, the
    self-rating rows, and the Next card with its icons.
- **Check feedback by hand** on slide 8's check, in light and dark: wrong (A), then right (C). A turns `--bad` with a cross and its
  feedback; C turns `--ok` with a tick and "Right. …"; nothing else moves; no page error. See `artifacts/02/clickfb/`.
- **Contrast** in both themes: `artifacts/02/contrast.txt` (summary under Verification).
- **Fix 1** (a fault seen by eye; details under Item 5): the word banks of s14f3, s15f3 and s17f3 drew a second pill round every
  isotope name.

### Item 4. Final suite
The first run, on bbcd0156 after fix 1, passed **23 of 23** in 1,744.7 s, with the matrix at 0 fails and 0 warnings.

I then reran the step 01 hand zoom on that deck, with a nowrap check added (`zoomhand02.js`; 1,221 states at 1366, 1536 and 1920). It
found one new laptop and projector fault: **fix 2**. The final run on the fixed deck a79b1c77 also passed **23 of 23**, in 1,722.9 s
(`artifacts/02/final-suite.txt`, `final-suite.json`):

| Audit | Light | Dark |
|---|---|---|
| walk | 95 states, **95 of 95 at rest**, 0 past the 1,100 ms floor, longest 1,106 ms, **0 at the 6,000 ms ceiling**, max empty 26% (s5f0) | the same |
| back | 95 forward, 95 back | 95, 95 |
| fonts, keys (48), readability, print (19 slides, 95 frame lines, 12 pages), render3d, extras | PASS | (run once) |
| chem | PASS 149 (in the suite) | PASS 149 (alone, `artifacts/02/chem-dark.txt`) |
| timing | 46.5 min (one period) | |
| supgap | 0 pairs | |
| zoom | 407 states (re-flow 218, transform 189), min fill 63%, Back tests 13, **bare text 0 out in 1,286 re-flowed states** | the same |
| click | 8 checks, 3 Predict-now questions, 45 assertions | |
| layout | 22 option lists (row 6, stacked 14, 2 × 2 2), clipped 0, **overlap 0** over 2,577 boxes (1,382 DOM, 558 canvas labels, 637 shapes) | the same |
| xcheck | **61 of 61** | |
| sheets | contact (95 shots), zoom sheet (69 shots) | the same |

**The zoom matrix** (`artifacts/02/matrix-light.txt` and `matrix-dark.txt`). Each theme has 12 cells: four views × device scale factors
1, 1.25 and 1.5, each loaded at another size first.

| Screen class | Cells | Zoomed states | Re-flowed | Fails | Warnings |
|---|---|---|---|---|---|
| projector (1920 × 1080) | 3 | 552 | 267 | 0 | 0 |
| laptop (1366 × 768, 1536 × 864) | 6 | 1,104 | 534 | 0 | 0 |
| tablet (1024 × 768) | 3 | 552 | 267 | 0 | 0 |
| all, per theme | 12 | 2,208 | 1,068 | **0** | **0** |

**Gap counts:**
- walk: 95 of 95 at rest in each theme, 0 at the ceiling;
- zoom bare text out: 0 of 1,286 re-flowed states in each theme (218 in the main pass, 1,068 in the matrix).

**Small screen, waived by the teacher's rule:** none. No cell, tablet or otherwise, has a fail or a warning.

### Item 5. The two fixes and their rechecks
Both fixes are in `tools/slides-kit/parts/lessons/2-3/css.css`. Each is one rule, with the words unchanged.

**Fix 1: a second pill inside word-bank chips** (seen by eye in item 3, at laptop and projector sizes, in both themes; see
`artifacts/02/fix-bank/`).
- **Where:** s14f3 ("carbon-12", "chlorine-35"), s15f3 ("chlorine-35", "chlorine-37") and s17f3 ("75.76% chlorine-35", "it sits near
  chlorine-35"). Each isotope name drew its own pill over its chip, and that chip grew wider.
- **Cause:** 01a's `<span class="isn">` (nowrap) sits inside a bank word, and the kit's `.bank span` rule, with its `#s14`–`#s17` and
  `.t-exit` variants, styles every span in a bank.
- **Rule:**
  `.bank .isn,#s14 .bank .isn,#s15 .bank .isn,#s16 .bank .isn,#s17 .bank .isn{padding:0;border:0;border-radius:0;background:none;font-size:inherit}`.
- **Checks:**
  - nested chip spans over all 100 frames: 6 → 0;
  - the text and cue of every frame: identical;
  - only the six chips' widths change (for example carbon-12 218 → 186 slide px), and the chips keep their rows;
  - line breaks of every block at 1920: identical;
  - before and after JPEGs of the three frames in both themes; text diff in `frame-text-diff.txt`.
- **md5:** 5869256e… → bbcd01569321fc343f9c3a299421c8d2.

**Fix 2: zoomed option rows reached the card's border** (found by the hand zoom's nowrap check in item 4, at every laptop and
projector size, in both themes; see `artifacts/02/fix-zoomrow/`).
- **Where:** s4f0 unit 2 (Predict now question 1), s8f5 unit 1 (the second check: four numbers), and s17f1 and s17f2 unit 1 (the
  revisited answer with its tick). The last option ran through the card's padding to its border, and on slide 17 the tick stood across
  the border. Unzoomed, every list fits.
- **Cause:** a row of nowrap options cannot shrink. The runtime's fit test (`02-runtime`, `zoomReflow`) keeps pieces inside the card's
  border box, padding included, and the zoom audit measures text lines, which end before the border.
- **Rule** (zoom clone only): `.zflow .opts:not(.col1):not(.g22){width:max-content;max-width:none;padding-right:32px}`. The fit test
  now picks a slightly lower zoom.
- **Checks:**
  - option lists overrunning their card at 1920, all 95 frames and every re-flowed unit: 4 → 0;
  - the four units by eye at 1366 and 1920, before and after (16 JPEGs);
  - unzoomed frames byte-identical (JPEGs of s4f0, s6f1, s8f5, s10f3, s17f2);
  - the text of all 100 frames identical.
- **md5:** bbcd0156… → **a79b1c777fd90221c2c0d9db35c74053**.

**Rechecks on the final deck:**
- rebuilt with `build.py 2 3`;
- chem 149 in light (in the suite) and in dark (alone);
- the bench rebuilt (`--scratch`) and `scratch-check.js` PASS 550, with contrast lines identical (`artifacts/02/bench-final.txt`);
- the zoom audit (the one the fixes touch) PASS in both themes, with the matrix;
- the hand zoom (`artifacts/02/zoomhand-final.txt`): 1,221 states, nowrap text measured 684 times in 258 re-flowed states, 0 nowrap
  flags. Its 77 canvas-crop flags are exactly step 01's set, each judged then (report 01, V3: em boxes at a crop edge with no ink
  inside, or neighbours' labels off the window);
- plays unchanged (`PLAY_MS` 1,000 ms; the walk at rest);
- readability PASS, so the 35-word and grade-8 limits hold.

### Item 6. Rebuild check
`build.py --all` exit 0, 33 decks. `md5sum -c artifacts/02/md5-merged.txt` (item 0's reference): **32 OK, 1 FAILED: 2.3**, as
expected, since the two fixes changed it. `artifacts/02/md5-final.txt` is the same list with 2.3's line set to a79b1c77…:
`md5sum -c` gives **33 OK**. The rebuild changed no tracked file. All of it is in `artifacts/02/build-all.txt`.

### Item 7. Docs
- **`tools/slides-kit/docs/handoff-2-3.md`** (new, 247 lines, modeled on `handoff-2-2.md`). It covers:
  - the state line: md5, size, slides, frames, 46.5 min, the final suite line in both themes, and the matrix counts;
  - the slide table;
  - the 8 checks on 6 slides (B, A, C, B, C, B, A, C), Predict now B, A, C, and why `"checks": 6` (xcheck counts the slides holding a
    check);
  - the timers and the clicker map;
  - the 7 animations and 24 stages, the two 1 s plays, reduced motion and the rest-capture rule;
  - the color code with the contrast table, and the ringed second isotope;
  - the drawings and their geometry assertions: the hoop, the spectrometer (radii 560 and 1,000 px, with its caption), the jar, and
    the carbon-12 bar;
  - the data and its sources (Cl, Mg, B, Cu; the jar's 100 atoms; 7,576 and 2,424);
  - the Unit 2 form with "Deck: 19 slides";
  - the layout lessons, both step 02 fixes included;
  - **"For the kit's owner: nowrap text the zoom audit does not measure"**. It corrects the premise: `textOut` does measure bare text,
    nowrap spans included, in re-flowed units. What it misses are the transform states, the unit's padding, and the vertical
    direction. It gives the hand check at 1366, 1536 and 1920 (1,221 states) and a one-line test for `audits/zoom.js` (not added);
  - what 2.4 and 2.5 reuse.
- **`tools/slides-kit/README.md`**: 7 lines added, none changed, each after its 2.2 line: the deck sentence, the handoff row, the build
  line, the markers line and the bench paragraph (3 lines). The diff is `artifacts/02/readme-diff.txt`.

## Verification

**Final deck:** `unit2/slides-2-3.html`, md5 a79b1c777fd90221c2c0d9db35c74053, 276,223 bytes, 2,464 lines, 19 slides, 95 frames, one
period of 46.5 min.

| | Light | Dark |
|---|---|---|
| final suite (matrix on, strict gaps, small screens warn) | 23 of 23 (both themes in one run, 1,722.9 s) | |
| presses (walk / back) | 95 / 95 forward, 95 back | 95 / 95, 95 |
| at rest / at the ceiling | 95 of 95 / 0 | 95 of 95 / 0 |
| overflow (layout clipped, overlap) | 0, 0 | 0, 0 |
| zoom units, min fill | 407 states, 63% | 407, 63% |
| bare text out | 0 of 1,286 | 0 of 1,286 |
| matrix projector / laptop / tablet | 552 / 1,104 / 552 states, 0 fails, 0 warnings | the same |
| option lists | 22 (row 6, stacked 14, 2 × 2 2) | 22 |
| timing | 46.5 min | |
| chemistry checks | 149 PASS | 149 PASS |
| cross-check | 61 of 61 | |
| bench | 550 PASS (both themes in one run) | |

**Cross-checks of the other Unit 2 decks** (item 1, light):
- 2.1: 137 of 137;
- 2.2: 92 of 92;
- the 2.4 and 2.5 dry runs find every item.

**Contrast** (`artifacts/02/contrast.txt`). The rule is 4.5 : 1 for text and 3 : 1 for shapes.
- Slide text, 1,254 boxes a theme: the lowest value of each color, light / dark:
  - `--ink` 11.60 / 12.16;
  - `--muted` 6.43 / 7.70;
  - `--accent` 6.98 / 7.09;
  - `--e` 7.01 / 7.11;
  - `--warm` 6.23 / 8.82;
  - `--ok` 6.17 / 8.60;
  - check feedback: wrong 6.11 / 7.17, right 6.17 / 8.60.
- Canvas text: 5.02 : 1 or more (the lowest is "magnet" on the magnet, in dark).
- Under the rule, both known:
  - the legend's oxygen swatch "O": 4.40 : 1, white on `#e3332a`, 34 px bold, the same rule and value as in 2.1 and 2.2;
  - the chlorine fill on the jar's `--card2` in light: 2.06 : 1. Each disc's edge is its keyline (3.03) or its ring (12.65), as
    reported in step 01.
- Faded wrong options after a reveal (opacity 0.4) are left out, as in 2.2.

**Artifacts** (`workshop/artifacts/02/`), all JPEGs under 800,000 bytes, no PNG:
- sheets: `contact-light-1..4.jpg`, `zoom-light-1..2.jpg`, `contact-dark-1..4.jpg`, `zoom-dark-1..2.jpg`, all from the final run on
  a79b1c77 (they replace item 3's dark sheets of 5869256e);
- suite results: `final-suite.txt` and `.json`, `matrix-light.txt`, `matrix-dark.txt`, `dark-suite.txt`, `chem-dark.txt`,
  `bench-final.txt`, `zoomhand-final.txt`;
- `contrast.txt` and `clickfb/`;
- the two fixes: `fix-bank/` and `fix-zoomrow/`;
- md5s: `md5-merged.txt`, `md5-final.txt`, `build-all.txt`;
- diffs: `blueprint-diff.txt`, `links-diff.txt`, `readme-diff.txt`, plus `links/`, `xcheck/` and `build-sh-2.txt`;
- `progress.md`.

## Repo state
- Changed deck: `unit2/slides-2-3.html`, 5869256e27cef0334d5c8ce315d6b900 (275,577 bytes) → **a79b1c777fd90221c2c0d9db35c74053**
  (276,223 bytes).
- The 32 other decks: unchanged; their item 0 md5s check OK.
- Parts: `tools/slides-kit/parts/lessons/2-3/css.css`, +5 lines (two rules and their comments).
- Pages:
  - `unit2/blueprint.html` (one number);
  - `unit2/index.html` and `unit2/lesson-2-3.html` (one link each);
  - `mockups/ui2/units/2/unit.json` (one map entry).
- Docs: `tools/slides-kit/README.md` (+7 lines) and `tools/slides-kit/docs/handoff-2-3.md` (new).
- `git status --short` after the final commit: empty.

## Deviations
- **The deck changed in the final step.** Two fixes, both laptop and projector faults no audit catches. The brief asks for exactly
  this ("a finding at laptop or projector size is fixed, in `parts/lessons/2-3/` only"). The final suite was therefore run twice; the
  second run, on the final deck, is the one reported.
- **Item 6's `md5sum -c md5-merged.txt` is not 33 OK.** 2.3's line fails because of those fixes. I kept the reference list as item 0
  wrote it and added `md5-final.txt` (33 OK) beside it, rather than editing the reference.
- **The dark sheets were replaced.** They come from the final run, so they show the final deck; item 3's are in commit 0706f936.
- **The handoff's nowrap heading corrects the brief's premise.** The audit's re-flow check does measure bare text (`textOut`, gap B).
  The unmeasured cases are the transform states, the unit's padding (the case of fix 2) and the vertical direction.
- **The hand zoom was rerun on the final deck**, because step 01's (1,221 states) predates the 01a nowrap spans.

## Open questions
1. **The kit's fit test for re-flowed units** (`02-runtime`, `zoomReflow`) accepts option rows that fill a card's padding up to its
   border. The same measure finds this in the accepted 2.2 deck at 1920 × 1080: s10f6 and s10f7 unit 5, and s15f9 and s15f10 unit 1.
   I have not looked at those by eye or touched them. Should the kit's owner make the fit test use the content box? Or should 2.2 take
   2.3's one-line rule?
2. **The legend's oxygen swatch** is 4.40 : 1, white on `#e3332a`. It is shared with 2.1 and 2.2 and left as it is. Black ink would
   give 4.76 : 1 but would break the legend's white-ink set and the `inkOn` rule. It is a decision for the three decks together.
3. **The one-line nowrap test** for `audits/zoom.js` is in the handoff, not added.
