# Report 02b: The teacher's remark on slide 18 (the scene ran backward before it started), and the same on slide 17

Step: 02b · Lesson: 6.1 · Commit: none of mine (in-session run, no git state changes by the implementer; the orchestrator's WIP snapshot `fa17b03` holds part of these files, diff against `d630d84`)

Summary:
- Items 1 to 3 are done, in the lesson parts only. The shared runtime is unchanged.
- **Cause:** a stage without a scene carries the scene key 3 (form) in its parameters. Entering a scene stage from it, the lesson's `regroup()` wrapper handed the press to the runtime's ordinary tween. That tween ran the scene's key from 3 back to 0 in 900 ms while the canvas faded in.
- **Fix:** in `regroup()`'s wrapped `set`, a scene stage entered from a stage that does not draw that scene (or set to an earlier key of the same scene) now draws its key at once, with no tween. Forward regroups are unchanged.
- **New assertion** (`chem.js`, 5 rows): every Next into a scene holds the scene's own key at 0, 50, 100, 200 and 400 ms. It passes on the deck (0 px from the key at every sample, 0 runs of motion). On the step 02 deck it fails for slides 17 and 18: not drawn at 0 ms, then 139 and 143 px off.
- One suite for 02a and 02b (the orchestrator's order); see Verification.

## Done
### 1. No backward run into a scene (done)
**a. The cause** (`tools/slides-kit/parts/lessons/6-1/sims.html`):
1. **The parameters.** `wordsToEq` builds them with `params[s]={key:WE[s].key==null?3:WE[s].key}`, and `rxnAtoms` the same way from `RA`. So every stage without a scene (`sodium/balanced`, `mgo/skeleton`, …) carries `key: 3`, the form key.
2. **The set.** `regroup(DUR, keyOf)`, the wrapper of `api.set`, sent any press whose previous stage has no scene (`keyOf` gives `null`) down its fade branch, `set0.call(api, s, false)`. That is `D.canvasSim`'s ordinary tween: it lerps the whole parameter set from the stage on screen to the target over `DUR[s]` (900 ms for a key-0 stage), so `p.key` ran 3 → 0.
3. **The draw.** No regroup plan ran, so `draw` (`RG.key` gives `null`) used the tweened `p.key` for `itScene(g, S, () => p.key, …)`. The scene was drawn at form, then ran backward to start, while the canvas faded in (`globalAlpha = max(.02, k)`).

Measured on the step 02 deck: one run of 880 to 896 ms, 184 px (slide 17) and 384 px (slide 18) long, starting at 12 to 16 ms (`artifacts/02b/negative/`).

The runtime does what its contract says (`set(stage, false)` tweens the parameters). The cause is the lesson's parameters and wrapper, so the fix is lesson-local. Slides 6 and 11 were right because their scene is at frame 0: a slide entry sets instantly. Back is instant too.

**b. The fix** (`regroup()` in `sims.html`, inside the wrapped `api.set`; two lines and their comments):
- `if(c&&(!pc||pc.sc!==c.sc)){…return set0.call(api,s,true)}`: a scene stage entered from a stage that does not draw that scene draws its own key at once. That covers a stage without a scene, another scene, or no stage yet.
- `if(c.key<kE){…return set0.call(api,s,true)}`: only forward. An earlier key of the same scene, measured against the key on screen or the running segment's end key, is drawn at once. No Next in the deck does this; it guards against a jump.
- **Unchanged:** forward presses within a scene (the regroup plan), a press during a regroup, the instant path (Back, a slide entry, a frame that does not name the animation), reduced motion, and presses to stages without a scene (they still fade).
- The comment above `regroup()` says so.

**c. The transition table:** `artifacts/02b/transitions.txt`. It covers every Next into or within slides 6, 11, 17 and 18, plus each slide's entry from the slide before: 41 transitions, each measured with motion on (sphere centres of every paint, 6 s after the press).
- **Tween**, forward only:
  - s06f1 → f2, f2 → f3, f3 → f4 (water start → break → move → form);
  - s11f1 → f2, f2 → f3, f3 → f4 (vinegar);
  - s17f6 → f7 (sodium start → form: three segments);
  - s18f3 → f4 (mgo start → form: three segments).
- **Cut** (the key at once, first paint at 0 ms, held):
  - s06f- → f0 and s11f- → f0 (slide entries);
  - s17f5 → f6 (`sodium/balanced` → `sodium/start`) and s18f2 → f3 (`mgo/skeleton` → `mgo/start`), both fixed here;
  - the frames that keep the stage: s06f0 → f1, s06f4 → f5, s11f0 → f1, s11f4 → f5, s11f5 → f6, s18f4 → f5 and s18f5 → f6.
- **Fade** to a stage without a scene key: the rest. `water/parts` draws the products at the form key with no motion.
- **Step 02 deck:** the rows whose behaviour differs are only s17f5 → f6 and s18f2 → f3, a runtime tween of 896 ms each, listed at the end of the file.

**d. The assertion** (`facts.js` `entryCheck`, `ENTRY_AT`, `ENTRY_TOL`, `SCENE_STAGE`; `chem.js`, with motion on):
- **The entries tested:** every Next that enters a scene stage from a frame whose stage draws no scene of that name, or from the slide before. These are slide 6 frame 0, slide 11 frame 0, slide 17 frame 6 and slide 18 frame 3.
- **Method:** `facts.js` `motionRun` with `keep`. Every paint's sphere centres are recorded for 1.5 s after the press, under the test's clock (16 ms frames).
- **The check, at 0, 50, 100, 200 and 400 ms after the press:**
  - the paint on screen is the scene;
  - every sphere is within 0.5 px of its place 1.5 s later (the key at rest);
  - there are no runs of motion;
  - the animation reports the stage's own key.
- **The rows:** one row per entry, plus a row that the entries include slides 17 and 18 (5 rows).
- **On the deck:** all pass. For each entry the samples are "0 px, 0 px, 0 px, 0 px, 0 px from the key; 0 runs of motion".
- **Negative test** on the step 02 deck (`git archive` of the HEAD parts, built to scratch, md5 `ee49970f…`), `artifacts/02b/negative/chem-entry-on-step02-deck.txt`:
  - slide 17 frame 6 FAIL: "not drawn, 138.76 px, 138.79 px, 139.05 px, 134.66 px from the key; 1 runs of motion [880 ms, path 183.6 px]";
  - slide 18 frame 3 FAIL: "not drawn, 143.18 px, 143.17 px, 143.05 px, 130.21 px; 1 runs of motion [896 ms, path 383.9 px]";
  - slides 6 and 11 pass there, as the orchestrator found.

**e. Unchanged.** The deck's motion rows and the bench's motion and press rows were compared with step 01d's (the same parts as step 02). Water, sodium and mgo give the same schedules, paths and peaks:
- water: 1000, 2850 and 1000 ms, peak 378.6 px/s;
- sodium: 1000, 1000 and 1000 ms, peak 252.7 px/s;
- mgo: 1000, 1400 and 1000 ms, peak 377.6 px/s.

The measured run lengths move by a frame or two, as between any two runs. Vinegar's break → move is 02a's change: 2400 ms, path 541.7 px, peak 374.5 px/s.
- **Presses during a regroup** pass with the same plans.
- **Reduced motion:** walk and back, both themes, and the bench's reduced rows pass (one jump to the end state, no tween).
- **Back's exact restore:** the back audit, both themes.

### 2. Handoff (done)
`tools/slides-kit/docs/handoff-6-1.md`, the motion paragraph, one sentence after "then goes on.": "A scene's first frame shows its start key at once, and only Next regroups forward (the teacher's remark, fix round 02b)."

### 3. Rebuild and verify (done)
See Verification and Repo state. The bench, `build.py 6 1 --scratch`, gives `scratch-check 6.1: PASS 568 assertions`. That is 02a's count; 02b adds no bench row, since its assertion needs the deck's frames, and none is dropped. The text diff of every frame against step 02 is empty (`artifacts/02a/text-diff.txt`, 0 bytes, measured on this final deck).

## Verification
`python3 suite.py 6 1 --theme both --out <scratch>` (no matrix), the same single run as report 02a, on the final deck (logs in `artifacts/02a/logs/`): **23 of 23 pass, 0 fail, 1476.6 s, exit 0**. Fonts dark is not part of a both-theme run, so it ran on its own: `suite.py 6 1 --theme dark --only fonts`, PASS.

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

**Artifacts** (`workshop/artifacts/02b/`; JPEG only, each 800 KB or less):
- `strips/`, timed after Next at 0, 80, 160, 300, 500, 800, 1200 and 2000 ms (the regroups also at 3000 and 4200):
  - `strip-s18-f2-to-f3.jpg` and `strip-s17-f5-to-f6.jpg`: every shot shows the start key (2 Mg + O₂; 2 Na + 2 H₂O). The equation, tally and caption are there from 0 ms; the band's DOM caption fades in as on every frame;
  - `strip-s18-f3-to-f4.jpg` and `strip-s17-f6-to-f7.jpg`: the forward regroup, start → form.
- `transitions.txt`.
- `negative/chem-entry-on-step02-deck.txt`. The full run is `artifacts/02a/negative/chem-on-step02-deck.txt`.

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
1. **A cut, not a fade.** The entry into a scene is now drawn at once, as the brief's item b says ("draws its own key at once, with no tween"). Before, the whole canvas faded in over 900 ms, so the equation, tally and captions of `sodium/start` and `mgo/start` faded in too. Now they appear at once with the start key. Every other stage change still fades.
2. **The backward guard** (`c.key<kE`) is not reached by any Next in the deck. The brief's rule asks for it ("only forward"), so it is there for jumps.
3. **No bench row for 02b.** The assertion needs the deck's frame sequence (a stage without a scene before the scene's frame), which the bench's one-stage slides do not have. It runs in `chem.js`, on every suite.

## Open questions
1. The other fades into a stage that draws no scene (for example `sodium/form` → `HCl/words`) are unchanged. They show no scene key, so the teacher's rule does not reach them.
