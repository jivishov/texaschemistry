# Assignment (written by the orchestrator in step 00 from the teacher's start message; the teacher may edit it)

unit: 5
lessons: 5.2                    # one lesson in the start message ("unit 5, lesson 5.2")
mode: in-session, lean          # the orchestrator spawns the implementer as an in-session agent (Opus 5.5) per step; PROTOCOL.md Lean mode
base: main                      # main at a2a7414 (pull request 2 merged): the reference decks, the generalized kit, workshop/ and the accepted 5.1 deck are all on main
branch: claude/blissful-faraday-u7wex6   # the workshop branch (see judgment call 1); created from main at a2a7414
pull request: see status.md (draft, to main, titled "Workshop: unit 5 deck 5.2")
reference decks: unit5/slides-5-1.html (the newest accepted deck of the unit, the first reference in lean mode; md5 f5bdd830591d8d23583af5409ad4dc98, 255,203 bytes), unit4/slides-4-1.html (md5 ebd342f1ee0e11c47157141cf3b2a59b), unit4/slides-4-2.html (md5 c3fa219a806963f9a66c3baf643153f4). The rebuilt 4.3 to 4.5 decks on main are not in the kit's registry and are not opened in this workshop.
effort: build extra-high, fix high
periods per lesson: 5.2 → 2 (blueprint lesson map)
kit state: parametrized on the base (KIT.md layout: parts/shared, parts/lessons/4-1, 4-2, 5-1, build.py, suite.py, registry.json, audits/ with the overlap check and the Unit 5 cross-check form, README, docs/handoff-5-1.md). Verified at setup: build.py 4 1, 4 2 and 5 1 with --out reproduce all three registered decks byte-identical (md5s above), git status clean. No generalization step is needed.
rejected deck: unit5/slides-5-2.html on main (the pre-rebuild deck, 850,287 bytes). The deck step moves it to unit5/old-slides/slides-5-2.html first and never reads it.
teacher wishes: none beyond the start message ("Mode: in-session, lean. Base: main.").

## Judgment calls made at setup (for the teacher; say so if any is wrong)
1. **Branch.** ORCHESTRATOR.md names the workshop branch `workshop/unit5-5-2`. This cloud session may push only to its assigned branch, `claude/blissful-faraday-u7wex6`, so that branch is the workshop branch: it starts at main's tip (a2a7414), carries only this workshop's commits, and the draft pull request to main comes from it. Say "use workshop/unit5-5-2" and the work moves there unchanged.
2. **Kit check folded into setup.** The kit is already parametrized and the three registered decks rebuild byte-identical (verified here with `build.py --out`), so there is no separate kit step. The build brief opens by re-running `build.py --all` and confirming the md5s before anything else; any difference stops the step.
3. **Dark-theme particle violet.** 5.1 set the particle color (`--e`) to `#cc99ff` in the dark theme by a rule in its own lesson CSS (FINAL 5.1, judgment call 4). 5.2 copies that rule into its own `css.css`, so no shared part changes and 4.1, 4.2 and 5.1 stay byte-identical. Moving it to the shared head is a later kit round.
4. **Atomic masses stay in the lesson.** 5.2 needs the course's average atomic masses (CIAAW abridged, as the reading prints them). They live in the lesson's `sims.html` and `chem.js`, not in `02b-shared.html`, so no shared part changes; 5.3 to 5.5 can move them to the shared part later under the rebuild rule.
5. **unit5/old-slides/README.md.** Its last line names the active decks; the deck step adds `unit5/slides-5-2.html` to it when the 5.2 deck is archived there. Nothing else in that file changes.
