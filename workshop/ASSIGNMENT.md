# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 9
lessons: 9.2                    # Naming acids and bases (TEKS C.12(A)); the second rebuilt Unit 9 deck
mode: in-session, lean
base: main                      # 233f5ea at setup (decks up to 2.3 merged; 33 registered decks; unit9/blueprint.html and deck 9.1 on main)
branch: claude/workshop-unit9-9-2   # the teacher's name for it
pull request: none until the teacher asks
run for: the orchestrator session that started this one (send it one line at the gate: branch, commit, deck md5)
reference decks: unit9/slides-9-1.html with tools/slides-kit/docs/handoff-9-1.md (the Unit 9 color code and legend, "For 9.2 to 9.5", the caption rule, the "unit9" cross-check form, the pass engine, facts.js, the bench, the lessons of review 01); the merged Unit 7 decks 7.1 to 7.4 with handoff-7-1.md to handoff-7-4.md (the quality bar: routines, picked option, checks that stand alone, motion); unit4/slides-4-2.html and parts/lessons/4-2/sims.html (the course's own charge tiles, name tiles and parentheses, which 9.2 extends; copied, recolored to Unit 9's code). The 33 registered decks must stay byte-identical (md5s in workshop/artifacts/00/md5-base.txt).
effort: build xhigh, fix high
periods: 2 (the teacher's word; the blueprint's lesson map says "Not stated")
kit state: parametrized. Verified 2026-12-26 on 233f5ea: `build.py --all` reproduces all 33 registered decks byte-identical, git clean. No separate kit step.
rejected deck: none. `unit9/slides-9-2.html` does not exist on main; nothing was moved.
parallel workshops: units 1, 3 and 10, and 11.2 merge into main while this one runs; main is merged into this branch before the gate and again before the final step.

## The teacher's notes (start message, 2026-12-26)
1. The blueprint `unit9/blueprint.html` and `workshop/blueprint-9-notes.md` were written by another session from the lesson pages; only `l91` had been checked. First check `l92` against `unit9/lesson-9-2.html` and correct it where it differs. The reading text is inside the lesson page.
2. The plain errors under "Wrong numbers" in the notes were fixed by workshop 9.1. Change nothing under "Open questions". Another plain error in a lesson page is fixed in its own commit and listed in the gate message.
3. The second rebuilt deck of Unit 9: follow the Unit 9 color code and "For 9.2 to 9.5" in `handoff-9-1.md`; record what this deck adds in `docs/handoff-9-2.md`. Two class periods. Quality bar: the merged Unit 7 decks 7.1 to 7.4, deck 9.1 and their handoffs.
4. Cross-check: register form "unit9" (`audits/xcheck-unit9.js`) as 9.1 does. If 9.2 needs more, the smallest additive change, keeping 9.1's cross-check result; `audits/xcheck.js` is not edited in place. The Unit 9 blueprint gets no deck lines. No change to `parts/shared` or to other lessons' parts. If `unit9/slides-9-2.html` exists it is a rejected deck: never opened, moved unread to `unit9/old-slides/` (it does not exist).
5. Other workshops merge into main meanwhile (units 1, 3, 10, 11.2). Merge main into the branch before the gate and again before the final step: every registry entry once, all README, blueprint and log lines, every workshop's files under `workshop/`, every unit.json entry; rebuild every registered deck and confirm each md5.
6. Commit and push checkpoints often, with contact sheets under `workshop/artifacts/`. No wait for a plan confirmation: review the plan and build.
7. Teacher gate (deck built and accepted by own review, before the final step): "GATE MESSAGE" in `workshop/status.md` (branch, commit, deck md5, sheet paths, judgment calls, open items), commit, push, stop. No merge or push to main until the teacher's reply says so.
- Screen rule: laptop projected on a wall; design and judge for laptop and projector screens at a teacher's browser zooms. Suites unchanged; a fail only in a phone or tablet cell is listed as "small screen, waived by the teacher's rule". The projected slide is never made worse for a small screen.
- From earlier gates: suites with `--strict-gaps --small-screens-warn`; the final suite `--theme both --matrix --strict-gaps --small-screens-warn`. No audit or test file changes; a fault in an audit goes into the handoff under a heading for the kit's owner. No `rm` with globs or variables, no heredoc in Bash.
- From the orchestrator session that started this one: implementer agents return their reports as their final answer (not by message). Contact sheets are reviewed by eye for clipped equations, superscripts touching lines, one-word last lines, floating badges, particles covering box borders, captions that do not match the picture at rest, footer wraps. When the gate message is pushed, the parent session gets one line: branch, commit, deck md5.
- "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."

## Judgment calls at setup
1. **Blueprint l92: no difference.** Checked by script and by reading (`workshop/lessons/9-2.md`, Sources): every quoted line, verdict, count and matrix row agrees with the page. The blueprint is not edited.
2. **No plain error found on the lesson page** (every formula, charge, name and mission answer rechecked); no page commit.
3. **Two periods** (the teacher's word); the lesson map's "Not stated" stays, and the "unit9" form accepts it.
4. **Other workshops' files stay.** This workshop adds files with the suffix `-9-2` (and `artifacts/`) and rewrites ASSIGNMENT.md and status.md; at a merge every other workshop's files are kept, and for ASSIGNMENT.md and status.md this branch's versions are kept with the others' recorded in the log.
5. **The implementer may commit checkpoints** to `claude/workshop-unit9-9-2` only (`[implementer] 01 checkpoint: …`), nothing else in git (the 2.3 and 9.1 workshops' practice, against the usage limit).
6. Everything else is in `plan/9-2.md` section 6.
