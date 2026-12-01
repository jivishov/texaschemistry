# Report 02: Final: two note fixes, the blueprint's 5.2 numbers, both themes with the zoom matrix, the kit records

Step: 02 · Lesson: 5.2 · Commit: none by the implementer (in-session agent; the orchestrator commits). Base: 1a8a604 (brief 02 released). The tree was clean at the start. Before the step, `unit5/slides-5-2.html` was md5 `5870cca625b9fa18358047d4f7993a1f` (269,252 B) and `unit5/blueprint.html` was md5 `5975fb9cdfa6f57cef0cdb26a5f623be` (57,944 B) (`artifacts/02/md5-before.txt`).

## Done
The steps ran in the brief's order: A, B, C, D, then V. No shared part, audit, `build.py`, `suite.py`, `split_parts.py`, `sims.html`, `css.css`, `facts.js`, `chem.js`, `registry.json` or anything under `unit4/` changed. No git state changed.

### A. Notes and screen-reader label (`parts/lessons/5-2/gen_slides.py`; it writes `slides.html`)
I made four exact string replacements, each matching once. No on-screen text changed.

- **A1, slide 12.**
  - `s12-sim` `aria-label`: "One mole of copper, aluminum, sodium chloride, sucrose and water, drawn to one scale, with a 10 cm scale bar."
  - Slide note: "A projector cannot show true size, so the bench is drawn to one scale with a 10 cm scale bar (the reading's 3D bench is "at true size"). …"
  - `bench` frame note (frame 0): "One mole each of copper, aluminum, sodium chloride, sucrose and water, drawn to one scale, with a 10 cm scale bar. Ask: which looks biggest?"
- **A1, grep** of every 5.2 lesson part for "20 cm" and "ruler", after the rebuild. Nothing changed.
  - `sims.html` line 474: a code comment, "…the 20 cm ruler is gone, and a 10 cm scale bar (1 cm marks, "0", "5", "10 cm") at the drawing's scale…". This is the 01d history note in the `moleBench` header. It ships inside the deck's script and is not on screen.
  - `sims.html` line 521: `unit(…,'the ruler')`, the zoom unit's name, which stays (brief), and its comment `/* brief 01d: "the ruler" frames the scale bar, its labels and the caption */`.
  - `facts.js` line 186: a code comment, "…the 10 cm scale bar replaces the 20 cm ruler. Its length is checked against the drawing's own scale…".
  - `zoomchecks.js` line 16: the check "slide 12: each bench sample with its chips, and the ruler, are units", with its label `'the ruler'`.
  - `gen_slides.py` line 334 and `slides.html` line 347: the CSS class `rulerow` (rule row), not the word "ruler".
  - In the built deck, "20 cm" now appears once (deck line 1562, the `sims.html` comment above). "ruler" appears only as the unit name, its comment and `rulerow`.
- **A2, slide 11 note:** "… The crystal turns a little on each press and holds still between presses. The caption shows while the inset draws the neutral Na and Cl atoms."

The deck grew by 16 B: +7, +4 and +7 for A1, −2 for A2. `git diff --word-diff unit5/slides-5-2.html` shows only these four changes.

### B. Blueprint (`unit5/blueprint.html`; numbers only, five lines)
- **B1, deck line in `l52`:** "Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
- **B2, the `l52` objectives table, Slides cells:**
  - 5.2.1 "6 to 13";
  - 5.2.2 "15, 16";
  - 5.2.3 "17 to 19".
- **B3, matrix row "C.8(A) molar mass and grams":** "Deck 5.2, slides 6 to 13, 15 to 19; Deck 5.3, slides 5 to 8". The 5.3 part is unchanged.
- **B4, grep of `l52`** for "slide"/"slides": no other "slide N" mention of the old deck. The other hits are:
  - the table header "Slides";
  - the card label "Slides and missions (`molg`)";
  - "Item bank: 21 items (13 reading, 8 slides)", which is an item count.
  
  Outside `l52`, "Deck 5.2" appears only in the B3 row.

