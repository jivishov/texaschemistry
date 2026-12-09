# Report 01b: The teacher's six remarks on deck 6.1

Step: 01b · Lesson: 6.1 · Commit: none (no git state changes, as instructed; working tree on `claude/funny-wozniak-cgvedj`)

Summary: items 1, 2, 3, 4, 6 and 7 are done. Item 5 is done everywhere but one place. At the vinegar **start** key, acetic acid's acidic H shows 0.788 of its disc. No rigid turn and no view brings it to 0.85: I searched every orientation, and the best is 0.836. The 85% gate stays strict, so `chem.js` fails 4 rows and `scratch-check.js` fails 2, all on that one sphere at that one key. Everything else passes, apart from xcheck's 17 known rows.

## Done

Files changed (all in `tools/slides-kit/parts/lessons/6-1/`, plus the built deck):
- `css.css`
- `sims.html`
- `gen_slides.py`, which also wrote `slides.html`
- `facts.js`
- `scratch-check.js`
- `chem.js`
- `zoomchecks.js`
- `unit6/slides-6-1.html`, built by `build.py`

`registry.json` is unchanged: no id it names changed.

### Item 1: the picked option (slide 4, pick mode only), `css.css`

The rules are appended at the end of the file. The shared `01-head.html` is untouched, and grade mode (`right`, `okmk`, `wrong`) is unchanged.
```
.check[data-mode="pick"] .opt.picked{background:var(--accent);border-color:var(--accent);color:var(--slide);box-shadow:none}
.check[data-mode="pick"] .opt.picked>b{background:var(--slide);color:var(--accent)}
.check[data-mode="pick"] .opts:has(.opt.picked)>.opt:not(.picked){opacity:.4}
.check[data-mode="pick"] .opt.picked::after{visibility:hidden}
```
The border keeps its 3 px width. The `::after` mark keeps the room it already reserved, so nothing moves.

Measured by `chem.js` after a click in each question:

| theme | picked fill / border | text | text on fill | badge fill / letter | letter on badge | others | ✓/✗ | rects before = after |
|---|---|---|---|---|---|---|---|---|
| light | #0b5951 / #0b5951 | #fcfdfc | 8.04:1 | #fcfdfc / #0b5951 | 8.04:1 | opacity 0.4 | none | yes (all 3 questions) |
| dark | #73c7b4 / #73c7b4 | #111a18 | 8.91:1 | #111a18 / #73c7b4 | 8.91:1 | opacity 0.4 | none | yes (all 3 questions) |

Frames: `artifacts/01b/frames/frame-s04f{0,1,2}-picked-{light,dark}.jpg`.

### Item 2: water symmetry

Each change is a rigid turn, set in `sims.html` and mirrored in `facts.js`.

**Scenes.** The turn is a new `turns` entry: Euler degrees about x, y, z, applied about the particle's centroid before the reading's spin. The water is turned about its own bisector, so the bisector's direction on screen is kept. The angle is θ = atan(−tan P / cos(spin + yaw)), which puts the H–H line in the screen plane.
- water products p0 and p1: `[-14.2,0,0]`
- vinegar product water p1: `[-14.2,0,0]`
- sodium reactant waters: r2 `[-14.2,0,0]`, r3 `[14.2,0,0]` (r3 has spin 180)
- mgo has no water.

**Models.** `ORIENT` turns H₂O and H₂O₂ by `[0,0,-90]`, so the bisector is vertical with the O on top.
- Pitch is 0. The still view is yaw 28°, a three-quarter view.
- A moving model rocks yaw = 0 + 28·cos(2πt/12 s), so ±28° about the front view and never edge-on.
- Slide 8 holds both models. Slide 12's two waters and its H₂O₂ rock the same way.

Measured: |O–H₁| − |O–H₂| and the angle difference.

| where | before (01a) | after |
|---|---|---|
| scene waters: s6 form ×2, s6 parts ×2, s11 form, s17 start ×2, on the deck and the bench | 3.75 px, 3.01° | 0 px, 0° (bisector 92.4° / −87.6° from straight down, as before) |
| H₂O model, slide 8 held (view [28,30] → [28,0]) | 20.8 px, 17.9°, bisector 75° off vertical | 0 px, 0°, O on top (tilt 0°) |
| H₂O model, slide 12 (turned 360° → rocks ±28°) | up to 56.8 px and 180° over the turn | 0 px, 0° at the still view and all 57 rock angles |

