# Report 01b: deck 6.2 fix round (slide 18's thermite badges)

Step: 01b · Lesson: 6.2 · Commit: none. This is the working tree on `workshop/unit6-6-2` at cf2f416 (the orchestrator's WIP snapshots already hold the part files); the orchestrator commits.

## Done

All changes are in `tools/slides-kit/parts/lessons/6-2/`: `facts.js`, `sims.html`, `scratch-check.js` and `chem.js`. `unit6/slides-6-2.html` was written by `build.py` only. No shared part, audit, `build.py`, `suite.py`, registry or blueprint was touched. The diff against the 01a commit 9dfb254 is 4 part files, 71 lines added and 19 removed.

### 1. Particle moves (thermite only)

Four particles moved, in `SCN.thermite.moves` (`sims.html`, and the same in `facts.js`). No other particle moved.
- Scale 0.47 px per pm, view, radii, atom map and tally are unchanged.
- The Fe₂O₃ unit (start, break) and the Al₂O₃ unit (move, form) keep the reading's arrangement and touching ions. Each Al³⁺ takes an Fe³⁺ place at `form`.

The px column below uses one scene frame for both builds: the Fe₂O₃ axis at x 355.4 and the upper Fe³⁺ at `start` at y 177.3. In each built deck the scene sits in its own place in the room (see `artifacts/01b/thermite/moved-particles.md`).

| atom | keys | instance move, old → new | pm old | pm new | px old | px new | Δ px |
|---|---|---|---|---|---|---|---|
| Al (5.0) | start, break | r5 [-593.2, -372] → [-625, -287] | (-353.2, -297) | (-385, -212) | (191.9, 394.9) | (177.2, 356.8) | -14.7, -38.1 |
| Al (6.0) | start, break | r6 [113.2, -222] → [145, -137] | (353.2, -297) | (385, -212) | (518.9, 381.0) | (533.6, 341.6) | +14.7, -39.4 |
| Fe (0.0) | move, form | p5 [-593.2, -372] → [-625, -325] | (-353.2, -297) | (-385, -250) | (191.9, 394.9) | (177.2, 374.1) | -14.7, -20.8 |
| Fe (1.0) | move, form | p6 [113.2, -222] → [145, -175] | (353.2, -297) | (385, -250) | (518.9, 381.0) | (533.6, 358.9) | +14.7, -22.1 |

Each move is outward by 31.8 pm. It is also up, by 85 pm for the Al atoms and 47 pm for the Fe atoms, not down. Deviation 1 explains why with numbers.

**Regroup bends of break → move** (`SCN.thermite.bends["1"]`). These were re-tuned because the first scratch-check on the moved atoms failed the overlap rule: pair 0.0/2.0 by 15.5 px and pair 1.0/6.0 by 19.6 px.
- Old: `{"0.0":[-35,-114,-87,-70],"1.0":[111,-98,169,-8],"2.0":[-154,-127,-202,-82],"3.0":[112,-126,13,-80],"4.0":[34,-15,0,0],"5.0":[96,20,35,27],"6.0":[-12,61,0,52]}`.
- New: `{"0.0":[-66,-148,-58,-36],"1.0":[73,-125,42,-67],"2.0":[-192,-86,-192,-133],"3.0":[142,-153,43,-42],"4.0":[0,-52,0,8],"5.0":[49,27,77,51],"6.0":[-8,65,-5,52]}`.
- The segment runs 1450 ms (1462 measured), with a peak of 375 px/s. The worst overlap-rule excess is 0.99 px, inside the rule's 1 px.

**Scene rules, measured on the bench by scratch-check**
- **Box:** 490.3 × 423.1 px. The room is 717 × 429 (frames 0 to 3) and 717 × 469 (frames 4, 5). 01a's box was 512.6 × 426.8.
- **Gaps:** the smallest gap between separate particles is 64.6 px at `start` (Fe³⁺ 1.0 / Al 6.0) and 69.5 px at `form` (Al³⁺ 6.0 / Fe 1.0). The `move` key keeps the 16 px build gap.
- **Discs:** the smallest disc shows 96.4% at `start` and 96.7% at `form`. Every symbol is whole.
- **Motion:** break → move 1462 ms at 375 px/s; move → form 1006 ms at 43 px/s. A press at 0.6 s rests 288 ms between the runs.
- **Entry:** entered from `co/answer`, `thermite/start` is at its key from the first paint and does not move.
- **Fit:** the layout fits its room on every frame, and overlap is 0.

### Badge placement (`sims.html`)

The thermite scene (`BFIX`) now places its badges with a new `fixPass` instead of `thirdPass`. The other scenes still use `thirdPass`, unchanged.
- Each badge is placed again unless it already meets all of these:
  - (a) the one-third rule;
  - (b) "not between": BR + 12 px from every segment joining two spheres outside its particle;
  - 14 px from every sphere, and 74 px between badge centres (both kept from `badgesAt`).
- **Search:** rays every 5° from its particle's centre (upper right first); the first place on each ray that meets all four. The score is the distance plus the angle, and 8 per px of box growth up or down, 1 sideways.
- **Pockets:** a badge no ray reaches is searched on a 0.5 px grid within 200 px. It takes the place with the most to spare on both rules. Only the upper Al³⁺ at `form` uses this: its pocket upper left, between O²⁻ 4.0 and O²⁻ 2.0, is about 1 px across.
- There are three rounds, so a badge placed again can free a place another badge wanted.
- The scene's box is then measured again with the new badges.

### 2. Assertions

**`facts.js`**
- `BADGE_EXC = []`. It had five thermite entries.
- New `BETWEEN_PAD = 12`, `segDist()` and `badgeBetween(sc, discs)`, both exported. For every badge disc as painted, `badgeBetween` returns the margin: the least distance from the disc centre to a segment joining two spheres outside the badge's particle, less the disc radius. It also returns the pair that gives it.

**`scratch-check.js`**
- The badge rows carry the (b) margin and pair.
- Three new assertions:
  - "no named exception to the badge-gap rule (facts.js BADGE_EXC empty)";
  - "every thermite badge at every key sits between no two other spheres": 15 badges at 3 keys, margin 12 px or more;
  - "not between measured on the other scenes' badges and listed": listed, not asserted.
- The existing one-third assertion now runs with no exception.

**`chem.js`** (deck suite)
- An assertion that `BADGE_EXC` is empty.
- An assertion that every thermite badge on slide 18 meets (b) on every frame (20 badges or more). The message lists the other scenes' badges that sit between two spheres.
- `chem62-deck.json` gets `between`.

**Failing run on the 01a build** (scratch deck as 01a built it, md5 221862d2; `artifacts/01b/scratch-check/negative-run-on-01a-build.txt`). The result is FAIL (2) of 755.
- One-third rule, 5 thermite badges:
  - start O²⁻ 4.0, ratio 0.61;
  - move Al³⁺ 5.0 0.34 and O²⁻ 4.0 0.37;
  - form Al³⁺ 5.0 0.43 and O²⁻ 4.0 0.58.
- "Not between", 3 badges:
  - start Fe³⁺ 1.0, −13.3 px from Al 5.0–Al 6.0;
  - move Al³⁺ 6.0, −0.7 px from Fe 0.0–Fe 1.0;
  - form Al³⁺ 6.0, −21.7 px from Fe 0.0–Fe 1.0.
- These are the lower Fe³⁺ at `start` and the lower Al³⁺ at `move` and `form` that F5 named.

**Passing run on the 01b build** (scratch md5 c8e1acde): PASS 755. The one-third rule holds for 47 badges at 11 keys with no exception, largest ratio 0.33. (b) holds for 15 thermite badges, smallest margin 12.1 px.

### Badge table, before and after

Full table with badge centres: `artifacts/01b/thermite/badge-table.md`. Own and other are edge-to-edge gaps in px. (b) is the margin in px, with the pair that gives it.

| key | badge | 01a own / other | 01a ratio | 01a (b) | 01b own / other | 01b ratio | 01b (b) |
|---|---|---|---|---|---|---|---|
| start | Fe³⁺ (0.0) | 15 / 45.1 | 0.333 | 32.8 | 15 / 45.1 | 0.333 | 23.6 |
| start | Fe³⁺ (1.0) | 15 / 76 | 0.197 | **−13.3** (Al–Al) | 15 / 45.9 | 0.327 | 13.3 |
| start | O²⁻ (2.0) | 16 / 49.2 | 0.325 | 35.3 | 16 / 49.2 | 0.325 | 18.6 |
| start | O²⁻ (3.0) | 16 / 48.1 | 0.333 | 34.8 | 16 / 48.1 | 0.333 | 17.2 |
| start | O²⁻ (4.0) | 16 / 26.3 | **0.608** | 88.3 | 16 / 49 | 0.327 | 111.1 |
| move | Al³⁺ (5.0) | 14.2 / 41.7 | **0.341** | 22.5 | 14.3 / 46.4 | 0.308 | 16.4 |
| move | Al³⁺ (6.0) | 14.2 / 48.7 | 0.292 | **−0.7** (Fe–Fe) | 14.2 / 51.8 | 0.274 | 15.4 |
| move | O²⁻ (2.0) | 16 / 50.4 | 0.317 | 31.5 | 16 / 50.4 | 0.317 | 20.2 |
| move | O²⁻ (3.0) | 16 / 49.3 | 0.325 | 31.4 | 16 / 49.3 | 0.325 | 19.5 |
| move | O²⁻ (4.0) | 16 / 43.2 | **0.370** | 100.1 | 16 / 48.6 | 0.329 | 105.4 |
| form | Al³⁺ (5.0) | 14.2 / 32.8 | **0.433** | 29 | 14.1 / 43.3 | 0.326 | 23.5 |
| form | Al³⁺ (6.0) | 14.2 / 44.9 | 0.316 | **−21.7** (Fe–Fe) | 24.2 / 82.7 | 0.293 | 12.1 |
| form | O²⁻ (2.0) | 16 / 51.5 | 0.311 | 29.8 | 16 / 51.5 | 0.311 | 18 |
| form | O²⁻ (3.0) | 16 / 50.3 | 0.318 | 29 | 16 / 50.3 | 0.318 | 16.5 |
| form | O²⁻ (4.0) | 16 / 27.7 | **0.578** | 84.6 | 16 / 49.9 | 0.321 | 106.8 |

`break` has `start`'s positions and the same badges. On the deck, chem.js measures slide 18 frames 0 to 5.

### (b) on the other scenes (reported, not fixed)

On the deck, chem.js measured 52 badges of the other scenes, on slides 9 and 10, frames 0 to 6. 24 of them sit between two other spheres. The margin is in px, with the pair that gives it.

| scene (slide) | badge | frames between | margin (pair) |
|---|---|---|---|
| halogen (9) | K⁺ (1.0) | f0 to f6 (start, break, move, form) | −11.5 (2.0–3.0 at start and break; 0.0–3.0 at move and form) |
| halogen (9) | K⁺ (3.0) | f0 to f6 | −4.5 (1.0–4.0 at start and break; 0.1–1.0 at move and form) |
| halogen (9) | Br⁻ (4.0) | f0 to f2 (start, break) | −18.1 at start, −12 at break (0.0–3.0) |
| halogen (9) | Cl⁻ (0.1) | f3 to f6 (move, form) | −0.2 at move, −6.9 at form (2.0–3.0) |
| silver (10) | Ag⁺ (0.0) | f3 to f5 (move, form) | −14.2 at move, −14 at form (1.1–2.0) |

The other 28 pass:
- halogen Br⁻ (2.0): f0 to f2, 74.9 px or more;
- halogen Cl⁻ (0.0): f3 to f6, 68.7 px or more;
- silver Ag⁺ (0.0): f0 to f2, 35.4 px;
- silver NO₃⁻, Na⁺ and Cl⁻: every frame, 38.5 px or more.

The scratch-check on the bench lists the same 14 badge-keys (32 badges at 8 keys). Full lists: `artifacts/01b/deck/chem62-deck.json` (`between`) and the scratch-check output.

## Verification

- **scratch-check on the 01b scratch** (`artifacts/01b/scratch-check/scratch-check-01b.txt`): PASS, 755 assertions.
- **Negative run on the 01a build:** FAIL (2), as above.
- **Bench suite**, light, `--only walk,back,fonts,render3d,layout,zoom`: 6 of 6 PASS (`artifacts/01b/bench/suite-bench.txt`).
  - walk: 92 states.
  - back: 92 forward, 92 back.
  - zoom: 263 zoomed states, min fill 63%.
  - layout: 92 frames, overlap 0, clipped text 0, 83 of 83 animations instrumented.

**Deck suite:** `suite.py 6 2 --theme light --out <scratch>/kit-out-62b`, matrix off. Result: 16 of 17 PASS, 825 s (`artifacts/01b/deck/suite-62b.txt`).

| audit | verdict | line |
|---|---|---|
| walk light | PASS | 194 states, max empty 15% (s3f6) |
| back light | PASS | 194 forward, 194 back |
| fonts light | PASS | fonts: PASS |
| keys | PASS | 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | stage hidden, 26 slides, 194 frame lines, 16 PDF pages |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem62 (deck): 301 checks; BADGE_EXC empty; 82 badges on 19 frames meet the one-third rule; 30 thermite badges on s18 f0 to f5 meet (b), smallest margin 12.1 px |
| timing | PASS | period 1 45.5 min, period 2 45.75 min |
| supgap | PASS | 186 symbol+charge pairs |
| zoom light | PASS | 784 zoomed states over 194 frames, min fill 61% |
| click | PASS | 11 graded checks, 3 Predict-now questions, 55 assertions |
| layout light | PASS | 194 frames, overlap 0 on 0 frames, clipped text 0 |
| xcheck | FAIL | 87 of 101 pass, 14 FAIL: the same 14 lines as 01a (`artifacts/01b/deck/xcheck-fails-01b.txt`; sorted, they diff empty against 01a's) |
| contact light | PASS | 99 + 95 shots |
| zoomsheet light | PASS | 102 + 9 shots |

**Frames:** the suite's shots of s18 f2 and f3 are taken while the scene still moves, so their badges are faded out, as in 01a. `frames/s18f2-at-rest.jpg` and `s18f3-at-rest.jpg`, from `tools/rest18.js` with reduced motion on the built deck, show those keys with their badges.

**Artifacts** under `workshop/artifacts/01b/`:
- `deck/`: suite summary, every audit's JSON and txt, `logs/`;
- `bench/`;
- `scratch-check/`: the 01b run and the negative run on the 01a build, txt and JSON;
- `thermite/`: `badge-table.md`, `moved-particles.md`, and thermprobe output for both builds;
- `frames/s18f0.jpg` to `s18f5.jpg`, plus `s18f2-at-rest.jpg` and `s18f3-at-rest.jpg`;
- `deck/xcheck-fails-01b.txt` and `deck/md5-after-build-all.txt`;
- `sheets/contact-s18.jpg`;
- `progress.md` and `tools/` (the scratch helpers, at the coordinator's request).
- There are no PNGs.

## Repo state

- **Deck:** `unit6/slides-6-2.html`, md5 4e7ad758f5ae23984035aa8d2b925040, 350206 bytes, 3116 lines. 01a's was 56cce258, 346950 bytes, 3085 lines.
- **After `build.py --all`,** the eight reference decks, hashed by name, are unchanged:

| deck | md5 |
|---|---|
| unit4/slides-4-1.html | ebd342f1ee0e11c47157141cf3b2a59b |
| unit4/slides-4-2.html | c3fa219a806963f9a66c3baf643153f4 |
| unit5/slides-5-1.html | f5bdd830591d8d23583af5409ad4dc98 |
| unit5/slides-5-2.html | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| unit5/slides-5-3.html | 44876806ce72dfde1cc9639f00d621d2 |
| unit5/slides-5-4.html | adb1eab7fade3e6f2f0b30fe42d89e43 |
| unit5/slides-5-5.html | 4c00c2f2362c353084281678d3145498 |
| unit6/slides-6-1.html | be282a45170bddce53d8933fc9af9d36 |

- **Git:** HEAD is 7b75180. The orchestrator's WIP snapshots (1dee067, cf2f416, 88092e2, 7b75180) already hold the part files, the deck and the draft report. `git status --short` before this report's final edit:

```
?? workshop/artifacts/01b/bench/
?? workshop/artifacts/01b/deck/
?? workshop/artifacts/01b/frames/
?? workshop/artifacts/01b/scratch-check/
?? workshop/artifacts/01b/sheets/
?? workshop/artifacts/01b/thermite/thermprobe-01a-build.json
?? workshop/artifacts/01b/thermite/thermprobe-01a-build.txt
?? workshop/artifacts/01b/thermite/thermprobe-01b-build.json
?? workshop/artifacts/01b/thermite/thermprobe-01b-build.txt
?? workshop/artifacts/01b/tools/rest18.js
```

This report also shows as modified. I made no git state change.

## Deviations

1. **The Al atoms (start, break) and Fe atoms (move, form) moved outward and up, not outward or lower.** Lower does not fit the room at 0.47. These numbers come from `tools/olscan.js` and `tools/o4top.js`, in the table's px frame.
   - **Room:** slide 18 gives the scene 717 × 429 px on frames 0 to 3. The scene box is one union over the four keys, so 429 binds.
   - **Top:** with no exception, each key's top O²⁻ (4.0) badge must sit above or beside O4. The lowest box top that allows is y 29.5 (start), 31.6 (move), 36 (form). The built top is at 21.1.
   - **Bottom, start:** with only outward or lower moves (x ≥ 353.2 pm, y ≤ −297 pm, mirrored pair), the lower Fe³⁺ badge can meet (a) and (b) only if the box bottom is at y 462.6 or lower, with the Al at x ±523 to 533 pm. A bottom of 459.2 needs the Al at ±728 pm, which makes the scene 788 px wide, more than the room's 717.
   - **Bottom, form:** the lower Al³⁺ badge needs a bottom at y 463.6 or lower (Fe at ±503 pm).
   - **Height:** at least 463.6 − 29.5 = 434.1 px. That is 5.1 px over the 429 px room at 0.47.
   - **The 01a spots:** with the atoms where 01a had them, no place meets (a) and (b) for the lower Fe³⁺ (start) or the lower Al³⁺ (form).
   - **Scale:** at the sphere floor, 0.4545 (O 60 px), the bound would scale to about 419.8 px and might fit. The brief says to report before changing the scale, so I kept 0.47 and raised the atoms instead.
   - **Effect:** the Al atoms now sit at the lower sides of the Fe₂O₃ unit. Their centres are 59.1 px (left) and 43.9 px (right) below the lower Fe³⁺'s centre, and 2.9 px and 18.1 px above the unit's lowest edge; their lower halves hang below it. The plan's row says "below it" (open question 1).
2. **Break → move bends re-tuned for all seven atoms**, including the O²⁻ and Fe³⁺ of the Fe₂O₃ unit. Without this the overlap rule failed by up to 19.6 px. No position at any key changed. The brief names only the Al atoms' path to `move`.
3. **The upper Al³⁺ badge at `form` meets the one-third rule with little to spare.** Its ratio is 0.326 against the 0.333 limit (own 14.1 px, other 43.3 px), in a pocket about 1 px across that the grid fallback finds. Three O²⁻ ions and the lower Al³⁺ enclose this ion within the Al₂O₃ unit, and the unit may not change. A 0.5 px grid search finds no place below 0.321. The rule is met, so `BADGE_EXC` is empty; this is noted, not excepted.
4. **Time box:** this ran over the hour. The coordinator's mid-task request (progress copy and helpers in `artifacts/01b/`) is done.

## Open questions

1. Slide 18 `start`: the raised Al atoms sit at the lower sides of Fe₂O₃, not fully below it as the plan's `thermite` row says. Accept, or rebuild at the sphere floor (k 0.4545, O 60 px) with outward or lower moves only? The bound is about 419.8 px against 429; not built or checked.
2. "Not between" on the other scenes: halogen and silver have badges between two other spheres at bench keys and on deck frames (listed above). Fix in a later round, or accept for ion lattices?
3. The lower Al³⁺ badge at `move` and `form` sits straight under its ion (own gap 14.2 / 24.2 px). It is 15.4 / 12.1 px clear of the Fe–Fe segment, so it sits below the line joining the two Fe atoms, not on it. It is still horizontally between them (s18f2-at-rest, s18f3-at-rest, s18f4). Rule (b) is met. Is that enough for the "Fe 3+ Fe" reading F5 named, or should (b) carry a larger pad for this scene?
4. The upper Al³⁺ badge at `form` sits upper left of its ion, between O²⁻ 4.0 and O²⁻ 2.0. Its (b) margin is 23.5 px; the nearest segment is Fe 0.0–O²⁻ 4.0. Please check frames s18f3 to f5 to confirm it reads as the Al³⁺'s.