### C. Rebuild and the suites
- **C1, the builds.**
  - `python3 tools/slides-kit/build.py 5 2` → `unit5/slides-5-2.html`, 269,268 B, 2,544 lines, md5 `6e65af0fa5ac3dd4cd087b23cb0120f8`.
  - `build.py --all`: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b` (194,646 B), 4.2 `c3fa219a806963f9a66c3baf643153f4` (203,769 B) and 5.1 `f5bdd830591d8d23583af5409ad4dc98` (255,203 B) are unchanged. 5.2 is as above.
- **C2, the bench.**
  - `build.py 5 2 --scratch --out <scratchpad>/02/bench/scratch-5-2.html`: md5 `12823550c9038c4c53745d75e504e6dc`, 207,999 B, the same as in 01d. `scratch.html` was regenerated with the same bytes (`9c5e0f28…`).
  - `scratch-check.js`: **PASS 671 assertions**, 0 FAIL.
  - `suite.py 5 2 --deck <scratch> --only walk,fonts,layout --theme dark`: **3 of 3 PASS** (lines below), 0 intersections.
- **C3, the deck.** `suite.py 5 2 --theme both --matrix --out <scratchpad>/02/final` took 3,099.6 s: **23 of 23 PASS** (table below).
  - layout: 0 intersections, no baseline, in both themes;
  - zoom matrix: 12 of 12 combinations PASS per theme, 0 fails;
  - xcheck: **53 of 53**;
  - contact and zoom sheets in both themes.
  
  The suite runs fonts once, in light, with `--theme both`, so `suite.py 5 2 --only fonts --theme dark` was run as well: **fonts: PASS**.
- **C4, 5.1.** `suite.py 5 1 --only walk,xcheck --theme light --out <scratchpad>/02/x51`: walk light 197 states PASS, **xcheck: 60 of 60 pass**. Walk was added to the run (Deviation 1).

### D. Kit records
- **D1, `tools/slides-kit/README.md`.** 5.2 is named in the five places where the README names 5.1 as a built deck or a handoff:
  - the decks list: "(today `unit4/slides-4-1.html`, `unit4/slides-4-2.html`, `unit5/slides-5-1.html` and `unit5/slides-5-2.html`)";
  - the handoff sentence: "`docs/handoff-5-1.md` has the same for 5.1, and `docs/handoff-5-2.md` for 5.2.";
  - the one new line in the layout table: "| `docs/handoff-5-2.md` | the 5.2 handoff (clicker map, animations and stages, the Unit 5 color code, the inside-the-borders check, limitations, blueprint form) |";
  - the build block: `python3 build.py 5 2   # 5.2 -> unit5/slides-5-2.html`;
  - the marker paragraph: "Lesson 5.2 (built, `unit5/slides-5-2.html`): `01-head-52`, `02-runtime`, `02b-shared`, `sims-52`, `slides-52`, and the CSS marker `css-52` (it has a `css.css`)."
  
  Nothing else changed (open question 2). The absolute-path grep still finds only `docs/handoff-4-1-4-2.md`.
- **D2, `tools/slides-kit/docs/handoff-5-2.md`** (new, 64 lines, 5,636 B, no path outside the repo; the grep for `/home` or `/tmp` finds nothing). It has, in the form of `handoff-5-1.md`:
  - the deck facts: 26 slides, 181 frames, 11 checks, the periods with their minutes, the build and suite commands;
  - a pointer to the clicker map and run steps of `handoff-4-1-4-2.md`, plus 5.2's timers: slides 3 (60 s), 13 and 14 (90 s), 19 (180 s), 21 to 23 (30, 60, 90 s) and 24 (180 s);
  - the seven animations with their stages and slides;
  - "no live stages", and the crystal's fixed three-quarter view at rest and under reduced motion;
  - the Unit 5 color code with light and dark values, the ion and fruit tokens included;
  - the inside-the-borders check (`INSIDE` M 16, P 10, ROW 4) and how a new animation declares its boxes (`panel`, `declare`, `row`, `mark`, `meta().inside`, `insideCheck`);
  - the known limitations: review 01d F5, the dark `pair` lattice of report 01b, the slide 11 frame 2 note of review 01b F3, slide 13's column units, the lesson-local dark violet and masses, and the 5.1 and 4.1/4.2 limitations;
  - the blueprint form.
- **D3, `registry.json`:** unchanged (md5 `60e0da81767f034742b25c1601d7ac16`).
  - `built: true`, checks 11 and periods `[[1, 13], [14, 26]]` hold; xcheck asserts them.
  - A1 and A2 add no "slide N" mention, so `mentions` (9 entries, all found) stays.

## Verification
### V1. Final deck suite (matrix on, both themes; deck md5 `6e65af0f…`; `logs/suite-final.txt`)