The deck check counts 13 scene waters on 8 frames, and the water models (hold and rock) over 59 views.

### Item 3: no Unit 5

Removed:
- the card `s08-u5` ("Unit 5 / In Unit 5, coefficient meant the 6.022 …");
- slide 8's slide-note sentence: The reading's "One word, two uses" box (§6.1.1): in Unit 5 …;
- slide 8's 01a frame 5 (the Unit 5 card) and its frame note.

Its 0.5 min went into the merged rule frame. Slide 8 timings are now `[0.25,0.25,0.25,0.25,0.25,1.25,1,0.5]` (was `[…,0.5,0.75,1,0.5]`). That is 8 frames and 4.0 min, and the periods stay 44.5 and 45.0.

Changed text:
- Slide 5 note: "Unit 6 color code, Unit 5's word for word: grams amber …" → "Unit 6 color code: grams amber …".
- CSS comment: "(Unit 5's, plan section 3)" → "(plan section 3)".

Lesson-file references updated:
- `zoomchecks.js`:
  - AF 8 → [1,7];
  - "the equation" on 8 f4–7;
  - in molecules / in moles on 8 f4–5;
  - the rule card on 8 f5;
  - frame-count message.
- `chem.js`: total frames 189 → 188; the legend message no longer says "Unit 5's".
- The check's answer frame (now 8 f7) is found by id, so no number needed changing.

`chem.js` now asserts no `/unit\s*5/i` anywhere in the built file: 0 found.

### Item 4: bag arrows (balanceCups `bag/buoy`)

**Before (01a):** three `--accent` arrows at bx −90, 0 and +90. They ran from below the bag (plate − 8) to the bag's top + 30, crossing the outline and the bubbles.

