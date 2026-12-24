# Report 02: Final step for deck 3.1 (rebuild check, blueprint, xcheck, the germanium sentence, dark theme, final suite, README, handoff)

Step: 02 · Lesson: 3.1 · Commit: 57f1c19 (the brief; the tree holds the merge of main at 6c78f36)

All eight items are done. One lesson fix came out of item 4: the contrast table found the symbols of the hatched "too little data"
cells under 4.5 : 1 where a hatch line crosses them in the dark theme (3.29 : 1), so each hatched cell's symbol now sits on an 8 px
halo of the cell's fill (`parts/lessons/3-1/sims.html`, 9 lines in, 6 out). The deck is rebuilt from it: md5
fc71d7c28273a4482df585531946a64c, 331,448 bytes (was b0e5f756…, 330,981 bytes). No shared part, audit, `build.py`, `suite.py` or
`registry.json` changed.
Order of work: 1, 2, 3, 8, 6, 4 (dark suite, eye check, contrast, the fix, the bench), 5, 7. Item 8 came before the dark run, as the
brief asks (`facts.js` reads the reading).

## Done

### 1. Rebuild check
`python3 build.py --all` before any change: all 16 registered decks byte-identical to `workshop/status.md` (output in
`artifacts/02/build-all-1.txt`).

