turn: implementer
step: 02 (deck 3.3: bench and build, brief 02) running; step 01 (the teacher's 3.2 fix) built, its suite running, commit pending the orchestrator's review
waiting_for: the implementer's report `workshop/reports/02-deck-3-3.md`; the step 01 suite and report `workshop/reports/01-fix32-3-3.md`
resume: read workshop/ASSIGNMENT.md, then this file, workshop/plan/3-3.md (revision 2) and the latest brief, report and review for 3.3. Step 02's progress is in workshop/artifacts/02/progress.md.

## Workshop 3.3 (Electronegativity and reactivity)

- Base main e92ceec; branch `claude/workshop-unit3-3-3`.
- Rejected deck `unit3/slides-3-3.html` (md5 25947058…, 256,809 bytes) moved unread to `unit3/old-slides/slides-3-3.html` with `git mv`.
- Kit check at setup: `build.py --all` exits 0; the 32 registered decks byte-identical; git clean apart from the move. Full md5s: `workshop/artifacts/00/md5-setup.txt`.
- xcheck dry run for `l33` (form "unit5"): every item found; the three C.5(C) rows (ionization energy, electronegativity, reactivity) read together (`workshop/artifacts/00/xcheck-dry-l33.txt`).
- Lesson sheet `workshop/lessons/3-3.md`; plan `workshop/plan/3-3.md` revision 2 (the fidelity review's changes are section 6, calls 14 to 23). Brief 01 (the 3.2 fix), brief 02 (the 3.3 deck).
- Step 01 (teacher's note 8): deck 3.2's slide 17 answer line now "C. Cl 1251, P 1012, Na 496 kJ/mol. In period 3, ionization energy rises left to right."; new md5 bd5dacca03b256d8fb71ee3c00f0ebbc (was 2660c64d…); `build.py --all` showed the other 31 decks unchanged; the suite in both themes with the matrix and the strict flags was still running at this writing.
- The previous workshop's record (3.2, merged as 18418eb) is in `workshop/FINAL.md` and in this file's history.
