# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 8
lessons: 8.2                    # Electrolytes and nonelectrolytes; the second rebuilt Unit 8 deck
mode: in-session, lean
base: main                      # ec33533 at setup (deck 8.1 merged at 4b52202)
branch: claude/workshop-unit8-8-2   # the teacher's name for it
pull request: none until the teacher asks
run for: the teacher's managing session (session_01QHCxikrnbo4yQrit3GAVzQ), which stands in for the teacher at every gate and replies by message
reference deck: unit8/slides-8-1.html (newest accepted Unit 8 deck, the first reference) with tools/slides-kit/docs/handoff-8-1.md; the 22 registered decks must stay byte-identical (md5s in status.md)
effort: build extra-high, fix high
periods: 2 (blueprint lesson map, row 8.2)
kit state: parametrized. Verified 2026-12-24 on ec33533: `build.py --all` reproduces every registered deck byte-identical, git clean. No separate kit step.
rejected deck: none exists. `unit8/slides-8-2.html` is not on `main`, so nothing is moved.
parallel workshops: 8.3 starts with this one (branch claude/workshop-unit8-8-3); 8.4 to 8.6 follow on another account. Their plan and lesson sheets are read once where they exist.

## The teacher's notes (managing session, 2026-12-24)
1. Reference: deck 8.1 and `docs/handoff-8-1.md` (the Unit 8 color code, what to copy from `parts/lessons/8-1/` and what to replace, the blueprint lines each lesson adds, the registry's `"unit6"` form, the layout lessons). Copy what is reused into `parts/lessons/8-2/`; no change to `parts/shared`, other lessons' parts or the existing audits without asking.
2. Do not repeat 8.1's hook, examples or checks (a car pulled from the mud, Grand Saline salt, water's polarity, hydration shells, like dissolves like, mass on a balance, ethanol and water) or the other 8.x decks'. Each deck adds its own blueprint lines; adjacent matrix cells meet as merge conflicts: keep every cell.
3. The reading text is inside `unit8/lesson-8-2.html`; no separate reading file. Two class periods. A rejected `unit8/slides-8-2.html` would be moved unread to `unit8/old-slides/` (none exists).
4. A 5-hour usage limit can stop a turn at any moment: commit and push checkpoints often, with contact sheets under `workshop/artifacts/`. No send_message or send_later.
5. Audit gaps: the walk shoots each frame 1,100 ms after the press, so every animation play is 1,000 ms or less; the zoom audit misses bare nowrap text that runs off screen, so such text is checked by eye.
6. At each teacher gate: the gate message under "GATE MESSAGE" in `workshop/status.md` (branch, commit, deck md5, sheet paths, judgment calls, open items), commit, push, end the turn. Do not wait for a plan confirmation: review the plan and build. No merge or push to main until told; then merge main into the branch first (every workshop's registry entries exactly once, README, blueprint and log lines, lesson sheets), rebuild every registered deck, merge with --no-ff.
Also: "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."
7. (Managing session, 22:49 UTC, for every deck from now on.) The decks run on a laptop and are projected on a wall: design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone sizes do not matter, tablet sizes little. The suites run unchanged (no edit to the shared audits or the matrix). A fail only in a phone-size or only in a tablet-size cell is not fixed: it is listed in the report and the gate message as "small screen, waived by the teacher's rule". Fails at laptop or projector sizes are fixed as before. The projected slide is never made worse (smaller type, cramped pictures) for a small screen. Passed to the implementer at once.

## Judgment calls at setup
1. **Other workshops' files stay.** As in 8.1, this workshop only adds files with the suffix `-8-2` and rewrites ASSIGNMENT.md and status.md (8.3's branch rewrites them too; at the merge the merged branch's own versions are kept and the other's recorded in the log).
2. **The implementer may commit checkpoints.** PROTOCOL has the in-session implementer make no git state changes; note 4 asks for frequent checkpoints against the usage limit. The implementer agent commits and pushes checkpoints to `claude/workshop-unit8-8-2` only (`[implementer] 01 checkpoint: …`), nothing else in git.
3. Everything else is in `plan/8-2.md` section 6.
