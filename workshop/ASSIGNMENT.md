# Assignment (written by the orchestrator in step 00 from the teacher's start message; the teacher may edit it)

unit: 5
lessons: 5.5                    # one lesson in the start message ("unit 5, lesson 5.5")
mode: in-session, lean          # the orchestrator spawns the implementer as an in-session agent (Opus 5.5) per step; PROTOCOL.md Lean mode
base: main                      # main at bd0ff46 (pull request 4 merged): the reference decks, the generalized kit, workshop/ and the accepted 5.1 to 5.4 decks are all on main
branch: claude/loving-cori-8ru907   # the workshop branch (judgment call 1); created from main at bd0ff46
pull request: none yet (judgment call 2)
reference decks: unit5/slides-5-4.html (the newest accepted deck of the unit, the first reference in lean mode; md5 adb1eab7fade3e6f2f0b30fe42d89e43, 272,338 bytes), unit5/slides-5-1.html (f5bdd830591d8d23583af5409ad4dc98; its turning 3D crystals are the pattern for 5.5's turning molecules), unit5/slides-5-2.html (6e65af0fa5ac3dd4cd087b23cb0120f8), unit5/slides-5-3.html (44876806ce72dfde1cc9639f00d621d2), unit4/slides-4-1.html (ebd342f1ee0e11c47157141cf3b2a59b), unit4/slides-4-2.html (c3fa219a806963f9a66c3baf643153f4).
effort: build extra-high, fix high
periods per lesson: 5.5 → 2 (blueprint lesson map)
kit state: parametrized on the base (KIT.md layout: parts/shared, parts/lessons/4-1, 4-2, 5-1 to 5-4, build.py, suite.py, registry.json, audits/ with the overlap check and the Unit 5 cross-check form, README, docs/handoff-5-1.md to handoff-5-4.md). Verified at setup: build.py with --out reproduces all six registered decks byte-identical (md5s above), git status clean. No generalization step is needed.
rejected deck: unit5/slides-5-5.html on main (the pre-rebuild deck, md5 1e8c6d78220b582e02ed50991f8d5fb2, 842,699 bytes). The deck step moves it to unit5/old-slides/slides-5-5.html first and never reads it.
teacher wishes: none beyond the start message ("Mode: in-session, lean. Base: main.").

## Judgment calls made at setup (for the teacher; say so if any is wrong)
1. **Branch.** ORCHESTRATOR.md names the workshop branch `workshop/unit5-5-5`. This cloud session may push only to its assigned branch, `claude/loving-cori-8ru907`, so that branch is the workshop branch: it starts at main's tip (bd0ff46) and carries only this workshop's commits. Say "use workshop/unit5-5-5" and the work moves there unchanged.
2. **No pull request yet.** The 5.3 workshop opened its pull request only on the teacher's word; this one does the same. Say "open the pull request" and a draft pull request to `main` titled "Workshop: unit 5 deck 5.5" is opened from the branch.
3. **Kit check folded into setup.** The kit is parametrized and the six registered decks rebuild byte-identical (verified here with `build.py --out`), so there is no separate kit step. The build brief opens by re-running the rebuild and confirming the md5s; any difference stops the step.
4. **The Honors boxes.** The blueprint's deck line reads "Deck: 22 slides, extension 12 to 14, Honors combustion analysis 15." RULES.md 6 and 7 put Honors items only in the notes and never on a slide. Combustion analysis and the hydrate's formula go into the notes of the last extension slide, and the blueprint's number then points at that slide (numbers only, RULES 10), as 5.4 did with its hydrate. Say "an Honors slide" if the teacher wants it on screen.
5. **The extension is taught and checked.** Objective 5.5.3 is labeled "Extension" in the blueprint ("taught and practiced, beyond the exact wording of C.8(D)"), and the item bank assesses it (r9 to r12, s6, s7). The deck teaches it in period 2 with checks and a checkpoint, and every extension slide carries the word "Extension" in its section label.
6. **Lesson-local CSS and data.** As 5.1 to 5.4 do, the lesson's CSS (`css-55`, with the dark-theme particle violet copied from `css-51`), the course's atomic masses and the reading's molecule coordinates (NIST CCCBDB and PubChem, as the reading prints them in its page script) live in the lesson's own parts, so the six registered decks stay byte-identical.
7. **unit5/old-slides/README.md.** Its last line names the active decks; the deck step adds `unit5/slides-5-5.html` to it when the 5.5 deck is archived there. Nothing else in that file changes.
