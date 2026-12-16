# Report 02a: Deck 6.3 fix round (dark-theme beaker marks, `chem.js` reads the theme)

Step: 02a · Lesson: 6.3 · Commit: the `[implementer] 02a` commit on `claude/blissful-feynman-5frtxo` (a commit cannot name its own hash; it is in the message to the orchestrator)

Own cloud session, high effort. Pulled at baf2711; `workshop/status.md` read `turn: implementer`, `step: 02a`. Scratch work in the session's scratchpad (`<scratch>` below), outside the repo. `unit6/old-slides/` was not opened. No shared part, audit, `build.py`, `suite.py`, registry, blueprint, README, index, reading or other deck changed.

## Done

### Item 1. The beaker marks (review 02 F1): done
- `parts/lessons/6-3/sims.html`, `beakers`:
  - a new constant `INKD='#1b302e'` (the light theme's `--ink`), with the comment "every mark inside a liquid is outlined in a fixed dark ink in both themes, the light theme's --ink (review 02 F1): the liquids keep their real colors, so --ink (light in the dark theme) would fade on them; marks on the panel keep --ink."
  - `beaker()`: beaker 1's silver crystals outlined in `INKD` (was `ink`); the wire's 16 px rim in `--ink` above the liquid's surface and in `INKD` under it (in the dark theme two strokes of the same path, clipped at the surface; when `--ink` already equals `INKD`, the light theme, the one stroke as before, so the light theme draws the same calls); beaker 2's settled solid and its 14 specks in `INKD`; beaker 3's settled powder in `INKD`, and each bubble in `INKD` while its centre is under the surface, `--ink` above it (at rest the three lower bubbles are wholly under the surface and the two upper ones wholly above). The glass, the spoon, the pouring beaker and its stream, the bubbles above the surface and the wire above the liquid keep `--ink`. The liquids keep `BKCOL`.
  - `meta().inside` (new, current stage only): each mark drawn inside a liquid with eight points on its outline (four on the wire's rim just under the surface) and a point of its liquid, canvas px. Nothing else in `meta()` changed (`drawn`, `texts`, `pictures` as before).
- The check, `parts/lessons/6-3/chem.js` section 15d (one new line), in the run's theme: "every mark inside a liquid reads 3 : 1 or more against it (review 02 F1), theme <theme> (217 marks on 13 beaker frames of slides 3 and 6, from the drawn pixels; lowest …)". On every frame of slides 3 and 6 that shows `beakers` it reads the canvas's device pixels at each listed outline point and at the liquid's point and takes, per mark, the best outline point against the liquid (WCAG 2); it also fails a frame with no `meta().inside`, a beaker 1 without its wire, or an after picture without its marks (1: wire, crystals; 2: solid, specks; 3: powder, bubbles). `chem63-deck.json` gains `inside` (every frame, every mark, its ratio).
  - Light: PASS, lowest 4.79 : 1 (s03 f1, beaker 1 wire on the blue solution). Dark: PASS, lowest 3.62 : 1 (same mark). Logs `artifacts/02a/item1/chem-scratch-build-{light,dark}.log`, then the deck suites below.
  - Negative test (`artifacts/02a/item1/chem-negative.log`), dark theme: on the step 02 deck as committed (19097b01) FAIL (1), "no list of the marks inside a liquid (meta().inside)" on all 13 frames, since the list is new. To test the measure itself, the same `chem.js` on a scratch copy of the 02a deck with step 02's ink restored inside `beaker()` (one substitution, `INKD=ink` in `beaker()`'s declarations; md5 038cbc4b…; its slides 3 and 6 pixel-identical to the step 02 deck in the dark theme, 18 of 18 frames, `pixid-step02ink-dark.txt`): FAIL (1), lowest 1.07 : 1 (s03 f3 beaker 2 speck); the beaker 2 solid and specks 1.07, beaker 3 powder and bubbles 1.15, beaker 1's wire at the start 1.75 (the best rim point; the rim alone 1.29 by the tokens). Every other line of both runs PASS.
- Ratios, both themes (`artifacts/02a/contrast.txt`: A from the tokens, as step 02's table; B from the drawn pixels, `chem.js` 15d):

| mark inside a liquid, against the liquid | light, step 02 | light, 02a | dark, step 02 | dark, 02a (tokens / pixels) |
|---|---|---|---|---|
| beaker 3 bubbles under the surface, outline | 11.63 | 11.63 | 1.15 | 10.48 / 10.40 |
| beaker 3 settled powder, outline (fill `#ffffff`) | 11.63 (1.20) | 11.63 (1.20) | 1.15 (1.33) | 10.48 / 10.40 (1.33) |
| beaker 2 settled solid and specks, outline (fill `#ffffff`) | 12.53 (1.11) | 12.53 (1.11) | 1.07 (1.24) | 11.25 / 11.24 (1.24) |
| beaker 1 at start, wire rim on the clear solution (copper fill) | 11.53 (2.64) | 11.53 (2.64) | 1.29 (2.14) | 9.34 / 9.34 (2.14) |
| beaker 1 after, wire rim and crystal outlines on the blue solution (copper, silver fills) | 4.80 (1.10, 1.10) | 4.80 / 4.79 px (1.10, 1.10) | 3.31 (1.21, 1.46) | 3.62 / 3.62 (1.21, 1.46) |

  Marks on the panel, against the panel (unchanged): the glass, the two bubbles above the surface, the wire's rim above the liquid and the spoon, `--ink`, 13.80 light, 14.38 dark; the copper wire above the liquid 3.16 light, 5.23 dark. The fills under 3 : 1 are carried by their outlines (the shape rule's "or an outline that does"), as in step 02.
- Light-theme pixel identity (`artifacts/02a/item1/pixid-light.txt`, `tools/pixid.js`): every frame of slides 3 and 6, 1920 × 1080, reduced motion, F5, at rest, PNG bytes compared, step 02 deck against the 02a deck: **18 of 18 identical**. Control in the dark theme with the same script: 7 of 18 identical, the 11 frames that draw a mark inside a liquid differ (`pixid-dark-control.txt`).
- Frames (`artifacts/02a/frames/`, 1600 × 900 JPEG, 74 to 123 KB): slide 3 frames 1, 3, 5 and slide 6 frames 5, 8, dark and light.

### Item 2. `chem.js` reads the theme (review 02 F2): done in `chem.js`; the suite run named in the brief still runs light (deviation 1, open question 1)
- `const theme=process.argv[2]||'light'`, passed to both `L.open` calls (the main page and the motion-on page of section 15), as `walk.js` does; the header comment says so. No other change for this item.
- `suite.py` passes no theme to `chem`: only walk, back, zoom, layout, contact and zoomsheet get the theme as their argument and fonts gets the first theme (`suite.py` lines 101 to 110, `THEMED` on line 32); `chem` runs as `node chem.js` with no argument and the environment carries no theme. Report 02's open question 4 ("`suite.py` passes the theme to every audit (`node chem.js light`)") was wrong on this point. So **`suite.py 6 3 --theme dark --only chem` gives PASS 300 but in the light theme**: its 15d line reads "theme light" (`deck/logs/chem-suite-theme-dark.log`, `suite-chem-dark-run.txt`). `suite.py` is outside this brief's files, so it is unchanged.
- `chem.js` given the theme as `suite.py` would give it, `DECK=unit6/slides-6-3.html OUT=<scratch> node parts/lessons/6-3/chem.js dark`: **PASS 300, theme dark** (`deck/logs/chem-dark-direct.log`, `deck/json/chem63-deck-dark.json`); the page is dark (the 15d line reads "theme dark", lowest 3.62 : 1).
- Light (the suite's run): PASS 300. Its 299 step 02 lines (`artifacts/02/deck/logs/chem.log`) are unchanged, and the new 15d line is added. The dark run gives the same 299 lines and its own 15d line.

### Item 3. Handoff (`tools/slides-kit/docs/handoff-6-3.md`): done
- The color-code paragraph's beaker sentence now reads: "The beaker drawings: the liquids keep their real colors in both themes, so every mark inside a liquid (the wire under the surface, the crystals, the settled solid and specks, the settled powder, the bubbles under the surface) is outlined in a fixed dark ink, the light theme's `--ink` `#1b302e`, in both themes: 4.80:1 or more against the liquid light (the blue solution; 11.53 to 12.53 on the others), 3.62 or more dark (the blue solution; 9.34 on the clear one, 10.48 on the vinegar, 11.25 on the cloudy liquid; step 02a, `workshop/artifacts/02a/contrast.txt`); `chem.js` asserts 3:1 from the drawn pixels on every beaker frame. The glass, the bubbles above the surface and the wire above the liquid keep `--ink` on the panel (13.80 light, 14.38 dark)."
- The `chem.js` item left Known limitations and is one line in the `chem.js` description, which now reads: "`chem.js` (300 checks; it opens the theme given as its first argument, as the shared audits do, but `suite.py` runs it once with none, so a suite run checks it light and `DECK=<deck> OUT=<folder> node parts/lessons/6-3/chem.js dark` runs it dark) checks every placed stage" (was "`chem.js` (299 checks) checks every placed stage").
- The beaker item left Known limitations. No reference to `workshop/artifacts/02/tools/` remains. Every other line as it was (`git diff --numstat`: 7 added, 13 removed).

### Item 4. Build and suites
- `python3 tools/slides-kit/build.py 6 3`: `unit6/slides-6-3.html`, md5 **5a2509cce625d89cd171bbe7ccbf23be**, 382,980 bytes, 3,328 lines (step 02: 19097b01, 3,318 lines). Its diff against the step 02 deck is the `sims-63` part only (28 diff lines, `item1/deck-diff-vs-02.txt`).
- Frame text (`framedump.js`, step 02's tool, copied to `artifacts/02a/tools/`): 186 frames on both decks, the two dumps byte-identical (md5 8fb2046f…), diff empty (`item1/frame-text-diff.txt`).
- Bench (`build.py 6 3 --scratch --out <scratch>`, md5 22567be8…): `scratch-check.js` **PASS 769 assertions**; `suite.py 6 3 --deck <scratch build> --only walk,back,fonts,render3d,layout,zoom --theme light`: **6 of 6 PASS** (walk 91 states; back 91/91; zoom 291 states, min fill 63%; layout overlap 0 intersections on 0 frames, clipped 0). `artifacts/02a/bench/`.
- `suite.py 6 3 --theme both --out <scratch>` (matrix off): **23 of 23 PASS**, 1480 s (`artifacts/02a/suite-run.txt`, logs and JSON in `deck/`, run-sheet `deck/runsheet.pdf`, contact sheets `sheets/`). `suite.py 6 3 --theme dark --only chem`: 1 of 1 PASS, but light (item 2).
- `build.py --all`: the nine other decks keep their md5s (`build-all.txt`, table below).

## Verification

Deck `unit6/slides-6-3.html` 5a2509cc, `suite.py 6 3 --theme both` (matrix off), verdict lines:

| audit | light | dark |
|---|---|---|
| walk | 186 states, max empty 32% (s12f4), PASS | 186 states, max empty 32% (s12f4), PASS |
| back | 186 forward, 186 back, PASS | 186 forward, 186 back, PASS |
| fonts (light) | PASS | |
| keys, readability, print, render3d, extras | PASS 48 checks; PASS; PASS (26 slides, 186 frame lines, 16 PDF pages); PASS; PASS | |
| chem (light, see item 2) | PASS 300 checks (15d lowest 4.79 : 1) | direct run with `dark`: PASS 300 checks (15d lowest 3.62 : 1) |
| timing | period 1 45 min, period 2 46 min, PASS | |
| supgap | 145 pairs, PASS | |
| zoom | 729 zoomed states over 186 frames, PASS | 729 zoomed states over 186 frames, PASS |
| click | 11 graded checks, 3 Predict now, 55 assertions, PASS | |
| layout | 186 frames, 29 option lists (stacked 18, row 11), clipped 0, **overlap 0 intersections on 0 frames**, PASS | same, overlap 0, PASS |
| xcheck | **111 of 111** | |
| contact, zoomsheet | PASS (sheets in `sheets/` as JPEG halves, 595 to 645 KB) | PASS |
| **summary** | **== 6.3: 23 of 23 pass, 0 fail, 1480.0 s** | |

Bench (scratch build 22567be8): `scratch-check 6.3: PASS 769 assertions`; `== 6.3: 6 of 6 pass, 0 fail, 454.9 s` (walk 91 states, back 91/91, fonts, render3d, zoom 291 states min fill 63%, layout overlap 0 intersections on 0 frames). Item 1: light pixel identity 18 of 18; 15d PASS both themes; negative tests FAIL as expected. Frame text: 186 frames, diff empty.

## Repo state
- `unit6/slides-6-3.html`: md5 **5a2509cce625d89cd171bbe7ccbf23be**, 382,980 bytes, 3,328 lines (step 02: 19097b019e37f1ff68accf1588e10714, 381,535 bytes, 3,318 lines).
- `build.py --all`, the nine other decks unchanged (brief 02's table): 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98, 5.2 6e65af0fa5ac3dd4cd087b23cb0120f8, 5.3 44876806ce72dfde1cc9639f00d621d2, 5.4 adb1eab7fade3e6f2f0b30fe42d89e43, 5.5 4c00c2f2362c353084281678d3145498, 6.1 be282a45170bddce53d8933fc9af9d36, 6.2 d3ae7f9edff1f52db00c43714aad4fa1.
- No shared part changed. Blueprint, README, registry, `unit6/index.html` untouched.
- `git status --short` before the commit (status and log not yet flipped):
```
 M tools/slides-kit/docs/handoff-6-3.md
 M tools/slides-kit/parts/lessons/6-3/chem.js
 M tools/slides-kit/parts/lessons/6-3/sims.html
 M unit6/slides-6-3.html
?? workshop/artifacts/02a/
?? workshop/reports/02a-deck-6-3-fix.md
```
- Artifacts `workshop/artifacts/02a/` (8.2 MB, no PNG): `progress.md`, `suite-run.txt`, `build-all.txt`, `contrast.txt`, `deck/` (every audit's log and JSON, run-sheet), `bench/`, `item1/` (negative tests, pixel identity, scratch-build chem logs, frame-text dump and diff, deck diff), `frames/` (10 JPEG), `sheets/` (8 JPEG halves), `tools/`.

## Deviations
1. **Item 2's suite run cannot report the dark theme without a `suite.py` change.** `suite.py` gives `chem` no theme (no argument, no environment variable), so `chem.js` reading `process.argv[2]` does not reach the dark theme through `suite.py 6 3 --theme dark --only chem`: that run PASSES 300 in the light theme. `suite.py` is outside the brief's files and is a shared kit file, so it is unchanged. Nearest form: `chem.js` reads the theme as the brief says, the dark run is `chem.js` called with `dark` (PASS 300, theme dark), and the handoff's `chem.js` description says how to run it dark. Open question 1.
2. **`chem.js` has 300 checks.** Brief item 2 asks the light run to give step 02's lines (299); item 1 puts its check in `chem.js`. The light run gives the 299 lines unchanged plus the one new line of item 1.
3. **The negative test runs twice.** The check reads the list of marks from `meta().inside`, which is new, so on the step 02 deck it fails for the missing list, not for the contrast. The contrast measure is therefore also shown failing on a scratch copy that draws exactly the step 02 pixels in the dark theme (18 of 18 frames identical) with the list present: 1.07 : 1.
4. **The wire's rim in the dark theme is two clipped strokes** of the one path (`--ink` above the surface, `INKD` under it), and the bubbles switch ink by their centre while they rise (800 ms tween, motion on only): at rest and under reduced motion every bubble is wholly on one side of the surface.
5. **Scratch tools in the artifacts** (`artifacts/02a/tools/`: `pixid.js`, `contrast02a.js`, and step 02's `framedump.js` and `frames.js`), as review 02 accepted for step 02; they go with the artifacts at the merge.

## Open questions
1. **`suite.py` and the lesson `chem` audits' theme.** `suite.py` runs `chem` once with no theme in any `--theme` mode, so for every lesson a `--theme dark` or `--theme both` run checks the chemistry in the light theme only. Passing the theme (adding `chem` to `THEMED`, or giving it `themes[0]` as `fonts` gets) is a one-line `suite.py` change, but `suite.py` is a shared kit file, so it would need a brief of its own and would re-run every registered deck's suite. Not done. The other lessons' `chem.js` files would ignore the argument unless they read it as 6.3's now does.
2. **The beaker fills under 3 : 1** (copper, silver, white solids against their liquids: 1.10 to 2.64 light, 1.21 to 2.14 dark) are carried by their dark outlines, as the shape rule allows; unchanged from step 02. No change proposed.
