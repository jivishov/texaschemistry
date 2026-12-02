# FINAL: Unit 5, Lesson 5.4 deck (Percent composition)

Workshop on branch `claude/vigilant-goldberg-8ysgg5` over `main` (a2a7414), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. Pull request: https://github.com/jivishov/texaschemistry/pull/4 (draft, to `main`). Turn: **teacher**.

## What is on the branch
- `unit5/slides-5-4.html`: 27 slides, 183 frames, 12 graded checks (slides 6 to 13 and 16 to 19), 3 Predict-now questions, period 1 slides 1 to 14 (45.75 min), period 2 slides 15 to 27 (42.5 min). Built by `python3 tools/slides-kit/build.py 5 4`, never hand-edited. **md5 `adb1eab7fade3e6f2f0b30fe42d89e43` (272,338 bytes, 2,554 lines)**, reproduced by the orchestrator's own rebuild.
- `tools/slides-kit/parts/lessons/5-4/`: seven animations (71 stages) in `sims.html`, the deck generator `gen_slides.py`, `budget.json`, `chem.js` (192 checks), `zoomchecks.js`, `css.css` (`css-54`, with the dark-theme particle violet copied from `css-51`), the bench `gen_scratch.py` and `scratch-check.js` (389 assertions).
- `unit5/blueprint.html`: the 5.4 numbers only (deck line, three Slides cells, the C.8(C) matrix cell; 5 lines, nothing in `l52`). md5 `aac7d72ce0b18346d9c154b2b5834a75`.
- `unit5/old-slides/slides-5-4.html`: the rejected deck, byte for byte (`7e89c6bbf7f0841adcb502fb86402164`), named on the last line of `unit5/old-slides/README.md`; never read.
- `tools/slides-kit/registry.json`: the 5.4 entry (built). README: 5.4 wherever 5.1 is listed. `docs/handoff-5-4.md`: timers, animations and stages, the color code with 5.4's additions, slide 13's science, limitations, blueprint form.
- Reference decks unchanged throughout: `unit4/slides-4-1.html` `ebd342f1ee0e11c47157141cf3b2a59b`, `unit4/slides-4-2.html` `c3fa219a806963f9a66c3baf643153f4`, `unit5/slides-5-1.html` `f5bdd830591d8d23583af5409ad4dc98`. No shared part, audit, `build.py` or `suite.py` changed.
- Workshop record: `ASSIGNMENT.md`, `lessons/5-4.md`, `plan/5-4.md` (revision 3), briefs 01, 01a, 02 with their reports and reviews, `log.md`. The step artifacts (`artifacts/01`, `/01a`, `/02`, with the final sheets in both themes in `artifacts/02/sheets/`) were removed before the merge and stay in the branch history at 01fc27e.

## Suite summary (final deck `adb1eab7…`, both themes, zoom matrix on)
`suite.py 5 4 --theme both --matrix`: **23 of 23 PASS** (walk 183 states per theme; back 183 forward and 183 back; fonts in both themes (dark in the dark-first run); keys 48; readability; print 27 slides, 13 pages; render3d; extras; chem 192; timing 45.75 and 42.5 min; supgap 30; zoom 1,021 zoomed states per theme, min fill 64%; **zoom matrix 12 of 12 viewport and scale combinations per theme, 4,500 states each, 0 fails**; click 12 checks, 3 Predict-now, 59 assertions; layout 0 intersections in both themes with no baseline, 4,960 boxes, 15 of 15 canvases instrumented; xcheck 70 of 70; contact and zoom sheets in both themes). The dark theme passed 17 of 17 before any change, so no part changed for it. Bench: scratch-check 389 of 389. The orchestrator rebuilt the deck (same md5), re-ran walk and xcheck on the new blueprint, and read the slide 13 and 25 frames and the dark sheets.

## Judgment calls for the teacher (all made; say the word to change any)
1. **Slide 13, made scientifically valid on your request** (plan revision 3).
   - Every per-tonne line says "pure mineral" and "holds" ("Per tonne of pure mineral: 699.4 kg of iron against 723.6 kg.").
   - Iron(II) oxide is a black powder in a lab dish with the chip "lab compound", never an ore. Wüstite and Fe₁₋ₓO appear in the notes only.
   - The real-ore stage says "Real ore has rock in it too. It holds less iron than the pure mineral."
   - The rule card is limited to pure compounds.
   - The check targets "3 Fe atoms against 2 means 1.5 times the iron" (answer: about 3% more).
   - Say "two ores only" to drop FeO from the slide.
2. **27 slides, not the blueprint's 21.** Three objectives in RULES 6's shape give 27. Period 1 ends after 5.4.2 on the one-picture summary; period 2 is the laboratory objective, the mixed practice and the routines. The blueprint's numbers now point at this deck.
3. **The Honors hydrate** (CuSO₄·5H₂O, 36.08% water) lives in slide 16's notes, never on screen, and the blueprint says "with the Honors hydrate at 16". Say "an Honors slide" to put it on screen.
4. **Values the reading does not print** are computed from its data and asserted by `chem.js`:
   - 357.4 g, the wrong division on slide 11;
   - 777.3 kg, FeO per tonne;
   - 723.6 g and 699.4 g per kilogram, the exit ticket;
   - 36.35% and 63.64%, checkpoint 1;
   - "nearly 16 times";
   - the crucible model's runs.
5. **Check wording cut to the 35-word gate** on slides 8, 10, 13, 18 and 19 (review 01, deviation 1). Every stem asks the same question, and every wrong option keeps its misconception.
6. **Atom trays draw every atom the same size**, captioned "atoms, counted (not to scale)": the tray is a count, and mass is shown only by the chips and bars. The ball-and-stick H₂O and NH₃ keep 5.1's sizes.
7. **Dark-theme particle violet** is set in the lesson's own `css-54`, as 5.1 does. A kit round can move it to the shared head and re-audit every deck.

## Left for later (not in this branch)
- Main moved while this workshop ran: decks 5.2 and 5.3 were merged (pull requests 3 and 5, main at 4f0b868). This branch merged main and reconciled the shared files: the registry (each entry equal to its source), the kit README, `unit5/old-slides/README.md`, and the blueprint's matrix rows. All six registered decks rebuild byte-identical, and xcheck passes for 5.1 to 5.4 on the merged blueprint.
- Kit-round items. None of them blocks this deck.
  - The extras audit on a scratch bench needs its own bench configuration.
  - The overlap instrumentation does not record canvas strokes.
  - Slide 14's summary table zooms by column, not by row; this is a runtime limit.
  - The shared CPK carbon `#50565c` reads 2.24:1 on the dark animation panel. It is mitigated by an outline and its symbol.
  - Iron brown and oxygen red are distinguished by hue and labels, not by luminance (1.01:1).
- 5.1's open kit items stand: the ✓ badge pseudo-element above row options, and the stage time of a live first stage.

## Merge instruction
1. The teacher says **"merge"**, or asks for changes first. A change reopens a fix brief.
2. On "merge", the implementer makes one last commit on `claude/vigilant-goldberg-8ysgg5` that removes `workshop/artifacts/`. There are no brief images, and nothing else changes. The orchestrator pushes it.
3. The teacher merges pull request 4 into `main`, or says "commit and push" and merges later. Nobody but the teacher merges or pushes to `main`.

**Done 2026-12-02.** The teacher said "check for conflicts and merge 5.4 into main if safe". Main was merged into this branch and reconciled (above), `workshop/artifacts/` was removed, the 5.4 Slides link on the Unit 5 page was switched on, and pull request 4 was merged on the teacher's word.
