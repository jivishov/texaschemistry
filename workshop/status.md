turn: orchestrator
step: 01 (2.3): plan revision 2 and brief 01 written; the implementer builds the bench, then the deck
waiting_for: implementer 01 (in-session agent)
resume: read workshop/ASSIGNMENT.md, workshop/plan/2-3.md (revision 2) and workshop/briefs/01-deck-2-3.md; the implementer's progress is at the top of workshop/reports/01-deck-2-3.md and in its "[implementer] 01 checkpoint" commits

## Workshop 2.3 (Average atomic mass)

- Base main b94da3e2; branch `claude/workshop-unit2-2-3`.
- Rejected deck: `unit2/slides-2-3.html` moved unread to `unit2/old-slides/slides-2-3.html` (`git mv`), two lines in `unit2/old-slides/README.md`.
- Kit: `build.py --all` on b94da3e2 reproduces all 28 registered decks byte-identical (git clean apart from the move).
- Periods: 1 (the blueprint's lesson map; ASSIGNMENT call 1).
- Reference md5s: `workshop/artifacts/00/md5-base.txt` (28 decks, full md5s). First 8 hex: 1.1 d14ff7e5, 2.1 3e47e582, 2.2 aecc460e, 3.1 fc71d7c2, 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d6bab391, 6.3 5a2509cc, 6.4 6304c51d, 6.5 c447f0ac, 6.6 0b10674d, 7.1 5cce4e8e, 7.2 150d619d, 7.3 dc327a29, 7.4 9acd0f50, 7.5 e9fea0b8, 7.6 c0ae6216, 8.1 7ccd1888, 8.2 7e523e22, 8.3 27d7f5a5, 8.4 87f9c922, 8.6 dd1ab0b7.
- Plan: 19 slides, one period at 46.5 minutes, 8 checks on 6 slides (6, 7, 8, 8, 9, 10, 10, 11), seven animations with 24 stages; the xcheck dry run of the 2.3 entry finds every item with no form change.

### Steps
- **00, 2026-12-25:** setup (this section, ASSIGNMENT.md); lesson sheet `lessons/2-3.md`; plan revision 1, then the fidelity review (own pass and an independent read-only reviewer) and revision 2 (15 changes, listed at the end of plan section 6).
- **01, 2026-12-25:** brief `briefs/01-deck-2-3.md`; implementer started (bench first, stop after P1 for the orchestrator's look at the drawings).
