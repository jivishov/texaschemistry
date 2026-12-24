# Review 02: deck 2.2 final step

Orchestrator, 2026-12-24. Report `reports/02-final-2-2.md`; commit 31c77ed. Deck `unit2/slides-2-2.html` md5 aecc460e5d5383ed31a5e8ee85fe8108 (292,721 bytes, 22 slides, 140 frames). Verdict: **accepted**; merge next, as the managing session released it at 17:28 UTC.

## Checked
- **R1** (the teacher's remark). The cause: the kit's walk shoots each frame a fixed 1100 ms after the press, and all nine plays (1.6 to 2.4 s) were longer, so every play frame on the sheets was mid-play, not only slide 12 frame 7. The rest states were right. The fix stays inside the lesson: one constant, every play at 1000 ms. `chem.js` check 16 samples every stage change at 1100 ms and fails while a play runs. It fails on step 01's deck on exactly the eight play frames and passes on the final one. `artifacts/02/frames/s12f7-*-at-rest.jpg` show 12 protons, 11 electrons, "12 protons: a different element, not a sodium ion", the "magnesium" chip, charge +1 and the needle at +1. The dark sheet now shows slide 8's `addp` at rest (nitrogen, 7 protons). No symbol chip on the proton stage: a bare "Mg" reads as a neutral atom, and "Mg⁺" pulls away from "a different element".
- **T1** applied: "An atom becomes an ion when it loses or gains electrons. Its protons never change." (FK 4.8). **T2** not applied: the new sentence grades 9.2; the card keeps "Their nuclei are not stable and give off radiation." (7.4). Accepted.
- **F1**: `git diff unit2/blueprint.html`, one line, "Deck: 23 slides" to "Deck: 22 slides"; md5 58756f0c96519266b38db0afc0e76bdd. xcheck 92 of 92; 2.1 137 of 137 with `xcheck.json` byte-identical to the reference; the 2.3 to 2.5 dry runs find every item.
- **F2**: `suite.py 2 2 --theme both --matrix` 23 of 23 (walk, back, zoom, layout, sheets in both themes; 12 matrix runs per theme, 0 fails). Sheets read: `sheets/contact-dark-1.jpg` frame by frame, no defect. Dark contrast: lowest text 4.92, `--neu` 6.51, "+" 7.31, "−" 8.08, iodine 7.82. `build.py --all`: the 20 other decks match `md5-merged.txt`. Ellipsis 0. Sheets at most 744 KB.
- **F3**: README 11 inserted lines, no character removed (word diff). `docs/handoff-2-2.md` new.
- **F4**: `unit.json` one key; `build.sh 2` gates pass; `unit2/index.html` and `unit2/lesson-2-2.html` one line each, only the 2.2 Slides link (`href="slides-2-2.html"`); hub page unchanged; Playwright screenshots in `artifacts/02/frames/`.
- `git status --short` before the commit: only the allowed paths.

## Judgment calls for the teacher (in the final message)
1. Every play is 1 s (was 1.6 to 2.4 s). Chadwick's knock reads well at 1 s. In the fire play each event shows for only 0.15 to 0.3 s, but the rest picture labels every part. If it is too fast on the projector, split `fire` into two pressed stages (a small fix round).
2. Slide 20's starter still reads "…, but never when ____." with the bank chip "its protons change"; the two-sentence sample no longer mirrors it word for word.

## Open, for the managing session (kit-wide; no shared change made)
- The walk's fixed 1100 ms wait captures any longer play mid-play, in every deck. A kit fix would make the walk wait for the sim to be idle (an audit change, so it needs the managing session's word).
- The shared re-flow zoom checks child elements but not bare text (review 01).
