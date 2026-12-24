# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 8
lessons: 8.1                    # the first rebuilt Unit 8 deck; it sets the Unit 8 color code
mode: in-session, lean
base: main                      # b116e5c at setup
branch: claude/workshop-unit8-8-1   # the teacher's name for it (note 4)
pull request: none until the teacher asks
run for: the teacher directly, in the texaschemistry channel ("run here without consuming main 5h limits")
reference decks: unit3/slides-3-1.html (newest accepted, first reference), unit7/slides-7-1.html, unit6/slides-6-6.html, 6-2, 6-1, unit2/slides-2-1.html; all seventeen registered decks must stay byte-identical (md5s in status.md)
effort: build extra-high, fix high
periods per lesson: 8.1 → 2 (blueprint lesson map)
kit state: parametrized. Verified 2026-12-24: `build.py <U> <L> --out` reproduces all seventeen registered decks byte-identical. No separate kit step.
rejected deck: none exists. `unit8/slides-8-1.html` is not on `main` (plan call 1), so nothing is moved.

## The teacher's notes (2026-12-24)
1. This deck sets the Unit 8 color code; record it in `tools/slides-kit/docs/handoff-8-1.md` for decks 8.2 to 8.6.
2. No separate reading file; the text is in `unit8/lesson-8-1.html`. The blueprint has no deck line: use the existing xcheck form that fits, with the smallest additive change if none does. Do not edit `audits/xcheck.js` in place.
3. The rejected old deck is never opened; move it unread to `unit8/old-slides/`.
4. No change to `parts/shared` or to other lessons' parts. Commit and push checkpoints often, with contact sheets under `workshop/artifacts/`.
5. At the teacher gate (deck built, before the final step) write the gate message under "GATE MESSAGE" in `workshop/status.md`, push, and stop. No merge or push to main.
Also: "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."

## Judgment calls at setup
1. **Other workshops' files stay.** ORCHESTRATOR.md says to clear earlier briefs, reports, reviews and plans. Workshops 7.2 to 7.5 and 2.2 run in parallel and would conflict, so this workshop only adds files with the suffix `-8-1` and rewrites ASSIGNMENT.md and status.md.
2. **Handoff timing.** Note 1 asks for the color code in `handoff-8-1.md`. The build step writes that section, so 8.2 can read it from the gate on.
3. Everything else is in `plan/8-1.md` section 6.
