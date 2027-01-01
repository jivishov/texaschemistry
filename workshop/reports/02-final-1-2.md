# Report 02: Deck 1.2, final step (reference md5s, the blueprint numbers, the stale CSS comment, the Slides links, dark theme, final suite, the zoom probe, rebuild check, handoff, README)

Step: 02 · Lesson: 1.2 · Brief: `workshop/briefs/02-final-1-2.md` · Branch: `claude/workshop-unit1-1-2` (started at aaef2cd9) ·
Checkpoints: 03f15b99 (item 0), e0e87b15 (item 1), 35fe4b50 (item 2), e86415c9 (item 3), 18e09058 (item 4), b494078d (item 5, and
item 7's `zoomprobe.js`), fff7cad0 (item 6), 7aa1b99c (items 7 and 8); the final commit holds item 9 and this report.

All items 0 to 9 are done. The final suite, `suite.py 1 2 --theme both --matrix --strict-gaps --small-screens-warn`, passes **23 of 23**
on the final deck, md5 **7a25f0d10558a0a11cfa0a82c3cc5f5e** (336,379 bytes, 2,906 lines, 26 slides, 193 frames). The only deck change
is item 3's stale CSS comment (two comment lines); the teacher's gate deck was 246e4ac5673ff6e13181698c3f071418. The zoom matrix has
**0 fails and 0 warnings** in every cell of each theme, so there is no laptop or projector fix and nothing is waived. No shared part,
audit, `build.py`, `suite.py`, registry entry, other lesson or deck 1.1 changed; the other 33 decks keep their item 0 md5s.

## Done

### Item 0. Reference md5s
`python3 tools/slides-kit/build.py --all`: exit 0, 34 decks. The 34 `md5  path` lines are in `artifacts/02/md5-merged.txt`; `md5sum -c`
gave 34 OK; 1.2 was 246e4ac5673ff6e13181698c3f071418; the tree stayed clean.

### Item 1. xcheck before the blueprint
`suite.py 1 2 --only walk,xcheck --theme light --strict-gaps --small-screens-warn`: walk 193 of 193 at rest; xcheck **76 of 94, 18 FAIL**
(the old numbers). The sorted PASS and FAIL lines equal `artifacts/01b/xcheck-repo-blueprint.txt` (diff empty). `artifacts/02/xcheck-before-blueprint.txt`.

### Item 2. The blueprint numbers (`unit1/blueprint.html`, ten lines)
- Line 109 "(26 in Lessons 1.1 and 1.2)"; lines 204 to 207, the Slides cells "6 to 8", "9 to 12", "15, 16", "17, 18"; line 223 "Deck: 26
  slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."; line 378 "Deck 1.2, slides 6 to 8; Deck
  1.5, slides 8, 9"; line 379 "Deck 1.2, slides 9 to 12, 15, 16"; line 381 "Deck 1.2, slides 17, 18"; line 401 "(slide 4 in decks 1.1
  and 1.2)".
- Checks: `git diff --numstat` `10 10`; md5 1418df556e80858c15606b1006517e1e, 65,228 bytes; the diff against `git show HEAD:` equals
  `ref/blueprint-expected-diff.txt` byte for byte (`cmp`); LF, UTF-8. `artifacts/02/blueprint-diff.txt`.
- xcheck after the edit, light, `--only walk,xcheck`: **1.2 100 of 100** (walk 193 of 193); **1.1 120 of 120** (walk 173 of 173).
  `artifacts/02/xcheck-after-blueprint-1-2.txt`, `-1-1.txt`.

| Deck | xcheck before the edit | after |
|---|---|---|
| 1.2 | 76 of 94 (18 FAIL, the old numbers) | **100 of 100** |
| 1.1 | 120 of 120 (by hand: suite.py's XCHECK config with the HEAD blueprint copy in scratch, this run's walk) | **120 of 120** |

### Item 3. The stale CSS comment
`parts/lessons/1-2/css.css` lines 197 to 199 now read "… the chips in rows whose last row holds at least two chips / (5 chips 3 + 2, 4
chips 2 + 2, 7 chips 2 + 2 + 3); …" as the brief gives them. `build.py 1 2`: md5 **7a25f0d10558a0a11cfa0a82c3cc5f5e**, 336,379 bytes
(was 246e4ac5, 336,406 bytes). `artifacts/02/deck-diff.txt` (the HEAD deck against the new one) shows only these two comment lines.

