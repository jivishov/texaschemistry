# Assignment (written by the orchestrator in step 00 from the start message; the teacher may edit it)

unit: 8
lessons: 8.3                    # Saturation and solubility curves
mode: in-session, lean
base: main                      # ec33533 at setup
branch: claude/workshop-unit8-8-3   # the teacher's name for it
pull request: none until the teacher asks
run for: the managing session (session_01QHCxikrnbo4yQrit3GAVzQ), which stands in for the teacher at every gate
reference: deck 8.1 (`unit8/slides-8-1.html`, parts `tools/slides-kit/parts/lessons/8-1/`, `docs/handoff-8-1.md`), the newest accepted Unit 8 deck and the first reference; all 22 registered decks must stay byte-identical
effort: build extra-high, fix high
periods per lesson: 8.3 → 2 (teacher's note 3)
kit state: parametrized. Verified 2026-12-24: `build.py <U> <L> --out` reproduces all 22 registered decks byte-identical (md5s in `plan/8-3.md` section 9).
rejected deck: none. `unit8/slides-8-3.html` does not exist on `main` at ec33533, so nothing is moved.

## The teacher's notes (2026-12-24, through the managing session)
1. Reference is deck 8.1 and `docs/handoff-8-1.md` (color code, what to copy and replace, blueprint lines, the `"unit6"` xcheck form, layout lessons). Copy what is reused into `parts/lessons/8-3/`; no change to `parts/shared`, to other lessons' parts or to existing audits without asking.
2. Decks 8.2 to 8.6 are built side by side on `claude/workshop-unit8-8-2` to `8-6`. Read the others' `plan/8-K.md` and `lessons/8-K.md` once where they exist, so that hook, examples and checks do not repeat theirs or 8.1's. Each deck adds its own blueprint lines; adjacent matrix cells meet as merge conflicts: keep every cell.
3. The reading text is inside `unit8/lesson-8-3.html`. Two class periods. A rejected `unit8/slides-8-3.html` is moved unread to `unit8/old-slides/`.
4. Commit and push checkpoints often, with contact sheets under `workshop/artifacts/`. No send_message, no send_later.
5. The walk shoots each frame 1,100 ms after the press: every animation play 1,000 ms or less. The zoom audit misses bare nowrap text that runs off screen: check it by hand.
6. At each teacher gate: "GATE MESSAGE" in `workshop/status.md` (branch, commit, deck md5, sheet paths, judgment calls, open items), commit, push, end the turn. Do not wait for a plan confirmation: review the plan and build. No merge or push to main until the managing session says so; then merge main in first, rebuild every deck, merge with `--no-ff`.
Also: "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."
7. (2026-12-24 22:49 UTC, for every deck from now on) The decks run on a laptop and are projected on a wall. Design and judge for laptop and projector screens at a teacher's browser zooms; phone sizes do not matter, tablet sizes matter little. Run the suites unchanged (no edit to the shared audits or the matrix). A fail only in a phone-size or tablet-size cell is not fixed: it is listed in the report and the gate message as "small screen, waived by the teacher's rule". Fails at laptop or projector sizes are fixed as before. Never make the projected slide worse (smaller type, cramped pictures) for a small screen. Relayed to the implementer the same minute.

## Judgment calls at setup
1. **Other workshops' files stay.** Only files with the suffix `-8-3` are added; ASSIGNMENT.md and status.md are rewritten (8.2 runs in parallel and rewrites them too: at the merge, the later workshop's copy wins and the earlier one's stays in history).
2. **The implementer commits checkpoints.** PROTOCOL says the in-session agent makes no git state changes; note 4 asks for frequent pushed checkpoints under a 5-hour limit. The implementer agent commits and pushes `[implementer] NN checkpoint: …` to this branch only.
3. Everything else is in `plan/8-3.md` section 6.
