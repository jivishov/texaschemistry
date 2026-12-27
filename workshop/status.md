turn: implementer
step: 01b (11.2): last layout fixes (G1 to G3), brief 01b-fix-11-2.md
waiting_for: the implementer's report 01b, then the gate
workshop: unit 11, lesson 11.2 (Alpha, beta and gamma decay), in-session, lean; branch `claude/workshop-unit11-11-2` from main 233f5ea; main c8ce4fc and f919d9a merged

## Workshop 11.2 (Alpha, beta and gamma decay)

- Base main 233f5ea; branch `claude/workshop-unit11-11-2`. Main c8ce4fc (decks 3.3 and 1.2, deck 3.2's slide 17, deck 8.1's title fix) merged into the branch on 2026-12-26.
- Rejected deck: none (`unit11/slides-11-2.html` does not exist on main).
- Kit: `build.py --all` reproduces all 35 registered decks byte-identical on the merged tree (git clean); main changed no audit, shared part, `suite.py`, `build.py`, 11.1 part or Unit 11 file.
- Periods: 2 (teacher note 3).
- Reference md5s: `workshop/artifacts/00/md5-merged-f919d9a.txt` (36 decks, after main f919d9a, deck 10.1, was merged; before it `md5-merged-c8ce4fc.txt`, 35; at setup `md5-base.txt`, 33).
- Teacher note 1: blueprint `l112` agrees with `lesson-11-2.html`; no change (`workshop/artifacts/00/l112-check-notes.md`).
- Teacher note 2: one plain error, thorium-234's half-life 24.2 → 24.1 days, fixed in its own commit fb6906f.

### Steps
- **00, 2026-12-26:** setup (this section, ASSIGNMENT.md); l112 check; the page fix; lesson sheet `lessons/11-2.md`; plan revision 1, the fidelity review (own pass O1 to O7, independent reviewer R1 to R28, `reviews/00-plan-11-2.md`), revision 2 (031b680); brief `briefs/01-deck-11-2.md`.
- **01, 2026-12-26:** the implementer (in-session, extra-high) began part A at about 01:30 UTC; the 5-hour limit stopped it at 02:15 UTC after the registry entry, `css-112`, `budget.json` and `sims-112` with the seven animations (the script parses; no bench yet). Committed as a work-in-progress checkpoint (6b08541). Resumed after 06:00 UTC with main merged.

To resume after another pause: read ASSIGNMENT.md, this file, the brief, `workshop/reports/01-deck-11-2.md` if it exists, and the implementer's scratch folder `/tmp/claude-0/s/912130567099/scratchpad/impl01` (if the machine kept it); then resume the implementer (or start a new one on the brief from the last checkpoint).
