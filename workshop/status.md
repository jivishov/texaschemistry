turn: implementer
step: 02
waiting_for: workshop/reports/02-final-6-2.md (brief 02: blueprint numbers, dark theme, zoom matrix, final suites, README, handoff-6-2; in-session agent, extra-high effort; progress notes in workshop/artifacts/02/progress.md)

## Handoff to a new orchestrator session (another account)

**Update, 2026-12-10, session 01Wzg9ag (the teacher's first account):** the teacher answered the deck with "go. I'll check later." (no remarks). Brief 02 (`workshop/briefs/02-final-6-2.md`, commit 6f1320d) is out, and the implementer runs it in session at extra-high effort. To continue in a new session:
1. `git pull`. If `workshop/reports/02-final-6-2.md` exists, review step 02 (ORCHESTRATOR "Reviews"; brief 02's Verify list), write `workshop/reviews/02-final-6-2.md` and `workshop/FINAL.md` (ORCHESTRATOR "Last step and the end"; the 6.1 workshop's `FINAL.md` at 6990424 is the model), commit the implementer's files with the record, push, and set `turn: teacher`.
2. Otherwise, spawn the implementer (Opus 5.5, extra-high effort) with brief 02. It reads `workshop/artifacts/02/progress.md` if it exists and continues from there; its scratch folder is the new session's own scratchpad plus `/impl02`.
3. Before writing FINAL.md, check the blueprint: md5 `e69164dd83dd08e3280c3bd0331f4919` (63048 bytes), `git diff --numstat` `7	7`, xcheck 103 of 103 (run here on a scratch copy with exactly those seven changes).

The rest of this handoff describes step 01 and stays as the record.

Last updated 2026-12-10, 19:10 UTC, by the orchestrator of session 01Wzg9ae. This account may stop at its usage limit at any moment. Everything below is on the branch, so nothing has to be redone from scratch.

Start line for the new account:

> open `jivishov/texaschemistry` on the `workshop/unit6-6-2` branch, read `workshop/ORCHESTRATOR.md` and the handoff in `workshop/status.md`, and continue the unit 6, lesson 6.2 workshop.

The mode is in-session and lean. The new orchestrator spawns the implementer itself.

### Where the work stands

Deck 6.2 is **accepted** (review 01b, deck md5 4e7ad758f5ae23984035aa8d2b925040, 350206 bytes, 26 slides, 194 frames). It went to the teacher on 2026-12-10 with:
- the contact sheets and zoom sheets, light theme, made by the 01b suite;
- judgment calls 1 to 10: calls 1 to 7 are in review 01, call 8 is in review 01a (the teacher confirmed it), and calls 9 and 10 are in review 01b.

The light suite passes 16 of 17 audits. xcheck fails only on the 14 lines that read the blueprint's old 6.2 numbers; step 02 updates them.

**Commits on `workshop/unit6-6-2`, oldest first:**

| commit | what it holds |
|---|---|
| 7559e6b | step 01 |
| 959eaa0 | review 01, plan revision 4, brief 01a |
| 9dfb254 | 01a delivery, review 01a, brief 01b |
| b10fea1 | the teacher confirmed call 8 |
| 1dee067 to 7b75180 | WIP snapshots of 01b |
| the commit after them | 01b delivery and review 01b |

Nothing is running. If the teacher's remarks arrive in a new session, continue from step 5 below.

### How to continue

Steps 1 to 4 were done on 2026-12-10 and stay here as the record. Continue at step 5.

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
5. **After the teacher answers** (fix rounds run at high effort; to regenerate the sheets, run `suite.py 6 2 --theme light --out <scratch>/s --only contact,zoomsheet`): write one fix brief per remark ("Teacher review rounds"), or, on the teacher's go, brief 02 (ORCHESTRATOR "last brief"). Brief 02 covers:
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
