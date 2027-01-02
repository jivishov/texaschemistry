# Report 02: Deck 2.4, final step (reference md5s, the slide 6 f2 band part, the blueprint, the Slides links, dark theme, final suite, crop probe and one fix, rebuild check, handoff, README)

Step: 02 · Lesson: 2.4 · Brief: `workshop/briefs/02-final-2-4.md` (b140d859) · Branch: `claude/workshop-unit2-2-4` · Checkpoints:
1786ff93 (item 0), e6b48116 (item 1), 642299ba (item 3), 8358a495 (item 4), 1e2330f9 (item 6, the fix), a68157c5 (item 9 draft); the
final commit holds the final suite's artifacts, the docs' numbers and this report.

All items 0 to 9 are done. The final deck is md5 **14287729dc7c2e90bd70fa172a34b346** (349,083 bytes, 2,970 lines, 25 slides, 139
frames). The final suite, `suite.py 2 4 --theme both --matrix --strict-gaps --small-screens-warn`, passes **23 of 23** (2,675.4 s). The
zoom matrix has **0 fails and 0 warnings** in each theme. **Small screen, waived by the teacher's rule: none.** One projector-size fault
was found, by the crop probe, not by any audit, and fixed in `parts/lessons/2-4/` with no word changed: the stove's "the pot" zoom part
cut the pot across its body on slide 2 frames 0 and 1. No shared part, audit, `build.py`, `suite.py`, registry entry or blueprint changed.
The other 36 decks keep their item 0 md5s.

## Done

### Item 0. Reference md5s
`build.py --all`: exit 0, 37 decks; `artifacts/02/md5-merged.txt` (37 lines); `md5sum -c` 37 OK; 2.4 was
`a6f5d064be487f596aa0c47b09d76058`; the 36 others equal `artifacts/00/md5-main-f919d9a9.txt`; the tree was clean.

### Item 1. Slide 6 f2: the band part dropped (the teacher's judgment call 6)
- `sims.html` (`emSpectrum`): the band's part is made only with the names on two or more rows (`if(Lo.o.nr>1)pend(…,'the visible
  band')`), with a comment naming the call. Slide 6 f0 (`visible`), slide 8 and slide 12 keep theirs.
- `facts.js` `barPartsGeo`: a row asserting no band part with the names on one row and one with two or more; `scratch-check.js` and
  `chem.js` labels say so; `zoomchecks.js` (2.4's lesson part): the `emSpectrum` row now asserts no band part on s6f2 (its first run
  failed because it still required one).
- Evidence: deck f97b23a9…; bench 1101 of 1101 (−1 row, +5); chem light 94 of 94; zoom light PASS, 662 states (was 663); the s6f2 cycle
  is 10 units (was 11): the animation, the wave, the six sources, the bar, the check card. At rest against 01b: light 139 of 139
  identical; dark 138 of 139 (s3f2, 6 px at the end of the live countdown bar: timing). `artifacts/02/zoom-s6f2-after.jpg`, `item1/`.

### Item 2. The blueprint (read only)
`unit2/blueprint.html` line 266 reads "Deck: 25 slides"; the deck has 25 slides, and line 166 gives two periods. No change.

### Item 3. The Slides links (as 2.3's 1d849a5e)
`mockups/ui2/units/2/unit.json` line 4 gains `"2.4": "slides-2-4.html"` (parses); `bash mockups/ui2/build.sh 2`: exit 0, its audit
passes, six pages load all three ways, two openers, leaks 0, the root `index.html` unchanged. It changed one line each in
`unit2/index.html` (the 2.4 tile: `aria-disabled="true" title="Slides unavailable"` → `href="slides-2-4.html"`) and
`unit2/lesson-2-4.html` line 1369 (`<a class="slides" href="slides-2-4.html" …>`). In Chromium at 1366 × 768 both links are visible and
open `slides-2-4.html#1.0`, "Light and the Quantized Atom Slides", 25 slides, slide 1 drawn, 0 page errors. `artifacts/02/links-diff.txt`,
`build-sh-2.txt`, `links/`.

### Item 4. Dark theme
`suite.py 2 4 --theme dark --strict-gaps --small-screens-warn` (matrix off) on f97b23a9, with item 1's light `walk-light.json` put in
the out folder first for `xcheck`: **17 of 17 pass**, 841.0 s (`artifacts/02/dark-suite.txt`, `dark-logs/`). Walk 139 of 139 at rest;
zoom 662 states, min fill 62 %; layout 0 overlaps; xcheck 107 of 107; chem 94.