**Now:**
- Three `--ink` arrows, lw 6, head 18. They sit at the ellipse centre + (−32, +16, +64) px and run from cy + 64.5 to cy − 67.5, vertical and pointing up.
- The meta records each arrow and the bag (ellipse and bubbles).
- Clear of the stroke's inner edge: **18.2, 19.9 and 11.2 px**, on the deck and the bench. Every point of the outline is inside, with the shaft half-width, the round cap and the head triangle included.
- Bubbles crossing: 0.
- The label "air pushes up (buoyancy)" did not move (compare `frames/frame-s10f4.jpg` with 01a's).
- `facts.js` `bagCheck` recomputes this from the recorded geometry. It is a STAGES row, so it runs in both `scratch-check.js` and `chem.js`.

### Item 5: 85% of every disc, 100% of every symbol

Changes:
- **vinegar:**
  - view back to the reading's [−10, 14] (01a had moved it to [−9, 15]);
  - acetic acid r0 and acetate p0 turned `[173.7,-42.7,8.1]`, the same turn at every key;
  - the product water turned as in item 2.
- **water and sodium:** only the item 2 water turns.
- **models:** as in item 2.
- The scene/caption gap is 8 px (was 12): the turned vinegar scene is 10 px taller and the caption sat 0.2 px inside the panel margin.
- The quarter floors in `facts.js` (`sceneCheck`, `molCheck`), and so in `scratch-check.js` and `chem.js`, are now disc ≥ 0.85 and ink ≥ 1.

| scene / model | before (01a) disc / ink | after disc / ink |
|---|---|---|
| water start / break / move / form | .949 / 1.000 / 1.000 / .948, ink 1 | .949 / 1 / 1 / .983, ink 1 |
| vinegar, all 4 keys (01a view [−9,15]) | .422, ink .276 (methyl H) | **start .788** (0.7 H, the acidic H), break / move / form .855; ink 1 |
| sodium start / break / move / form | .948 / .948 / .988 / .988 | .983 / .983 / .988 / .988, ink 1 |
| mgo start / break / move / form | .949 / 1 / 1 / 1 | unchanged |
| H₂O model held (slide 8) | .923 / 1 | .918 / 1 |
| H₂O model turning (slide 12) | still view .923; over the 360° turn **0 / 0** (H hidden at yaw 266°) | rock: .918 / 1 over 57 angles + still |
| H₂O₂ model turning (slide 12) | still .879; over the turn **0 / 0** (yaw 120°) | rock: .958 / 1 |

Other checks after the change:
- Gaps: vinegar 19.4 / 16.4 / 16.3 / 85.7 px.
- Size: 1113×441 to 1151×451 px, fitting its panel.
- Margin: 13.9 px on the deck, 12 px or more on the bench.
- The badges are unchanged.

**Not met: vinegar start, 0.788.** I searched every rigid orientation of acetic acid and every view, at the deck's scale and Cordero radii.
- Acetic acid alone peaks at 0.836. Its methyl C, a methyl H and the acidic H always cover each other somewhere.
- The acetate peaks at 0.874.

Moving whole particles cannot help, because the overlap is inside the molecule. The turn I kept passes break, move and form (0.855). A different turn for start alone would bend the molecule during the move (straight-line paths between keys), so start keeps the same turn.

What meeting it would take (your call or the teacher's):
- accept a lower floor for acetic acid (≥ 0.78);
- exempt the acidic H at start;
- or draw a different acetic acid conformer than the reading's.

### Item 6: slower, smooth regrouping (`sims.html` motion block)

Each key segment runs on its own sine ease (0.5 − 0.5·cos πu).
- Duration = max(1000 ms, π/2 × the longest on-screen path ÷ 380 px/s), rounded up to 50 ms. This comes from the scene's own keys.
- The `wordsToEq` start → form glide is three segments, with 300 ms rests at break and move.
- Badges cross-fade with the segment's own eased fraction (`drawScene`).
- The runtime supplies the elapsed fraction. `glideKey` turns it into the key.

Unchanged behaviour:
- Reduced motion and Back are the runtime's instant set.
- **A press during a tween** continues from the key last drawn, with the runtime's own tween, as in step 01. It neither jumps nor snaps. A first version restarted from the stage key and snapped 54 px; the bench test caught it, and it is fixed.

Each tween is sampled on every animation frame, which is every 16 ms (62.5 Hz) under a paused test clock (`page.clock`). The sampler records the centres from each `Deck.spheres` call. The table is from the deck (`chem.js`); bench values match within one frame.

| scene | segment | longest path (atom) | duration sched. / measured | peak px/s | speed at the keys (first / last frame) |
|---|---|---|---|---|---|
| water (s6) | start → break | 15.3 px (2.1 O) | 1000 / 999 ms | 24.1 | 0.3 / 0.7 |
| water (s6) | break → move | 546.2 px (1.1 H) | 2300 / 2303 ms | 373.0 | 3.8 / 0 |
| water (s6) | move → form | 14.7 px (0.1 H) | 1000 / 999 ms | 23.2 | 0.3 / 0.7 |
| vinegar (s11) | start → break | 36.6 px (0.7 H) | 1000 / 1007 ms | 57.4 | 1.4 / 0.5 |
| vinegar (s11) | break → move | 482.7 px (0.7 H) | 2000 / 2007 ms | 379.1 | 2.1 / 0 |
| vinegar (s11) | move → form | 19.3 px (0.7 H) | 1000 / 1007 ms | 30.3 | 0.7 / 0.2 |
| sodium (s17 glide) | start → break | 19.3 px (2.2 H) | 1000 / 999 ms | 30.3 | 0.3 / 0.9 |
| sodium (s17 glide) | break → move | 124.5 px (2.2 H) | 1000 / 1024 ms | 195.5 | 0.2 / 0.5 |
| sodium (s17 glide) | move → form | 3.3 px (2.2 H) | 1000 / 992 ms | 5.2 | 0.1 / 0.3 |
| mgo (s18 glide) | start → break | 15.3 px (2.0 O) | 1000 / 1007 ms | 24.1 | 0.6 / 0.2 |
| mgo (s18 glide) | break → move | 157.4 px (2.1 O) | 1000 / 1008 ms | 247.2 | 2.9 / 4.1 |
| mgo (s18 glide) | move → form | 7.5 px (2.1 O) | 1000 / 1008 ms | 11.9 | 0.1 / 0.3 |

The glide rests measure 288 ms at 16 ms frames (300 ms scheduled; the tolerance is 2 frames). Speed during the rests is exactly 0.

Bench only (`scratch-check.js`):
- **Press during a tween** (water/move, then form at 0.7 s): 0 jumps, 0 snaps, peak 2480 px/s. That is the runtime's 1.0 s cubic, unchanged from step 01; see open questions.
- **Back at 0.7 s:** the scene is at the break key in the same paint and stays there.
- **Reduced motion:** water/move and the sodium glide jump in one paint, with no tween.

**The audits' waits, reported, not edited:**
- **walk** runs with motion on and waits 1100 ms after each PageDown. Its shots of s6f3 (2.3 s tween), s11f3 (2.0 s) and s17f7 and s18f4 (3.6 s) are taken mid-regroup; in the s6f3 contact shot, atoms are passing one another. Walk's checks are DOM-based and pass. The 1.0 s segments end before 1100 ms.
- **zoom** runs with reduced motion (instant), so its settle wait is not affected. The matrix run (off here) presses PageDown and waits 650 ms with motion on. It would zoom mid-regroup, but it measures the host's rect, not the atoms.
- **layout's live frames** reach each frame with `Deck.go` without a step, so it is instant. The 1.4 s and 2.4 s moments sample the 12 s rock, not a regroup.
- `back.js` (230 ms) compares DOM frame state only.

Neither audit's wait is too short for what it checks. The walk contact sheets now show regroups in motion on those four frames.

### Item 7: record (as built)

- **Text:** the Unit 5 card, sentence and frame note were removed; the slide 5 note and the CSS comment changed; the merged frame 5 note is "Students copy the rule card: …", as quoted in item 3. No other text changed (`artifacts/01b/text-record.txt`, a diff of every slide's text, notes, frame notes, ids and aria labels against the 01a deck).
- **Drawings:**
  - slide 4 picked style (item 1);
  - slide 8 and 12 models: water and H₂O₂ turned O-on-top, pitch 0, still yaw 28°; slide 12 rocks ±28° instead of turning;
  - scene waters on s6, s11 and s17 turned about their bisectors (−14.2° / +14.2°);
  - s11 acetic acid and acetate turned, and the vinegar view at the reading's [−10, 14];
  - s10 arrows in `--ink`, inside the bag;
  - regroup motion on s6, s11, s17 and s18;
  - scene-to-caption gap 8 px on the scene stages.
- **Unchanged:** atoms, bonds, radii and the atom map; every equation, number and badge text.

## Verification

**Bench** (scratch deck `build.py 6 1 --scratch`, md5 `c170ff9eefef779d58478dd9d19db985`; `artifacts/01b/bench/`):

| audit | result |
|---|---|
| `scratch-check.js` | FAIL (2) 562 assertions. The 2 are vinegar/start 0.788 (its STAGES row and the 85% summary row). 01a: 547; +15 new. |
| walk light | PASS, 76 states, max empty 15% |
| back light | PASS, 76 forward, 76 back |
| fonts light | PASS |
| render3d | PASS |
| zoom light | PASS, 253 states, min fill 79%, Back tests 69 |
| layout light | PASS, 0 intersections |
| extras | fails as a suite step on the scratch deck, as in 01 and 01a (it reads the deck's ids); run by hand with the bench ids: PASS |

The bench sheet `bench/bench-changed-stages.jpg` shows:
- `bag/buoy`;
- the water and vinegar keys;
- sodium and mgo start and form;
- `count/2H2O`, `count/atoms`, `pair/models`.

**Build:** `python3 tools/slides-kit/build.py 6 1` → `unit6/slides-6-1.html`, 318,057 bytes, 2888 lines, md5 `199baa7542e4704ce7e051f497189360`.

**Suite:** `python3 tools/slides-kit/suite.py 6 1 --theme light` (matrix off; `deck/suite-61.txt`):

| audit | verdict line |
|---|---|
| walk light | PASS walk light: 188 states, max empty 25% (s13f8), PASS |
| back light | PASS back: 188 forward, 188 back, PASS |
| fonts light | PASS fonts: PASS |
| keys | PASS keys: PASS 48 checks |
| readability | PASS readability: PASS |
| print | PASS print: PASS stage hidden=true, 26 slides, 188 frame lines, 15 PDF page(s) |
| render3d | PASS render3d: PASS |
| extras | PASS extras: PASS |
| chem | **FAIL** chem61 (deck): FAIL (4) 307 checks (all 4: vinegar start 0.788, item 5) |
| timing | PASS timing: period 1 44.5 min, period 2 45 min, PASS |
| supgap | PASS supgap: 184 symbol+charge pairs checked, PASS (185 before: the card's ×10²³ is gone) |
| zoom light | FAIL in the full run → fixed → **PASS** on rerun: 773 zoomed states over 188 frames, min fill 62%, Back tests 25 |
| click | PASS click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout light | PASS layout light: 188 frames, 0 intersections, 0 covered canvas labels, 44 sphere scenes |
| xcheck | FAIL xcheck: 64 of 81 pass, 17 FAIL; the same 17 rows as 01a, `diff` empty (`deck/xcheck-fail-rows.txt`) |
| contact light | PASS contact-light-1.png (98 shots), -2 (90 shots) |
| zoomsheet light | PASS zoomsheet-light-1.png (102 shots), -2 (1 shot) |

About the zoom row:
- In the full run, zoom failed on one `zoomchecks.js` row: the chip row "in molecules / in moles" was still expected on 8 f6, the old frame numbering.
- I corrected it to f4–5 and reran `--only zoom` with no deck change: PASS (`deck/suite-zoom-rerun.txt`, `deck/logs/zoom-light-rerun.log`).

So 15 of 17 pass, with zoom counted after its rerun. Both failures are the known ones: chem (item 5's vinegar start) and xcheck (step 02).

**New assertion counts:**
- **`chem.js`: 307 checks** (01a 289). It adds 19 new rows and loses one per-frame row with slide 8's removed frame.
  - 6 pick-mode rows, item 1;
  - 1 no "Unit 5", item 3;
  - 1 every whole water on the deck, item 2;
  - 1 every sphere 85% / 100% on the deck, item 5;
  - 8 regroup presses sampled at 60 Hz, item 6;
  - 1 list of the regroup presses (coverage);
  - 1 `bag/buoy` geometry (STAGES), item 4.

  Changed rows: every scene row now asserts 85% / 100%, the turns and the mirror (`sceneCheck`); every model row asserts the turn, pitch 0, the three-quarter still view, rock ±30° or less, the mirror at every rock degree and 85% / 100% (`molCheck`); and the rxnAtoms and wordsToEq scene rows check the reported segment schedule.
- **`scratch-check.js`: 562 assertions** (01a 547), with 15 new:
  - 1 85% summary;
  - 1 water mirror summary;
  - 8 tweens at 60 Hz;
  - 1 press during a tween;
  - 1 Back during a tween;
  - 2 reduced motion;
  - 1 `bag/buoy` geometry;
  - plus the rewritten scene-entries fact (the reading's view for all four scenes; the turns rigid).

**Negative test:** `chem.js` on the 01a deck (md5 2070798…) gives FAIL (56) of 308 (`artifacts/01b/chem-on-01a-deck.txt`). Every new assertion fails there:
- **pick:** 6 of 6 fail. The fill is the old soft `--accent-soft` (#e3f0e8 light, #163029 dark), not `--accent`; the badge is not inverted; the others stay at opacity 1.
- **Unit 5:** fails, 7 found.
- **85%:** fails, vinegar 0.422 / 0.276. The models fail in `molCheck`.
- **water mirror:** fails on the 01a models in `molCheck` (turn and pitch). The summary row fails because the 01a scenes report no water measurements at all: it fails for missing data, not for a measured 3.75 px.
- **bag:** fails because the 01a meta records no arrow geometry: missing data, not a measured crossing.
- **motion:** 8 of 8 fail on measurement. Segments run 888–912 ms. Peaks are 1786 px/s (water move), 1771 (vinegar move), 1215 (sodium) and 1531 (mgo). The glides are one segment, not three. There is also no reported schedule.
- The coverage row ("regrouping presses on the deck") passes on 01a, as it should: it only lists the presses.
- Also failing on 01a, but not new assertions: the "189 frames" duplicate row (the frame total is 188 now) and all scene and model rows (turns, views).

**Sheets and frames** (`artifacts/01b/`, every JPEG ≤ 800 KB; the largest is 568 KB):
- `deck/contact-light-1..4.jpg`, the walk, all 188 frames;
- `deck/zoomsheet-light-1..3.jpg`;
- `bench/bench-changed-stages.jpg`;
- full frames at 1600 × 900 in `frames/`:
  - s4 picked, light and dark, each question;
  - s8 f0–f7;
  - s10 f4 (bag/buoy);
  - s6 and s11 f1–f4 (each key);
  - s12 f1–f2 (models);
  - s17 f6–f7 and s18 f3–f4 (scene frames);
- motion strips, 8 moments each, labelled by ms: `motion/strip-s06-move.jpg`, `strip-s11-move.jpg`, `strip-s17-glide.jpg`, `strip-s18-glide.jpg`;
- logs and JSON: `deck/` (suite JSON, `logs/*.log`, `chem61-deck.json`, `xcheck-fail-rows.txt`), `bench/` (bench suite and JSON, `scratch-check.txt`, `scratch-check-61.json` with the motion and water tables), `build-all.txt`, `chem-on-01a-deck.txt`, `text-record.txt`.

## Repo state

`unit6/slides-6-1.html` is 318,057 bytes, md5 `199baa7542e4704ce7e051f497189360` (01a: `2070798295f305064033e0a58a7f184a`).

`build.py --all`: the seven other decks are unchanged.

| deck | md5 |
|---|---|
| 4.1 | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `4c00c2f2362c353084281678d3145498` |

`git status --short` (before this report was written):
```
 M tools/slides-kit/parts/lessons/6-1/chem.js
 M tools/slides-kit/parts/lessons/6-1/css.css
 M tools/slides-kit/parts/lessons/6-1/facts.js
 M tools/slides-kit/parts/lessons/6-1/gen_slides.py
 M tools/slides-kit/parts/lessons/6-1/scratch-check.js
 M tools/slides-kit/parts/lessons/6-1/sims.html
 M tools/slides-kit/parts/lessons/6-1/slides.html
 M tools/slides-kit/parts/lessons/6-1/zoomchecks.js
 M unit6/slides-6-1.html
?? workshop/artifacts/01b/
```
This report adds `?? workshop/reports/01b-teacher-6-1.md`.

## Deviations

1. **Item 5 is not met at vinegar start** (0.788; at most 0.836 is possible, as measured above). The gate is kept strict, so the bench, chem and the suite's chem row fail on that sphere only.
2. **Model views.** The water model's still view is now [28°, 0°] instead of the reading's [28°, 30°], and H₂O₂ is turned −90° about z and viewed at [28°, 0°] instead of [−32°, 30°]. The brief requires pitch 0 and O on top, so `molCheck` now checks the turn, pitch 0, a three-quarter still yaw (20° to 30° off the front) and the rock, in place of "view = the reading's". The rock amplitude is 28°, within the ±30° allowed.
3. **Vinegar view.** It is back to the reading's [−10, 14] (01a had moved it to [−9, 15]); the new turns make the move unnecessary.
4. **Caption gap.** The scene/caption gap on rxnAtoms scene stages is 8 px (was 12) so the taller turned vinegar scene keeps the 12 px panel margin.
5. **The 60 Hz sampling** runs at the page's own frame rate under the test clock, every 16 ms (62.5 Hz). Durations and rests are measured within one or two frames of their schedule.
6. **Durations.** The segment rule uses a 380 px/s design target, so the measured peaks (≤ 379.1 px/s) stay under 400 with margin.
7. **`zoomchecks.js` needed a second fix** (the "in molecules / in moles" frame range), found by the full suite and confirmed by a zoom-only rerun with no deck change.

## Open questions

1. **Vinegar start (item 5).** Which do you prefer?
   - accept acetic acid's acidic H at 0.788 (lower the floor for that sphere or molecule);
   - exempt it;
   - or draw another conformer of acetic acid than the reading's?

   Until you decide, `chem.js` and `scratch-check.js` fail on it by design.
2. **A press during a regroup** keeps the runtime's 1.0 s cubic from where the atoms are, as the brief asks ("as now"). On the bench that peaks near 2500 px/s (water/move pressed at 0.7 s). Should that path also be capped, for example by starting a scheduled segment from the drawn key?
3. **The walk audit** (1100 ms) now photographs s6f3, s11f3, s17f7 and s18f4 mid-regroup. If the contact sheets should show settled frames, the shared wait would need to be 3.7 s or more on those frames. I did not edit it, as instructed.
