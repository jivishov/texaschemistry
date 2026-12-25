turn: teacher
step: done (merged into main)
waiting_for: nothing; the workshop is finished
resume: read workshop/ASSIGNMENT.md, then this file and workshop/FINAL.md. Nothing is pending.

## MERGED

Deck 3.2 is merged into main on 2026-12-25 as merge commit **18418eb** (`--no-ff`, of branch commit 93dae2a), on top of main 1914f85, and pushed.
- **Deck:** `unit3/slides-3-2.html`, md5 2660c64ddefbbe54c6524b6397f1781d, 301,509 bytes, 25 slides, 169 frames: the deck you accepted at the gate, unchanged.
- **Final suite:** `suite.py 3 2 --theme both --matrix --strict-gaps --small-screens-warn`: 23 of 23 pass. Matrix: 12 cells per theme, 0 fails and 0 gap warnings in all 24; small screen, waived by the teacher's rule: none. xcheck 102 of 102 on the repo blueprint.
- **Before the merge:** main had not moved past 1914f85 (merged into the branch at 199af1b); `build.py --all` on the final branch commit: all 32 registered decks byte-identical; the merge's tree equals the branch's.
- **Changed after the gate** (step 02, no deck change): the blueprint's nine 3.2 numbers; the Slides links (Unit 3 page tile, lesson top bar) and `"3.2": "slides-3-2.html"` in `mockups/ui2/units/3/unit.json`; `tools/slides-kit/docs/handoff-3-2.md`; the kit README lines; FINAL.md; `workshop/artifacts/` removed (kept in history at ebb50a1).
- **One new open item for you:** 17.9's answer line "C. In period 3, ionization energy rises left to right: 1251, 1012, 496 kJ/mol." lists the values in ranking order (Cl, P, Na) after "left to right". Values correct; left as is because your reply allowed no deck change. Candidate wording in FINAL.md.

## GATE MESSAGE

To the teacher (via the managing session), 2026-12-25. Deck 3.2 is built and accepted by my review. The final step (02) waits for your word.

- **Branch:** `claude/workshop-unit3-3-2` (base main 745ebed). Nothing merged; main untouched.
- **Commit:** deck at d6574d5 (fix round 01a), on top of review 01 (7526c7a) and the build (9a258fd). This message is in the commit after d6574d5.
- **Deck:** `unit3/slides-3-2.html`, md5 2660c64ddefbbe54c6524b6397f1781d, 301,509 bytes, 25 slides, 169 frames. Period 1: slides 1 to 12, 42.0 min (radius). Period 2: slides 13 to 25, 46.25 min (ionization energy, ranking, three checkpoints, exit ticket, self-rating).
- **The rejected deck** was moved unread to `unit3/old-slides/slides-3-2.html` (md5 9e32de26) and never opened.
- **Suites** (light, matrix off, `--strict-gaps --small-screens-warn`): 16 of 17.
  - The one fail is xcheck, 102 of 111. All nine failing lines are the repo blueprint's old 3.2 lines, which step 02 replaces. On a scratch blueprint with the new lines it passes 102 of 102.
  - Readability passes; the cover now reads at grade 6.7.
  - chem.js passes 183 assertions in light and in dark.
  - zoom: 692 states, minimum fill 61%. layout: 0 intersections. walk: all 169 states at rest.
  - I rebuilt everything myself: `build.py --all` gives the 29 other registered decks byte-identical, and 3.2 rebuilds to the same md5.