By eye on the dark contact and zoom sheets, and at half size on slides 2, 5, 6, 7, 9, 11, 14 to 18 and 23: the stove and pot, the
fireworks, the spectrum bar with its names, the sources (the lamp's filament reads on the bulb), the marker and caption, the two waves,
the photon beams and packets, the lamps and the dye card, the burner and loop, the spectroscope row, the hydrogen ladder with its drops
and energy labels, every strip (bright lines with keylines, dark lines), the legend, the check cards, timers, rails, the CER exit ticket
and the Next card. Nothing to fix in the dark theme. One check clicked (slide 7 f1): the wrong option B turns red with "×" and its
feedback "Then λ × f would be four times the speed of light." in `--bad`; then A turns green with "✓" and "Right. In the same time, half
as many tops of A pass the point." (`dark-click-s7f1.jpg`). The dark zoom sheet showed the pot cut (item 6); the sheets in
`artifacts/02/` are the final ones.

Contrast (`artifacts/02/contrast.txt`, both themes; DOM text over all 139 frames, 26 pairs a theme, every text 34 px or more; canvas from
the bench): the lowest lesson text 5.90 light and 6.96 dark; canvas labels 13.80 / 14.38; count chips 5.60 / 5.48; lines through their
keylines 4.81 at the lowest; every mark 3 : 1 or more (lowest the hydrogen tube's keyline, 5.32 in dark). Under target, all shared kit
and marked: the stepped-back wrong options 1.85, 2.27, 3.49 light and **2.44, 2.47, 3.41 dark**; the legend's white "O" **4.40** in both.

### Item 5. Final suite
On the final deck 14287729, `--theme both --matrix --strict-gaps --small-screens-warn`: **23 of 23 pass, 0 fail, 2,675.4 s**
(`artifacts/02/final-suite.txt`, `final-suite.json`, `final-logs/`).

| | Light | Dark |
|---|---|---|
| walk | 139 of 139 at rest, 0 past the 1100 ms floor, 0 at the 6000 ms ceiling (longest 1108 ms) | the same (longest 1107 ms) |
| back / fonts | 139 and 139 / PASS | 139 and 139 / (fonts runs in light) |
| zoom | 662 states (re-flow 305, transform 357), min fill 62 %, bare text measured in 1,757 re-flowed states, 0 out | the same |
| matrix | 12 cells: tablet 3, laptop 6, projector 3; 281 zoomed states each; **0 fails, 0 gap warnings** in every cell | the same |
| layout | 139 frames, 32 option lists (28 stacked, 4 in a row), overlap 0 over 3,094 boxes | the same |
| chem | 94 of 94 (in the suite) | 94 of 94 (`chem.js dark` alone, `final-logs/chem-dark-alone.log`) |
| once | keys 48, readability, print 25 slides and 139 frame lines, render3d, extras, timing 36.75 and 43.75 min, supgap 74, click 64, xcheck 107 of 107 | |

Matrix summaries: `artifacts/02/matrix-light.txt`, `matrix-dark.txt`. **Small screen, waived by the teacher's rule: none** (no finding
in any cell). Final sheets: `contact-light-1..3.jpg`, `zoomsheet-light-1..3.jpg`, `contact-dark-1..3.jpg`, `zoomsheet-dark-1..3.jpg`, each
under 800 KB.

### Item 6. The crop probe, and the fix
`git show ee5a2d3f:workshop/artifacts/02a/ref/cropprobe.js` and `cropprobe.py`, each into a scratch file, read whole; no path needed
fixing (the script requires the audits' `lib` by its absolute path). Run on the deck, light, 1920 × 1080.

| Deck | zoomed states | clipped | ink at an edge | real cuts | fixed |
|---|---|---|---|---|---|
| f97b23a9 | 662 | 222 | 65 | 2 | |
| 14287729 | 662 | 222 | 65 (the same ids) | 0 | 2 |

Triage (`artifacts/02/crop/triage.txt`, with both summaries and the marked montages as JPEG): the two real cuts were **s2f0u2 and
s2f1u2**, "the pot" on the start stage: the part stopped above the grate arms and cut the pot across its body. The 63 others are objects
whole with ink at the edge by design: ladder level lines (17), the bar's outline and dividers in the marker part (11), the waves and the
dashed point line (9), the photon's dashed path (1), the flame test's bench line (6), the magnifier's leader lines (2), two strips whole
but 1 to 3 px inside the clip (2), the stove's joining objects (4), and slide 11's lamp rows (11, see "Seen and not fixed").

**The fix** (`parts/lessons/2-4/sims.html`, the stove, after the pot's rim, lines 358 to 361): one rect path over the pot, rim top to
bottom and handle to handle, filled clear, so nothing is drawn. Reason: `fitCrops` shrinks a part away from any path that crosses it
unless the part's own paths would be cut, and it records the pot's ellipses as max(rx, ry) each way, so the pot body was not the part's
own; the grate arms' paths then cut it to y 227. Now the part is 484 34 938 354 (canvas px) and holds the pot 484 72 928 343; frames
2.0 and 2.1 only. Guard: `facts.js` `potPartsGeo`, in `scratch-check.js` and `chem.js` (`PARTS.stove`), and the `chem.js` row's label.

### Item 7. Re-checks after the fix
- Rebuild: `build.py 2 4` → 14287729dc7c2e90bd70fa172a34b346. The deck's diff since item 1 is the four lines of the fix in `sims-24`
  (`artifacts/02/item7/deck-diff.txt`): no text changed in any frame, so no frame text diff has content.
- Bench: `build.py 2 4 --scratch` (e01899bd…), `scratch-check.js`: **1103 of 1103 PASS** (the two new pot rows: `start` and `spill`;
  log `item7/scratch-check-24-02-pot.log`); the plays unchanged: 1000 ms by `PLAY_MS` (the bench asserts each ends at its length).
- chem: 94 of 94 in light (suite) and dark (alone); the parts row now covers the stove (11 instances, 33 rows).
- The audit that would fail (zoom): PASS in both themes in the final suite.
- At rest, the final suite's walk against item 1's light walk and item 4's dark walk (`item7/rest-compare.txt`): dark 139 of 139
  identical; light 138 of 139, the one being s13f1's known row (y 709, x 100 to 254, blue 243 → 242; see the handoff's "For the kit's
  owner" (c): it reads 242 or 243 from run to run).
- Before and after, full size: `item7/before-s2f0u2.jpg`, `after-s2f0u2.jpg` (and s2f1u2). The 35-word and grade-8 limits: readability
  PASS (no word changed).

### Item 8. Rebuild check
`build.py --all`: exit 0, 37 decks; `md5sum -c artifacts/02/md5-merged.txt`: **36 OK**, `unit2/slides-2-4.html` FAILED, as it must (items
1 and 6). `git status --short` after the build showed only this step's new artifacts: the build left every deck and page as committed.
`artifacts/02/build-all.txt`.

### Item 9. Docs
- `tools/slides-kit/docs/handoff-2-4.md` (new, 2.3's shape): the state line; the deck table; the 13 checks with their letters, Predict
  now, why the registry says 11, the timers and the clicker map; the nine animations and 45 stages, the five plays, reduced motion, the
  rest-capture rule; the color code with the contrast table; the drawings and their geometry assertions; the zoom part rules (01a, 01b,
  the s6f2 drop, the pot); the data and its sources; the Unit 2 form; the layout lessons; **"For the kit's owner"** (a) to (d); what 2.5
  reuses.
- `tools/slides-kit/README.md`: eight added lines, none changed: the deck sentence after 2.3's (line 13), the handoff row (line 78), the
  build line, aligned (line 118), the markers line (line 175) and a four-line bench paragraph after 2.3's (line 529: 45 scratch slides, 50 frames,
  45 stages, 1,103 assertions). `artifacts/02/readme-diff.txt`.

## Verification
| Check | Light | Dark |
|---|---|---|
| Deck md5 | 14287729dc7c2e90bd70fa172a34b346, 349,083 bytes | |
| Final suite | 23 of 23 (both themes in one run) | |
| Presses / at rest | 139 / 139 | 139 / 139 |
| Zoom units / min fill | 662 / 62 % | 662 / 62 % |
| Matrix | 12 cells, 0 fails, 0 warnings | the same |
| Option lists | 32 (28 stacked, 4 row) | the same |
| Timing | 36.75 and 43.75 min | |
| chem | 94 | 94 |
| xcheck | 107 of 107 | |
| Bench | 1103 of 1103 (both themes inside) | |
| Crop probe | 0 real cuts (was 2) | |

## Repo state
- `unit2/slides-2-4.html`: 14287729dc7c2e90bd70fa172a34b346, 349,083 bytes, 2,970 lines (a6f5d064… at item 0). The 36 other decks:
  unchanged (`md5sum -c` OK).
- Changed in this step: `parts/lessons/2-4/sims.html`, `facts.js`, `chem.js`, `scratch-check.js`, `zoomchecks.js`;
  `unit2/slides-2-4.html`; `mockups/ui2/units/2/unit.json`, `unit2/index.html`, `unit2/lesson-2-4.html` (one line each);
  `tools/slides-kit/README.md` (8 lines added); `tools/slides-kit/docs/handoff-2-4.md` (new); this report; `workshop/artifacts/02/**`.
- `git status --short` after the final commit: empty (checked before the hand-back).

## Deviations
1. `zoomchecks.js` (a 2.4 lesson part) changed in item 1: its row required the band part on s6f2, which the teacher's call removes.
2. The crop probe's fix adds a path that draws nothing. A visible outline, or a change to the copied `fitCrops`, would change pixels or
   every animation's crops; the clear path changes only the pot part.

## Seen and not fixed
- **Slide 11's dye card** (s11 f1 to f5, the two lamp parts): the card is one card with two patches, one per lamp row. Each row's part
  holds its lamp, its photons, its own patch and its "no change" or "faded" whole, and cuts the shared card's frame where the rows meet,
  as the bar's parts cut the bar's outline. Judged by design; splitting it would change the at-rest picture. For the reviewer.
- The "salty pasta water" leader's shaft crosses the pot part's left edge (its arrowhead whole), as it did on frame 2.
- The shared-kit contrast rows above, and s13f1's one-level row: in the handoff, "For the kit's owner".
- Slide 2 f3's last word alone on its line stays (the teacher's word).

## Open questions
1. Slide 11's shared dye card frame, cut where the two lamp parts meet: accept as by design?

Round 02a (after review 02): two contrast figures corrected in `handoff-2-4.md`, "For the kit's owner" (a) and (b), in the commit "[implementer] 02a: handoff-2-4.md, two contrast figures corrected"; no deck or part changed.
