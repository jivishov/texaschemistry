# Report 02: deck 3.2, final step (blueprint numbers, Slides links, dark theme, zoom matrix, final suites, handoff, README)

Step: 02 · Lesson: 3.2 · Commit: the final commit "[implementer] 02: final step for deck 3.2, final suite 23 of 23" (checkpoints 83c096c, 0a302fa, 568aaf8, 3d7cb09; started from fd73321)

## Done

**Deck unchanged:** `unit3/slides-3-2.html`, md5 **2660c64ddefbbe54c6524b6397f1781d**, 301,509 bytes, 25 slides, 169 frames: the deck
the teacher accepted at the gate. No file under `parts/lessons/3-2/` changed in step 02, the registry is unchanged, and `build.py --all`
writes the same bytes (item 6).

**Fixes:** none. No audit failed at laptop or projector size in either theme.

**Small screen, waived by the teacher's rule:** none. No tablet-size or phone-size cell had a finding (every matrix cell of both themes: 0 fails, 0 gap warnings).

### 1. Blueprint numbers (`unit3/blueprint.html`)
Nine numbers on seven lines, the lines of the step 01 scratch blueprint; `diff unit3/blueprint.html <scratch>/blueprint-scratch.html`
after the edit gives no output (`artifacts/02/blueprint-diff.txt`, `git diff --stat`: 7 insertions, 7 deletions):
- `l32` Slides cells: 3.2.1 "5 to 7" → "6 to 8"; 3.2.2 "8 to 11" → "9 to 11"; 3.2.3 "12 to 16" → "14 to 16"; 3.2.4 "17, 18" → "17";
- the deck line: "… CER exit ticket 24, self-rating 25." → "… CER exit ticket 23, self-rating 24.";
- matrix, C.5(C) atomic radius: "Deck 3.2, slides 5 to 11, 17, 18" → "Deck 3.2, slides 6 to 11, 17";
- matrix, C.5(C) ionization energy: "Deck 3.2, slides 12 to 18; Deck 3.3, slides 9 to 13" → "Deck 3.2, slides 14 to 17; Deck 3.3, slides
  9 to 13" (the 3.3 part unchanged).
The README's new 3.2 dry run on the repo blueprint reads these lines, every item found (`artifacts/02/xcheck-dry-l32.txt`).

### 2. Slides links and `unit.json` (mirroring `fcf1da5`)
One line in each file (`artifacts/02/links-diff.txt`; `git diff --stat`: 3 files, 3 insertions, 3 deletions):
- `mockups/ui2/units/3/unit.json` line 4: `"slides": {"3.1": "slides-3-1.html", "3.2": "slides-3-2.html"},` (parses as JSON);
- `unit3/index.html` line 1167, the 3.2 tile's links group (`aria-labelledby="t-3-2"`): `<a class="go-slides" aria-disabled="true"
  title="Slides unavailable">` → `<a class="go-slides" href="slides-3-2.html">`, as the 3.1 tile has it;
- `unit3/lesson-3-2.html` line 1317: `<a class="slides" aria-disabled="true" title="Slides unavailable">` → `<a class="slides"
  href="slides-3-2.html" title="This lesson's slide deck">`, as on `lesson-3-1.html`.
In Chromium at 1366 × 768 both links are visible and a click opens `slides-3-2.html#1.0` ("Radius and Ionization Slides", 25 slides);
the 3.1 tile's link still opens 3.1.

### 3. Dark theme
`suite.py 3 2 --theme dark --strict-gaps --small-screens-warn` (matrix off): **16 of 17**, 710 s (`artifacts/02/dark-suite.txt`).
- The one fail is xcheck: a dark-only run writes no `walk-light.json`, and xcheck reads it (ENOENT), as in 3.1's and 9.1's step 02. It
  passes in the final run.
