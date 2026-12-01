# Brief 02: final step for deck 5.4 (blueprint numbers, both themes, zoom matrix, README, handoff)

Step: 02 (last) · Lesson: 5.4 · Effort: high · Time box: 3 hours including suite runs · Implementer: the in-session agent of steps 01 and 01a (context kept)

## Goal
Finish deck 5.4 as accepted after fix round 01a (plan revision 3): the blueprint's 5.4 numbers, a clean suite in both themes with the full zoom matrix once, the kit README and the 5.4 handoff. The deck's content changes only by item 0's two small text fixes; beyond them, change a part only if a dark-theme or matrix audit fails, and say so.

## Read first
`workshop/plan/5-4.md` (revision 3: section 5 "Blueprint alignment", sections 3, 9, 10, 11), reviews 01 and 01a, `tools/slides-kit/README.md`, `tools/slides-kit/docs/handoff-5-1.md` (the model for the 5.4 handoff), `unit5/blueprint.html` section `l54` and section `matrix`.

## Do
0. **Two small text fixes from review 01a** (lesson parts only, then `build.py 5 4`; update `chem.js` and `scratch-check.js` to match):
   - G1: slide 13 `ore`: drop the in-animation caption ("Real ore has rock in it too: less iron than the pure mineral."); keep the ore rock, its "illustration" badge and the caption line below the animation ("Real ore has rock in it too. It holds less iron than the pure mineral.").
   - G2: slide 25 evidence starter: "So 1 kg gives ____ and ____ of iron." → "So 1 kg holds ____ and ____ of iron."
1. **Blueprint, numbers only** (`unit5/blueprint.html`; touch nothing outside these four places and nothing in `l52`, which the parallel 5.2 workshop owns):
   - section `l54`, objectives table, Slides cells: 5.4.1 "6 to 8"; 5.4.2 "9 to 13"; 5.4.3 "16 to 19".
   - section `l54`, card "Slides and missions (`percent`)": the first list item becomes "Deck: 27 slides, with the Honors hydrate at 16. Checkpoints 21 to 24, predictions revisited 25, CER exit ticket 25, self-rating 26." (the mission items and the item-bank line stay).
   - section `matrix`, row C.8(C): "Deck 5.4, slides 6 to 13, 16 to 19" (the other cells stay).
   - `git diff --stat unit5/blueprint.html` must show 4 changed lines; give the new md5.
2. **xcheck**: `suite.py 5 4 --only xcheck`: 66 of 66 (or the new total) PASS.
3. **Dark theme**: `suite.py 5 4 --theme dark` first; fix only what fails (lesson parts only: `css-54`, `sims-54`). Check by eye on the dark sheets: the particle violet `#cc99ff` rule (copied from `css-51`), the element colors on the dark animation panel (Na, Mg, Ca, Fe, Cu, Cl and the CPK atoms), the label ink on each element segment, the "lab compound" chip, the crucible drawings. Record dark ratios in `artifacts/02/contrast-dark.txt` (same rows as `artifacts/01/contrast.txt`).
4. **Final suite**: `suite.py 5 4 --theme both --matrix --out <scratch>`: every audit PASS in both themes, the zoom matrix 12 of 12 viewport and scale combinations per theme with 0 fails, layout overlap 0 in both themes. No shared part changed, so the reference decks need only `build.py --all` byte-identity (4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98).
5. **README** (`tools/slides-kit/README.md`): add 5.4 where 5.1 is listed (the opening deck list, the docs table row `docs/handoff-5-4.md`, the Build markers paragraph "Lesson 5.4 (built, `unit5/slides-5-4.html`): `01-head-54`, `02-runtime`, `02b-shared`, `sims-54`, `slides-54`, and the CSS marker `css-54`", the build and suite command examples where 5.1 has one). Keep every 4.1, 4.2, 5.1 line; no other edits. Mention open question 3 of report 01 (extras on a scratch deck needs a bench configuration) under the kit's known limitations only if the README has such a list.
6. **Handoff** `tools/slides-kit/docs/handoff-5-4.md`, in the structure and length of `handoff-5-1.md`: deck facts (27 slides, frames, 12 checks on slides 6 to 13 and 16 to 19, periods 1 to 14 at 45.75 min and 15 to 27 at 42.5 min, build and suite commands, markers); timers (slides 3, 14, 15, 20, 22 to 24, 25); the seven animations with their stages and slides; live stages and reduced motion; the Unit 5 color code with 5.4's additions in light and dark (percent by mass `--warm`, percent of atoms `--e`, the "1 mol" chip `--accent`, the element colors, the "lab compound" chip `--muted`, the 60.30% line `--ink`); slide 13's science notes in one paragraph (pure minerals, "holds", FeO a lab compound, real ore); known limitations (report 01 open questions 2, 3, 4 and 7, as accepted in review 01); the blueprint form for 5.4 (the four places of item 1).
7. **Registry**: `built` true (already); no other change unless a test needs one (say why).
8. **Artifacts** `workshop/artifacts/02/`: final contact and zoom sheets in both themes (`sheets/`), the matrix summary, every audit's log, `suite-run.txt`, `contrast-dark.txt`, `blueprint-diff.txt` (the `git diff` of the blueprint). JPEG only, each 800 KB or less, no PNG, no per-press folders.

## Verify (in the report, with the verdict lines)
- Suite both themes with `--matrix`: the `==` summary line and each audit's line; zoom matrix per theme.
- md5 and size of `unit5/slides-5-4.html` (after item 0, and after item 3 if it changed a part; say which) and of `unit5/blueprint.html`; full 1920 × 1080 frames of slide 13 `ore` and slide 25's evidence frame under `artifacts/02/frames/`.
- `build.py --all` reference md5s.
- `grep -c "…" unit5/slides-5-4.html` = 0.
- `git status --short`: only `unit5/blueprint.html`, `tools/slides-kit/README.md`, `tools/slides-kit/docs/handoff-5-4.md`, `workshop/artifacts/02/`, `workshop/reports/02-final-5-4.md`, the deck, and lesson-part files under `parts/lessons/5-4/` (item 0, and item 3 if needed).

## Constraints
No git state changes. Never read the rejected decks (anything under `unit5/old-slides/` except its README). No shared-part, audit, `build.py` or `suite.py` change; if one seems needed, stop and report instead. Blueprint: numbers only, four places, nothing in `l52`.

## Report
`workshop/reports/02-final-5-4.md`: done, verification, repo state, deviations, open questions. Then stop and report; the orchestrator reviews, writes `workshop/FINAL.md` and commits.
