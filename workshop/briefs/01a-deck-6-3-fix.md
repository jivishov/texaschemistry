# Brief 01a: Deck 6.3 fix round (slide 19 line spacing, one equation on slides 15 and 17, slide 9 notes)

Step: 01a · Kind: fix · Lesson: 6.3 · Effort: high · Time box: the five items below only, about one hour; no refactoring, no other change

## Goal
`unit6/slides-6-3.html` rebuilt through the kit with review 01's findings F1 to F3 fixed: no sub- or superscript on slide 19 touches a glyph of the line above or below; the numbers frames of slides 15 and 17 show their equation once; slide 9's notes write the reading's equation. The light suite passes every audit except the same 16 xcheck lines as step 01 (the blueprint's old 6.3 numbers, step 02). Everything else stays as built in step 01: stages, scenes, scales, wording, minutes, frames, letters, cues.

## Read first
`workshop/reviews/01-deck-6-3.md` (findings F1 to F3, the rulings on your open questions); your report `workshop/reports/01-deck-6-3.md`; your parts in `tools/slides-kit/parts/lessons/6-3/` (`css.css` line 148, `#s19 .tbl.ydstack td{...line-height:1.02}`; the band room in `sims.html`, around line 195).

## Build
1. **Slide 19, the you-do rows (F1).** Give the question line (`.yq`) and the answer line (`.ya`) of every you-do row a line-height of at least 1.15, and the answer at least 6 px of space below its question. Measured on full frames at rest, these must end clear: row 1 frames 8 to 10 (H⁺'s "+" and the "?" above it), row 2 frames 6 to 10 (AgNO₃'s "3" and the "K" below it; KNO₃'s "3" and "the" below it). If the column no longer fits, the levers are, in this order: the table's gaps and paddings; the "You do: three tasks." line with its timer (already gone from frame 8 on); then the silver nitrate badge's place (it may stand as one band under the three rows, still shown from the frame the table appears). No font under 34 px, no wording change, the 35-word budget kept.
2. **A deck check for F1 (in `chem.js`).** On every frame, every visible block whose text wraps to two or more lines and holds a `sub` or `sup` has a computed line-height of at least 1.1 × its font size; and for every `sup` on the first line of a block, the gap from the sup's top to the bottom of the line box above (in the neighbouring block) is at least 2 px. Show it failing on the step 01 build (slide 19 rows 1 and 2), then passing. If another block fails it, fix that block the same way and list it.
3. **Slides 15 frame 6 and 17 frame 5 (F2).** In the scene's band room the scene draws the tally alone, with its label "Atoms (left | right)", not the equation; the `oxNum` picture beside it keeps the equation with its numbers. The caption line under the panel stays. Update `chem.js`'s exception for these two frames (the host draws the tally only), and `meta()` if it lists the equation there. If the change touches `sims.html`, re-run `scratch-check.js` and the bench suite (`--only walk,back,fonts,render3d,layout,zoom`, light) on the scratch deck; every assertion PASS, overlap 0.
4. **Slide 9's notes (F3).** Replace "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂" with "NaHCO₃ + CH₃COOH → NaCH₃COO + H₂O + CO₂", the reading's order and formula.
5. **Build and suite.** `python3 tools/slides-kit/build.py 6 3`; `python3 tools/slides-kit/suite.py 6 3 --theme light --out <scratch>/kit-out-63a` (matrix off). Every audit PASS except xcheck's 16 old-blueprint lines (the same 16 as step 01, no more). `python3 tools/slides-kit/build.py --all`: the nine other decks keep their md5s (table in brief 01).

## Verify and artifacts
Under `workshop/artifacts/01a/`: the suite summary and every audit's log and JSON; the `chem.js` output with the new check and its negative test; full frames as JPEG (at most 400 KB each) of s19 f6, f8 and f10, s15 f6 and s17 f5, plus a 2× crop of slide 19's rows 1 and 2 on frame 10; new contact sheets (light, JPEG halves, each at most 800 KB) and zoom sheets. No PNGs, no per-press folders.

## Constraints
- Files allowed to change: `tools/slides-kit/parts/lessons/6-3/**`, `unit6/slides-6-3.html` (by `build.py` only), `workshop/reports/01a-deck-6-3-fix.md`, `workshop/artifacts/01a/**`, and at the end `workshop/status.md` and `workshop/log.md` as below. No shared part, audit, `build.py`, `suite.py`, registry (unless a "slide N" changes, which it should not), blueprint, index, reading, other deck or other lesson's parts. Do not loosen a gate.
- This step runs in its own session (the teacher's choice), so it ends as `workshop/IMPLEMENTER.md` step 4 says: flip `workshop/status.md` to `turn: orchestrator`, `step: 01a`, `waiting_for: review 01a`; append one line to `workshop/log.md`; make one commit `[implementer] 01a: …` and push it to `claude/blissful-feynman-5frtxo` (no pull request, no comment, no other branch, no force-push). Do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`. Never open `unit6/old-slides/slides-6-3.html` or any other file in `unit6/old-slides/`.
- `<scratch>` is a folder in your session's scratchpad, outside the repo; keep `<scratch>/progress.md` current at each item.
- If an item cannot be built as written, build the nearest form that keeps RULES and list it under deviations with the frame and the measure.

## Report
`workshop/templates/report.md` → `workshop/reports/01a-deck-6-3-fix.md`: per item what changed, the measured clearances on slide 19 before and after, the new check and its negative test, the suite table with verdict lines, the deck's md5, size and line count, the nine other md5s, `git status --short` before the commit, the commit hash, deviations, open questions. Then commit, push and stop.
