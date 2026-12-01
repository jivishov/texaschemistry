# Report 01b: The NaCl crystal stages that pick out ions: solid, shaded, readable

Step: 01b · Lesson: 5.2 · Commit: none by the implementer (in-session agent; the orchestrator commits). Base: 2360d99, clean tree, `unit5/slides-5-2.html` md5 `5e75ba5c2d03e384723a57590b8b5221` before the step.

## Done
This step covers only items 1 to 3 of brief 01b. Every change is in `tools/slides-kit/parts/lessons/5-2/`: `sims.html`, `facts.js`, `chem.js` and `scratch-check.js`. After the edits I rebuilt the deck with `build.py 5 2` and regenerated the scratch bench. No shared part, audit, `build.py`, `suite.py`, `registry.json`, `css.css`, `gen_slides.py`, `slides.html` or blueprint changed. The new label is drawn on the canvas, so no HTML changed. The `crystal` look on frame 0 and the `atoms`, `hop` and `mass` stages are drawn exactly as before.

### Item 1: `pair` (frames 1, 8, 9), a solid, shaded lattice
- Every ion is now drawn opaque (alpha 1) with the renderer's normal shading and outline. The old `1 − 0.86` alpha (0.14) is gone.
- **Lightening: 50 %** (`LIGHT = .5`). The 25 ions that are not picked out keep their ion colour (`--cat` or `--an`), mixed 50 % toward the panel colour. The panel colour is the panel's own fill, `D.mix(--card, --slide, .5)`. The renderer chooses their "+" and "−" colour as usual: dark on the lighter spheres in the light theme, white on the darker spheres in the dark theme. Their outlines are kept.
- The picked-out Na⁺ (0,1,1) and Cl⁻ (1,1,1) keep their full colour and their rings.
- **View unchanged: yaw −0.45, pitch 0.4.** At this view no other sphere covers the pair or its rings. A scan of yaw (scratchpad `pair.js`) and the check below confirm this: the only nearer sphere that is not picked out stays 62.5 px clear of the Na⁺ disc and ring. Nothing is in front of the Cl⁻. The pair's position is unchanged.
- The two picked-out ions touch in the lattice, so the front Cl⁻ overlaps the edge of the Na⁺. Both symbols stay clear of every nearer sphere.
- The chip "one formula unit: one Na⁺ and one Cl⁻" is unchanged.

