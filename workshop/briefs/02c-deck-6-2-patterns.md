# Brief 02c: Slide 6, the five patterns start on the press

Step: 02c (fix round on the merged deck) · Kind: fix · Lesson: 6.2 · Effort: high · Time box: this one item, about 1.5 hours plus the final suite run; no refactoring · Implementer: the 02b agent, continued with its context (or a fresh agent reading report 02b first)

## Goal
Deck 6.2 is on `main` (merge 6d9d485, deck md5 `33926c8e4a7a1e07b200fde93d93a3a4`, 26 slides, 195 frames, 83 stages). On 2026-12-15 the teacher wrote, verbatim:

> The animated actions in "Five patterns" load too fast on the slide load and viewer misses the initial state of the squares. Make them start on click.

Asked how the motion should start, the teacher chose **the next clicker press**: each pattern frame first shows its tiles at rest, and the next PageDown (clicker) press plays the move. Slide 7 already works this way for burning magnesium (`mgo/start`, then `mgo/form` on the press).

Today, on slide 6 frames 2 to 6 (`pattern/synth`, `pattern/decomp`, `pattern/single`, `pattern/double`, `pattern/comb` in the `partners` sim), the tiles start moving the moment the frame opens and reach the products in 900 ms. The reactant arrangement is never on screen at rest.

Done means:
- each of the five pattern frames is split into a start frame (tiles at rest in their reactant places) and a play frame (the press plays today's move);
- before and after frames and a press filmstrip show it;
- the full suite passes in both themes with the matrix (0 fails, overlap 0, xcheck 103 of 103);
- the eight other decks are byte-identical;
- the handoff is updated where a fact changes, and report 02c is written.

## Read first
1. This brief.
2. `workshop/reports/02b-deck-6-2-fidelity.md` (the state you start from).
3. `tools/slides-kit/parts/lessons/6-2/sims.html`, the `partners` sim (`PAT`, `patPlan`, `tilePath`, `draw`), and slide 7's `mgo/start` and `mgo/form` frames in `gen_slides.py` (the convention to follow).
4. RULES.md 2 (the footer cue never leaks an answer) and 7.

## Build
1. **Five start stages in `partners`** (`sims.html`), one per pattern; name them in the sim's own style (for example `pattern/synth0`, or `pattern/synth/start`) and list them in the sim's stage comment.
   - A start stage draws the pattern line and every tile at its reactant place, at rest: exactly the play stage's state at k = 0. For `pattern/comb`, "fuel" and "O₂" on the left, no product words.
   - The play stage starts from that state, so nothing jumps at the press. Entering a start stage from the previous play stage (products at rest) or from the cover, the picture changes the way the sim changes stages today (fade); no tile moves on a start stage.
   - The play stages are unchanged: same paths, same 900 ms, and a jump, Back or reduced motion still shows their end state.
   - `meta()` reports a start stage's tiles at their reactant places (the reactants as `tiles`) and its pattern line.
2. **Slide 6's frames** (`gen_slides.py`): today's f2 to f6 each become two frames.
   - The **start frame** keeps everything the frame does today (`show`/`hide`, the band card, `focus`, the note) with the start stage.
   - The **play frame** changes only the stage, to today's play stage. Give it one neutral label, the same on all five (for example "the move"), so the start frame's cue never names a product (RULES 2). Its note, one line: "The press plays the move: A + B → AB." with that pattern's line.
   - **Minutes:** each of today's 0.25 min frames becomes two frames that sum to 0.25 (for example 0.125 and 0.125). Slide 6 stays at 4.25 min, its budget; both periods stay at 45.75.
   - The deck goes from 195 to 200 frames. No other slide changes.
3. **The checks that read slide 6 by frame number** (`chem.js`, `zoomchecks.js`, the click audit's lesson data if any): move them to the new frame numbers. Add:
   - on each start frame, after a press with motion on (1920 × 1080, 1100 ms and again at 3 s, both themes), every tile is at its reactant place and the pattern line shows;
   - on each play frame, after the tween, the tiles are at their product places;
   - the start stage's drawn tiles equal the play stage's drawn tiles at k = 0.
4. **The bench** (`gen_scratch.py`, `scratch-check.js`): a scratch slide for each start stage (83 to 88), with the same fit, overlap and 85% assertions as the play stages.
5. **Handoff** (`tools/slides-kit/docs/handoff-6-2.md`): the frame and stage counts, and one line on the rule: a stage that moves tiles or atoms opens at rest on its own frame and plays on the press.

## Not changed
- No other slide. In the report, list (do not change) any other stage in the deck that moves on frame entry with no resting start frame before it, so the teacher can decide on them.
- No wording on any slide; only slide 6's notes gain the play frames' lines.

## Verify
- `python3 tools/slides-kit/build.py 6 2`: the md5, size, frame count (200) and stage count (88).
- The bench: the `scratch-check.js` count.
- `suite.py 6 2 --theme both --matrix --out <scratch>/suite02c`:
  - every audit passes in both themes;
  - the matrix has 0 fails per theme;
  - layout overlap is 0 in both themes, with no baseline;
  - xcheck gives 103 of 103;
  - timing: slide 6 at 4.25 min, both periods at 47 min or less.
- `build.py --all`: the eight reference md5s unchanged (4.1 to 6.1, brief 02a's list).
- A frame-text, cue and notes diff against `33926c8e…` (keep a copy before you rebuild). The only changes allowed are on slide 6: the five new frames, the cues that point at them, and their notes. List every changed line.
- Searches on the new deck, both 0: the ellipsis and the mole and mass search.
- **Artifacts under `workshop/artifacts/02c/`** (JPEG only, each 800 KB or less):
  - after frames in both themes of each start frame and each play frame, from a press with motion on, settled;
  - a filmstrip of one press on synthesis and one on double replacement, light theme: 0, 150, 300, 600 and 900 ms after the press, showing the start at rest and the move;
  - before frames of today's f2 at 0 and 150 ms after its press, showing the move starting at once;
  - `suite-run.txt`, `zoom-matrix.txt`, `build-all.txt`, `textdiff/`, `progress.md`.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/6-2/**`;
  - `unit6/slides-6-2.html` (rebuilt);
  - `tools/slides-kit/docs/handoff-6-2.md`;
  - `workshop/reports/02c-deck-6-2-patterns.md` (new);
  - `workshop/artifacts/02c/**` (new).
- **No shared changes:** no shared part, audit, `build.py`, `suite.py`, registry or blueprint change. If one seems needed, stop and report.
- **Git:** make no git state changes. The orchestrator commits.
- **Rejected deck:** never read `unit6/old-slides/slides-6-2.html`.
- **Gates and text:** never loosen a gate or truncate text.
- **Scratch work** goes in `/tmp/claude-0/s/651903785307/scratchpad/impl02c`. Leave no stray processes. Keep `workshop/artifacts/02c/progress.md` current so a new session can continue.

## Report
Write `workshop/reports/02c-deck-6-2-patterns.md` with `templates/report.md`:
- the change, with its frames and the start and play stage names;
- the verification;
- `git status --short`;
- deviations;
- open questions (including the list from "Not changed").

Stop and report.
