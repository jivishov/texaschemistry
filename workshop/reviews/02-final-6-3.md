# Review 02: The 6.3 final step

Step: 02 · Reviewed: 2026-12-15 · Implementer delivery: commits 2170665, 8418716, be859c3 (WIP snapshots at stop-hook requests) and 9db7f31 (final), its own cloud session, extra-high effort, resumed once after the account's usage limit · Verdict: **fix round 02a** (one drawing finding in the dark theme, one audit-coverage fix); everything else accepted

## Verified here (not from the report)
- Tree: `git diff --name-status 64dcd13 HEAD` outside `workshop/artifacts/02/` is exactly the brief's list: `tools/slides-kit/README.md`, `tools/slides-kit/docs/handoff-6-3.md` (new), `tools/slides-kit/parts/lessons/6-3/chem.js`, `tools/slides-kit/parts/lessons/6-3/sims.html`, `unit6/blueprint.html`, `unit6/slides-6-3.html`, `workshop/log.md`, `workshop/reports/02-final-6-3.md` (new), `workshop/status.md`. No registry, shared part, audit, `build.py`, `suite.py`, `unit6/index.html`, reading or other deck. `git status --short` clean after the pull. Artifacts 13 MB, no PNG.
- md5s: all ten decks rebuilt here with `build.py <U> <L> --out`: the nine reference decks as at setup (4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d3ae7f9e); 6.3 19097b019e37f1ff68accf1588e10714, the deck as committed. The deck's diff against 01a is the two `sims-63` lines of item 1.
- Blueprint: md5 5079a9992d036bee097bf0ca6a7e5645, the scratch copy prepared here before brief 02; `git diff --numstat` 7 7; no CR.
- `grep -c "…"` on the deck: 0. The mole and mass search: no hit.
- Item 1 frames (`light-s15-f5/f6`, `light-s17-f4/f5`): the tally stands at the same height on both frames of each pair; only the equation leaves. The new `chem.js` line gives equal boxes (s15 [959.3, 295.1, 1405.7, 419.1], s17 [957, 223.1, 1408, 347.1]).
- README diff read line by line: the nine additions and three changes the report lists, nothing else.
- Sheets opened: the dark contact-sheet halves and the item 1 and dark frames, among them `dark-s03-f3` and `dark-s06-f5` (open question 1). The dark sheets match the light ones press for press.
- Re-run here (light, on the committed deck and blueprint): `suite.py 6 3 --theme light --only walk,xcheck,chem,timing,layout`: 5 of 5 PASS in 369 s; walk 186 states (max empty 32%, s12 f4); chem 299 checks, among them the tally line with the boxes above; timing 45 and 46 min; layout 4821 boxes, overlap 0 on 0 frames, clipped 0; **xcheck 111 of 111** on the committed blueprint.
- Earlier, before brief 02: the full dark suite on the 01a deck, 16 of 17 (xcheck needs the light walk); xcheck 111 of 111 on the scratch blueprint.

## What is good
Item 1 as asked, with a check that fails on the 01a build (the tally rose 160 and 88 px at 1600 px wide) and a frame-text dump showing no word moved. The blueprint is the seven planned lines, byte for byte. The final suite ran both themes with the matrix (23 of 23, xcheck 111 of 111, 12 viewport and scale combinations per theme with 0 fails, overlap 0). The contrast table covers every pair the brief named, and the by-eye pass found a real defect that no audit measures. The handoff follows 6.2's structure and adds the sub/sup rule and the tally rule for 6.4 to 6.6.

## Findings
F1 (drawing, dark theme). **The beaker marks inside light liquids nearly vanish in the dark theme** (slides 3 and 6; report open question 1). The liquids keep their real colors in both themes, and `beakers()` outlines the marks inside them with `g.c('ink')`, which is light in the dark theme: beaker 2's settled solid and specks 1.07 (outline) and 1.24 (fill) against the cloudy liquid, beaker 3's bubbles and powder 1.15 and 1.33 against the vinegar, beaker 1's wire rim over the clear solution 1.29. These marks are the observations the slides ask for ("a cloudy white solid forms", "It fizzes"); on `dark-s03-f3` the label "a cloudy white solid forms" points at a solid that is hard to see. The light theme reads 4.80 to 12.53. Brief 02's own rule for shapes (3 : 1 against their background, or an outline that does) is broken in the dark theme; the fix leaves the light theme pixel-identical.

F2 (audit coverage). **`chem.js` always opens the light theme** (open question 4), so `--theme dark` and `--theme both` check the chemistry, the sub/sup spacing and the tally's place in light only; step 02 needed a wrapper in the artifacts, which are removed at the merge. The lesson's own `chem.js` should read the theme `suite.py` passes, as the shared audits do.

## Deviations of the report, ruled
1. The dark-only and final runs overlapped in time: accepted (same deck, independent verdicts).
2. The beaker finding reported, not fixed: right under brief 02's limits; F1.
3. Scratch tools committed under `artifacts/02/tools/`: accepted; they go with the artifacts at the merge.
4. More than one commit (three WIP snapshots, then the final one): accepted; the brief allowed it.
5. `chem.js` run dark by a wrapper: accepted as this step's evidence; F2 makes it unnecessary.
6. Extra dark frames: accepted.

## Open questions of the report, ruled
1. F1: fix round 02a.
2. The Predict-now picked style dims the other options to 0.4 (2.28 light, 3.42 dark): accepted, as in 6.1 and 6.2. The dimmed options are the ones not chosen, shown only after the pick; the picked option reads 8.04 and 8.91. No change.
3. Dark-theme CPK edges of C, Br, K and N: 6.1's and 6.2's named limitations, unchanged; Cu and Mg pass. No change.
4. F2: fix round 02a.

## Judgment calls for the teacher
1 to 5 as in reviews 01 and 01a.
6. Fix round 02a outlines the marks inside a liquid with a fixed dark ink in both themes (the light theme's `--ink`), so the light theme does not change by a pixel and the dark theme reads 3 : 1 or more against every liquid.

Next: brief 02a (high effort, time-boxed), released on the teacher's confirmation; then review 02a, `workshop/FINAL.md`, and the deck to the teacher.