| Deck | File | Bytes | md5 (item 1, before any change) | Final tree (rebuilt with `--out`, compared) |
|---|---|---|---|---|
| 4.1 | `unit4/slides-4-1.html` | 194,646 | ebd342f1ee0e11c47157141cf3b2a59b | same bytes, rebuild same |
| 4.2 | `unit4/slides-4-2.html` | 203,769 | c3fa219a806963f9a66c3baf643153f4 | same bytes, rebuild same |
| 5.1 | `unit5/slides-5-1.html` | 255,203 | f5bdd830591d8d23583af5409ad4dc98 | same bytes, rebuild same |
| 5.2 | `unit5/slides-5-2.html` | 269,268 | 6e65af0fa5ac3dd4cd087b23cb0120f8 | same bytes, rebuild same |
| 5.3 | `unit5/slides-5-3.html` | 281,102 | 44876806ce72dfde1cc9639f00d621d2 | same bytes, rebuild same |
| 5.4 | `unit5/slides-5-4.html` | 272,338 | adb1eab7fade3e6f2f0b30fe42d89e43 | same bytes, rebuild same |
| 5.5 | `unit5/slides-5-5.html` | 284,502 | 4c00c2f2362c353084281678d3145498 | same bytes, rebuild same |
| 6.1 | `unit6/slides-6-1.html` | 330,837 | be282a45170bddce53d8933fc9af9d36 | same bytes, rebuild same |
| 6.2 | `unit6/slides-6-2.html` | 375,330 | d6bab391e43f70dd5f4ff86cb0fa5896 | same bytes, rebuild same |
| 6.3 | `unit6/slides-6-3.html` | 382,980 | 5a2509cce625d89cd171bbe7ccbf23be | same bytes, rebuild same |
| 6.4 | `unit6/slides-6-4.html` | 357,618 | 6304c51deec914c3d57f4e020f518264 | same bytes, rebuild same |
| 6.5 | `unit6/slides-6-5.html` | 357,421 | c447f0ac53818b335719ec7ec65df645 | same bytes, rebuild same |
| 6.6 | `unit6/slides-6-6.html` | 426,446 | 0b10674de0ee21a70fd5026821398223 | same bytes, rebuild same |
| 7.1 | `unit7/slides-7-1.html` | 338,936 | 5cce4e8e802a15ef79aaeb615c79b0d4 | same bytes, rebuild same |
| 2.1 | `unit2/slides-2-1.html` | 319,231 | 3e47e582a69e0e44e89ef4b2a9e762f8 | same bytes, rebuild same |
| 3.1 | `unit3/slides-3-1.html` | 330,981 | b0e5f756a7ecc69b239ca9ea96d8fc48 | fc71d7c28273a4482df585531946a64c, 331,448 bytes (item 4's fix), rebuild same |

Every md5 of item 1 equals `workshop/status.md`. At the end, every deck was built again with `build.py <U> <L> --out <scratch>/ref-…`
(no write into the repo) and compared with its repo file: all 16 equal (`artifacts/02/build-final.txt`). The 15 other decks keep item
1's md5s, since step 02 changed nothing outside `parts/lessons/3-1/`; 3.1 changed once, with item 4's fix.

### 2. Blueprint, nine edits (`unit3/blueprint.html`)
Nine lines, one edit each, LF kept:
- a. Section `l31`, the objectives table's Slides cells: 3.1.1 "5, 6" → "6, 7"; 3.1.2 "7 to 9" → "8, 9"; 3.1.4 "13 to 15" → "15, 16";
  3.1.5 "16" → "17, 18" (3.1.3 "10 to 12" unchanged; the objective wording unchanged).
- b. Section `l31`, the deck line: "Deck: 23 slides. Checkpoints 17 to 20, predictions revisited 21, CER exit ticket 22, self-rating
  23." → "Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
- c. Section `matrix`: row C.5(A) "Deck 3.1, slides 5 to 15" → "Deck 3.1, slides 6 to 12, 15, 16"; row C.5(C) atomic mass "Deck 3.1,
  slide 16" → "Deck 3.1, slides 17, 18".
- d. Section `l31`, misconceptions table, line 181: "Those gaps were filled by metals such as gallium and germanium." → "Those gaps were
  filled by predicted elements, such as gallium and germanium." (the cell's second sentence stays).
- e. Section `assess`, line 335: "The three predictions from slide 3 are revisited near the end" → "The three predictions from the
  Predict now slide are revisited near the end" (the rest stays).
- f. Checks: `git diff --numstat unit3/blueprint.html` gives `9	9`; md5 fcfea34ef6ba8990c33a027b4123d573, 47,536 bytes;
  `diff <(git show HEAD:unit3/blueprint.html) unit3/blueprint.html` equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte;
  `git diff unit3/blueprint.html` saved as `artifacts/02/blueprint-diff.txt` (57 lines).
- **xcheck does not read `assess`** (confirmed in `audits/xcheck.js`): the Unit 5 form reads the lesson's section from `id="l31"` to
  `id="l32"` (line 44, `SEC=BP.slice(BP.indexOf('id="'+d.section+'"'),BP.indexOf('id="'+d.next+'"'))`) and the `matrix` section
  (line 48); `assess` comes after both and no other line reads it.

### 3. xcheck, unchanged
- `artifacts/02/xcheck/run.sh` runs the README's dry runs. The 3.1 dry run after item 2 (`dry31-after.txt`) equals
  `xcheck-ref/dry-after-scratch-blueprint.txt` once the blueprint path is set aside; the one before (`dry31-before.txt`) equals
  `xcheck-ref/dry-before-current-blueprint.txt` the same way.
- The README's other dry runs (5.1, 5.4, 5.5, 6.1 to 6.6, 7.1, 2.1: 11 runs, each exit 0) give the same output before and after item 2:
  `others-before.txt` and `others-after.txt` are equal.
- `suite.py 3 1 --only walk,xcheck --theme light` (on deck b0e5f756, before item 4's fix):
  `PASS  walk light 215.1 s  walk light: 181 states, max empty 29% (s13f0), PASS`, `PASS  xcheck 1.3 s  xcheck: 131 of 131 pass`,
  `== 3.1: 2 of 2 pass, 0 fail, 216.4 s` (`xcheck/xcheck-31-walk-xcheck.txt`). Against `xcheck-ref/xcheck-31-scratch-blueprint.txt`
  the only differences are 01a's: one more mention (85 for 84), the line `3.1 s22 mentions slide 16` ("…germanium is a metalloid
  (slide 16)…") and the changed context of the s22 → slide 9 line. 131 = the reference run's 130 plus 01a's mention. The final suite
  (item 5) gives the same 131 on the final deck.

### 4. Dark theme
- **`suite.py 3 1 --theme dark`** on deck b0e5f756 (`artifacts/02/dark-run/suite-dark.txt`): 16 of 17 pass; xcheck stops on ENOENT for `walk-light.json` (`dark-run/xcheck-dark-only.log`; a
  dark-only run has no light walk; the brief expects it). Every other audit passed with no change: walk 181 states (max empty 29%),
  back 181/181, fonts, keys 48, readability, print (26 slides, 181 frame lines, 17 pages), render3d, extras, chem 164 checks, timing
  45.75 / 46.25, supgap 0, zoom 840 zoomed states (min fill 61%), click 55 assertions, layout 181 frames with overlap 0 (7,117 boxes),
  contact 97 + 84 shots, zoomsheet 102 + 10 shots; `== 3.1: 16 of 17 pass, 1 fail, 843.4 s`.
- **The eye check** on the dark contact and zoom sheets and on full frames, every item of the brief's list:
  - `slot` (slide 2): the machine's frame and grid, the snack tints on the dark panel, the prices, the dashed "?" slot, the row and
    column bands with their rules, the delivered drink, "$2.00" and the ✓.
  - `spoon` (slide 3): the `--ga` spoon, the `--tea` cup and its steam, "gallium spoon", "Gallium melts at 29.8 °C.", the dashed
    predicted chips (eka-aluminum 1871, about 5.9 g/cm³) and the solid measured ones (gallium 1875, 5.9 g/cm³), the arrow with
    "4 years", "Illustration.".
  - `triad` (slide 6): the number line 0 to 140 u and its ticks, the chlorine jar, bromine and iodine tints with their chips, the
    setup line, the dashed average marker and "average 81.175 u", "1.3 u from the average".
  - `deal` (slides 7, 10, 12): the cards with symbols and hydride formulas, the HCOL H-count chips, the ✓ and ✗ marks on their discs,
    the `--warm` mass chips and the `--e` Z chips (18 and 19 on slide 12), the dashed `--bad` outlines on K and Ar, the caption in the
    last row's free slots.
  - `mendeleev` (slides 8, 9): the figure's header, oxide and hydride rows, "his 1871 masses" in `--warm`, the dashed gaps – 44, – 68,
    – 72 named, the Te and I highlight with its chips; the cross's cells (Si, Sn, As, Ga "? not yet found in 1871"), the dashed average
    and prediction chips, the solid "Germanium, found 1886" chips.
  - `moseley` (slides 11, 12): the axes and the "√(X-ray frequency)" label, the dots and the line, the Co and Ni ring, "steps
    backward", "equal steps", the "?" marks and "missing in 1914", the model caption.
  - `ptable` (slides 15, 16): the block fills and edges, the s, p, d, f letters, the legend chips, the f-row arrow and "belongs in
    periods 6 and 7"; the region fills, the staircase, the hatched cells, the six metalloids ringed, H and At with their chips.
  - `massGraph` (slides 17 to 19): the dots and line, "rises steadily", the slope chips, the ringed inversions with "steps down" and
    "Th 90 → Pa 91: off this graph", the zoom panels, the solid `--e` proton boxes and hollow `--muted` neutron boxes, "Lines guide the
    eye between real data points.".
  - The picked-option style: slide 6's check, A clicked (red fill, ✗, its feedback), then B (green, ✓, its feedback).
  Nothing was wrong to the eye. The full frames are in `artifacts/02/frames/` (from the final deck, item 5).
- **Contrast** (`artifacts/02/contrast.txt`, measured on the final deck in both themes by `artifacts/02/contrast/contrast.js`; the
  table is under Verification). One gated row failed on the first measurement: a hatched cell's symbol (`--ink`) against a hatch line
  (`--muted` mixed .35 with `--card`, 2 px every 14 px) read 3.29 : 1 in the dark theme (4.503 in the light theme, just over). Report
  01 had measured the symbol on the unknown fill only (8.07 dark), not where the hatch crosses it.
- **The fix** (lesson parts only; `artifacts/02/contrast/sims-halo-diff.txt`): `sims-31`'s text helpers `line()` and `drawRuns()`
  pass an optional halo to the runtime's own `g.text` halo (`o.halo`, `o.haloColor`, already in `parts/shared/02-runtime.html`;
  nothing shared changed), and `ptable` draws each hatched cell's symbol with `halo: 8` in the cell's fill. The hatch stays 4 px clear
  of every glyph stroke; the symbol's background is the unknown fill (10.59 light, 8.07 dark). Checks:
  - crops of slide 16 (`hydrogen`) at 3× before and after, both themes (`artifacts/02/contrast/hatch-*.jpg`); the hatch is as visible
    as before, with a clear band round each symbol;
  - `clear.py` counts hatch-colored pixels 1 to 3 px from a solid symbol stroke: before 6,035 (light) and 6,009 (dark) on the period 7
    row, 712 and 711 inside At's ring; after 0 everywhere (`clear.txt`);
  - the contrast table again on the new deck: no gated row under its gate;
  - the bench rebuilt from the new parts (`build.py 3 1 --scratch`, md5 915bc5c5d944b1b80b569ecfb7d1d3c1, 219,881 bytes;
    `scratch.html` itself unchanged) and `scratch-check.js` on it: `scratch-check 3.1: PASS 353 assertions` (2 min 20 s;
    `artifacts/02/bench/`);
  - the final suite (item 5) on the new deck, both themes.

### 5. Final suite
`python3 suite.py 3 1 --theme both --matrix --out <scratch>/final`, on the final deck fc71d7c2, run in the background with a
7,200,000 ms timeout; the whole log is `artifacts/02/logs/suite-run.txt`.

```
== 3.1: unit3/slides-3-1.html
   out /tmp/claude-0/s/771413810355/scratchpad/impl02/final/3-1, theme both, matrix on
  PASS  walk light          212.8 s  walk light: 181 states, max empty 29% (s13f0), PASS
  PASS  walk dark           212.8 s  walk dark: 181 states, max empty 29% (s13f0), PASS
  PASS  back light           87.9 s  back: 181 forward, 181 back, PASS
  PASS  back dark            88.0 s  back: 181 forward, 181 back, PASS
  PASS  fonts light          51.6 s  fonts: PASS
  PASS  keys                 37.9 s  keys: PASS 48 checks
  PASS  readability           2.3 s  readability: PASS
  PASS  print                 1.5 s  print: PASS stage hidden=true, 26 slides, 181 frame lines, 17 PDF page(s)
  PASS  render3d              1.7 s  render3d: PASS
  PASS  extras                4.6 s  extras: PASS
  PASS  chem                 81.9 s  chem31 (deck): PASS 164 checks
  PASS  timing                1.3 s  timing: period 1 45.75 min, period 2 46.25 min, PASS
  PASS  supgap                4.2 s  supgap: 0 symbol+charge pairs checked, PASS
  PASS  zoom light          837.2 s  zoom light: 840 zoomed states over 181 frames (re-flow 372, transform 468), prompt 34, r800 1, animation 56, part 412, card 92, frames 2, check 28, wcard 8, caprow 41, rule 11, row 63, line 1, bank 6, rail 30, li 46, handsup 3, scale 6; min fill 61%; Back tests 14; PASS
  PASS  zoom dark           836.2 s  zoom dark: 840 zoomed states over 181 frames (re-flow 372, transform 468), prompt 34, r800 1, animation 56, part 412, card 92, frames 2, check 28, wcard 8, caprow 41, rule 11, row 63, line 1, bank 6, rail 30, li 46, handsup 3, scale 6; min fill 61%; Back tests 14; PASS
  PASS  click                31.6 s  click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS
  PASS  layout light         24.6 s  layout light: 181 frames, 28 visible option lists (stacked 23, row 5), max empty 29% (s13f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (7117 boxes (2317 DOM boxes, 2980 canvas labels, 1820 canvas shapes), 0 covered canvas labels, 0 spheres scenes (live moments included), 15 of 15 canvas animations instrumented), live: 0 frames at two moments, PASS
  PASS  layout dark          23.9 s  layout dark: 181 frames, 28 visible option lists (stacked 23, row 5), max empty 29% (s13f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (7117 boxes (2317 DOM boxes, 2980 canvas labels, 1820 canvas shapes), 0 covered canvas labels, 0 spheres scenes (live moments included), 15 of 15 canvas animations instrumented), live: 0 frames at two moments, PASS
  PASS  xcheck                1.2 s  xcheck: 131 of 131 pass
  PASS  contact light         3.0 s  contact sheets light: contact-light-1.png (97 shots, 3710 px tall), contact-light-2.png (84 shots, 3065 px tall)
  PASS  contact dark          2.9 s  contact sheets dark: contact-dark-1.png (97 shots, 3710 px tall), contact-dark-2.png (84 shots, 3065 px tall)
  PASS  zoomsheet light       2.6 s  zoom sheet light: zoomsheet-light-1.png (102 shots, 3710 px tall), zoomsheet-light-2.png (10 shots, 1000 px tall)
  PASS  zoomsheet dark        2.7 s  zoom sheet dark: zoomsheet-dark-1.png (102 shots, 3710 px tall), zoomsheet-dark-2.png (10 shots, 1000 px tall)
== 3.1: 23 of 23 pass, 0 fail, 2554.4 s
```

- **Every audit passes in both themes**, 23 of 23, 2,554.4 s. xcheck: 131 of 131 (the same 131 as item 3). chem: 164 checks in the
  suite (light) and 164 run alone in the dark theme (`DECK=… OUT=… node parts/lessons/3-1/chem.js dark`, 1 min 23 s, `logs/chem-dark.log`;
  its contrast line "dark theme on the deck: … lowest symbol on the d fill #554b27 7.48:1 … lowest the s edge #4c78c8 on the panel
  3.83:1").
- **The zoom matrix** (`logs/matrix-summary.txt`): light 12 of 12 runs PASS (1024 × 768, 1366 × 768, 1536 × 864 and 1920 × 1080, each
  at × 1, × 1.25 and × 1.5, each loaded at another size first), 220 zoomed states each, 2,640 in all, 0 fails; dark the same, 2,640, 0
  fails. The main pass: 840 zoomed states over 181 frames per theme (re-flow 372, transform 468), min fill 61%, Back tests 14.
- **Layout**: overlap 0 intersections on 0 frames in both themes, 7,117 boxes (2,317 DOM boxes, 2,980 canvas labels, 1,820 canvas
  shapes), clipped or ellipsized text 0, max empty 29% (s13f0) under the 33% gate, 15 of 15 canvas animations instrumented.
- **Sheets** (`artifacts/02/sheets/`, JPEG q78, each cut at a blank row where needed, the largest 703,694 bytes): contact light and dark
  (97 + 84 shots each), zoom sheets light and dark (102 + 10 shots each). The eye check of item 4 was made on the dark sheets of the
  item 4 run (deck b0e5f756); the final deck differs from it only in the hatched cells' halo, which I checked on the 3× crops in both
  themes and on the final dark frame of slide 16 (`frames/s16f6.jpg`).
- **Logs** (`artifacts/02/logs/`): every audit's log and JSON from the run, `overlap-*.txt`, `suite.json`, the matrix summary and
  `suite-run.txt` (the whole console output). No PNG and no per-press folder is in the artifacts.

### 6. README (`tools/slides-kit/README.md`, as merged; 12 lines in, 1 out)
- After the Unit 2 sentence: "The Unit 3 deck `unit3/slides-3-1.html` (Lesson 3.1, the first Unit 3 deck) is built and audited the
  same way; `docs/handoff-3-1.md` is its handoff."
- The docs table row: "`docs/handoff-3-1.md` | the 3.1 handoff (deck facts, timers, the eight animations and their stages, the table
  geometry and the wide layout, the Unit 3 color code with its legend and contrast, the data from the reading (`facts.js`), the bench,
  limitations, blueprint form)", after 2.1's row.
- The `gen_scratch.py` row: "… and so do 7.1 and 3.1; …".
- The build example: `python3 build.py 3 1                                   # 3.1 -> unit3/slides-3-1.html`, after 2.1's.
- The markers paragraph: "Lesson 3.1 (built, `unit3/slides-3-1.html`): `01-head-31`, `02-runtime`, `02b-shared`, `sims-31`,
  `slides-31`, and the CSS marker `css-31` (it has a `css.css`)." (as the registry entry gives them).
- The blueprint forms: "- Unit 3's blueprint prints the Unit 5 form; its decks register `form: "unit5"`." after the `"unit6"` bullet.
- The XCHECK dry-run example for 3.1 after 2.1's (`section` `l31`, `next` `l32`, `form` `unit5`, the registry's `teks_rows` and
  objectives), "# the same for 3.1 (Unit 3 decks use the Unit 5 form)".