### Item 2: `six` (frame 2), pulled apart
- **Fading.** The 20 other ions fade out completely (alpha `1 − six`). The central Na⁺ and its six Cl⁻ stay opaque and in full colour.
- **Radii and spread.** They keep their true radii (102 and 181 pm, at the lattice's 104 px per 282 pm). **Spread factor 1.9** (`SPREAD`): each position is multiplied by `lerp(1, 1.9, six)`, so the spread grows during the tween into `six`. Each Cl⁻ sits 1.9 × 282 pm from the Na⁺.
- **View: yaw −0.68, pitch 0.55** (`SVIEW`, with the centre moved to y 262 so the drawing fits above the caption).
  - How I chose it: I scanned yaw and pitch in 0.05 steps for F = 1.6 to 1.9 (scratchpad `six.js`, `six2.js`). No spread of 1.9 or less gives a gap between every sphere at a pitch of 0.45 or lower. The upper Cl⁻ then overlaps a back Cl⁻.
  - The largest gap is right on the cube's body diagonal (yaw −0.8, pitch 0.6, isometric). There the six Cl⁻ form a flat, even hexagon that reads as 2D (scratchpad `look/six.jpg`).
  - I took yaw −0.68, pitch 0.55, a little off that diagonal. The front and back Cl⁻ then differ in size and place, so the group reads as 3D, and the smallest gap is still 13.5 px.
- **Lines.** Six thin `--muted` Na⁺–Cl⁻ lines use the scene's `lines` (w 0.03, about 3 px). They fade in with the stage.
- **Ring.** Only the Na⁺ is ringed. The six Cl⁻ have no ring.
- **Caption and label.** The caption "six neighbors of the other kind" is kept. **Label: "pulled apart to see inside"** (5 words) is drawn in `--muted` at 36 px, centred under the caption at y = H − 36 (Deviation 1).
- **Zoom units.** For `six`, the units are "the crystal" (y 10 to 496, covering the spread drawing) and "six neighbors" (taller, to include the label). The other stages' units are unchanged.
- **Tweens.** Durations are unchanged: pair 800, six 800, atoms 800 ms. The crystal and pair stages now carry `pitch 0.4` and `cy 240` as parameters, so the view tweens into and out of `six`. Under reduced motion each stage is a still frame.

### Item 3: checks (01a's `sphRec` and `symbolsSeen` reused)
- **`sims.html` `meta()`** keeps every earlier fact (six neighbors, all anions, the centre is a cation, the pair is one cation and one anion). It adds:
  - `spheres`: the crystal's spheres as drawn, recorded by `sphRec` with the ion, picked out, ring, lightening, alpha, scene radius and position in pm;
  - `alphas`: all 27 alphas;
  - `lines`: the visible length of each Na⁺–Cl⁻ line, outside the ring and the Cl⁻ disc;
  - `symbols`, `hiddenSymbols`, `symbolClearance` and `sphereGap` (from `symbolsSeen`);
  - `lighten` (0.5), `spread` (1.9), `spreadNow`, `view` (yaw and pitch) and `label`.
- **`facts.js`.** The new `crystalCheck` adds 12 facts.
  - On `crystal`, `pair` and `six`: every drawn ion is at alpha 1 and no ion sits between 0.01 and 0.99.
  - On `crystal`: 27 ions in full colour, no ring, no line.
  - On `pair`:
    - 27 drawn; 25 lightened 50 % (gate 45 to 55 %); the two picked out in full colour and ringed; no other ring;
    - the picked-out pair is in front: no other sphere covers either disc or ring, and both symbols are clear of every nearer sphere;
    - view yaw −0.45, pitch 0.4, no spread.
  - On `six`:
    - 7 drawn (Na⁺ 1, Cl⁻ 6) and 20 at alpha 0;
    - symbols Na⁺ 1, Cl⁻ 6, each box clear of every nearer sphere (recomputed with `symbolCheck`, and matching `meta()`);
    - no two spheres overlap;
    - six lines, each visible for 20 px or more; only the Na⁺ ringed, its ring clear of every Cl⁻;
    - true radii 102 and 181 pm, each Cl⁻ at 1.9 × 282 pm, factor between 1.6 and 1.9, the view reported, the label 5 words or fewer.
- **`scratch-check.js`** (bench) runs those facts and adds:
  - one explicit block per stage on the painter's own record. On `pair`, 27 sphere symbols are painted, and the picked pair's "+" and "−" are found and are under no disc painted after them. On `six`, the painted symbols are + 1 and − 6, none under a later disc. Each stage also gets the alpha check.
  - a tween check with motion on, from `pair` to `six`. Mid-tween, 20 ions are fading and 7 are opaque. At rest, 7 are drawn and none is between 0.01 and 0.99.
- **`chem.js`** (deck) runs the facts on the placed stages. It adds one line naming the frames ("frames 1 (pair), 2 (six), 8 (pair), 9 (pair)") and one per-frame line for each of them, from the projected spheres and from the painter's record.
- **Negative test** (`bench/negative.log`). I ran the facts on two copies of the scratch build, each changed by a Python string replace.
  - With the old alpha rule (ghosts at 0.14 and Cl⁻ at 0.7): 7 facts fail, including "every drawn ion opaque" on `pair` and `six`.
  - With no spread (`SPREAD = 1`): 4 facts fail (symbols, overlap at −56.1 px, the lines and ring at −39.2 px, and the spread).

## Verification
### Bench (scratch build `build.py 5 2 --scratch`: md5 `8aea42aa6ea927ccaca181e47561a53e`, 197,012 B, 2,371 lines; `bench/build-scratch.txt`; light theme)
| Check | Result (from the log) |
|---|---|
| scratch-check.js | `scratch-check 5.2: PASS 587 assertions` (01a: 570; +17) (`bench/scratch-check.log`, `scratch-check-52.json`) |
| walk | `walk light: 76 states, max empty 22% (s42f0), PASS` |
| fonts | `fonts: PASS` |
| layout | `layout light: 76 frames, … clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (2774 boxes (531 DOM boxes, 1088 canvas labels, 1155 canvas shapes), 6 covered canvas labels, 25 spheres scenes …, 76 of 76 canvas animations instrumented), live: 0 frames at two moments, PASS` |
| walk, reduced motion | `walk (reduced motion): 76 states, PASS` (`bench/walk-reduced-bench.log`; step 01's `walk-rm.js`) |

The suite line is `== 5.2: 3 of 3 pass, 0 fail, 184.3 s` (`bench/suite-bench.log`). The scratch-check also passes "reduced motion: every stage holds one still frame (76 of 76)".

The covered canvas labels went from 4 to 6 (`bench/overlap-light.txt`). Both extra ones are back-ion symbols on `pair`. Those spheres are now opaque, so the audit counts symbols behind them as hidden, as it already did on `crystal`. `six` has none.

Bench frames: `bench/frames/bench-naclUnit-pair.jpg` and `bench-naclUnit-six.jpg` (1920 × 1080), with `frames.log`.

### Deck (`unit5/slides-5-2.html`, light theme, matrix off: `MATRIX=0 suite.py 5 2 --theme light`; `deck/suite-deck.log`)
| Audit | Result | Verdict line |
|---|---|---|
| walk | PASS | walk light: 181 states, max empty 21% (s1f0), PASS |
| back | PASS | back: 181 forward, 181 back, PASS |
| fonts | PASS | fonts: PASS |
| keys | PASS | keys: PASS 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | print: PASS stage hidden=true, 26 slides, 181 frame lines, 12 PDF page(s) |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem52 (deck): PASS 296 checks |
| timing | PASS | timing: period 1 41.5 min, period 2 45.75 min, PASS |
| supgap | PASS | supgap: 88 symbol+charge pairs checked, PASS |
| zoom | PASS | zoom light: 1031 zoomed states over 181 frames (re-flow 414, transform 617), … caption 11, …; min fill 71%; Back tests 26; PASS |
| click | PASS | click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout | PASS | layout light: 181 frames, 28 visible option lists (row 8, stacked 20), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5918 boxes (2408 DOM boxes, 1613 canvas labels, 1897 canvas shapes), 14 covered canvas labels, 43 spheres scenes (live moments included), 13 of 13 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | FAIL (expected) | xcheck: 35 of 49 pass, 14 FAIL |
| contact | PASS | contact sheets light: contact-light-1.png (101 shots, 3710 px tall), contact-light-2.png (80 shots, 3065 px tall) |
| zoomsheet | PASS | zoom sheet light: zoomsheet-light-1.png (100 shots, 3710 px tall) |

`== 5.2: 16 of 17 pass, 1 fail, 808.3 s`.

- **chem: 296 checks (01a: 279; +17)** (`deck/logs/chem.log`).
  - "placed instances: 77 slide-stage pairs, 174 meta() facts" (01a: 162): 12 new facts.
  - Five new slide 11 lines: "the crystal picks out ions on frames 1 (pair), 2 (six), 8 (pair), 9 (pair)", then one per frame.
  - Measured on the deck: `pair` closest nearer sphere to the picked Na⁺ 62.5 px, none in front of the Cl⁻; `six` smallest sphere gap 13.5 px, shortest visible line 27.8 px, ring gap 27.8 px.
- **Layout.** 0 intersections.
  - The 14 covered canvas labels (01a: 8) are back-ion symbols on slide 11: frame 0 has 2, as before, and frames 1, 8 and 9 have 4 each (01a: 2 each). This is the effect of the opaque lattice described above (`deck/overlap-light.txt`).
  - Canvas labels went from 1632 to 1613 and shapes from 1923 to 1897. Frame 2 now draws 7 symbols plus the label instead of 27 symbols, and 7 discs and 1 ring instead of 27 discs and 7 rings.
- **Readability.** Slide 11 is unchanged from 01a: "max 34 prose words visible (frame 9)". The audit does not count canvas labels as prose, so the new label is outside the 35-word gate.
- **xcheck.** The 14 FAIL lines are identical to 01a's, all from the blueprint's old 5.2 numbers (`deck/xcheck-vs-01a.txt`).
- **Dark theme.** Frames 0, 1, 2 and 8 of slide 11 were shot in the dark theme (Playwright `?theme=dark`, the kit unchanged; `deck/crops/crops.log`, 0 page errors). The lightened lattice reads as dark red "+" and slate-blue "−" spheres with white symbols. The picked-out pair stands out in the theme's brighter `--cat` and `--an`. On `six`, every symbol is readable.

Crops (`deck/crops/`, 1920 × 1080 JPEG, each with its `meta()` subset in `crops.log`): light frames 0, 1, 2, 8 and 9; dark frames 0, 1, 2 and 8. Sheets (`deck/sheets/`): contact sheets 1 and 2 and the zoom sheet, each in two JPEG parts. Every audit log and JSON is under `deck/logs/` and `deck/`. Everything is JPEG; the largest file is 667,726 B. No PNG, no per-press folder, no PDF; 6.0 MB in all.

## Repo state
- **`unit5/slides-5-2.html`:** md5 `bf4c9e7ea83f85e924a23258f672fd3a`, 258,265 bytes, 2,473 lines (`deck/build-deck.txt`, `kitcheck.txt`). The final suite audited this file, and `build.py --all` rebuilt it byte-identical.
- **Reference decks before and after `build.py --all`** (`kitcheck.txt`): 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, all unchanged.
- **`git status --short`:**
```
 M tools/slides-kit/parts/lessons/5-2/chem.js
 M tools/slides-kit/parts/lessons/5-2/facts.js
 M tools/slides-kit/parts/lessons/5-2/scratch-check.js
 M tools/slides-kit/parts/lessons/5-2/sims.html
 M unit5/slides-5-2.html
?? workshop/artifacts/01b/
?? workshop/reports/01b-crystal-visibility.md
```
`gen_scratch.py` regenerated `scratch.html` with identical bytes, so it is not listed.

## Deviations
1. **Label text.** The brief asks for "at most 5 words", but its example "pulled apart to show the middle" has 6. I used the 5-word "pulled apart to see inside". It goes under the caption rather than above the drawing, because the spread drawing needs the height above (19 to 490 px of the 640 px canvas). It does not touch the caption or a sphere (layout: 0 intersections).
2. **Spread 1.9 and view yaw −0.68, pitch 0.55** rather than the widest-gap isometric view (yaw −0.8, pitch 0.6, spread 1.8). The isometric view draws the six Cl⁻ as a flat hexagon. The chosen view keeps the drawing 3D and still leaves 13.5 px between the closest spheres.
3. **The picked-out symbols in the dark theme are dark, not white.** The renderer picks the symbol colour from how light the sphere is (`D.lum > .3`). In the dark theme the full-colour `--cat` and `--an` are light, so their "+" and "−" are drawn dark, as on frame 0. In the light theme they are white. The brief forbids changing the runtime.
4. **Checks beyond the brief.** I added the mid-tween alpha check (bench, with motion on), the painter's-record checks on `pair` and `six`, the plain-crystal fact on frame 0, and the ring and line visibility facts on `six`.

## Open questions
1. In the dark theme the 50 % mix toward the dark panel makes the 25 other ions darker, not lighter (as the brief asks: "toward the panel color"). They still read as red "+" and blue "−" spheres (`deck/crops/s11-f1-dark.jpg`), but the contrast is lower than in the light theme. Step 02's dark suite may want to look at it.
2. On `pair`, the picked-out Cl⁻ is in front and covers the edge of the Na⁺ next to it, because the two touch in the lattice. Both symbols and the Na⁺ ring are clear. Getting the whole Na⁺ disc clear would need a side-on view, which would lose the crystal's three-quarter look, so I did not do it.
3. Slide 11's notes for frame 2 still say "One Na⁺ and its six Cl⁻ neighbors lit." Should step 02 add a word about the drawing being pulled apart (notes only)?
