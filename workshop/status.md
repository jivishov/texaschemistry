turn: orchestrator
step: 01 (2.4): build running (implementer, brief 01, phases P2 the deck and P3 verification)
waiting_for: the implementer's P3 report; then the orchestrator's deck review

## Workshop 2.4 (Light and the quantized atom)

- Base main 233f5eac; branch `claude/workshop-unit2-2-4`.
- Rejected deck: `unit2/slides-2-4.html` (md5 51fffad00fe4c9751c0d87a8e1265960) moved unread to `unit2/old-slides/slides-2-4.html` (`git mv`), its line in `unit2/old-slides/README.md`.
- Kit: `build.py --all` on 233f5eac reproduces all 33 registered decks byte-identical (git clean apart from the move).
- Periods: 2 (the blueprint's lesson map); the block's "Deck: 25 slides".
- Reference md5s: `workshop/artifacts/00/md5-base.txt` (33 decks, full md5s). First 8 hex: 1.1 d14ff7e5, 2.1 3e47e582, 2.2 aecc460e, 2.3 a79b1c77, 3.1 fc71d7c2, 3.2 2660c64d, 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d6bab391, 6.3 5a2509cc, 6.4 6304c51d, 6.5 c447f0ac, 6.6 0b10674d, 7.1 5cce4e8e, 7.2 150d619d, 7.3 dc327a29, 7.4 9acd0f50, 7.5 e9fea0b8, 7.6 c0ae6216, 8.1 7ccd1888, 8.2 7e523e22, 8.3 27d7f5a5, 8.4 87f9c922, 8.5 9c9c536e, 8.6 dd1ab0b7, 9.1 80317d1e, 11.1 1b309975.
- xcheck dry run for 2.4: `workshop/artifacts/00/xcheck-dry-2-4.txt`, every item found.

### Steps
- **00, 2026-12-25:** setup (this section, ASSIGNMENT.md).
- **00, 2026-12-26:** lesson sheet `lessons/2-4.md`; plan revision 1 (88161ff3), fidelity review `reviews/00-plan-2-4.md` (own pass and an independent reviewer: 4 blockers, 12 should-fix, 9 nits, all taken), plan revision 2 (64a65d49); brief `briefs/01-deck-2-4.md`.
- **01, 2026-12-26:** implementer started (extra-high) on brief 01; P1 the bench, then a stop for the orchestrator's look.
- **01, 2026-12-26:** P1 bench checkpoint e2fcaec3 (45 stages; scratch-check 1068 of 1068, bench suite 6 of 6); orchestrator bench review `reviews/01-bench-2-4.md`: accepted, both open questions accepted, two optional nits; implementer resumed for P2 and P3.