- Every other audit passed: walk dark 169 states, at rest 169 of 169, 0 at the ceiling; back 169/169; fonts; keys 48; readability;
  print (25 slides, 169 frame lines, 16 pages); render3d; extras; chem (the suite runs it in light: 183); timing 42 / 46.25 min;
  supgap 14; zoom dark 692 states, min fill 61%, bare text 0 out; click 52 assertions; layout dark overlap 0, clipped 0; contact and
  zoom sheets.
- `chem.js` run alone in dark: **PASS 183 assertions** (`artifacts/02/chem-dark.txt`).
- Bench: a fresh `build.py 3 2 --scratch` from the same parts (md5 8116782f…) and `scratch-check.js`: **PASS 426 assertions** (both
  themes' contrast inside).

**By eye** (the dark contact and zoom sheets, and 21 frames at 1920 × 1080: 1.0, 2.4, 3.4, 5.6, 7.4, 8.3, 9.5, 9.9, 10.4, 11.6,
13.4, 14.3, 15.6, 15.9, 16.4, 17.6, 17.9, 18.0, 18.6, 20.3, 24.4):
- `pom`: the two yarn tints stand apart from the dark panel and from each other; the ruler's `--ink` edge, ticks and numbers read; the
  center-to-center arrow, the dashed midpoint and the radius arrow are clear.
- `trio`, `bond`, `atom`: the `--rad` clouds and dashed circles, the nucleus with "+11" in `--e`, the inner rings with their `--an`
  count chips, the gray shield band, the electron discs with their minus, the radius chip "166 pm", the caption "Model, not a picture:
  …" in `--muted`; on 14.3 Na⁺ without its outer circle and "energy in: 496 kJ/mol" in `--ien`.
- The graphs: axes and ticks, `--rad` and `--ien` points on the `--muted` line, the y titles in their color, "atomic number" in `--e`,
  the gap columns and "gap: no value, not a zero", the rings and the dip chips; the iark labels on slide 18.
- The ramps: on 8.3 the radius ramp from H (dark fill, white ink) to Cs (light fill, black ink), "31 pm", "57 pm", "244 pm"; on 17.6 the
  ionization energy ramp to He's fill (black ink); plain cells `--muted` on `--card2`; the `--accent` rings with their `--card` halo
  (Li, Mg, Cs, H, F).
- Slide 5's legend chips and word cards, the check cards with their answer lines (9.9, 15.9, 17.9), the word bank chips and the 4:00
  timer (18.6), the checkpoint rail (20.3), the self-rating rows (24.4), the cover with its line under the question.
Nothing to fix.

**Contrast** (`artifacts/02/contrast.txt`): the canvas table from the bench (step 01's `contrast.js`) and the slide text of all 169
frames in both themes (`domcontrast02.js`).
- `--rad` text 5.29 (on its tint) to 6.51 light, 6.72 to 10.49 dark; `--ien` 5.25 to 6.54 light, 5.54 to 8.12 dark.
- `--pom1` and `--pom2` on the panel: 4.05 and 4.30 light, 7.18 and 6.86 dark (shapes, gate 3).
- Ramped symbols: lowest light He 4.77 (ionization energy) and Cs 5.00 (radius); dark F 4.99 and Na 4.98.
- Ramp ends: radius H `#ebf3f5` / `#223433` (18.67 / 13.07) and Cs `#3b8599` / `#6bb0c4` (5.00 / 8.63); ionization energy Cs `#f8eef3` /
  `#2b2f30` (18.52 / 13.53) and He `#b5598c` / `#c77ca4` (4.77 / 6.85), light / dark.
- The ring on its `--card` halo 8.2 / 7.85; the halo on the strongest fill 4.2 to 6.42; the ring alone on the strongest fill 1.22 to
  1.95 (reported, accepted at the gate).
- Lowest canvas text: 5.51 light (count chips on the shield band), 5.48 dark (+Z on the nucleus tint); lowest mark 5.75 / 5.77.
- Slide text: lowest pair 5.61 light, 6.96 dark; no pair under 4.5.

### 4. Final suite
`suite.py 3 2 --theme both --matrix --strict-gaps --small-screens-warn`: **23 of 23 pass**, 2,358 s (`artifacts/02/final-suite.txt`).
- Every audit passes in both themes. Layout overlap is 0 in both themes (clipped or ellipsized text 0).
- **xcheck: 102 of 102.** The brief expected 111 of 111; the count follows the blueprint's lines (xcheck makes one assertion for every
  slide an objective cell or a matrix row names). The old lines named 9 slides more (objective cells 14 slides, now 10; the two C.5(C)
  rows 16, now 11), which is why step 01's run was 102 of 111 with 9 fails. On the new lines every assertion passes; step 01's scratch
  blueprint with the same lines gave the same 102 of 102.
- **Matrix** (`artifacts/02/matrix-light.txt`, `matrix-dark.txt`): 12 cells per theme, 1024 × 768 (tablet), 1366 × 768 and 1536 × 864
  (laptop), 1920 × 1080 (projector), each at ×1, ×1.25 and ×1.5; 202 zoomed states a cell, 2,424 per theme; **0 fails and 0 gap
  warnings in every cell of both themes**.
- **Gap counts:** walk at rest 169 of 169 in each theme, 0 at the 6,000 ms ceiling (longest 1,106 ms at s1f0 in each theme); zoom bare
  text out 0 of 1,922 re-flowed states in each theme (326 in the default viewport plus the matrix cells).

### 5. Fixes
None, so no rebuild: the deck is md5 2660c64ddefbbe54c6524b6397f1781d.

### 6. Rebuild check
`python3 tools/slides-kit/build.py --all` exits 0; `md5sum -c workshop/artifacts/00/md5-merged.txt`: **32 of 32 OK** (the 31 other
registered decks byte-identical, and 3.2 itself at 2660c64d). `git status --short` after the rebuild shows only the new step 02 artifacts
and this report: the rebuild changed no file (`artifacts/02/build-all.txt`).

### 7. Docs
- **`tools/slides-kit/docs/handoff-3-2.md`** (new), modeled on `handoff-3-1.md`: the state line (md5, size, slides, frames, periods)
  with the final suite line in both themes and the matrix counts; the timers; the six animations and their 42 stages with the plays;
  3.2's color additions (`--rad`, `--ien`, `--pom1`, `--pom2`, both themes; the ramp formula, ends and inks; the ring halo) with the
  contrast table of item 3; the atom model's geometry (nucleus 80 / 76 px, levels not to scale, the outer circle to scale, the shield
  band, the captions); the to-scale rules with the px-per-pm scale of every scaled stage, measured in the deck, and the bench's geometry
  assertions; gaps not zeros and the hidden values; the cover's line under the driving question and why (plan call 34); the layout
  lessons of 01 and 01a (the cover's 10 px margin, slide 17's zoomed row, the radius chip beside the model, the leader sliver, chips
  marked whole for crops, the id clash); the bench; limitations; "For 3.3 and 3.4" (the atom model, the ramps, the color code with
  3.2's additions; 3.3 reuses ionization energy, so keep `--ien`); the blueprint form.
- **`tools/slides-kit/README.md`**: 11 lines added and one line extended (`artifacts/02/readme-diff.txt`): the deck sentence after
  3.1's; "and 3.2" in the `gen_scratch.py` row; the `docs/handoff-3-2.md` row; `python3 build.py 3 2   # 3.2 -> unit3/slides-3-2.html`;
  the parts line for Lesson 3.2 (`01-head-32`, `02-runtime`, `02b-shared`, `sims-32`, `slides-32`, CSS marker `css-32`); the xcheck dry-run
  block for 3.2 (`l32` to `l33`, form `unit5`, `teks_rows` {"C.5(C)": ["3.2.1" … "3.2.4"]}, run: every item found); the bench paragraph
  (43 scratch slides, 42 stages, 426 assertions). No other line changed.

## Verification

| Audit | Light | Dark |
|---|---|---|
| walk | 169 states, max empty 24% (s20f5), at rest 169 of 169, 0 at the ceiling | the same |
| back | 169 forward, 169 back | the same |
| fonts | PASS (one run) | |
| keys | 48 checks | |
| readability, print, render3d, extras | PASS (print: 25 slides, 169 frame lines, 16 pages) | |
| chem | 183 assertions | 183 (run alone, `chem-dark.txt`) |
| timing | period 1 42 min, period 2 46.25 min | |
| supgap | 14 symbol and charge pairs | |
| zoom | 692 states (re-flow 326, transform 366), min fill 61%, 13 Back tests, bare text 0 out of 1,922 | the same |
| zoom matrix | 12 cells × 202 = 2,424 states, 0 fails, 0 gap warnings | the same |
| click | 10 graded checks, 3 Predict-now, 52 assertions | |
| layout | 26 option lists (15 stacked, 11 row), clipped 0, overlap 0 | the same |
| xcheck | 102 of 102 | |
| contact, zoomsheet | sheets written | sheets written |

Bench (item 3): `scratch-check.js` on a fresh bench build, 426 of 426 (both themes).

Artifacts (`workshop/artifacts/02/`):
- sheets (JPEG, each under 800 KB, each sheet in two halves): `contact-dark-1-part0/1.jpg`, `contact-dark-2-part0/1.jpg`,
  `zoomsheet-dark-1-part0/1.jpg` (the dark run), `contact-light-1-part0/1.jpg`, `contact-light-2-part0/1.jpg`, `zoomsheet-light-1-part0/1.jpg` (the final run);
- `dark-suite.txt`, `chem-dark.txt`, `final-suite.txt`, `matrix-light.txt`, `matrix-dark.txt`, `contrast.txt`, `build-all.txt`,
  `blueprint-diff.txt`, `links-diff.txt`, `readme-diff.txt`, `xcheck-dry-l32.txt`, `progress.md`;
- no before/after JPEGs, since no frame changed.

## Repo state

- `unit3/slides-3-2.html`: md5 2660c64ddefbbe54c6524b6397f1781d, 301,509 bytes (unchanged).
- Files changed in step 02: `unit3/blueprint.html` (7 lines), `unit3/index.html` (1 line), `unit3/lesson-3-2.html` (1 line),
  `mockups/ui2/units/3/unit.json` (1 line), `tools/slides-kit/README.md` (added lines), `tools/slides-kit/docs/handoff-3-2.md` (new),
  this report, `workshop/artifacts/02/`.
- `git status --short` before the final commit: ` M tools/slides-kit/docs/handoff-3-2.md`, ` M workshop/artifacts/02/progress.md`, `?? workshop/reports/02-final-3-2.md` (everything else of step 02 was in the checkpoints); clean after it.

## Deviations

- xcheck reads 102 of 102, not the brief's 111 of 111: the count follows the blueprint's lines (item 4). Every assertion passes.

- One process slip against the shell rule: I once wrote an empty heredoc in a Bash command (`python3 - <<'X'` with nothing in it; it ran
  nothing and changed nothing). Every script was otherwise written with the file tool.

## Seen and not fixed

- Slide 17's answer frame (17.9) reads "C. In period 3, ionization energy rises left to right: 1251, 1012, 496 kJ/mol." The numbers are
  in the ranking's order (Cl, P, Na), right to left across the period, while the sentence says "left to right". Correct values, accepted
  text, no audit finding; a teacher may read it aloud as "from sodium to chlorine". Not changed (no fix allowed without a laptop or
  projector finding).
- A dark-only suite run fails xcheck on the missing `walk-light.json` (the harness, the same for every deck); the both-theme run passes.

## Open questions

None new. Open items 3 to 5 of the gate stay as the teacher left them (the cover's 10 px margin, the leader sliver, the thin
superscript minus on 14.3).