| Audit | Result | Time | Verdict line |
|---|---|---|---|
| walk light | PASS | 214.9 s | walk light: 181 states, max empty 21% (s1f0), PASS |
| walk dark | PASS | 215.8 s | walk dark: 181 states, max empty 21% (s1f0), PASS |
| back light | PASS | 88.4 s | back: 181 forward, 181 back, PASS |
| back dark | PASS | 88.6 s | back: 181 forward, 181 back, PASS |
| fonts light | PASS | 52.2 s | fonts: PASS |
| fonts dark (separate run) | PASS | 51.6 s | fonts: PASS |
| keys | PASS | 34.9 s | keys: PASS 48 checks |
| readability | PASS | 2.4 s | readability: PASS |
| print | PASS | 1.7 s | print: PASS stage hidden=true, 26 slides, 181 frame lines, 12 PDF page(s) |
| render3d | PASS | 1.8 s | render3d: PASS |
| extras | PASS | 5.0 s | extras: PASS |
| chem | PASS | 4.3 s | chem52 (deck): PASS 318 checks |
| timing | PASS | 1.0 s | timing: period 1 41.5 min, period 2 45.75 min, PASS |
| supgap | PASS | 4.3 s | supgap: 88 symbol+charge pairs checked, PASS |
| zoom light | PASS | 1145.7 s | zoom light: 1031 zoomed states over 181 frames (re-flow 414, transform 617), …; min fill 71%; Back tests 26; PASS |
| zoom dark | PASS | 1143.3 s | zoom dark: 1031 zoomed states over 181 frames (re-flow 414, transform 617), …; min fill 71%; Back tests 26; PASS |
| click | PASS | 32.1 s | click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout light | PASS | 25.5 s | layout light: 181 frames, 28 visible option lists (row 8, stacked 20), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5886 boxes (2408 DOM boxes, 1595 canvas labels, 1883 canvas shapes), 14 covered canvas labels, 43 spheres scenes (live moments included), 13 of 13 canvas animations instrumented), live: 0 frames at two moments, PASS |
| layout dark | PASS | 25.3 s | layout dark: the same numbers as light, PASS |
| xcheck | PASS | 1.4 s | xcheck: 53 of 53 pass |
| contact light | PASS | 3.4 s | contact sheets light: contact-light-1.png (101 shots, 3710 px tall), contact-light-2.png (80 shots, 3065 px tall) |
| contact dark | PASS | 3.5 s | contact sheets dark: contact-dark-1.png (101 shots, 3710 px tall), contact-dark-2.png (80 shots, 3065 px tall) |
| zoomsheet light | PASS | 1.9 s | zoom sheet light: zoomsheet-light-1.png (100 shots, 3710 px tall) |
| zoomsheet dark | PASS | 2.1 s | zoom sheet dark: zoomsheet-dark-1.png (100 shots, 3710 px tall) |

The suite's summary line: `== 5.2: 23 of 23 pass, 0 fail, 3099.6 s`.

- **Matrix** (`logs/matrix.txt`): in each theme, **12 of 12 PASS**. The viewports are 1024 × 768, 1366 × 768, 1536 × 864 and 1920 × 1080, each at device scale 1, 1.25 and 1.5 and each loaded at another size. Every combination measured 375 zoomed states with 0 fails, 4,500 per theme.
- **Zoom checks:** the 16 generic and lesson zoom checks PASS in both themes. These include "slide 12: each bench sample with its chips, and the ruler, are units".
- **Overlap:** `overlap-light.txt` and `overlap-dark.txt` both read "no intersections, 181 frames, 5886 boxes (2408 DOM boxes, 1595 canvas labels, 1883 canvas shapes); 14 covered canvas labels, 43 spheres scenes (live moments included); live: 0 frames at two moments".

**Bench, dark** (`logs/bench/suite-bench.log`; scratch deck, so `EMPTY_MAX=1` for walk and layout, every other gate as usual):

| Audit | Verdict line |
|---|---|
| walk dark | walk dark: 76 states, max empty 22% (s42f0), PASS |
| fonts dark | fonts: PASS |
| layout dark | layout dark: 76 frames, 0 visible option lists (), max empty 22% (s42f0), gate 100%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (2756 boxes (531 DOM boxes, 1078 canvas labels, 1147 canvas shapes), 6 covered canvas labels, 25 spheres scenes (live moments included), 76 of 76 canvas animations instrumented), live: 0 frames at two moments, PASS |