### Item 4. Slides links and `unit.json`
- `mockups/ui2/units/1/unit.json` line 4: `"slides": {"1.1": "slides-1-1.html", "1.2": "slides-1-2.html"},` (it parses).
- `unit1/index.html` line 1211, the 1.2 tile: `<a class="go-slides" href="slides-1-2.html">`, as the 1.1 tile.
- `unit1/lesson-1-2.html` line 1358: `<a class="slides" href="slides-1-2.html" title="This lesson's slide deck">`, as lesson-1-1.
- `mockups/ui2/build.sh` not run. Chromium at 1280 × 800: both links are visible and open `unit1/slides-1-2.html#1.0` ("Matter and Its
  Properties Slides", 26 slides, slide 1 shown, 0 page errors). `artifacts/02/links/` (four JPEGs, `links-check.txt`) and
  `links-diff.txt` (3 files, one line each).

### Item 5. Dark theme
- **Dark suite** on 7a25f0d1 (matrix off): **16 of 17**, 836.8 s. xcheck failed only because it reads `walk-light.json`, which a
  dark-only run does not write (ENOENT; as 1.1, 3.1, 9.1 and 3.2); it passes in item 6. `chem.js dark` alone: **236 of 236**. The bench
  (`build.py 1 2 --scratch --out <scratch>`, `scratch-check.js`): **475 of 475**. `artifacts/02/dark-suite.txt`, `scratch-check-02.txt`.
- **By eye:** the dark contact sheets (193 shots), the dark zoom sheets (111 shots), 12 dark walk shots enlarged (four to a 1920 × 1080
  view: slides 3, 5, 9, 10, 11, 15, 16, 17, 18, 19), and a wrong (A) then right (B) click on slide 6's check (`sheets/click-dark-s6f7-wrongA-thenB.jpg`). Nothing was
  wrong with: `snack` (the hot car, the bar, the campfire and marshmallow, both scene labels); `dishes` (both dishes in side view, the
  `--sea` water and its `--ink` surface line, the crust, the nail under dish B's water and its rust, "Mass in dish A", "Seen in dish B",
  `pA1` to `pB8`, `modelA` and `modelB` with rings and chips, the key rows, the caption); `boxes` (front face, depth and back edges, the
  fixed atom colors with symbols, the readouts, slide 18's rings and chips, `mixAB`, the caption); `look`; `separate` (beaker, sand,
  filings, the red U magnet with its poles, funnel, paper, stem in the neck, burner, tripod, gauze, dish, flask, condenser with cold
  water in at its lower end, stand and clamp, receiving flask, every tag and caption); `plan` (every stage); the legend and word cards,
  the sort board, the clue table, the summary tree, the banks, timers, rails, CER, self-rating rows and Next card. No fix.
- **Contrast** of the final deck in both themes: `artifacts/02/contrast.txt` (summary under Verification). Every pair meets its minimum.

### Item 6. Final suite
`suite.py 1 2 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final02` (background, 7,200,000 ms timeout; it
ended by itself): **23 of 23 pass, 0 fail, 2,645.1 s** (`artifacts/02/final-suite.txt`, `final-suite.json`).

| Audit | Light | Dark |
|---|---|---|
| walk | 193 states, **193 of 193 at rest**, 15 past the 1,100 ms floor, longest 2,555 ms (s16f7), **0 at the 6,000 ms ceiling**, max empty 24% (s21f5) | 193 of 193, longest 2,514 ms, 0 at the ceiling |
| back | 193 forward, 193 back | the same |
| fonts, keys (48), readability, print (26 slides, 193 frame lines, 18 pages), render3d, extras | PASS | (run once) |
| chem | **236** (in the suite) | **236** (alone, item 5) |
| timing | period 1 46.5 min, period 2 46 min | |
| supgap | 0 pairs | |
| zoom | 813 states (re-flow 435, transform 378), min fill 63%, Back tests 24, **bare text 0 out of 1,887 re-flowed states** | the same |
| click | 11 checks, 3 Predict-now questions, 54 assertions | |
| layout | 28 option lists (row 4, stacked 24), clipped 0, **overlap 0** over 4,777 boxes (2,463 DOM, 1,111 canvas labels, 1,203 shapes) | the same |
| xcheck | **100 of 100** | |
| sheets | contact (193 shots), zoom sheet (111 shots) | the same |

**The zoom matrix** (`artifacts/02/matrix-light.txt`, `matrix-dark.txt`): 12 cells per theme, three device scales (1, 1.25, 1.5) per view,
each loaded at another size first. Light and dark are identical:

| Screen class | Cells | Zoomed states | Re-flowed | Fails | Warnings |
|---|---|---|---|---|---|
| projector (1920 × 1080) | 3 | 750 | 363 | 0 | 0 |
| laptop (1366 × 768, 1536 × 864) | 6 | 1,500 | 726 | 0 | 0 |
| tablet (1024 × 768) | 3 | 750 | 363 | 0 | 0 |
| all, per theme | 12 | 3,000 | 1,452 | **0** | **0** |

**Gap counts:** walk 193 of 193 at rest in each theme, 0 at the ceiling; zoom bare text out 0 of 1,887 re-flowed states in each theme
(435 in the main pass, 1,452 in the matrix).

**Small screen, waived by the teacher's rule:** none. No cell, tablet or otherwise, has a fail or a warning.

**Laptop or projector fixes:** none (no finding at any size).

### Item 7. The zoom probe in the repo
`tools/slides-kit/parts/lessons/1-2/zoomprobe.js` is `ref/zorph01a.js` with two lines changed: the first comment line ("Deck 1.2's
zoomed-state probe, from review 01a: …") and `require('../../../audits/lib')`. Run from `tools/slides-kit` with `<theme> 480`:

| Deck | Theme | Zoomed states | Findings | Run time | Same as `ref/` |
|---|---|---|---|---|---|
| 1.2 (7a25f0d1) | light | 813 | 2 (the cover's key row, s1f0u2: "one step back", "full screen") | 479 s | yes, byte for byte |
| 1.2 (7a25f0d1) | dark | 813 | 2 (the same) | 479 s | yes |
| 1.1 (d14ff7e5, unchanged) | light | 1139 | 56 | 643 s | yes |

Outputs and a README in `artifacts/02/zoomprobe/`. Afterwards `build.py 1 2` gave 7a25f0d10558a0a11cfa0a82c3cc5f5e again (336,379
bytes): build.py does not read the file (no marker names it; the deck holds neither "zoomprobe" nor "zorph"), and no deck changed.

### Item 8. Fixes recheck
No fix of items 5 or 6 changed the deck: only item 3 changed it, md5 7a25f0d10558a0a11cfa0a82c3cc5f5e. (chem 236 light and dark and the
bench 475 were rerun on the final parts anyway, item 5.)

### Item 9. Rebuild check and docs
- **Rebuild check:** `python3 tools/slides-kit/build.py --all` (exit 0, 34 decks), then `md5sum -c workshop/artifacts/02/md5-merged.txt`:
  **33 OK**, 1 FAILED, `unit1/slides-1-2.html` (item 3; now 7a25f0d1). The other 33 decks are item 0's byte for byte, deck 1.1 still
  d14ff7e50b65f6c48fafa9e6b369e2a5. The rebuild left the tree unchanged (`git status --short` listed only this step's uncommitted docs).
  `artifacts/02/build-all.txt`; `md5-final.txt` is item 0's list with 1.2's new md5 (`md5sum -c`: 34 OK).
- **`tools/slides-kit/docs/handoff-1-2.md`** (new, 288 lines and 31,363 bytes; handoff-1-1 has 359 lines and 39,061 bytes), in 1.1's structure: Deck (state, periods,
  the final suite, the rejected deck and its README); Running it and the clicker map (timers); Animations (the 49 stages and their slides,
  the bench, `chem.js` in both themes); Motion, reduced motion (the thirteen plays); the hook, the dishes, the boxes; the particle model;
  "The rust box is not a formula" as its own paragraph; look, separate, plan; the drawings' physical sense (the bench's geometry
  assertions); the data and its sources; the Unit 1 color code as 1.2 extends it, with the contrast table; answer letters (checked by
  `data-ok`: B, C, A, C, B, A, C and A, B, C, A; Predict now B, C, A); checks and words; zoom; known limitations; **For the kit's owner**
  (the zoomed cover controls, the rail, 1.1's 56 findings, the lone-card rule at `01-head.html` line 145 and `02-runtime.html` line 16,
  both verified, and how to run the zoom probe with its run time); for the next work; the blueprint form.
- **`tools/slides-kit/README.md`** (5 lines added, 4 changed, `git diff --numstat` 9 4; `artifacts/02/readme-diff.txt`). Added lines: the docs row for
  `docs/handoff-1-2.md` after 1.1's; the build line `python3 build.py 1 2                                   # 1.2 -> unit1/slides-1-2.html`
  after 1.1's; the three-line xcheck dry-run example for 1.2 after 1.1's (section `l12`, next `l13`, form `unit6`, the `teks_rows`, the
  four objectives; it runs and finds every item: `artifacts/02/xcheck-dry-1-2.txt`). Smallest edits inside existing lines (lists):
  line 3, `` `unit1/slides-1-2.html`, `` after `unit1/slides-1-1.html`; line 6, `` `docs/handoff-1-2.md` for 1.2, `` after 1.1's
  handoff; line 43, "1.2, " after "1.1, " in the `gen_scratch.py` row; line 143, the markers sentence for 1.2 after 1.1's. No other
  workshop's line changed.

## Verification

**Final deck:** `unit1/slides-1-2.html`, md5 7a25f0d10558a0a11cfa0a82c3cc5f5e, 336,379 bytes, 2,906 lines, 26 slides, 193 frames; 11
checks; periods 46.5 and 46 min. Deck diff against 246e4ac5: the two comment lines of item 3 only (`artifacts/02/deck-diff.txt`).

**Contrast** (`artifacts/02/contrast.txt`; text 4.5 : 1, large bold text 3 : 1, shapes 3 : 1). Every pair meets its minimum in both
themes:
- role text on `--card`, `--card2`, `--slide` (light / dark): `--accent` 7.45 to 8.20 / 7.85 to 8.91; `--e` 6.37 to 7.01 / 7.11 to 8.08;
  `--warm` 5.66 to 6.23 / 8.82 to 10.01; `--iv` 5.07 to 5.58 / 8.76 to 9.94; `--dv` 6.17 to 6.79 / 7.48 to 8.49; `--muted` 6.43 to 7.08
  / 7.70 to 8.75. Every DOM text on all 193 frames (2,168 boxes per theme): lowest 5.58 light (bold) and 6.94 light (regular, footer);
  dark lowest 6.96 (bold) and 7.70 (regular).
- the canvas (bench): `--ink` labels and readings on the panel 13.80 / 14.38; `--muted` captions 7.02 / 8.23; `--accent` label lines 8.13
  / 8.38; chips on their fills 5.98 to 11.52 / 5.90 to 10.16.
- the atom symbols on their discs (fixed colors, both themes): lowest Na 4.45 and O 4.57 (36 px bold, gate 3).
- each disc on the panel, fill or edge: light lowest H 4.63 (by its edge), dark lowest Na 4.40 (by its fill); every material tint by its `--ink`
  edge 13.80 / 14.38 or more. No atom color fails on the dark panel, so none is discussed further.
- the picked options: wrong pick text 11.55 / 13.12, badge 5.99 / 8.14, `--bad` feedback 6.11 / 7.17; right pick 11.60 / 12.19, badge
  6.17 / 9.13, `--ok` feedback 6.17 / 8.60; Predict now's picked option 8.04 / 8.91.
- reported, not gated: the dimmed options at 0.4 read about 2.3 / 3.4 (the shared style, as in 1.1).

**Artifacts** (`workshop/artifacts/02/`), all JPEGs under 800 KB, no PNG, no per-press folder, nothing under `ref/` changed:
`md5-merged.txt`, `build-all.txt`, `md5-final.txt`, `xcheck-before-blueprint.txt`, `xcheck-after-blueprint-1-2.txt`, `-1-1.txt`,
`blueprint-diff.txt`, `deck-diff.txt`, `links-diff.txt`, `links/`, `dark-suite.txt`, `scratch-check-02.txt`, `contrast.txt`,
`final-suite.txt`, `final-suite.json`, `matrix-light.txt`, `matrix-dark.txt`, `sheets/` (dark contact and zoom sheets from item 5, final
light contact and zoom sheets, the dark click), `zoomprobe/`, `readme-diff.txt`, `xcheck-dry-1-2.txt`, `progress.md`. No frame was fixed,
so there are no before and after JPEGs.

## Repo state
- Changed deck: `unit1/slides-1-2.html`, 246e4ac5673ff6e13181698c3f071418 (336,406 bytes) → **7a25f0d10558a0a11cfa0a82c3cc5f5e**
  (336,379 bytes), by item 3's comment only.
- The 33 other decks: unchanged; their item 0 md5s check OK (`build-all.txt`). Reference deck 1.1: d14ff7e50b65f6c48fafa9e6b369e2a5.
- Parts: `tools/slides-kit/parts/lessons/1-2/css.css` (lines 197 to 199, the comment; 2 changed lines) and
  `parts/lessons/1-2/zoomprobe.js` (new; not a marker part).
- Pages:
  - `unit1/blueprint.html` (ten lines, numbers only);
  - `unit1/index.html` and `unit1/lesson-1-2.html` (one link each);
  - `mockups/ui2/units/1/unit.json` (one map entry).
- Docs: `tools/slides-kit/README.md` (5 lines added, 4 changed) and `tools/slides-kit/docs/handoff-1-2.md` (new).
- Not touched: `parts/shared`, the audits, `build.py`, `suite.py`, `registry.json`, the zoom matrix, other lessons' parts, deck 1.1,
  `mockups/ui2/build.sh` (not run), `workshop/artifacts/02/ref/`.
- `git status --short` before the final commit (this report's files, then committed): `M tools/slides-kit/README.md`,
  `M workshop/artifacts/02/progress.md`, `?? tools/slides-kit/docs/handoff-1-2.md`, `?? workshop/artifacts/02/build-all.txt`,
  `?? workshop/artifacts/02/md5-final.txt`, `?? workshop/artifacts/02/readme-diff.txt`, `?? workshop/artifacts/02/xcheck-dry-1-2.txt`,
  `?? workshop/reports/02-final-1-2.md`. After the final commit: empty.

## Deviations
- 1.1's xcheck count before the blueprint edit was not measured before the edit; it was measured afterwards by hand, with suite.py's
  XCHECK settings for 1.1 against the HEAD copy of the blueprint in scratch (120 of 120). The tree was not touched for it.
- The dark contact and zoom sheets under `sheets/` are item 5's (dark suite on the final deck 7a25f0d1); the final suite's dark sheets
  are the same deck and were not copied again. The light sheets are the final suite's.
- `zoomprobe.js` went into item 5's checkpoint (b494078d), before it was run in item 7.
- Line 4 of `zoomprobe.js` still says `node zorph01a.js`: the brief allows a change to the first comment line only.

## Open questions
- Seen, not fixed (no audit flags it; the same at the gate): zoomed, a drawing's part shows its leader lines cut at the crop's edge, and
  the labels come as the next unit (slide 15, frame 0, unit 2 the beaker, unit 3 the labels). Noted in the handoff's limitations.
- The kit notes are in the handoff under "For the kit's owner" (the zoomed cover controls, the rail's "Self- / check", 1.1's 56 zoom
  findings, the lone-card rule); nothing in the kit was changed.
