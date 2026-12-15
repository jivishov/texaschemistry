# Brief 02d: Slide 18, the weld's pour starts on the press

Step: 02d (fix round on the merged deck) · Kind: fix · Lesson: 6.2 · Effort: high · Time box: this one item, about 1 hour plus the final suite run; no refactoring · Implementer: the 02c agent, continued with its context (or a fresh agent reading report 02c first)

## Goal
Deck 6.2 is on `main` (f006f54, deck md5 `d3ae7f9edff1f52db00c43714aad4fa1`, 200 frames, 88 stages). Report 02c's open question: on slide 18 frame 8, the weld drawing (`s18-weld`, the `railWeld` sim) first appears and starts pouring at once (`pour`, 1.6 s), so its state before the pour is never on screen at rest on slide 18. On 2026-12-15 the teacher wrote, verbatim:

> Do the same for the slide 18 weld pour

"The same" is brief 02c's rule: a stage that moves opens at rest on its own frame, and the next clicker press plays it.

Done means:
- slide 18's weld frame is split into a start frame (the weld at rest, before the pour) and a play frame (the press plays today's pour);
- before and after frames and a press filmstrip show it;
- the full suite passes in both themes with the matrix (0 fails, overlap 0, xcheck 103 of 103);
- the eight other decks are byte-identical;
- the handoff is updated where a fact changes, and report 02d is written.

## Read first
1. This brief, and brief 02c with your report 02c (`workshop/reports/02c-deck-6-2-patterns.md`).
2. `sims.html`, the `railWeld` sim (stages `gap`, `clamp`, `pour`, `trim`), and slides 3 and 18 in `gen_slides.py`.
3. RULES.md 2 (the footer cue never leaks an answer) and 7; `workshop/plan/6-2.md` section 7 (the thermite safety badge on every frame that shows the reaction).

## Build
1. **The start frame: the weld at rest, before the pour.** Preferred: use the existing `clamp` stage (the mold clamped around the gap, the crucible above), the state slide 3 shows right before its pour, so the press plays exactly slide 3's pour and no new stage is needed. If `clamp` cannot serve in slide 18's room (it does not fit, or its "mold" label collides), add a start stage in the sim's own style (for example `pour0`: the `pour` stage's picture at k = 0) and say why.
   - Nothing moves on the start frame; the drawing fades in the way the sim changes stages today.
   - The thermite safety status shows on the start frame exactly as it does on today's pour frame (plan section 7). Say where it is.
2. **Slide 18's frames** (`gen_slides.py`): today's f8 becomes two frames.
   - The **start frame** does today's `hide`/`show` of the scene and side column and shows `s18-weld` with the start stage. Its note, one or two lines: back to the weld from slide 3; the mold is clamped around the gap with the crucible above; the press plays the pour.
   - The **play frame** changes the stage to `pour` and shows the band `s18-roww` ("The iron forms as a liquid near 2500 °C. It joins the rail ends."), so the band arrives with the pour. Keep today's f8 note on it. Its label must not leak anything (RULES 2); the band's existing label "pour" or "the pour" is fine. If the band must show on the start frame for a layout gate, say so.
   - **Minutes:** today's 0.5 min becomes 0.25 and 0.25. Slide 18 stays at 5.0 min; both periods stay at 45.75.
   - Today's f9 (the history card) follows unchanged. The deck goes from 200 to 201 frames. No other slide changes.
3. **Checks** (`chem.js`, `zoomchecks.js`, `facts.js` where they read slide 18 by frame number): move them to the new numbers. Extend 02c's press check to slide 18: on the start frame after a press with motion on (1920 × 1080, 150 ms, 1.1 s, 3 s, both themes) nothing pours (no iron in the mold or the stream); on the play frame the pour runs and ends as today.
4. **The bench** (`gen_scratch.py`, `scratch-check.js`): a scratch slide for the start stage in slide 18's room if that pairing is new, with the same fit, overlap and label assertions.
5. **Handoff:** the frame count and slide 18's two frames under brief 02c's rule.

## Not changed
No other slide, and no wording on any slide. Only slide 18's notes change as above.

## Verify
- `python3 tools/slides-kit/build.py 6 2`: the md5, size, frame count (201) and stage count (88, or 89 with a new start stage).
- The bench: the `scratch-check.js` count.
- `suite.py 6 2 --theme both --matrix --out <scratch>/suite02d`: every audit passes in both themes; the matrix 0 fails per theme; layout overlap 0 in both themes, no baseline; xcheck 103 of 103; timing slide 18 at 5.0 min, both periods at 47 min or less.
- `build.py --all`: the eight reference md5s unchanged.
- A frame-text, cue and notes diff against `d3ae7f9e…` (keep a copy before you rebuild): changes only on slide 18 (the new frame, its cue, its note, the renumbered f9 and f10). List every changed line.
- Searches on the new deck, both 0: the ellipsis and the mole and mass search.
- **Artifacts under `workshop/artifacts/02d/`** (JPEG only, each 800 KB or less):
  - after frames in both themes of the start frame and the play frame (settled after a press with motion on);
  - a filmstrip of the press from the start frame, light theme: 0, 200, 400, 800 and 1600 ms;
  - before frames of today's f8 at 0 and 200 ms after its press;
  - `suite-run.txt`, `zoom-matrix.txt`, `build-all.txt`, `textdiff/`, `progress.md`.

## Constraints
- **Files allowed to change:** `tools/slides-kit/parts/lessons/6-2/**`; `unit6/slides-6-2.html` (rebuilt); `tools/slides-kit/docs/handoff-6-2.md`; `workshop/reports/02d-deck-6-2-weld.md` (new); `workshop/artifacts/02d/**` (new).
- **No shared changes:** no shared part, audit, `build.py`, `suite.py`, registry or blueprint change. If one seems needed, stop and report.
- **Git:** make no git state changes. The orchestrator commits.
- **Rejected deck:** never read `unit6/old-slides/slides-6-2.html`.
- **Gates and text:** never loosen a gate or truncate text.
- **Scratch work** in `/tmp/claude-0/s/651903785307/scratchpad/impl02d`. Leave no stray processes. Keep `workshop/artifacts/02d/progress.md` current.

## Report
Write `workshop/reports/02d-deck-6-2-weld.md` with `templates/report.md`: the change with its frames and stages, the verification, `git status --short`, deviations, open questions. Stop and report.
