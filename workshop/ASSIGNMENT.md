# Assignment (written by the orchestrator in step 00 from the teacher's start message; the teacher may edit it)

unit: 6
lessons: 6.1                    # one lesson in the start message ("unit 6, lesson 6.1")
mode: in-session, lean          # the orchestrator spawns the implementer as an in-session agent (Opus 5.5) per step; PROTOCOL.md Lean mode
base: main                      # main at 416ce40 (pull request 6 merged): the reference decks, the generalized kit, workshop/ and the accepted 5.1 to 5.5 decks are all on main
branch: claude/funny-wozniak-cgvedj   # the workshop branch (judgment call 1); created from main at 416ce40
pull request: none yet (judgment call 2)
reference decks: unit5/slides-5-5.html (the newest accepted deck; Unit 6 has none yet, so 5.5 is the first reference in lean mode; md5 4c00c2f2362c353084281678d3145498; its turning 3D molecules are the pattern for 6.1's moving 3D reactions), unit5/slides-5-4.html (adb1eab7fade3e6f2f0b30fe42d89e43; its balance and crucible drawings are the pattern for 6.1's open and sealed balances), unit5/slides-5-1.html (f5bdd830591d8d23583af5409ad4dc98), unit5/slides-5-2.html (6e65af0fa5ac3dd4cd087b23cb0120f8), unit5/slides-5-3.html (44876806ce72dfde1cc9639f00d621d2), unit4/slides-4-1.html (ebd342f1ee0e11c47157141cf3b2a59b), unit4/slides-4-2.html (c3fa219a806963f9a66c3baf643153f4).
effort: build extra-high, fix high
periods per lesson: 6.1 → 2 (blueprint lesson map)
kit state: parametrized on the base (KIT.md layout: parts/shared, parts/lessons/4-1, 4-2, 5-1 to 5-5, build.py, suite.py, registry.json, audits/ with the overlap check and the Unit 4 and Unit 5 cross-check forms, README, docs/handoff-4-1-4-2.md and handoff-5-1.md to handoff-5-5.md). Verified at setup: build.py with --out reproduces all seven registered decks byte-identical (md5s above), git status clean. No generalization step is needed. The Unit 6 blueprint has its own form (lesson section `l61`, a matrix row per TEKS part that names "Deck 6.1, slides 5 to 14"), which the cross-check audit does not read yet (judgment call 4).
rejected deck: unit6/slides-6-1.html on main (the pre-rebuild deck, md5 3fbca194e371a7e6a0ed782c09d1d464, 927,453 bytes). The deck step moves it to unit6/old-slides/slides-6-1.html first and never reads it.
teacher wishes: none beyond the start message ("Mode: in-session, lean. Base: main.").

## Judgment calls made at setup (for the teacher; say so if any is wrong)
1. **Branch.** ORCHESTRATOR.md names the workshop branch `workshop/unit6-6-1`. This cloud session may push only to its assigned branch, `claude/funny-wozniak-cgvedj`, so that branch is the workshop branch: it starts at main's tip (416ce40) and carries only this workshop's commits. Say "use workshop/unit6-6-1" and the work moves there unchanged.
2. **No pull request yet.** The 5.3 to 5.5 workshops opened their pull requests only on the teacher's word; this one does the same. Say "open the pull request" and a draft pull request to `main` titled "Workshop: unit 6 deck 6.1" is opened from the branch.
3. **Kit check folded into setup.** The kit is parametrized and the seven registered decks rebuild byte-identical (verified here with `build.py --out`), so there is no separate kit step. The build brief opens by re-running the rebuild and confirming the md5s; any difference stops the step.
4. **A Unit 6 cross-check form.** `audits/xcheck.js` reads the Unit 4 and Unit 5 blueprint forms only. The build step adds a `unit6` form (the l61 section and the C.9(A) matrix row) as an audit change, with the 4.1 to 5.5 parser dry runs byte-identical. No shared part changes.
5. **A Unit 6 color code.** RULES.md 8 asks each unit to define its own code in the plan and keep it for the unit. Unit 6 is the first deck of the unit, so the plan defines it (reactants, products, coefficients, subscripts, the atom tally, CPK atoms) and the handoff records it for 6.2 to 6.6.
6. **unit6/old-slides/README.md.** The folder does not exist yet. The deck step creates it with the archived deck and a README in the form of `unit5/old-slides/README.md`, naming the active deck.
