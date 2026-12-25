# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 3
lessons: 3.2                    # Atomic radius and ionization energy
mode: in-session, lean
base: main                      # 745ebed at setup (decks 1.1 to 8.6 merged, 29 registered)
branch: claude/workshop-unit3-3-2   # the teacher's name for it
pull request: none until the teacher asks
run for: the teacher's managing session (session_01QHCxikrnbo4yQrit3GAVzQ), which stands in for the teacher at every gate and replies by message
reference deck: unit3/slides-3-1.html with tools/slides-kit/docs/handoff-3-1.md (the Unit 3 color code, the table `ptable`, what to copy from parts/lessons/3-1/, the blueprint lines, the registry's xcheck form); handoff-8-3.md (the fixed zoom-crop code: `fitCrops`, `enclose`, `apart`, `chipAt` with the chip mark) and handoff-8-6.md (two lines stacked in one `.stack` band, which the layout audit misses; `eqline()` for workings at zoom)
registered decks at setup: 29, all rebuilt byte-identical by `build.py --all` on 745ebed (md5s in workshop/artifacts/00/md5-setup.txt)
effort: build extra-high, fix high
periods: 2 (blueprint lesson map, row 3.2)
kit state: parametrized. Verified 2026-12-25 on 745ebed: `build.py --all` exits 0, every registered deck byte-identical, git clean apart from this workshop. No separate kit step. The xcheck dry run for `l32` (form "unit5", teks_rows {"C.5(C)": ["3.2.1", "3.2.2", "3.2.3", "3.2.4"]}) finds every item; its two C.5(C) rows (atomic radius, ionization energy) read together.
rejected deck: `unit3/slides-3-2.html` (md5 9e32de26f55e9b12d431d0464282f617, 247,506 bytes) moved unread with `git mv` to `unit3/old-slides/slides-3-2.html` at setup. Never opened.
other Unit 3 decks: `unit3/slides-3-3.html` and `slides-3-4.html` stay where they are, untouched.

## The teacher's notes (managing session, start message, 2026-12-25)
1. Reference: the merged deck 3.1 and `docs/handoff-3-1.md` (the Unit 3 color code, what to copy from `parts/lessons/3-1/` and what to replace, the blueprint lines a lesson adds, the registry's xcheck form). For recent layout and audit lessons also skim `handoff-8-3.md` (the fixed zoom-crop code: copy that version if zoom crops are used) and `handoff-8-6.md` (two lines stacked in one box that the layout audit misses; `eqline()`, which lets a long equation break only after "=" when zoomed). Copy what is reused into `parts/lessons/3-2/`; no change to `parts/shared`, to other lessons' parts or to the audits without asking.
2. Read `workshop/plan/3-1.md` and `workshop/lessons/3-1.md` so the hook, examples and checks do not repeat 3.1's.
3. `unit3/slides-3-2.html` is a rejected old deck: never open it; move it unread to `unit3/old-slides/` before the new deck takes the name (done at setup). Leave slides-3-3 and 3-4 alone. Two class periods unless the blueprint says otherwise (it says 2). Never delete another workshop's files under `workshop/` on main.
4. Screen rule: decks run on a laptop and are projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone sizes do not matter, tablet sizes little. Suites run as `tools/slides-kit/README.md` says, with `--strict-gaps --small-screens-warn`; a fail only in a tablet-size zoom cell is not fixed but listed as "small screen, waived by the teacher's rule". The projected slide is never made worse for a small screen.
5. Drawings of apparatus and objects must make physical sense (a merged deck had a delivery tube drawn through a flask's glass wall): check each at full size, and add geometry assertions to the bench where it is cheap. Check by eye for two text lines printed on top of each other inside one box, and for zoom crops that cut a drawing short: the audits miss both.
6. A 5-hour usage limit can stop a turn at any moment: commit and push checkpoints often, with contact sheets under `workshop/artifacts/`. No send_message or send_later. Implementer agents are told: never `rm` with globs or variables (write to new file names), never put a heredoc inside a Bash command (use the file-writing tool), keep each Bash command short and plain.
7. At the teacher gate (deck built and accepted by the orchestrator's own review, before the final step): the gate message under "GATE MESSAGE" in `workshop/status.md` (branch, commit, deck md5, sheet paths, judgment calls, open items), the top lines of status.md say the turn is the teacher's, commit, push, end the turn. The managing session reads the branch and replies by message. No plan confirmation is awaited: the orchestrator reviews the plan and builds. The final step adds `"3.2": "slides-3-2.html"` to the `slides` map of `mockups/ui2/units/3/unit.json` and turns the Slides links on. No merge or push to main until the reply says so; then merge main into the branch first (every workshop's registry entries exactly once, README, blueprint and log lines, lesson sheets, unit.json entries), rebuild every registered deck to confirm the md5s, then merge with --no-ff.
Also: "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."

## Judgment calls at setup
1. **Other workshops' files stay.** This workshop only adds files with the suffix `-3-2` (lesson sheet, plan, briefs, reports, reviews) and rewrites ASSIGNMENT.md and status.md, as the 8.5 workshop did. `briefs/`, `reports/`, `reviews/` and `plan/` of earlier workshops are not cleared (note 3).
2. **The implementer may commit checkpoints.** PROTOCOL has the in-session implementer make no git state changes; note 6 asks for frequent checkpoints against the usage limit. The implementer agent commits and pushes checkpoints to `claude/workshop-unit3-3-2` only (`[implementer] 01 checkpoint: …`), nothing else in git.
3. Everything else is in `plan/3-2.md` section 6.
