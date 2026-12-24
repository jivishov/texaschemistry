# Review 02: deck 2.1 final step (R1, F1 to F4)

Reviewer: orchestrator · Report: `reports/02-final-2-1.md` · Base 488b099 · Verdict: **accepted with fix round 02a** (slide 19's Rutherford atom, which R1 covers, and one flaky bench assertion). The merge waits for review 02a.

## What I checked
- `git status`: every changed path is in brief 02's list (sims.html, facts.js, chem.js, scratch-check.js, the deck, the blueprint, README, `docs/handoff-2-1.md`, `units/2/unit.json`, `unit2/index.html`, `unit2/lesson-2-1.html`, artifacts, report). `parts/shared`, the audits, the registry and every other unit are untouched.
- md5s recomputed: deck 2.1 f59ee1df28b443664b38fed9c736dbfb (319,246 bytes), blueprint 412318dcc753f86a49b3215304947ec9; `md5sum -c artifacts/02/v5-md5.txt`: 14 of 14 OK (the thirteen reference decks unchanged). `grep -c "…"` on the deck: 0.
- `suite-f2.txt`: 23 of 23 in both themes with the matrix; xcheck 137 of 137 (the deck-line failure of steps 01 and 01a is gone); layout 0 intersections in both themes; zoom 634 states per theme, matrix 12 runs per theme, 0 fails.
- `git diff --numstat`: README 22 inserted, 0 removed; the blueprint one line, one number; `unit.json` one line; each Unit 2 page one line, the Slides link only (diffs read in the report and in `artifacts/02/f4-*.diff`).
- Frames opened: `s13f2.jpg`, `s13f2-dark.jpg`, `s13f3.jpg`, `before/s13f2-before.jpg`, `s14f1.jpg`, `s19f1.jpg`, `s20f5.jpg`; sheet `contact-dark-2a.jpg` (slides 16 to 20, dark).
- `docs/handoff-2-1.md` read in full; README diff read in full.

## R1, slide 13: accepted
Three identical atoms, two electrons each (Rutherford's count), out at the dashed edge, clear of every path and head, no disc hidden or overlapped, in both themes. The near hit, near miss, caption and timing are unchanged.
- **Deviation 1 (the straight path through the atoms moved below the centers): accepted.** The near hit and the near miss fill the left and lower part of atom 1, so the old path at 60 px above the centers left room for one electron only. The new path still runs straight through all three atoms, inside their dashed edges, which supports "mostly empty space" on the next frame. It now crosses the near miss's deflected path once (about x 820 on a 1920 frame); separate alphas, accepted.
- **Deviation 2 (270° and 350° instead of Rutherford's 200° and 20°): accepted.** In atom 1 no opposed pair at 0.72 of the radius clears the near hit and the near miss. The cost is that both electrons sit in the upper right of each atom, where slides 14 and 20 place them on a diagonal. This goes to the teacher as a judgment call in the final message.
- **Deviation 3 (moving heads cleared too): accepted.**
- Deviations 4 to 8: accepted.

## F1 to F4: accepted
- F1: blueprint "about 27", xcheck 137 of 137, the other forms' dry runs byte-identical.
- F2: no dark-theme or matrix defect; 14 JPEG sheets, none over 800 KB.
- F3: README insertions only, at points the concurrent 1.1, 3.1 and 7.1 merges can resolve line by line. The handoff is complete and accurate against the deck, the registry and the plan.
- F4: the 2.1 Slides link is on the Unit 2 page and the lesson 2.1 top bar; 2.2 to 2.5 stay disabled; the root index is byte-identical.

## Finding (fix round 02a)
**F02-1. Slide 19's Rutherford atom does not show R1's convention.** The teacher asked to check slides 14, 19 and 20 and leave them unchanged "if they already do"; read with the remark, a slide that does not show the convention is brought to it. Slide 19 (radius 100 px) has its electrons 9 px from the nucleus, the gap the teacher called touching on slide 13, and they reach 3.5 px past the dashed circle. At 100 px no placement can clear the nucleus by slide 13's 16 px and stay inside the edge (it needs a radius of 113 px or more). Fix: draw the five models of slide 19 at slide 14's size, 120 px (the row's radius cap, `sims-models.js` line 55), so Rutherford's atom on 19 matches 14 exactly (gap 23.4 px, inside the edge by 2.1 px). Brief 02a.

## Open questions answered
1. Slide 19: fixed in 02a (F02-1).
2. sealedBox's rest ceiling: widen 420 to 450 ms in `scratch-check.js`, with a comment. The controller rests 300 ms; the measured rest adds detection lag; one animation frame decides 420. The floor stays 250 ms. This is a bench tolerance in a lesson file, not a deck change.
3. The moved path and the 270°/350° electrons: accepted here (deviations 1 and 2); reported to the teacher as judgment calls.
4. The Unit 2 blueprint for 2.2 to 2.5 (one shared section `l25`, no deck lines): correctly recorded in the handoff. Carried as an open item for the 2.2 workshop in the final message; not this workshop's change.
5. README lines 3, 6, 27, 31, 230 and 278: leave them. Insertions only keep the concurrent merges simple; folding them in is a cleanup after 1.1, 3.1 and 7.1 have merged.

## Nits (no action)
- The handoff's known-limitations bullet on slide 19 is removed in 02a.
