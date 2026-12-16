# Brief 02a: Deck 6.3 fix round (dark-theme beaker marks, `chem.js` reads the theme)

Step: 02a · Kind: fix · Lesson: 6.3 · Effort: high · Time box: the five items below only, about 1.5 hours including suite runs; no refactoring, no other change · Implementer: its own cloud session (as steps 01a and 02), one commit pushed at the end

## Goal
`unit6/slides-6-3.html` rebuilt through the kit with review 02's findings fixed:
- F1: in the dark theme every mark inside a beaker's liquid reads 3 : 1 or more against that liquid, and the light theme does not change by a pixel;
- F2: the lesson's `chem.js` runs in the theme `suite.py` passes.

Everything else stays as accepted in review 02 (deck md5 `19097b019e37f1ff68accf1588e10714`): words, frames, stages, scenes, scales, minutes, letters, cues, the blueprint (md5 `5079a9992d036bee097bf0ca6a7e5645`), the README.

## Read first
`workshop/reviews/02-final-6-3.md` (F1, F2, the rulings); your report `workshop/reports/02-final-6-3.md` (open questions 1 and 4, with the measured ratios and the one-line fixes you proposed); `tools/slides-kit/parts/lessons/6-3/sims.html` (`BKCOL` and `beakers()`, around lines 965 to 1000); `tools/slides-kit/parts/lessons/6-3/chem.js` (where it opens the deck); `tools/slides-kit/docs/handoff-6-3.md` (the color-code paragraph's beaker sentence and the two Known limitations items on `chem.js` and the beakers).

## Build
1. **The beaker marks (F1).** In `sims.html` `beakers()`, outline (or fill) every mark drawn inside a liquid with a fixed dark ink in both themes, the light theme's `--ink` `#1b302e`, instead of `g.c('ink')`. The marks: beaker 1's wire and its silver crystals where they are under the liquid's surface; beaker 2's settled solid and its specks; beaker 3's bubbles under the surface and its settled powder. Marks on the panel keep `--ink`: the glass, the bubbles above the surface, the part of the wire above the liquid (each 3 : 1 or more on the panel in both themes). The liquids keep their colors (`BKCOL`).
   - Measure, on the final deck in both themes, every mark inside a liquid against that liquid (outline, and fill where it has one) and every mark on the panel against the panel; the report's open question 1 gives the expected dark values (about 10.5 on the vinegar, 11.3 on the cloudy liquid, 9.3 on the clear solution, 3.6 on the blue). Add the rows to `artifacts/02a/contrast.txt`.
   - Assert it where the lesson's own checks can: in `scratch-check.js` or `chem.js` (after item 2, `chem.js` runs in either theme), every mark inside a liquid at 3 : 1 or more against it, from `meta()` or the drawn pixels, on the beaker frames of slides 3 and 6. Run the check on the step 02 deck in the dark theme: it must FAIL there. If no lesson check can read the colors, say why and keep the measurement.
   - Light theme pixel identity: screenshot every frame of slides 3 and 6 in the light theme (1920 × 1080, at rest, reduced motion) on the step 02 deck and on the new one; every pair must be identical. Give the count.
2. **`chem.js` reads the theme (F2).** Open the deck in the theme `suite.py` passes (`process.argv[2]`, as the shared audits do), with no other change. `suite.py 6 3 --theme dark --only chem` must report the dark theme and PASS; the light run must give the same lines as step 02 (299).
3. **Handoff** (`tools/slides-kit/docs/handoff-6-3.md`): rewrite to the new state, with the new ratios: the color-code paragraph's beaker sentence, and the two Known limitations items on `chem.js` and the beakers (the beaker item leaves Known limitations; the `chem.js` item becomes one line in the `chem.js` description, or leaves). No reference to `workshop/artifacts/02/tools/`. Every other line as it is.
4. **Build and suites.**
   - `python3 tools/slides-kit/build.py 6 3`: give the md5, size, and the text diff of every frame against the step 02 deck with your `framedump.js` (it must be empty).
   - Bench (`sims.html` changed): `scratch-check.js` (step 02: 769 PASS) and `suite.py 6 3 --deck <scratch build> --only walk,back,fonts,render3d,layout,zoom --theme light`; every assertion PASS, overlap 0.
   - `suite.py 6 3 --theme both --out <scratch>` (matrix off: the change is a color, and the matrix ran once in step 02); every audit PASS in both themes, xcheck 111 of 111, overlap 0. Then `suite.py 6 3 --theme dark --only chem`: PASS (item 2).
   - `build.py --all`: the nine other decks keep their md5s (brief 02's table).
5. **Report** `workshop/reports/02a-deck-6-3-fix.md` (from `workshop/templates/report.md`): per item what changed, the ratios before and after (both themes), the new check and its negative test, the pixel-identity count, the suite table with verdict lines, the deck's md5, size and line count, the nine other md5s, `git status --short` before the commit, deviations, open questions.

## Verify and artifacts
Under `workshop/artifacts/02a/`: the suite summary and every audit's log and JSON; the bench logs; `contrast.txt`; the new check's negative-test log; full frames as JPEG (at most 400 KB each) of slides 3 frames 1, 3 and 5 and slide 6 frames 5 and 8 in the dark theme, and the same in the light theme; new contact sheets in both themes (JPEG halves, each at most 800 KB). No PNG, no per-press folders.

## Constraints
- Files allowed to change: `tools/slides-kit/parts/lessons/6-3/sims.html`, `chem.js`, and `scratch-check.js` only if item 1's check goes there; `unit6/slides-6-3.html` (by `build.py` only); `tools/slides-kit/docs/handoff-6-3.md`; `workshop/reports/02a-deck-6-3-fix.md`; `workshop/artifacts/02a/**`; at the end `workshop/status.md` and `workshop/log.md`. No shared part, audit, `build.py`, `suite.py`, registry, blueprint, README, index, reading or other deck. Do not loosen a gate.
- This step runs in its own session (the teacher's choice), so it ends as `workshop/IMPLEMENTER.md` step 4 says. First `git pull --ff-only` and check `workshop/status.md` says `turn: implementer`, `step: 02a`. At the end: flip `workshop/status.md` to `turn: orchestrator`, `step: 02a`, `waiting_for: review 02a`; append one line to `workshop/log.md`; make one commit `[implementer] 02a: …` and push it to `claude/blissful-feynman-5frtxo` (no pull request, no comment, no other branch, no force-push). If a stop hook or time forces an early stop, push a `[implementer] 02a WIP: …` snapshot with `artifacts/02a/progress.md` current and `status.md` left at `turn: implementer`. Do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `FINAL.md`. Never open anything in `unit6/old-slides/` other than its README.
- `<scratch>` is a folder in your session's scratchpad, outside the repo; keep `workshop/artifacts/02a/progress.md` current at each item.
- If an item cannot be built as written, build the nearest form that keeps RULES and list it under deviations with the frame and the measure.

Then flip the status, commit, push and stop.
