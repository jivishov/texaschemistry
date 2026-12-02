# Assignment (written by the orchestrator in step 00 from the teacher's start message; the teacher may edit it)

unit: 5
lessons: 5.3                    # one lesson in the start message ("unit 5, lesson 5.3")
mode: in-session, lean          # the orchestrator spawns the implementer as an in-session agent (Opus 5.5) per step; PROTOCOL.md Lean mode
base: main                      # main at a2a7414 (pull request 2 merged): the reference decks, the generalized kit, workshop/ and the accepted 5.1 deck are all on main
branch: ccr-e6d1acdf-l1b2cm     # the workshop branch (judgment call 1); created from main at a2a7414
pull request: #5 (https://github.com/jivishov/texaschemistry/pull/5), opened on the teacher's go-ahead after #3 merged
reference decks: unit5/slides-5-1.html (the newest accepted deck of the unit, the first reference in lean mode; md5 f5bdd830591d8d23583af5409ad4dc98, 255,203 bytes), unit4/slides-4-1.html (md5 ebd342f1ee0e11c47157141cf3b2a59b), unit4/slides-4-2.html (md5 c3fa219a806963f9a66c3baf643153f4). The rebuilt 4.3 to 4.5 decks on main are not in the kit's registry and are not opened in this workshop. The 5.2 deck of pull request #3 is not on the base and is not reference.
effort: build extra-high, fix high
periods per lesson: 5.3 → 2 (blueprint lesson map)
kit state: parametrized on the base (KIT.md layout: parts/shared, parts/lessons/4-1, 4-2, 5-1, build.py, suite.py, registry.json, audits/ with the overlap check and the Unit 5 cross-check form, README, docs/handoff-5-1.md). Verified at setup: `build.py 4 1`, `4 2` and `5 1` with `--out` reproduce all three registered decks byte-identical (md5s above), git status clean. No generalization step is needed.
rejected deck: unit5/slides-5-3.html on main (the pre-rebuild deck, 852,721 bytes, md5 ac9d1b192dc940ae9b66ac9b977c69d1). The deck step moves it to unit5/old-slides/slides-5-3.html first and never reads it.
teacher wishes: none beyond the start message ("Mode: in-session, lean. Base: main.").

## Judgment calls made at setup (for the teacher; say so if any is wrong)
1. **Branch.** ORCHESTRATOR.md names the workshop branch `workshop/unit5-5-3`. This cloud session may push only to its assigned branch, `ccr-e6d1acdf-l1b2cm`, so that branch is the workshop branch: it starts at main's tip (a2a7414) and carries only this workshop's commits. Say "use workshop/unit5-5-3" and the work moves there unchanged.
2. **Pull request.** ORCHESTRATOR.md opens a draft pull request at setup. This session opens a pull request only on the teacher's explicit word, so none is open yet; the in-session mode does not need one for turn-taking. Say "open the PR" and a draft pull request to main titled "Workshop: unit 5 deck 5.3" is opened from the workshop branch.
3. **Kit check folded into setup.** The kit is already parametrized and the three registered decks rebuild byte-identical, so there is no separate kit step. The build brief opens by re-running `build.py --all` and confirming the md5s; any difference stops the step.
4. **Parallel 5.2 workshop.** Pull request #3 (branch `claude/blissful-faraday-u7wex6`, deck 5.2, implementer turn) runs from the same main. The two workshops share no lesson part and change no shared part, so neither deck depends on the other: 5.3 copies what it needs from 5.1's parts (the map, the diamond-cubic lattice of the silicon sphere, the NaCl crystal, the ball-and-stick molecules, the nickel), never from 5.2's. Whichever pull request merges second reconciles by hand: the `workshop/` record (ASSIGNMENT, status, log, lessons, plan, briefs, reports, reviews), `tools/slides-kit/registry.json` (one entry each), `tools/slides-kit/README.md` (the deck list), `unit5/old-slides/README.md` (one line each) and one line of `unit5/blueprint.html` (the matrix row "C.8(A) molar mass and grams" holds both the "Deck 5.2" and the "Deck 5.3" part).
5. **Dark-theme particle violet.** As 5.1 and the 5.2 plan: the rule `:root[data-theme="dark"]{--e:#cc99ff}` is copied into the lesson's own `css.css`, so no shared part changes and 4.1, 4.2 and 5.1 stay byte-identical.
6. **Atomic masses stay in the lesson.** The course's average atomic masses that 5.3 needs (CIAAW abridged, as the readings print them) live in the lesson's `sims.html` and `chem.js`, not in `02b-shared.html`.
7. **unit5/old-slides/README.md.** Its last line names the active decks; the deck step adds `unit5/slides-5-3.html` to it when the 5.3 deck is archived there. Nothing else in that file changes.