- "Add a lesson" step 3, after 2.1's bench paragraph: "Lesson 3.1's bench is built and checked the same way (`scratch31.html`,
  `parts/lessons/3-1/gen_scratch.py` and `parts/lessons/3-1/scratch-check.js`): 40 scratch slides, every stage of the eight animations
  (39 stages) in each room the deck gives it (`massGraph` `ark` in two rooms), 353 assertions; its `extras` also runs by hand."
  (deviation 2).

### 7. Handoff (`tools/slides-kit/docs/handoff-3-1.md`, new)
Modeled on `handoff-7-1.md` and the brief's list: deck facts (26 slides, 181 frames, the 11 checks and their letters, Predict now,
periods and per-slide minutes, markers, the md5 and the final suite line); running it and the timers; the animation table (8 animations,
39 stages, 15 hosts, 56 host-frames); the plays (10 stages, their tween lengths, the phased glides, opening at rest, reduced motion);
the bench; the table (`ptable`) as 3.2 reuses it (the wide layout, the cell geometry, the f rows, the hole, the stages with the
hatch and its halo, the data from the reading's `pos()`, `block()` and `region()`); the Unit 3 color code in full (the category tokens,
the fill mix and edge rule, HCOL, the quantity colors, dashed predicted and solid measured chips, illustration tints, the measured
contrast table of both themes); data rules (every number from the reading through `facts.js`, modern masses said so, the reading's
rounding, germanium a metalloid, no reactivity or astatine values); readability, checks and answers; zoom; known limitations (reviews
01 and 01a, plus step 02's); for the next work (3.2 to 3.4; the reading's feedback fixed in item 8; the blueprint's two corrected
sentences; the xcheck sections of 3.2 to 3.4); blueprint form.