**xcheck lines.** For 5.2, `logs/xcheck-5-2.log`, `xcheck: 53 of 53 pass`. The lines that read the new blueprint numbers:
- `PASS  5.2 blueprint deck line found  (Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.)`
- `PASS  5.2 "Deck: 26 slides": deck has 26`
- `PASS  5.2 "Checkpoints 20 to 23": … (20 Checkpoint routine, 21 Checkpoint 1, 22 Checkpoint 2, 23 Checkpoint 3)`
- `PASS  5.2 "predictions revisited 24, CER exit ticket 24": both are the slide "Predictions and exit ticket"  (24 Predictions and exit ticket)`
- `PASS  5.2 "self-rating 25": the slide "Rate your learning"  (25 Rate your learning)`
- `PASS  5.2 objectives table row 5.2.1 found  (slides "6 to 13")`, then slides 6 to 13 each PASS, footer "Reading §5.2.1".
- `PASS  5.2 objectives table row 5.2.2 found  (slides "15, 16")`, then 15 and 16 PASS, footer "Reading §5.2.2".
- `PASS  5.2 objectives table row 5.2.3 found  (slides "17 to 19")`, then 17 to 19 PASS, footer "Reading §5.2.3".
- `PASS  5.2 matrix row C.8(A): one row carries "Deck 5.2, slides …" and its objectives cell names 5.2.1, 5.2.2, 5.2.3  (1 row; "C.8(A) molar mass and grams": "§5.2.1 to §5.2.3, §5.3.1", slides "6 to 13, 15 to 19")`, then its 13 slides each PASS.
- `PASS  5.2 C.8(A) "slides 6 to 13, 15 to 19" equal the union of the slides of 5.2.1, 5.2.2, 5.2.3`
- The three review-line rows of rate slide 25 PASS, each with "(same set)".
- The registry rows (checks 11, both periods), the 9 mentions and the 25 footer cues PASS.

The 14 rows that failed in 01d all pass. The count is 53, not 49, because the new lists name four more slides (Deviation 2).

For 5.1, `logs/xcheck-5-1.log`: `xcheck: 60 of 60 pass`. Its deck line still reads "Deck: 28 slides. Checkpoints 22 to 25, predictions revisited 26, CER exit ticket 26, self-rating 27.", and every row passes.

### V2. Bench and chemistry counts
These are unchanged from 01d:
- `scratch-check 5.2: PASS 671 assertions` (`logs/bench/scratch-check.log`, 0 FAIL);
- `chem52 (deck): PASS 318 checks` (`logs/chem.log`).

### V3. md5s

| File | Before | After |
|---|---|---|
| `unit5/slides-5-2.html` | 5870cca625b9fa18358047d4f7993a1f (269,252 B) | **6e65af0fa5ac3dd4cd087b23cb0120f8** (269,268 B, 2,544 lines) |
| `unit5/blueprint.html` | 5975fb9cdfa6f57cef0cdb26a5f623be (57,944 B) | **273899bcd9818a43023f6fb3e17616fa** (57,952 B) |
| `unit5/slides-5-1.html` | f5bdd830591d8d23583af5409ad4dc98 | f5bdd830591d8d23583af5409ad4dc98 (unchanged) |
| `unit4/slides-4-1.html` | ebd342f1ee0e11c47157141cf3b2a59b | ebd342f1ee0e11c47157141cf3b2a59b (unchanged) |
| `unit4/slides-4-2.html` | c3fa219a806963f9a66c3baf643153f4 | c3fa219a806963f9a66c3baf643153f4 (unchanged) |
| `parts/lessons/5-2/slides.html` | 7dc8482d70f6e6eb446835c4ddd4fe33 | d280e9f689d99c43559f9b2eb96e2272 |
| `tools/slides-kit/README.md` | 5105ad2f7493630347ff33948f616bcf | bad11c913eddfdcf1972b2298426d6cd |
| `tools/slides-kit/docs/handoff-5-2.md` | (new) | 267dc147c039eb63e656ae80116dbd5f |

`git diff --stat unit5/blueprint.html`: `1 file changed, 5 insertions(+), 5 deletions(-)`. The five lines are B1 to B3. The word diff shows numbers only:
- the deck line: 22, 16, 19, 20, 21, 22 → 26, 20, 23, 24, 24, 25;
- the cells: "5 to 10, 15" → "6 to 13", "11, 12" → "15, 16", "13, 14" → "17 to 19";
- the matrix: "5 to 15" → "6 to 13, 15 to 19".

The file grew by 8 B.

