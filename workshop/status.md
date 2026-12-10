turn: implementer
step: 01b
waiting_for: workshop/reports/01b-deck-6-2-thermite.md (brief 01b: slide 18's thermite badges by moving its Al and Fe atoms; in-session agent, the step 01 agent resumed with its context)

## Handoff to a new orchestrator session (another account)

Last updated 2026-12-10, 19:00 UTC, by the orchestrator of session 01Wzg9ae. This account may stop at its usage limit at any moment. Everything below is on the branch, so nothing has to be redone from scratch.

Start line for the new account:

> open `jivishov/texaschemistry` on the `workshop/unit6-6-2` branch, read `workshop/ORCHESTRATOR.md` and the handoff in `workshop/status.md`, and continue the unit 6, lesson 6.2 workshop.

The mode is in-session and lean. The new orchestrator spawns the implementer itself.

### Where the work stands

**Commits on `workshop/unit6-6-2`, oldest first:**

| commit | what it holds |
|---|---|
| 7559e6b | step 01 delivery |
| 959eaa0 | review 01, plan revision 4, brief 01a |
| 9dfb254 | 01a delivery, review 01a, brief 01b. This is the last reviewed build: deck md5 56cce258a3c590236fa1612792f4cca3. |
| b10fea1 | the teacher confirmed judgment call 8 |
| 1dee067 and any later "WIP snapshot" commits | the implementer's unreviewed 01b work in progress |

**Accepted in 01a:**
- the readability gate (plan revision 4);
- slide 17's beakers;
- the badge rule (one third, edge to edge);
- the wording, with every revision 4 line checked in the deck.

**Open:** only F5 (review 01a). On slide 18's thermite scene, the lower Fe³⁺'s "3+" sits between the two neutral Al atoms at `start`, and the lower Al³⁺'s "3+" sits between the two neutral Fe atoms at `move` and `form`. Brief 01b fixes this by moving those Al and Fe atoms (thermite only) and adds a "not between" assertion. `BADGE_EXC` must end empty.

**Running when this account stopped:** the in-session implementer on brief 01b. It ends with this session. Its progress notes are mirrored in `workshop/artifacts/01b/progress.md`; its scratch folder does not carry over.

At 18:47 UTC, according to those notes:
- Items 1 to 3 of brief 01b were done:
  - the moves, with Al at `start` and `break` at pm (∓385, −212) and Fe at `move` and `form` at pm (∓385, −250);
  - all 15 thermite badges passing (a) and (b);
  - the negative run on the 01a build failing as it should;
  - the break→move bends re-tuned;
  - the bench.
- The deck was rebuilt, and the light suite (item 4) was running.
- A draft report was in `workshop/reports/01b-deck-6-2-thermite.md`, written at 18:55, with three placeholders to fill once the suite finished: PENDING_OTHER_SCENES, PENDING_SUITE and PENDING_REPO. The rebuilt deck's md5 was then 4e7ad758f5ae23984035aa8d2b925040. The deviations and open questions are already written; open question 1 is that the Al atoms sit at the lower sides of Fe₂O₃, not fully below it. The moved-particle list and the badge table are in `workshop/artifacts/01b/thermite/`, and the implementer's helper scripts are in `workshop/artifacts/01b/tools/`.

If the report has no PENDING marker left, go to step 3. If it is not, the implementer only needs to finish item 4 and the report.

### How to continue

1. `git pull`. If `workshop/reports/01b-deck-6-2-thermite.md` exists, go to step 3.
2. Otherwise, spawn the implementer (Opus 5.5, high effort) with brief 01b and these notes:
   - The WIP lesson parts in `tools/slides-kit/parts/lessons/6-2/` hold part of the work. It reads `workshop/artifacts/01b/progress.md` and continues from there.
   - Its scratch folder is the new session's own scratchpad plus `/impl01`; the brief's path belonged to this session.
   - For the negative run, it builds the 01a scratch deck from 9dfb254's parts into its scratch folder. It never commits.
   - If the WIP parts are broken, restore 9dfb254's parts (`git checkout 9dfb254 -- tools/slides-kit/parts/lessons/6-2 unit6/slides-6-2.html`) and run brief 01b fresh, starting from the moves above.
   - Commit WIP snapshots for the stop hook as `[orchestrator] 01b: WIP snapshot ...`.
3. **Review 01b.** Follow ORCHESTRATOR "Reviews"; review 01a shows what was checked.
   1. Check `git status --short`. Only `parts/lessons/6-2/**`, the deck, the report and `artifacts/01b/**` may change.
   2. Check the eight reference md5s below.
   3. Run `build.py 6 2 --out <scratch>/x.html`; its md5 must equal the deck's.
   4. Run `suite.py 6 2 --theme light --out <scratch>/s --only readability,layout,chem,click,keys,walk`. All must PASS, with overlap 0.
   5. Render slide 18 frames 0 to 5 at 1920 × 1080: `Deck.go(17,0)`, then PageDown f times, waiting about 2.6 s per press. Each "3+" and "2−" must sit beside its own ion and on no line between two other atoms. The scene must be whole inside its room, including on frames 3 to 5 beside the equation.
   6. Check in the report that `BADGE_EXC` is empty, that the (b) assertion failed on 01a and passes now, and that the scale stays 0.47 with gaps of 12 px and 60 px, motion of 1.0 s or more at 400 px/s or less, and 85% of every disc.
   7. Write `reviews/01b-deck-6-2.md` and a line in `log.md`. Commit the implementer's files with the review, and push.
4. **If 01b is accepted, send the teacher deck 6.2.**
   1. Send `unit6/slides-6-2.html`, the contact sheets and the zoom sheets. The full sheets come from the suite: `contact-light-*.png` and `zoomsheet-light-*.png` in its `--out` folder. Convert them to JPEG, put them in the session's working folder and send them as files.
   2. With the deck, list judgment calls 1 to 8:
      - calls 1 to 7 are in review 01;
      - call 8 is in review 01a and was confirmed by the teacher on 2026-12-10;
      - calls 1 to 7 were reported on 2026-12-10, and the teacher has not objected so far.
   3. Also list plan judgment calls 1 to 16 (plan section 6), which the teacher confirmed in revision 3.
   4. Set `turn: teacher`, `step: 01`, `waiting_for: the teacher's remarks on deck 6.2`.
5. **After the teacher answers:** write one fix brief per remark ("Teacher review rounds"), or, on the teacher's go, brief 02 (ORCHESTRATOR "last brief"). Brief 02 covers:
   - the blueprint numbers, including the 14 xcheck lines that read the old 6.2 numbers;
   - the dark theme;
   - the zoom matrix;
   - the final suites;
   - the kit README;
   - `docs/handoff-6-2.md`.

### Do not redo

- the plan (revision 4 is current), the lesson sheet and briefs 01 and 01a;
- the rulings in reviews 01 and 01a;
- the teacher's confirmations (plan revision 3, call 8).

The xcheck failures are expected until step 02: exactly 14 lines, the same as in step 01.

### Reference md5s (must stay)

| deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |

Answer letters: B, A, C, A, B, C, A, B, C, A, B (slides 6 to 12 and 15 to 18). Predict now: B, C, A.