### 8. The germanium sentence (the teacher's order)
"Those gaps were filled by gallium and germanium, which are metals." → "Those gaps were filled by predicted elements, such as gallium
and germanium." in the four confirmed lines, nothing else:
- `unit3/reading-3-1.html` line 824 (CRLF kept), `git diff --numstat` `1	1`;
- `unit3/missions-3-1.html` line 405 (CRLF kept), `1	1`;
- `unit3/lesson-3-1.html` lines 1580 (`window.ITEMS`) and 3357 (the `window.LIVE` data, one 238,973-character line; LF kept), `2	2`.
Each file with the sentence put back is byte-identical to its HEAD copy. The per-line before and after are in
`artifacts/02/reading-fix/item8-diff-words.txt`. No change under `mockups/ui2/`; `build.sh` not run.
- **Grep** of the live Unit 3 pages (`unit3/*.html` without `slides-3-2.html` to `3-4.html` and `old-slides/`, and
  `mockups/ui2/units/3/`) for a sentence that pairs germanium, Ge or eka-silicon with "metal" or "metals":
  one hit, on the final tree (`reading-fix/grep-live-unit3.txt`, script `reading-fix/r1grep.py`):
  - `unit3/slides-3-1.html:2481`, slide 16's table description (`aria-label` of `s16-sim`): "… metals blue on the left and in the
    middle, … then the six metalloids B, Si, Ge, As, Sb and Te ringed; …". It lists Ge among the metalloids, which is right (review
    01a left it; cosmetic, open question 4).
  - None in the reading, missions or lesson pages, the blueprint (its line 181 is item 2's new sentence) or `mockups/ui2/units/3/`.
- **Chromium check** (light, 1600 × 900, `reading-fix/check.js`, steps in `reading-fix/notes.txt`, log `check-log.txt`):
  - `reading-3-1.html` (Scroll mode, the check `u31-r6`): the option gives "fb no" with the new sentence, stored `{"u31-r6":0}`; the
    right option gives "fb ok", "Correct. The table took in a whole new family without being rebuilt.", stored `{"u31-r6":1}`;
    0 console errors; `reading-3-1-feedback.jpg`.
  - `missions-3-1.html`: the page shows no reading check (0 buttons with the option; it renders the missions and the case file). The
    item is in its bank (`window.ITEMS`, line 405) with the new sentence. Rendered with the page's own `U2.renderCheck` in a scratch
    box (remember: false, nothing stored, the file unchanged): "fb no" with the new sentence, then "fb ok"; 0 console errors;
    `missions-3-1-feedback.jpg` (deviation 3).
  - `lesson-3-1.html#mission`: the mission view shows no reading check (0 visible buttons with the option); both data copies hold the
    new sentence and not the old. `#read`, section r5's Stop and check card: the option turns "opt bad" with the new sentence under it
    and "1 try so far. Keep going.", stored tries 1, bad [1]; the right option turns "opt ok" with the same "Correct." line, stored
    done true; 0 console errors over both views; `lesson-3-1-read-feedback.jpg`.
  - **Scoring unchanged:** the same script on the HEAD copies of the three pages (served in place of the working files) gives the same
    log line for line except the feedback sentence (`check-log-head.txt`).

## Verification

**Per theme, the final deck** (`suite.py 3 1 --theme both --matrix`; the verdict lines are under item 5):

| | Light | Dark |
|---|---|---|
| Presses (walk) | 181 states, max empty 29% (s13f0) | 181 states, max empty 29% (s13f0) |
| Back | 181 forward, 181 back | 181 forward, 181 back |
| Overflow (layout) | clipped or ellipsized text 0; overlap 0 over 7,117 boxes | the same |
| Min font | fonts PASS (the audit runs once); every canvas label 36 px or more, every shape 60 px or more (chem, 164 checks) | chem alone, 164 checks |
| Zoom units, min fill | 840 zoomed states, min fill 61%, Back tests 14 | 840, 61%, 14 |
| Zoom matrix | 12 of 12 runs, 2,640 states, 0 fails | 12 of 12 runs, 2,640 states, 0 fails |
| Option lists | 28 visible (stacked 23, row 5) | 28 (stacked 23, row 5) |
| Timing per period | 45.75 min and 46.25 min (one run, theme-free) | |
| Clicks | 11 graded checks, 3 Predict-now questions, 55 assertions (one run) | |
| Chemistry | chem31 PASS 164 checks | chem31 PASS 164 checks (run alone) |
| Cross-check | xcheck 131 of 131 (reads the light walk) | |
| Contrast | no gated row under its gate | no gated row under its gate |
| Console errors | 0 in contrast.js and frames.js; no audit reported one | the same |

**The bench** (after item 4's fix): `scratch-check 3.1: PASS 353 assertions` on the rebuilt bench (md5
915bc5c5d944b1b80b569ecfb7d1d3c1, 219,881 bytes), both themes (`artifacts/02/bench/`).

**Contrast** (`artifacts/02/contrast.txt`; WCAG 2 ratio; text 4.5 : 1, shapes, strokes and edges 3 : 1 against the panel; "reported"
rows are not gated, review 01's open question 3 for the dark edges on their own fills). Measured on the final deck by
`workshop/artifacts/02/contrast/contrast.js` (a workshop script, not an audit; run as `node contrast.js <deck> <outdir>`): canvas colors
computed the way `sims-31` draws them (the deck's own `Deck.mix` on the theme's computed tokens), the picked options read in the DOM
after real clicks (`picked-light.jpg`, `picked-dark.jpg`).

| Section | Pair | Light | Dark | Gate |
|---|---|---|---|---|
| tokens | light: panel #fefefe (mix(--card, --slide, .5)); --card #ffffff; --card2 #f1f5f2; --tmix 0.7; --tedge 0.4 | dark: panel #16201e (mix(--card, --slide, .5)); --card #1a2623; --card2 #16211e; --tmix 0.7; --tedge 0 | | |
| category | symbol --ink on the s fill | 9.58 | 9.35 | 4.5:1 |
| category | the s edge on the panel | 9.00 | 3.83 | 3:1 |
| category reported | the s edge on its own fill | 6.24 | 2.49 | reported |
| category reported | the s fill on the panel | 1.44 | 1.54 | reported |
| category | symbol --ink on the p fill | 10.44 | 8.02 | 4.5:1 |
| category | the p edge on the panel | 6.63 | 5.95 | 3:1 |
| category reported | the p edge on its own fill | 5.02 | 3.32 | reported |
| category reported | the p fill on the panel | 1.32 | 1.79 | reported |
| category | symbol --ink on the d fill | 11.05 | 7.48 | 4.5:1 |
| category | the d edge on the panel | 5.62 | 7.34 | 3:1 |
| category reported | the d edge on its own fill | 4.50 | 3.82 | reported |
| category reported | the d fill on the panel | 1.25 | 1.92 | reported |
| category | symbol --ink on the f fill | 9.94 | 8.92 | 4.5:1 |
| category | the f edge on the panel | 7.91 | 4.64 | 3:1 |
| category reported | the f edge on its own fill | 5.70 | 2.88 | reported |
| category reported | the f fill on the panel | 1.39 | 1.61 | reported |
| category | symbol --ink on the metal fill | 9.58 | 9.35 | 4.5:1 |
| category | the metal edge on the panel | 9.00 | 3.83 | 3:1 |
| category reported | the metal edge on its own fill | 6.24 | 2.49 | reported |
| category reported | the metal fill on the panel | 1.44 | 1.54 | reported |
| category | symbol --ink on the nonmetal fill | 10.14 | 8.56 | 4.5:1 |
| category | the nonmetal edge on the panel | 6.95 | 5.55 | 3:1 |
| category reported | the nonmetal edge on its own fill | 5.11 | 3.30 | reported |
| category reported | the nonmetal fill on the panel | 1.36 | 1.68 | reported |
| category | symbol --ink on the metalloid fill | 10.60 | 8.02 | 4.5:1 |
| category | the metalloid edge on the panel | 6.47 | 6.09 | 3:1 |
| category reported | the metalloid edge on its own fill | 4.97 | 3.40 | reported |
| category reported | the metalloid fill on the panel | 1.30 | 1.79 | reported |
| category | symbol --ink on the unknown fill | 10.59 | 8.07 | 4.5:1 |
| category | the unknown edge on the panel | 6.71 | 5.79 | 3:1 |
| category reported | the unknown edge on its own fill | 5.15 | 3.25 | reported |
| category reported | the unknown fill on the panel | 1.30 | 1.78 | reported |
| hatched | the hatch lines (--muted mixed .35 with --card) on the unknown fill | 2.35 | 2.46 | reported |
| hatched | symbol --ink on its halo, the unknown fill (since item 4 an 8 px halo keeps every hatch line 4 px clear of the symbol) | 10.59 | 8.07 | 4.5:1 |
| hatched reported | symbol --ink against a hatch line (it failed 4.5 in the dark theme before the halo; no hatch line now touches a symbol) | 4.50 | 3.29 | reported |
| hatched | the unknown edge on the panel | 6.71 | 5.79 | 3:1 |
| H-count chips | "0 H" --ink on its fill | 9.94 | 8.92 | 4.5:1 |
| H-count chips | the "0 H" chip edge on --card2 | 7.25 | 4.60 | 3:1 |
| H-count chips | "1 H" --ink on its fill | 9.70 | 9.13 | 4.5:1 |
| H-count chips | the "1 H" chip edge on --card2 | 7.24 | 4.64 | 3:1 |
| H-count chips | "2 H" --ink on its fill | 11.05 | 7.48 | 4.5:1 |
| H-count chips | the "2 H" chip edge on --card2 | 5.15 | 7.27 | 3:1 |
| H-count chips | "3 H" --ink on its fill | 10.44 | 8.02 | 4.5:1 |
| H-count chips | the "3 H" chip edge on --card2 | 6.08 | 5.90 | 3:1 |
| H-count chips | "4 H" --ink on its fill | 9.58 | 9.35 | 4.5:1 |
| H-count chips | the "4 H" chip edge on --card2 | 8.25 | 3.80 | 3:1 |
| text | --ink on the panel | 13.80 | 14.38 | 4.5:1 |
| text | --muted on the panel | 7.02 | 8.23 | 4.5:1 |
| text | --warm on the panel | 6.18 | 9.42 | 4.5:1 |
| text | --warm on --card | 6.23 | 8.82 | 4.5:1 |
| text | --warm on --card2 (cross cells) | 5.66 | 9.34 | 4.5:1 |
| text | --warm on --slide | 6.11 | 10.01 | 4.5:1 |
| text | --e on the panel | 6.95 | 7.60 | 4.5:1 |
| text | --e on --card | 7.01 | 7.11 | 4.5:1 |
| text | --e on --slide | 6.88 | 8.08 | 4.5:1 |
| text | --ink on --card2 (deal cards, word chips) | 12.65 | 14.25 | 4.5:1 |
| text | --ink on --card (the 1871 figure) | 13.92 | 13.46 | 4.5:1 |
| chips | mass chip --warm on its tint (.86) | 5.12 | 6.50 | 4.5:1 |
| chips | mass chip --warm on its tint (.88) | 5.25 | 6.83 | 4.5:1 |
| chips | Z chip --e on its tint (.86) | 5.60 | 5.48 | 4.5:1 |
| chips | --ink chip (predicted, dashed, and measured, solid) on its tint | 10.68 | 8.99 | 4.5:1 |
| chips | word chip --ink on --card2 | 12.65 | 14.25 | 4.5:1 |
| chips | mass chip outline --warm on the panel | 6.18 | 9.42 | 3:1 |
| chips | Z chip outline --e on the panel | 6.95 | 7.60 | 3:1 |
| chips | word chip edge --line on --card2 (reported; the chip is its text) | 1.41 | 1.77 | reported |
| marks | ✓ --ok on the panel | 6.12 | 9.19 | 3:1 |
| marks | ✓ --ok on its disc | 5.21 | 6.59 | 3:1 |
| marks | ✗ --bad on the panel | 6.05 | 7.66 | 3:1 |
| marks | ✗ --bad on its disc | 5.11 | 5.75 | 3:1 |
| marks | the out-of-place card outline --bad on --card2 | 5.55 | 7.59 | 3:1 |
| marks | bands and rings --accent on the panel | 8.13 | 8.38 | 3:1 |
| marks | the staircase --ink on the lightest region fill | 10.60 | 8.02 | 3:1 |
| marks | proton boxes --e on the panel | 6.95 | 7.60 | 3:1 |
| marks | neutron box edge --muted on the panel | 7.02 | 8.23 | 3:1 |
| marks | neutron box edge --muted on its --card inside | 7.08 | 7.70 | 3:1 |
| marks | graph points --warm on the panel | 6.18 | 9.42 | 3:1 |
| marks | graph line --muted on the panel | 7.02 | 8.23 | 3:1 |
| picked option | slide 06 a wrong (opt wrong): option text on its fill | 11.55 | 13.12 | 4.5:1 |
| picked option | its letter badge text on the badge | 5.99 | 8.14 | 4.5:1 |
| picked option | its mark "✗" on the fill | 5.07 | 6.99 | 3:1 |
| picked option | slide 06 b right (opt okmk): option text on its fill | 11.60 | 12.19 | 4.5:1 |
| picked option | its letter badge text on the badge | 6.17 | 9.13 | 4.5:1 |
| picked option | its mark "✓" on the fill | 5.14 | 7.79 | 3:1 |
| picked option | slide 04 q1-a Predict now (picked) (opt picked): option text on its fill | 8.04 | 8.91 | 4.5:1 |
| picked option | its letter badge text on the badge | 8.04 | 8.91 | 4.5:1 |
| picked option | its mark "✓" on the fill | 8.04 | 8.91 | 3:1 |

Lowest gated values: text 5.12 (light, the mass chip on its .86 tint) and 5.48 (dark, the Z chip on its tint); edges 3.80 (dark, the
"4 H" chip edge on `--card2`) and 3.83 (dark, the s and metal edges on the panel). The hatch rows are item 4's: before the fix the
"symbol against a hatch line" row was gated and failed in the dark theme (3.29); with the halo no hatch line touches a symbol
(`contrast/clear.txt`: 0 hatch pixels within 1 to 3 px of a symbol stroke, against about 6,000 before), so the symbol's background is
the unknown fill (gated row, 10.59 and 8.07), and the hatch-line pair is reported.

**Full frames** (`artifacts/02/frames/`, dark, 1600 × 900, JPEG, from the final deck; `frames.txt` lists each with its frame): the last
frames of slides 2, 3, 6, 9, 12 and 19 (`s02f4`, `s03f6`, `s06f8`, `s09f9`, `s12f6`, `s19f9`); slide 7 rows of seven (`s07f3`), slide 8
`gaps` (`s08f4`), slide 10 `noble8` (`s10f3`), slide 11 `allz` (`s11f6`); slide 15 `blocks` (`s15f5`), slide 16 `hydrogen` (`s16f6`,
with the halos), slide 17 `steps` (`s17f4`), slide 18 `pn` (`s18f2`); slide 5's legend (`s05f6`); slide 6's check with A picked
(`s06f7-picked-wrong`) and then B (`s06f7-picked-right`); and the picture frames of slides 3, 6, 9, 12 (both hosts) and 19 (deviation
4). 0 console errors.

**Checks of the text**: `grep -c "…" unit3/slides-3-1.html` gives 0. The germanium grep: item 8 (one hit, correct).

**Item 3's comparisons**: the 3.1 dry run before and after item 2 equal the references (path aside); the 11 other dry runs are equal
before and after; xcheck 131 of 131 in item 3 and again in the final suite (`artifacts/02/xcheck/`).

## Repo state

| File | md5 | Bytes | Change |
|---|---|---|---|
| `unit3/slides-3-1.html` | fc71d7c28273a4482df585531946a64c | 331,448 | rebuilt by `build.py 3 1` after item 4's fix (was b0e5f756…, 330,981); `git diff --numstat` 9 6 |
| `unit3/blueprint.html` | fcfea34ef6ba8990c33a027b4123d573 | 47,536 | item 2, 9 9 |
| `unit3/reading-3-1.html` | c7b7dcb18e6e1aea3d470245e8f8bf3e | 228,325 | item 8, 1 1 |
| `unit3/missions-3-1.html` | d631c8aec9ca58ac2692cc74562bce0a | 195,076 | item 8, 1 1 |
| `unit3/lesson-3-1.html` | 3721d6b3b3bda1688eabbae5fca891f4 | 751,976 | item 8, 2 2 |
| `tools/slides-kit/parts/lessons/3-1/sims.html` | 7421610b73e879f360cc7eafcb06d2ae | 100,893 | item 4's fix, 9 6 |
| `tools/slides-kit/README.md` | 4199b49dad6284fb19eeb3485c15cc92 | 38,587 | item 6, 12 1 |
| `tools/slides-kit/docs/handoff-3-1.md` | 72175fb74cdb4e3ff42e7c6345236d62 | 29,850 | item 7, new |

The reference decks (the 15 other registered decks) are unchanged: their md5s are item 1's table, and each rebuilds byte-identical
(`artifacts/02/build-final.txt`). No shared part changed.

**Files changed outside the brief's allowed list: none.** Every changed file since 57f1c19 is in the list above or under
`workshop/artifacts/02/` (new files only; `xcheck-ref/` untouched) and `workshop/reports/02-final-3-1.md`. The halo fix
(`parts/lessons/3-1/sims.html` and the rebuilt deck) is the item 4 fix the list allows. Two commands wrote files in the repo with
identical bytes, so git shows no change: `build.py --all` in item 1 (every registered deck, as the brief asks) and `build.py 3 1
--scratch`, which reran `gen_scratch.py` and rewrote `parts/lessons/3-1/scratch.html` unchanged. Outside the repo only the scratch
folder `impl02` was written; no process is left running.

**No audit file changed**: `git diff --name-only 57f1c19 -- tools/slides-kit/audits tools/slides-kit/parts/shared
tools/slides-kit/build.py tools/slides-kit/suite.py tools/slides-kit/registry.json` lists 0 files. `contrast.js` is not an audit: it
lives at `workshop/artifacts/02/contrast/contrast.js` (its working copy at `<scratch>/impl02/contrast/contrast.js`), beside the other
workshop scripts of this step (`frames/frames.js`, `contrast/zoom.js`, `contrast/clear.py`, `sheets/sheets.py`,
`reading-fix/check.js`, `reading-fix/r1grep.py`, `xcheck/run.sh`).

Commits by the orchestrator during the step: 0480b8e (the item 8 pages and `artifacts/02/reading-fix`) and checkpoint 73168dd (the
rest so far). `git status --short` at the end:

```
 M tools/slides-kit/docs/handoff-3-1.md
?? workshop/artifacts/02/build-final.txt
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/logs/
?? workshop/artifacts/02/sheets/
?? workshop/reports/02-final-3-1.md
```

## Deviations

1. **A lesson change in the final step** (item 4; inside the allowed files): the hatched cells' symbols got a halo, so
   `parts/lessons/3-1/sims.html` and the deck changed. The brief allows it only if item 4 needs a fix: the contrast table, which item 4
   asks for, found a gated text pair under 4.5 : 1 (3.29 : 1, dark). The fix is the runtime's existing halo option; no gate, audit,
   shared part or text changed. The deck md5 is therefore fc71d7c2…, not b0e5f756…, and the dark suite of item 4 ran on the deck before the fix; item 5's run in both themes covers
   the final deck.
2. **README, a bench line** in "Add a lesson" step 3 for 3.1, under the brief's "any other list naming 2.1's files": 2.1's bench
   paragraph names its files there, so 3.1's is added the same way.
3. **Missions page**: the page never shows the reading check, so "answer it with that option" was done on the page's own renderer in a
   scratch box (nothing stored, the file unchanged), and the page's bank was read directly. On the lesson page the item is answered
   in `#read`; `#mission` shows no reading check, so there only the data copies were checked.
4. **Extra full frames**: the last frames of slides 3, 6, 9, 12 and 19 hide the picture (a timer, an answer or the you-do steps), so
   beside each of them, and beside slide 2's, there is the last frame with its picture on top (`*-s03-sim.jpg` and so on).
5. **The handoff records item 8's change** of the reading's feedback ("For the next work"), where the brief's item 7 text says the
   reading line was "reported to the teacher and not changed": item 8 changed it after that text was written.
6. **The contrast script** measures canvas colors the way `sims-31` computes them (the deck's own `Deck.mix` and the theme's tokens)
   and the picked options in the DOM after real clicks; the hatch crossing is measured as the two colors (`--ink` on the hatch line
   color), and the halo's effect by pixel counts on 3× crops (`clear.py`), since no audit measures a canvas pixel pair.

## Open questions

1. **The hatch against its own fill** reads 2.35 : 1 (light) and 2.46 : 1 (dark). The plan calls the hatch the cue that keeps "too
   little data" from depending on hue; the brief's 3 : 1 is for shapes against the panel, so I report it and did not change it. The
   legend's "too little data" chip has no hatch (its fill and its words carry it). Should the hatch be darker (it would need its own
   3 : 1 against the unknown fill), and should the legend chip show it?
2. **No check guards the halo.** The halo is in `ptable`, which 3.2 copies; neither `chem.js` nor `scratch-check.js` asserts it (a
   pixel test would). Add one in 3.2's bench, or here in a later round?
3. **`build.sh 3`** (`mockups/ui2/`) would bring the old sentence back from its v1 source (the brief says the orchestrator reports it);
   noted here so it stays on the list.
4. Carried from reviews 01 and 01a, unchanged: the dark edges against their own fills (2.49 to 3.82, reported); the bench extras by
   hand; the slide 19 act growth; the crop rule without an audit; slide 16's table description naming Ge among the metalloids in one
   long sentence with "metals" (the grep's one hit; correct, cosmetic).