### V4. Artifacts (`workshop/artifacts/02/`)
58 files, 9.0 MB. JPEG and text only: no PNG, no PDF, no per-press folder, none over 800 KB.
- `sheets/`: the contact sheets `contact-light-1-part1of2.jpg` to `contact-light-2-part2of2.jpg` and `contact-dark-…` (4 each), and the zoom sheets `zoomsheet-light-1-part1of2.jpg`, `-part2of2` and the same for dark. Each tall PNG is split into two JPEG parts at quality 82, 610 to 753 KB each. The light sheets have the same byte sizes as 01d's, since no visible content changed.
- `logs/`:
  - every audit log of the final run (`walk-light.log` … `zoomsheet-dark.log`), plus `fonts-dark.log` from the separate run;
  - `suite-final.txt`, `suite-fonts-dark.txt`, `matrix.txt` (both themes' 24 matrix lines);
  - `overlap-light.txt`, `overlap-dark.txt`;
  - `xcheck-5-2.log`, `xcheck-5-1.log`, `suite-5-1-xcheck.txt`, `walk-light-5-1.log`;
  - `main-times.txt`.
- `logs/bench/`: `build-scratch.txt`, `scratch-check.log`, `suite-bench.log`, `walk-dark.log`, `fonts-dark.log`, `layout-dark.log`, `overlap-dark.txt`.
- `crops/` (1920 × 1080 full frames, dark theme, reduced motion, 129 to 271 KB, page errors 0; `crops.log` lists each frame's counter and cue):
  - `s05f2-dark.jpg`: the legend, with grams amber, moles teal and particles violet;
  - `s12f7-dark.jpg`: the bench check with the 10 cm scale bar;
  - `s02f4-dark.jpg`: the guide lines;
  - `s10f1-dark.jpg`: the NH₄⁺ column and SO₄²⁻;
  - `s11f2-dark.jpg`: six neighbors, pulled apart;
  - `s17f9-dark.jpg`: the last frame, the CaCO₃ answer.
- `tools/`: `shot.js` (crops), `sheets.py` (PNG → JPEG parts, from 01d), `run-bench.sh`, `run-main.sh`. Also `md5-before.txt`.

## Repo state
- `unit5/slides-5-2.html`: 269,268 B, md5 `6e65af0fa5ac3dd4cd087b23cb0120f8`, built by `build.py 5 2` and never hand-edited.
- `unit5/blueprint.html`: 57,952 B, md5 `273899bcd9818a43023f6fb3e17616fa`.
- The reference decks are unchanged: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`.
- `git status --short`, after this report, the log line and the status change:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/5-2/gen_slides.py
 M tools/slides-kit/parts/lessons/5-2/slides.html
 M unit5/blueprint.html
 M unit5/slides-5-2.html
 M workshop/log.md
 M workshop/status.md
?? tools/slides-kit/docs/handoff-5-2.md
?? workshop/artifacts/02/
?? workshop/reports/02-final.md
```
- No browser or suite process is left running. No git state change.

## Deviations
1. **The 5.1 cross-check ran as `--only walk,xcheck --theme light`**, not `--only xcheck`. xcheck reads `walk-light.json` from its own output folder to check the footer cues (README: "run walk in light theme first"), and a fresh folder has none. Adding walk keeps every xcheck row, with nothing skipped or loosened.
2. **xcheck 53 of 53, not 49.** xcheck checks every slide that a blueprint cell lists, one row each. The objective cells now list 13 slides (was 11), and the matrix row lists 13 (was 11). So the same checks make four more rows.
3. **A separate dark fonts run**, because `suite.py --theme both` runs fonts once, in light (as the 5.1 final did).
4. **README:** the build-block line and the marker sentence for 5.2 count as places where the README "lists the built decks", in the form 5.1 has there, beside the one new table line for the handoff. See open question 2 for what was left.
5. **Extra artifacts:** `logs/bench/`, the 5.1 walk log, `tools/`, `md5-before.txt` and `main-times.txt`, beside the folders V4 names.

## Open questions
1. **Slide 11, frame 2's note (review 01b F3).** That review said step 02 would add to the note that the six-neighbor drawing is pulled apart. Brief 02 does not list this item, so the note is unchanged: "One Na⁺ and its six Cl⁻ neighbors lit. The pair is a bookkeeping unit, not a separate particle." The handoff lists it as a known limitation. It is a notes-only change in `gen_slides.py` if wanted.
2. **README `gen_scratch.py` row.** It still reads "(4.2 and 5.1 have one; 4.1's `scratch.html` is hand-written)". 5.2 has one too. This row is not a list of built decks or handoffs, so D1's "nothing else" left it.
3. **The "the ruler" names** (A1's grep): the zoom unit label in `sims.html` and `zoomchecks.js`, and two code comments that mention the old 20 cm ruler as history. Renaming the unit to "the scale bar" would touch `sims.html` and `zoomchecks.js` together.
4. **Dark `pair` lattice (report 01b, open question 1).** The dark suite and the matrix pass. The pair frames (slide 11, frames 1, 8 and 9) are on the dark contact sheets. No crop of them was asked for, and none was made.
