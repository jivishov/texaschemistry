# FINAL: Unit 5, Lesson 5.3 deck (Converting mass, moles and particles)

Workshop branch `ccr-e6d1acdf-l1b2cm` over `main` (a2a7414), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. No pull request is open yet (ASSIGNMENT judgment call 2). Turn: **teacher**.

## What is on the branch
- `unit5/slides-5-3.html`: 25 slides, 179 frames, 10 graded checks (slides 6, 7, 8, 9, 10, 11, 14, 15, 16, 17), 3 Predict-now questions, period 1 slides 1 to 12 (39.5 min), period 2 slides 13 to 25 (46.75 min). Built by `python3 tools/slides-kit/build.py 5 3`, never hand-edited. **md5 `44876806ce72dfde1cc9639f00d621d2` (281,102 bytes, 2,560 lines)**, reproduced by the orchestrator's own build.
- `tools/slides-kit/parts/lessons/5-3/`: six animations in `sims.html` (`nickelChain`, `convMap`, `diamondStone`, `calcKeys`, `sizeLine`, `atomCount`), the deck generator `gen_slides.py`, `budget.json`, `chem.js` (346 checks, with the 12 px panel-margin assertion), `zoomchecks.js`, `css.css` (`css-53`, with the dark-theme particle violet), the bench `gen_scratch.py` and `scratch-check.js` (557 assertions).
- `unit5/blueprint.html`: the 5.3 numbers only (the deck line, three Slides cells, the 5.3 parts of two matrix rows; six lines). md5 `6d83b925afd23ae20e049d4fc252458b`.
- `unit5/old-slides/slides-5-3.html`: the rejected deck, moved byte for byte, never read; the README's last line names the active decks.
- Reference decks unchanged throughout: `unit4/slides-4-1.html` `ebd342f1ee0e11c47157141cf3b2a59b`, `unit4/slides-4-2.html` `c3fa219a806963f9a66c3baf643153f4`, `unit5/slides-5-1.html` `f5bdd830591d8d23583af5409ad4dc98`. No shared part changed.
- Kit: `registry.json` with 5.3 built, `README.md` lines for 5.3, `docs/handoff-5-3.md`.
- Workshop record: `ASSIGNMENT.md`, `lessons/5-3.md`, `plan/5-3.md` (revision 2), briefs 01, 01a (with the teacher's screenshots under `briefs/01a/`), 02, their reports and reviews, `log.md`, `artifacts/01`, `/01a`, `/02` (the final sheets in both themes are in `artifacts/02/sheets/`).

## Suite summary (final deck `44876806…`)
`suite.py 5 3 --theme both --matrix`: **23 of 23 PASS** (walk 179 states in both themes, max empty 22%; back; fonts; keys 48; readability; print; render3d; extras; chem 346; timing 39.5 and 46.75 min; supgap; zoom 1,257 zoomed states, min fill 63%, matrix 12 of 12 cells per theme with 415 zoomed states each and 0 fails; click 10 checks, 3 Predict-now, 51 assertions; layout 0 intersections in both themes with no baseline; xcheck 75 of 75; contact and zoom sheets in both themes). Bench: 6 of 6 audits, scratch-check 557 of 557. 5.1's xcheck after the blueprint change: 60 of 60. The orchestrator re-ran walk, xcheck (5.3 and 5.1), chem and readability on the final bytes: identical results.

## Judgment calls for the teacher (all made; say the word to change any)
1. **Hook**: count by the roll (5.1's bag of nickels, 200.0 g rolls of 40), the roll as the middle stop, as the mole is.
2. **Slide 7** splits 46/54 (RULES 3 names 52/48 or 58/42) so the three setup options keep their stacked fractions on one line at 36 px.
3. **The diamond cell** at an angle (the teacher's choice B): six back atoms' "C" partly hidden by nearer spheres; every front "C" fully visible.
4. **The cell's edge bar** ends about 4 px above the panel's bottom border (inside it). Say "fix the bar" for a short round that moves it beside a vertical edge and extends the margin check to lines.
5. **Wording tightened** on slides 14 and 15 and in the checkpoints for the 35-word frame budget; meaning and numbers unchanged.
6. **Dark theme**: particles violet `#cc99ff` by a rule in the lesson's own CSS, as 5.1 does.

## Left for later (not in this branch)
- Pull request https://github.com/jivishov/texaschemistry/pull/3 (the 5.2 workshop) runs from the same main. Whichever merges second reconciles by hand: the `workshop/` record, `registry.json`, the kit README, `unit5/old-slides/README.md` and one blueprint line (the "C.8(A) molar mass and grams" row holds both the "Deck 5.2" and the "Deck 5.3" part).
- Kit round: `suite.py --only xcheck` on a fresh folder crashes instead of running or requiring the walk; the 250 × 130 px zoom-unit minimum shows cut pieces of neighbouring labels; the `.zflow` dependency in lesson CSS; tables zoomed by column only; the panel-margin assertion could move into the layout audit for every deck.
- `unit5/blueprint.html` sections `l52`, `l54`, `l55` keep their old deck lines for their own workshops.

## Merge state (2026-12-02)
- Pull request 3 (deck 5.2) merged into `main` at 22:26 UTC on 2026-12-01; on the teacher's go-ahead this branch then: removed `workshop/artifacts/` and the brief 01a screenshots; merged `main` (2683411); reconciled the shared files so they hold both decks (`registry.json` with every entry equal to its source branch, the kit README, `unit5/old-slides/README.md`, the blueprint row "C.8(A) molar mass and grams" with "Deck 5.2, slides 6 to 13, 15 to 19; Deck 5.3, slides 6 to 10, 18"); kept 5.3's `workshop/` record (5.2's step files stay in main's history at 2683411; `lessons/` and `plan/` keep both lessons; `log.md` keeps both workshops' lines); switched on the 5.3 Slides link in `unit5/index.html` (one line, CRLF kept).
- Verified after the merge: `build.py` reproduces all five registered decks byte-identical to their committed files (4.1 ebd342f1…, 4.2 c3fa219a…, 5.1 f5bdd830…, 5.2 6e65af0f…, as on `main`; 5.3 44876806…); xcheck on the merged blueprint: 5.1 60 of 60, 5.2 53 of 53 (after a light walk, 181 states, PASS), 5.3 75 of 75; no conflict markers in the tree; every resolved file keeps its line endings.

## Merge instruction
1. The teacher says **"merge"** (or "fix the bar" first, which reopens a short fix brief).
2. On "merge", one last commit on the workshop branch removes `workshop/artifacts/` and `workshop/briefs/01a/` (the screenshots) and switches on the 5.3 Slides link in `unit5/index.html`, as main did for 5.1; nothing else changes.
3. The orchestrator opens a pull request from `ccr-e6d1acdf-l1b2cm` to `main` titled "Workshop: unit 5 deck 5.3" on the teacher's word, and the teacher merges it (or tells the orchestrator to). Nobody pushes to `main` directly.