- **Sheets to look at:**
  - every frame of the walk: `workshop/artifacts/01/deck/contact-light-1-part0.jpg`, `contact-light-1-part1.jpg`, `contact-light-2-part0.jpg`, `contact-light-2-part1.jpg` (built before 01a; 01a changed only the cover and slide 17's check);
  - one zoomed state per unit type: `workshop/artifacts/01/deck/zoomsheet-light-1-part0.jpg`, `zoomsheet-light-1-part1.jpg`;
  - by hand at 1366 and 1920: `workshop/artifacts/01/deck/byhand-1366.jpg`, `byhand-1920.jpg`;
  - the six animations: `workshop/artifacts/01/bench/bench-contact-light.jpg` and the stills beside it;
  - fix round 01a: `workshop/artifacts/01a/1920-light-1-0.jpg`, `1920-dark-1-0.jpg`, `1920-light-1-0-zoom-prompt.jpg`, `1920-light-17-8.jpg`, `1920-light-17-8-zoom-check.jpg`;
  - the run sheet: `workshop/artifacts/01/deck/runsheet.pdf`; the contrast table: `workshop/artifacts/01/deck/contrast-table.md`.
- **Judgment calls for you** (the full list is `workshop/plan/3-2.md` section 6, calls 1 to 36):
  1. 25 slides over two periods, split after objective 3.2.2: radius first, then ionization energy.
  2. The hook is two pom-poms on a ruler. A pom-pom has no hard edge, so you measure center to center and take half: an everyday model of the covalent radius.
  3. New colors. Radius is `--rad` (blue-teal) and ionization energy is `--ien` (magenta), each with a one-hue table ramp. Cell ink is black or white, whichever reads better.
     - `--rad` sits close to the unit's `--accent`, so the highlight ring gets a 3 px halo in the card color.
     - Against the darkest fill, the ring alone is only 1.2 to 2.0:1. With the halo it touches only the card color, at least 7.85:1. I checked it at full size in both themes.
  4. Gaps stay gaps. The radius graph breaks where the data set has no value (noble gases, transition metals), and nothing is interpolated.
  5. Ten checks: six from the slides and four from the reading. Predict now asks ag3 to ag5; the launch figure already answers ag1 and ag2.
  6. The ionization energy table appears only on slide 17, after the term is defined. Rubidium's radius and bromine's ionization energy stay hidden until students have estimated them.
  7. The flat stretch from gallium to bromine gets a card, "The model misses a detail". The d-electron reason stays out.
  8. The cover keeps the reading's 20-word driving question word for word. One line goes under it: "Atoms differ in size. They differ in how tightly they hold electrons. We find the pattern, then explain it." By the audit's counter the question alone reads at grade 12.3, and with the line at 6.7. To make room, the cover's key strip is slightly tighter.
  9. Accepted deviations from the plan (review 01), each keeping the reading's meaning:
     - small layout classes;
     - slide 18's comparison without its three word chips;
     - graph labels without units (the unit is in the axis title);
     - the radius chip beside the model;
     - wording cuts on slides 9, 10, 11, 22 and 25.
- **Open items:**
  1. Step 02, on your word:
     - blueprint numbers for 3.2 only (the `l32` cells "6 to 8", "9 to 11", "14 to 16", "17"; the deck line; the two C.5(C) matrix rows);
     - the dark theme and the full zoom matrix;
     - `docs/handoff-3-2.md`, the kit README lines and FINAL.md;
     - `"3.2": "slides-3-2.html"` in `mockups/ui2/units/3/unit.json`, and the Slides links turned on.
  2. If any tablet-size zoom cells fail in step 02's matrix, they will be listed as "small screen, waived by the teacher's rule", not fixed.
  3. The cover leaves 10 px between the key strip and the bottom of the slide body. It fits in DM Sans and with Arial forced. A much wider fallback font (DejaVu Sans) would push the strip under the footer.
  4. In some zoomed atom views (e.g. 18.0), a few pixels of the leader line to the radius chip show at the crop's edge. The atom itself is never cut. Left as is.
  5. On 14.3, the superscript minus in "e⁻ removed" looks thin, like a macron, at full size. It is readable. Left as is.
  6. Process slips against your shell rule, neither with any effect:
     - the build agent once ran `rm -f` on a variable path, deleting three images it had just made and nothing else;
     - I once wrote an empty heredoc in a Bash command.
- **Your call:** reply to go ahead with step 02, or name changes first.

## Workshop 3.2 (Atomic radius and ionization energy)

- Base main 745ebed; branch `claude/workshop-unit3-3-2`.
- Rejected deck `unit3/slides-3-2.html` (md5 9e32de26, 247,506 bytes) moved unread to `unit3/old-slides/slides-3-2.html` with `git mv`.
- Kit check at setup: `build.py --all` exits 0; the 29 registered decks byte-identical; git clean apart from the move. Full md5s: `workshop/artifacts/00/md5-setup.txt`.
- xcheck dry run for `l32` (form "unit5"): every item found; the C.5(C) atomic radius and ionization energy rows read together.
- Step 00 done: `lessons/3-2.md`; `plan/3-2.md` revision 2 after the orchestrator's fidelity review (section 6, calls 20 to 33: four FK fails and four 35-word check frames fixed by the audits' own counters, the hook's geometry, a missing launch prediction, the dark-theme ramp ink, the 3.2.1 cell kept apart for xcheck).
- Step 01 done (implementer, commits fdacfe5 to 9a258fd): deck cbe1ef2a, 25 slides, 169 frames; light suite 15 of 17 (readability: slide 1 only; xcheck: nine old blueprint 3.2 lines, step 02's). Review 01 (`reviews/01-deck-3-2.md`): accepted, nine deviations accepted, fix round 01a for F1 (cover line, FK 12.3 to 6.7) and F2 (slide 17's zoomed rankings); plan revision 3 (calls 34 to 36).
- Step 01a done (implementer, d6574d5): deck 2660c64d; light suite 16 of 17 (xcheck's same nine old lines, no new fail); chem dark 183 pass. Checked by the orchestrator: report 01a, the source diff (lesson CSS and the cover line only), the five screenshots, `build.py --all` with 29 of 29 md5s and the 3.2 md5, tree clean. Gate message above.
- Gate (17:04 UTC): the teacher accepted, no deck changes; step 02, then the merge without a further gate. Main 1914f85 (decks 9.1, 11.1) merged into the branch at 199af1b; 32 decks byte-identical (`artifacts/00/md5-merged.txt`).
- Step 02 done (implementer, 83c096c to d1f8b5a): deck unchanged 2660c64d; final suite `--theme both --matrix --strict-gaps --small-screens-warn` 23 of 23, matrix 24 cells 0 fails 0 gap warnings, no small-screen waivers, xcheck 102 of 102; blueprint nine numbers; Slides links and unit.json; handoff-3-2.md; README lines. Review 02 (`reviews/02-final-3-2.md`): accepted; my own rebuild 32 of 32 md5s; main still 1914f85. One new open item for the teacher: 17.9's answer line order (values listed Cl, P, Na after "left to right"), left as is.
- The previous workshop's record (8.5, merged as 67957a78) is in `workshop/FINAL.md` and in this file's history.
