turn: orchestrator
step: 00 (workshop 10.5 setup: ASSIGNMENT.md, the blueprint l105 check, the lesson page check, lesson sheet, plan)
waiting_for: nothing (in-session; the orchestrator builds without a plan confirmation, the teacher's note 6)

## Workshop 10.5 (Thermochemical equations)

- Base main 1afa0de9; branch `claude/workshop-unit10-10-5`.
- Rejected deck: none (`unit10/slides-10-5.html` did not exist at setup).
- Kit: `build.py --all` on 1afa0de9 reproduces all 37 registered decks byte-identical, tree clean (`workshop/artifacts/00/md5-base.txt`).
- Periods: 2 (the teacher's note 3).
- Blueprint `l105` checked against `unit10/lesson-10-5.html`: every item agrees; no change (ASSIGNMENT.md, "blueprint check").
- Lesson page: every number recomputed; no plain error found; no lesson-page commit (ASSIGNMENT.md, "lesson page check").

### Steps
- **00, 2027-01-02:** setup (this section, ASSIGNMENT.md).
