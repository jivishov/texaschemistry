# Report 02a: The teacher's remark on slide 11 (acetic acid apart from HCO₃⁻), and review 02's F1

Step: 02a · Lesson: 6.1 · Commit: none of mine (in-session run, no git state changes by the implementer; the orchestrator's WIP snapshot `fa17b03` holds part of these files, diff against `d630d84`)

Summary:
- Items 1 to 4 are done. The deck was built after brief 02b's fix as well (the orchestrator's order: one suite for both steps), so the md5 below is the 02a + 02b deck.
- Acetic acid (`r0`) moves **35 pm left and 30 pm up** at start and break: `SCN.vinegar.moves.r0 = [-35, 30, 0]`.
- The acid–HCO₃⁻ gap is **61.6 px at `start` and at `break`** (was 19.3 px recomputed from the reported positions, 19.4 px by the scene's own `gapsAt`).
- The scene's four-key box is **unchanged** (x −486.3 to 667.4, y −222.0 to 243.2), so slide 11's layout is identical. Margins at `form`: 36.6 px left, 41.0 px right, 13.9 px top and bottom, as in step 02.
- Vinegar's regroup (break → move) now takes **2.40 s** (was 2.35 s), peak **374.6 px/s** scheduled, 374.5 px/s sampled. The bends needed no new search.
- Bench `scratch-check 6.1: PASS 568 assertions` (567 + the new row). Chem `chem61 (deck): PASS 312 checks` (306 + 1 for 02a + 5 for 02b).
- Suite, both themes, matrix off: see Verification.
- The text diff of every frame against step 02 is empty.

## Done
### 1. The teacher's remark: two molecules, not one block (done)
**a. The gap** (measured by the new assertion from the deck's reported positions, and by the scene code):

| Key | Acid (or acetate part) to HCO₃⁻ | Closest pair | Step 02 |
|---|---|---|---|
| `vinegar/start` | 61.6 px (the whole acid) | `0.5` H / `1.2` O | 19.3 px |
| `vinegar/break` | 61.6 px (acetate part, `0.7` left out) | `0.5` H / `1.2` O | 19.3 px |

- The H⁺ in transit at `break` (`0.7`): 16.4 px from its old O `0.0` (the broken bond's 16 px gap), and well clear of HCO₃⁻. The 12 px rule holds at every key (`gapsAt`: 42.6, 16.4, 16.3, 85.7 px).
- HCO₃⁻ to Na⁺: 42.6 px at `start`, 18.1 px at `break`, unchanged.

**b. How.** One entry in `sims.html` `SCN.vinegar.moves`, in the form of `r2`: `r0:[-35,30,0]`. The move system applies it to every atom of `r0` at `start`, and `break` is built from `start`, so the acidic H moves with it at `break`.
- **The search** (`artifacts/02a` has the method; scratch `tools/probe.js`, the deck's own scene code in a trial build):
  - leftward moves 25 to 70 pm, vertical parts −20 to +60 pm, 5 pm steps;
  - for each: both gaps, the 12 px gaps, the four-key box, the visible shares at every key, the schedule, and the overlap rule along the three segments.
- **Least leftward move with no vertical part:** 50 pm (62.3 px; 45 pm gives 57.9 px). It widens the box by 10.0 px (x0 −496.3).
- **With a vertical part:** 35 pm left and 30 pm up gives 61.6 px with the box exactly unchanged. Nearby moves:
  - 35 / 25 gives 59.3 px;
  - 30 / 35 gives 60.2 px, but the paths raise the box top by 1 px;
  - 40 / 20 gives 61.1 px, but the box widens 0.5 px.

  So the vertical part both lowers the leftward move (50 to 35 pm) and keeps the layout. Why up: the closest pair is the acid's methyl H `0.5`, right of the acid, and HCO₃⁻'s lower-left O `1.2`, so raising the acid lifts the H away from that O. The 30 pm rise is about 28 px on screen. The start key's own box grows 33 px to the left (1113 → 1146 px wide). It stays inside the four-key box, whose left edge comes from the acetate at `move` and `form` (−486.3).
- **Unchanged** (checked by `facts.js` `sceneCheck` on every frame, and by the probe):
  - Na⁺'s move;
  - the view [−10°, 14°];
  - the turns of `r0`, `p0` and `p1`;
  - the atom map;
  - the `move` and `form` positions of every product;
  - the ring;
  - the charge badges (same positions at all four keys).
- **The note above `SCN`** (`sims.html`) gives the reason beside Na⁺'s: the teacher's remark, plan item 45, the 60 px, why 35 pm with the 30 pm rise, and that the H⁺ moves with it.

**c. The layout of slide 11 stays.** `artifacts/02a/frames/layout-compare-s11.txt` compares every painter box and every DOM leaf box of slide 11, frames 0 to 10, step 02 against now (light, 1600 × 900, 4 s after load):
- only acetic acid's 8 spheres and symbols move (frames 0 to 2);
- the caption band, the scene-to-caption gap, the tally beside the scene from `form` on, and every other box are identical.
- The box did not widen. Margins at `form` (frame 4), measured from the painter boxes against the panel's inner edge: left 36.6, right 41.0, top 13.9, bottom 13.9 px, the same as step 02. At `start` the left margin is now 40.9 px (was 74.3).
- The layout audit finds 0 overlaps (Verification).

**d. The motion rules on the changed paths.** Bench (`scratch-check`, 60 Hz under the test's clock) and deck (`chem.js`):

| Segment | Duration | Peak (scheduled / bench / deck) | Key speeds (bench) | Overlap rule, worst excess | Closest approach, different groups |
|---|---|---|---|---|---|
| start → break | 1000 ms (measured 1005) | 57.4 / 57.4 / 57.4 px/s | 1.2 / 0.7 px/s | 0 px | 18.1 px (`1.4` H / Na⁺, at `break`, unchanged) |
| break → move | 2400 ms (measured 2405; step 02 2350) | 374.6 / 374.5 / 374.5 px/s | 1.6 / 1.9 px/s | 0 px | 8.5 px (`1.2` O / `1.3` O, at 2391 ms) |
| move → form | 1000 ms | 30.3 / 30.3 / 30.3 px/s | 0.6 / 0.4 px/s | 0 px | 85.7 px |

- **Break → move**, other close passes: `0.0` O / `0.7` H 8.5 px (about 1873 ms); `0.7` H / `1.3` O 9.5 px (about 3387 ms; step 02: 8.5).
- Every bent pair keeps the 8 px bend gap, and every sphere stays inside the four-key box. So **the bends were not re-searched**: `SCN.vinegar.bends` is unchanged.
- **Rests** are 288 ms measured (300 scheduled, two frames' tolerance).
- **Presses during a regroup:**
  - bench, a press at 0.5 s: runs 1005 and 2416 ms, rest 288 ms, peak 374.5 px/s, 0 jumps, 0 snaps, excess 0;
  - bench, two presses: runs 1005, 2416 and 1008 ms;
  - deck, slide 11, a press at 0.5 s: runs 1012 and 2400 ms, rest 288 ms, peak 374.5 px/s.
- **Vinegar's regroup** (break → move) takes **2.40 s**. The full start → form plan takes 5.0 s (1.0 + 0.3 + 2.4 + 0.3 + 1.0).
- **Strip:** `artifacts/02a/motion/strip-s11-vinegar-regroup.jpg`. It shows one start → form plan at 0, 500, 1000, 1873, 2391, 3387, 3700, 4500 and 5000 ms, with the closest moments labeled. The plan was set on the animation directly, so the band shows frame 1's caption. Per-segment numbers: `motion/closest-approach.txt`.

**e. The vinegar start floor:** `0.7` H 0.788 of its disc with its whole symbol (floor 0.78, `FLOOR_EXC` unchanged). The acid's turn is unchanged and the overlap is inside the molecule. Every other sphere at every key: 0.855 or more of its disc and all of its symbol (bench row and deck row). Sampled views of the moving models are unchanged (not on slide 11's scene).

**f. Assertions.**
- **`facts.js`:**
  - `SCN.vinegar.moves` lists `r0:[-35,30,0]`, with its reason in the comment above it;
  - **`APART`** and **`apartOf(key, pos)`**: the named rule. At `start`, every sphere `0.x` against every sphere `1.x`; at `break`, the same without `0.7`. It recomputes the gap from the reported positions (pm), the Cordero radii and the view, and is separate from the 12 px rule.
- **`chem.js`:** one row, "two molecules, not one block (brief 02a item 1 (plan item 45))". It runs on every slide 11 frame at `start` (2) and `break` (1) and prints the gaps: "at vinegar/start 61.6 px (0.5 / 1.2; the whole acid), at vinegar/break 61.6 px (0.5 / 1.2; the acetate part …), on 2 and 1 frames".
- **`scratch-check.js`:** the same row on the bench stages.
- **The motion checks** (`motionCheck`, `pressCheck`, the overlap rule) run unchanged on the new paths, in both files.
- **Negative test** (`artifacts/02a/negative/`). The step 02 deck and bench were rebuilt to scratch from `git archive` of the HEAD parts (same parts as `d630d84`): deck `ee49970f…`, bench `f2160fef…`.
  - **`chem.js` on the step 02 deck:** `FAIL (14) 312 checks`.
    - The new row fails: "at vinegar/start 19.3 px … at vinegar/break 19.3 px".
    - 11 rows on slide 11 fail because the scene table now lists the `r0` move and the old deck lacks it.
    - The two 02b entry rows fail (slides 17 and 18; report 02b).
  - **`scratch-check.js` on the step 02 bench:** `FAIL (5) 568 assertions`. The new row fails at 19.3 px; the four vinegar STAGES rows fail on the move.

**g. Bench.** `gen_scratch.py` re-run through `build.py 6 1 --scratch` (`scratch.html` unchanged; bench md5 below). `scratch-check 6.1: PASS 568 assertions`: 567 in 01d plus the new row; none dropped.

**h. No text change.** `artifacts/02a/text-diff.txt` is empty (0 bytes). It covers every frame (188): the slide's visible DOM text, aria labels, titles and alt texts, the painter's canvas texts and `meta()` texts, the frame notes, the slide notes, the frame counts per slide and the document title. Step 02 deck against the final deck.
- The canvas labels of a frame are compared as a set. Unsorted, one symbol "C" is drawn at another place in the depth order on slide 11 frames 0 to 2: the acid's rise changes its depth under the 14° pitch. The method and that raw diff are in `text-diff-method.txt`, and the tool in `text-diff-tool-textdump.js.txt`.
- Timing and frame counts are unchanged (timing audit below).

### 2. Review 02 F1: README (done)
`tools/slides-kit/README.md`, three lines, nothing else:
- the `audits/` row: "xcheck (Unit 4, Unit 5 and Unit 6 blueprint forms)";
- the xcheck bullet: "- All forms: the rate slide's review lines, …" (rest unchanged);
- the registry `blueprint` row: "`form`: `"unit4"` (absent means `"unit4"`), `"unit5"` or `"unit6"` (xcheck's forms, above); `teks_rows` (forms `"unit5"` and `"unit6"`): …" (rest unchanged).

### 3. Handoff (done)
`tools/slides-kit/docs/handoff-6-1.md`:
- **"The molecules and scenes":** after Na⁺'s move, "vinegar's acetic acid 35 pm left and 30 pm up at start and break, so the two reactants stand 60 px or more apart (the teacher's remark, fix round 02a; 61.6 px at both keys, 19.3 px before)".
- **The motion paragraph:** "vinegar's 2.4 s" (was 2.35 s).
- Brief 02b's one sentence is in the same paragraph (report 02b).

### 4. Rebuild and verify (done)
See Verification and Repo state.

## Verification
`python3 suite.py 6 1 --theme both --out <scratch>` (no matrix), one run for 02a and 02b on the final deck: **23 of 23 pass, 0 fail, 1476.6 s, exit 0**. Fonts dark is not part of a both-theme run, so it ran on its own: `suite.py 6 1 --theme dark --only fonts`, PASS.

| Audit | Light | Dark | Theme-free |
|---|---|---|---|
| walk | PASS: 188 states, max empty 25% (s13f8) | PASS: 188 states, max empty 25% (s13f8) | |
| back | PASS: 188 forward, 188 back | PASS: 188 forward, 188 back | |
| fonts | PASS | PASS (separate run) | |
| zoom | PASS: 775 zoomed states over 188 frames, min fill 62%, Back tests 25 | PASS: the same | |
| layout | PASS: 188 frames, clipped or ellipsized text 0, overlap 0 intersections on 0 frames, 4985 boxes, 0 covered canvas labels, 49 spheres scenes, 12 of 12 canvas animations instrumented | PASS: the same | |
| contact | PASS: 98 + 90 shots | PASS: 98 + 90 shots | |
| zoomsheet | PASS: 102 + 1 shots | PASS: 102 + 1 shots | |
| keys | | | PASS 48 checks |
| readability | | | PASS |
| print | | | PASS: 26 slides, 188 frame lines, 15 PDF pages |
| render3d | | | PASS |
| extras | | | PASS |
| chem | | | chem61 (deck): PASS 312 checks (306 at step 02, + 1 apart row, + 5 entry rows) |
| timing | | | PASS: period 1 44.5 min, period 2 45 min |
| supgap | | | PASS: 186 symbol+charge pairs |
| click | | | PASS: 11 graded checks, 3 Predict-now questions, 55 assertions |
| xcheck | | | PASS: 84 of 84 |

Bench: `build.py 6 1 --scratch` gives `scratch-check 6.1: PASS 568 assertions` (567 at step 02, + 1). The bench is a scratch build, md5 `93cab94c3b704b4c98409eb39fed61e9`.

**Artifacts** (`workshop/artifacts/02a/`; JPEG only, each 800 KB or less):
- `frames/`:
  - `frame-s11f0-light.jpg` to `frame-s11f4-light.jpg`;
  - `frame-s11f0-dark.jpg`;
  - `crop-s11f1-light-after.jpg` (the screenshot's area);
  - `crop-s11f1-light-before-after.jpg` (step 02 beside 02a);
  - `layout-compare-s11.txt`.
- `motion/`: `strip-s11-vinegar-regroup.jpg` and `closest-approach.txt`.
- `bench/`: `bench-sheet-vinegar.jpg` (the eight vinegar stages), `scratch-check.txt` and `scratch-check-61.json`.
- `negative/`: `chem-on-step02-deck.txt` and `scratch-check-on-step02-bench.txt`.
- `sheets/`: contact sheets of the final deck, light and dark.
- `logs/`: the suite's logs, `suite-run.txt`, `chem-61.txt` and `build-all.txt`.
- `text-diff.txt` (empty) and `text-diff-method.txt`.

## Repo state
- `unit6/slides-6-1.html`: md5 `be282a45170bddce53d8933fc9af9d36`, 330837 bytes.
- Seven reference decks, rebuilt with `build.py --out <scratch>`, are byte-identical to the committed decks (`artifacts/02a/logs/build-all.txt`):

  | Deck | md5 |
  |---|---|
  | 4.1 | `ebd342f1ee0e11c47157141cf3b2a59b` |
  | 4.2 | `c3fa219a806963f9a66c3baf643153f4` |
  | 5.1 | `f5bdd830591d8d23583af5409ad4dc98` |
  | 5.2 | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
  | 5.3 | `44876806ce72dfde1cc9639f00d621d2` |
  | 5.4 | `adb1eab7fade3e6f2f0b30fe42d89e43` |
  | 5.5 | `4c00c2f2362c353084281678d3145498` |

- Shared parts, the audits, `build.py`, `suite.py` and `registry.json` are unchanged. `unit6/old-slides/slides-6-1.html` was not opened.
- `git status --short` against HEAD `fa17b03` (the orchestrator's WIP snapshot). `README.md` and `scratch-check.js` are not listed because they are unchanged since that snapshot; `git diff d630d84` shows all seven files:
```
 M tools/slides-kit/docs/handoff-6-1.md
 M tools/slides-kit/parts/lessons/6-1/chem.js
 M tools/slides-kit/parts/lessons/6-1/facts.js
 M tools/slides-kit/parts/lessons/6-1/sims.html
 M unit6/slides-6-1.html
?? workshop/artifacts/02a/
?? workshop/artifacts/02b/
?? workshop/reports/02a-fixes-6-1.md
?? workshop/reports/02b-fixes-6-1.md
```

## Deviations
1. **The move has a vertical part** (30 pm up). The brief allows one only if it lowers the leftward move or keeps the layout, with a reason. This one does both: 35 pm left instead of 50, and the box is unchanged to the 0.1 px, so no margin or layout moves. With 50 pm left alone the box widens 10 px.
2. **Two numbers for the step 02 gap.** The scene's own `gapsAt` gives 19.4 px. The brief's 19.3 px is the recomputation from positions rounded to 0.1 pm, which the new assertion uses. Both are given.
3. **The text diff compares canvas labels per frame as a set.** The painter draws sphere symbols in depth order, and the acid's rise reorders one "C". The raw diff is kept in `text-diff-method.txt`.
4. **The deck md5 is the combined 02a + 02b build**, as the orchestrator ordered (one suite for both steps).
5. **Extra artifacts:** the layout comparison, the before/after crop and the bench negative test. They are not required; they back items 1c and 1f.

## Open questions
1. The start key's own width grows 33 px to the left. It stays inside the four-key box, and the margins are unchanged. If the teacher would rather see the reactants centred at `start`, that is a layout change outside this brief.
2. `workshop/briefs/02b/` appeared untracked during the run, then came in commit `d630d84`. It is not mine.
