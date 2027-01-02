# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 9
lessons: 9.5                    # Neutralization and titration (TEKS C.12(D)); the last lesson of Unit 9, built before 9.2 to 9.4
mode: in-session, lean
base: main                      # 1afa0de9 at setup (it holds branch blueprint/unit9's files, the Unit 9 blueprint and notes, deck 9.1 and handoff-9-1.md; 37 registered decks)
branch: claude/workshop-unit9-9-5   # the teacher's name for it
pull request: none until the teacher asks
reference decks: unit9/slides-9-1.html with tools/slides-kit/docs/handoff-9-1.md (the Unit 9 color code and legend, "For 9.2 to 9.5", the `pass` scene engine, the caption rule, the cross-check form "unit9", facts.js's pattern, the lessons of its review rounds); the merged Unit 7 decks 7.1 to 7.4 with their handoffs (the quality bar: routines, the picked-option style, checks that stand alone, the motion rules); handoff-8-5.md (the ion discs, the struck spectators `.sp.strike`, the mass road) and handoff-8-6.md (`eqline()`, the stack guard). The 37 registered decks must stay byte-identical (md5s in `workshop/artifacts/00/md5-base.txt`).
effort: build extra-high, fix high
periods: 2 (the teacher's note 3; the blueprint's Periods cell says "Not stated" and stays so)
kit state: parametrized. Verified 2027-01-02 on 1afa0de9: `build.py --all` reproduces all 37 registered decks byte-identical, git clean. No separate kit step.
rejected deck: none. `unit9/slides-9-5.html` does not exist on main (checked at setup); nothing was moved to `unit9/old-slides/`.
blueprint check (note 1): section `l95` compared with `unit9/lesson-9-5.html` by script and by eye: no difference; the blueprint is not changed (details in `lessons/9-5.md`).
plain errors (note 2): none found in `unit9/lesson-9-5.html` (every number recomputed; `lessons/9-5.md`).
xcheck dry run (step 00): `workshop/artifacts/00/xcheck-dry-9-5.txt`: form "unit9" (`audits/xcheck-unit9.js`, unchanged) with section `l95`, next `case`: the four objectives (C.12(D), §9.5.1 to §9.5.4), the lesson-map row, the four matrix rows, the twelve check rows, the eight vocabulary rows: every item found. No change to the cross-check is needed.
parallel workshops: 9.2 (another account), 9.3 and 9.4 on other branches; 10.2, 11.2 merging now; 10.5 and 11.4 in parallel sessions. This workshop does not wait for them; a handoff-9-*.md that reaches main while it runs is read and kept consistent.

## The teacher's notes (start message, 2027-01-02)
1. The blueprint `unit9/blueprint.html` and `workshop/blueprint-9-notes.md` were written by another session and are not yet verified for this lesson: check the `l95` section against `unit9/lesson-9-5.html` and correct it where it differs. The reading text is inside the lesson page; there is no separate reading file.
2. The plain errors under "Wrong numbers" in the notes file were fixed on main by workshop 9.1 (none is in lesson 9.5); do not redo them. Change nothing listed under "Open questions". Another plain error found in `unit9/lesson-9-5.html` is fixed in its own commit and listed in the gate message.
3. Deck 9.1 set the unit's color code: follow the Unit 9 color code and "For 9.2 to 9.5" in `tools/slides-kit/docs/handoff-9-1.md`, and record what this deck adds in `tools/slides-kit/docs/handoff-9-5.md`. Decks 9.2 to 9.4 are built in parallel; this workshop goes backwards from the last lesson and does not wait for them, but reads any other handoff-9-*.md that reaches main and keeps the unit consistent. Two class periods. The quality bar is the merged Unit 7 decks (7.1 to 7.4), deck 9.1 and their handoff files.
4. The blueprint has no deck lines: use the cross-check form "unit9" (`tools/slides-kit/audits/xcheck-unit9.js`), as 9.1 does. If 9.5 needs more, the smallest additive change in a new file, keeping 9.1's cross-check result; `audits/xcheck.js` is not edited in place. No change to `parts/shared` or to other lessons' parts. If `unit9/slides-9-5.html` exists it is a rejected deck: never opened, moved unread to `unit9/old-slides/`.
5. Other workshops merge into main meanwhile (units 2, 7 and 8; 9.2, 10.2 and 11.2 now; 10.5 and 11.4 in parallel; more later). Merge main into the branch before the gate and again before the final step: every registry entry exactly once, all README, blueprint and log lines, every unit.json entry, every workshop's files under `workshop/` (for the shared single files ASSIGNMENT.md, status.md and FINAL.md this workshop's version, with main's log lines kept); then rebuild every registered deck and confirm each md5.
6. Commit and push checkpoints often, with contact sheets under `workshop/artifacts/`. No wait for a confirmation of the plan: review it and build.
7. Teacher gate (deck built and accepted by the orchestrator's own review, before the final step): the gate message under "GATE MESSAGE" in `workshop/status.md` (branch, commit, deck md5, contact sheet paths, judgment calls, open items), commit, push, stop. The teacher's reply is pasted in. No merge or push to main until that reply says so.
Also: "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."

## Judgment calls at setup
1. **Two periods, about 26 slides.** The teacher's note 3. Period 1 ends after 9.5.2 and the first 9.5.3 slide (carbonates fizz), so the launch's limestone is explained in the period that raised it (9.1's reason for its split); period 2 holds the liming data, ammonia, titration and the routines, opened by a retrieval warm-up.
2. **Other workshops' files stay.** This workshop only adds files with the suffix `-9-5` (and `artifacts/`) and rewrites ASSIGNMENT.md and status.md; at each merge of main the other workshops' files and log lines are kept.
3. **The implementer may commit checkpoints.** PROTOCOL has the in-session implementer make no git state changes; note 6 asks for frequent checkpoints against the usage limit. The implementer agent commits and pushes checkpoints to `claude/workshop-unit9-9-5` only (`[implementer] 01 checkpoint: …`), nothing else in git.
4. **No kit change beyond the lesson's own parts.** The unit9 form reads 9.5's section unchanged, so no new audit file is written; the registry gains one entry, the README its 9.5 lines.
5. **The blueprint stays as it is** (no difference found; no deck lines, as the teacher decided at 9.1's gate). Everything else is in `plan/9-5.md` section 6.
