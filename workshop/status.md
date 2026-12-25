turn: implementer
step: 02a (three fixes to deck 3.3, brief 02a) running; step 02 (deck built, 67e48219) accepted with fixes in review 02; step 01 committed as d58ecfd
waiting_for: the implementer's report `workshop/reports/02a-deck-3-3.md`
resume: read workshop/ASSIGNMENT.md, then this file, workshop/plan/3-3.md (revision 2, call 24) and the latest brief, report and review for 3.3 (02a).

## Workshop 3.3 (Electronegativity and reactivity)

- Base main e92ceec; branch `claude/workshop-unit3-3-3`.
- Rejected deck `unit3/slides-3-3.html` (md5 25947058…, 256,809 bytes) moved unread to `unit3/old-slides/slides-3-3.html` with `git mv`.
- Kit check at setup: `build.py --all` exits 0; the 32 registered decks byte-identical; git clean apart from the move. Full md5s: `workshop/artifacts/00/md5-setup.txt`.
- xcheck dry run for `l33` (form "unit5"): every item found; the three C.5(C) rows (ionization energy, electronegativity, reactivity) read together (`workshop/artifacts/00/xcheck-dry-l33.txt`).
- Lesson sheet `workshop/lessons/3-3.md`; plan `workshop/plan/3-3.md` revision 2 (the fidelity review's changes are section 6, calls 14 to 23). Brief 01 (the 3.2 fix), brief 02 (the 3.3 deck).
- Step 01 (teacher's note 8): deck 3.2's slide 17 answer line now "C. Cl 1251, P 1012, Na 496 kJ/mol. In period 3, ionization energy rises left to right."; new md5 bd5dacca03b256d8fb71ee3c00f0ebbc (was 2660c64d…); `build.py --all` showed the other 31 decks unchanged; the suite in both themes with the matrix and the strict flags passed 23 of 23 (24 matrix cells, 0 fails, 0 warnings); review 01 accepted; committed as d58ecfd.
- Step 02 (brief 02): deck 3.3 built, md5 67e48219696c8f1fb37d012e36160871 (25 slides, 175 frames); light suite 16 of 17, xcheck failing only on the blueprint's 12 old 3.3 lines (105 of 105 on the scratch blueprint); commits 64ee96a, 1d0f647, 7c757d3. Review 02: accepted with three fixes (slide 18 steps card, slide 9 "shared pair" chip, slide 17 chip wording) for round 02a.
- The previous workshop's record (3.2, merged as 18418eb) is in `workshop/FINAL.md` and in this file's history.
