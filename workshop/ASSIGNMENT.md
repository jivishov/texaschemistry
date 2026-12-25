# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 8
lessons: 8.6                    # Molarity and dilution; the last lesson of Unit 8
mode: in-session, lean
base: main                      # d4edd1f at setup (decks 8.1, 8.2 and 8.3 merged)
branch: claude/workshop-unit8-8-6   # the teacher's name for it
pull request: none until the teacher asks
run for: the teacher's managing session (session_01QHCxikrnbo4yQrit3GAVzQ), which stands in for the teacher at every gate and replies by message
reference decks: unit8/slides-8-1.html, slides-8-2.html, slides-8-3.html with tools/slides-kit/docs/handoff-8-1.md, handoff-8-2.md ("Blueprint lines"), handoff-8-3.md (--temp, the curve tints, the graph painter, mg/L in --e, the fixed fitCrops); 8.3 is the newest; the 26 registered decks must stay byte-identical (md5s in status.md)
effort: build extra-high, fix high
periods: 2 (blueprint lesson map, row 8.6)
kit state: parametrized. Verified 2026-12-25 on d4edd1f: `build.py --all` reproduces every registered deck byte-identical, git clean. No separate kit step.
rejected deck: none exists. `unit8/slides-8-6.html` is not on `main`, so nothing is moved.
parallel workshops: 8.4 (branch claude/workshop-unit8-8-4, plan revision 2 at 7258b85) and 8.5 (claude/workshop-unit8-8-5, not yet pushed at setup) are built now. Their plans and lesson sheets are read once where they exist.

## The teacher's notes (managing session, 2026-12-25)
1. References: the merged decks 8.1, 8.2 and 8.3 and their handoffs (8.1: the Unit 8 color code, what to copy from `parts/lessons/8-1/` and what to replace, the blueprint lines, the registry's `"unit6"` form, the layout lessons of the first render; 8.2: "Blueprint lines"; 8.3: `--temp` and the curve tints, the graph painter, oxygen in mg/L already in `--e` ahead of 8.6, and its fix to the zoom-crop code copied from 8.1: copy the fixed version). Copy what is reused into `parts/lessons/8-6/`; no change to `parts/shared`, other lessons' parts or the audits without asking.
2. Do not repeat the other decks' hooks, examples or checks. Used: 8.1 a car pulled from the mud, Grand Saline salt, hydration shells, like dissolves like; 8.2 a hair dryer's "keep away from water" tag, three clear waters on a conductivity meter, dissociation and ion counts; 8.3 a full bus, a Central Texas stock pond at dawn, solubility curves, a hand warmer, oxygen in warm water. (8.4's plan: two towels on a line, sugar in hot and iced tea, a cut cube, traces, a fair test.) Each deck adds its own blueprint lines; adjacent matrix cells meet as merge conflicts: keep every cell. This is the last lesson of Unit 8: the closing slide points to the unit's case file and then to Unit 9.
3. The reading text is inside `unit8/lesson-8-6.html`; no separate reading file. Two class periods. A rejected `unit8/slides-8-6.html` would be moved unread to `unit8/old-slides/` (none exists).
4. Screen rule: the decks run on a laptop projected on a wall. Design and judge for laptop and projector screens at a teacher's browser zooms. Phone sizes do not matter, tablet sizes little. Suites run unchanged; a fail only in a phone-size or tablet-size zoom cell is not fixed but listed as "small screen, waived by the teacher's rule". The projected slide is never made worse for a small screen.
5. Drawings of apparatus and objects must make physical sense (a merged deck had a delivery tube drawn through a flask's glass wall): check each at full size, and add geometry assertions to the bench where cheap.
6. A 5-hour usage limit can stop a turn at any moment: commit and push checkpoints often, with contact sheets under `workshop/artifacts/`. No send_message or send_later. Implementer agents are told: never `rm` with globs or variables (write to new file names), never a heredoc script inside a Bash command (use the file-writing tool), short plain Bash commands.
7. Audit gaps (a kit session fixes them on `kit/audit-gaps`; the audits are not touched here): the walk shoots each frame 1,100 ms after the press, so every animation play is 1,000 ms or less; the zoom audit misses bare nowrap text that runs off screen, so such text is checked by eye.
8. At the teacher gate (deck built and accepted by the orchestrator's own review, before the final step): the gate message under "GATE MESSAGE" in `workshop/status.md` (branch, commit, deck md5, sheet paths, judgment calls, open items), commit, push, end the turn. No wait for a plan confirmation: review the plan and build. In the final step add `"8.6": "slides-8-6.html"` to the `"slides"` map in `mockups/ui2/units/8/unit.json`. No merge or push to main until the managing session's reply says so; then merge main into the branch first (every workshop's registry entries exactly once, README, blueprint and log lines, lesson sheets, unit.json entries), rebuild every registered deck to confirm the md5s, then merge with --no-ff.
Also: "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."

## Judgment calls at setup
1. **Other workshops' files stay.** This workshop only adds files with the suffix `-8-6` and rewrites ASSIGNMENT.md and status.md (the 8.4 and 8.5 branches rewrite them too; at the merge the merged branch's own versions are kept and the others' recorded in the log).
2. **The implementer may commit checkpoints.** PROTOCOL has the in-session implementer make no git state changes; note 6 asks for frequent checkpoints against the usage limit. The implementer agent commits and pushes checkpoints to `claude/workshop-unit8-8-6` only (`[implementer] 01 checkpoint: …`), nothing else in git.
3. Everything else is in `plan/8-6.md` section 6.
