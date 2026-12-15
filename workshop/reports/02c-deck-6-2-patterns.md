# Report 02c: slide 6, the five patterns start on the press

Step: 02c · Lesson: 6.2 · Commit: none; the orchestrator commits. Working tree on `workshop/unit6-6-2` at HEAD c5899f1 (brief 02c).

## Done

The teacher's remark (2026-12-15): "The animated actions in "Five patterns" load too fast on the slide load and viewer misses the initial state of the squares. Make them start on click." The teacher chose the next clicker press. Each pattern now opens at rest on its own frame, and the next PageDown plays the move, as slide 7's `mgo/start` then `mgo/form` does.

The deck before this step is `33926c8e4a7a1e07b200fde93d93a3a4`. A copy was kept in the scratch folder before the rebuild. I did not open the rejected deck.

### The start and play stages (`sims.html`, `partners`)

| Pattern | Start stage (new) | Play stage (unchanged) |
|---|---|---|
| synthesis | `pattern/synth0` | `pattern/synth` |
| decomposition | `pattern/decomp0` | `pattern/decomp` |
| single replacement | `pattern/single0` | `pattern/single` |
| double replacement | `pattern/double0` | `pattern/double` |
| combustion | `pattern/comb0` | `pattern/comb` |

- **Naming.** The names follow the sim's own `hook/cut0`. `PAT` gains `{of: <play stage>}` entries, each placed before its play stage. The sim's stage comment lists all 19 stages and says what a start stage is.
- **What a start stage draws.** `patPlan` draws the play stage's picture at k = 0: the pattern line, and every tile at its reactant place. For `comb0` that is "fuel" and "O₂" on the left, with no product words. It is the same code path as the play stage's first frame, so nothing jumps at the press.
- **Entering a start stage.** A start stage is not a glide stage (`draw`: `!PAT[s].of`). Entering one from the previous play stage (products at rest) or from the cover, the picture fades in as the sim changes stages; no tile moves.
- **The play stages.** Unchanged: the same paths and 900 ms. A jump, Back or reduced motion still shows the end state.
- **`meta()`.**
  - A start stage reports `start: true`, `play: <its play stage>`, the pattern line, and the reactants as `tiles` (for example `["A","BC"]`; comb `["fuel","O2"]`).
  - Every pattern stage also reports:
    - `drawn.at`: each drawn tile's top-left corner, as painted;
    - `drawn.places`: the reactant (`L`) and product (`R`) place of each tile;
    - `k0`: a dry render of the play stage at k = 0.

### Slide 6's frames (`gen_slides.py`)

Today's f2 to f6 each became two frames: 15 frames on slide 6 (was 10), 200 in the deck (was 195).

| Frame | Stage | Label (cue on the frame before) | Note |
|---|---|---|---|
| f2 start | `pattern/synth0` (with `show`, `hide`, the band card `s06-p0` and `focus`, as before) | "pattern 1" (from the band card, as before) | unchanged ("Synthesis: A + B → AB. …") |
| f3 play | `pattern/synth` | "the move" | "The press plays the move: A + B → AB." |
| f4 / f5 | `pattern/decomp0` / `pattern/decomp` | "pattern 2" / "the move" | unchanged / "The press plays the move: AB → A + B." |
| f6 / f7 | `pattern/single0` / `pattern/single` | "pattern 3" / "the move" | unchanged / "The press plays the move: A + BC → AC + B." |
| f8 / f9 | `pattern/double0` / `pattern/double` | "pattern 4" / "the move" | unchanged / "The press plays the move: AB + CD → AD + CB." |
| f10 / f11 | `pattern/comb0` / `pattern/comb` | "pattern 5" / "the move" | unchanged / "The press plays the move: fuel + O₂ → CO₂ + H₂O." |
| f12 to f14 | as old f7 to f9 (other names, check, answer) | unchanged | unchanged |

- The start frame keeps everything the old frame did. The play frame changes only the stage, and carries the neutral label "the move". So every start frame's cue reads "Next ▶ the move" and names no product (RULES 2).
- **Minutes.** Each of the five 0.25-min frames became 0.125 + 0.125. Slide 6 stays at 4.25 min, its budget. Both periods stay at 45.75 min. `budget.json` is unchanged.
- No wording changed on any slide. No other slide changed.

### Checks moved and added

- **`facts.js` `STAGES`.** There are now 88 rows: each pattern has `pat0(st)` then `pat(st)`.
  - The new start rows check:
    - `start: true` and its play stage;
    - the pattern line;
    - the reactants as tiles, derived from the line;
    - the drawn texts: the line, plus "fuel" and "O₂" for comb and no product word;
    - every drawn tile at its reactant place (0.5 px);
    - `drawn.at` equal to the play stage's `k0`.
  - The play rows add two checks: every tile at its product place at rest, and the play stage's k = 0 tiles at the reactant places.
- **`chem.js`.**
  - `F.STAGES.length` is now 88.
  - New: slide 6 f2 to f11 alternate start and play stages. Every start frame's cue is "Next ▶ the move", and each play frame's note is its line.
  - New, the press check. It reaches slide 6 by PageDown at the walk's conditions (1920 × 1080, F5, motion on) in both themes, starting from f1:
    - each start frame at 150 ms (mid-fade), 1100 ms and 3 s: every tile at its reactant place;
    - each start frame at 1100 ms and 3 s: the pattern line drawn, and the picture equal to the play stage's at k = 0;
    - each play frame at 450 ms: some tile between its places (the move plays on the press);
    - each play frame at 1100 ms and 3 s: every tile at its product place.
  - That is 30 samples per theme. They are saved as `press6` in `chem62-deck.json`.
- **`zoomchecks.js`.** Slide 6's frame numbers changed:
  - animation frames `6:[2,9]` → `[2,14]`;
  - rule card `rg(2,9)` → `rg(2,14)`;
  - caption row `[6,2,7]` → `[6,2,12]`;
  - the header comment.
- **The click audit** has no lesson data for slide 6. The check frames are found by their blocks, so nothing else moved.

### The bench (`gen_scratch.py`, `scratch-check.js`)

- `ORDER` has 88 stages (the `assert` too), with each start stage before its play stage. Each start stage gets a scratch slide in its room (`b1s`): 90 scratch slides (was 85).
- `scratch-check.js` expects 88 stages and 82 stage changes (was 77). The glides now include, each at five moments with motion on:
  - `hook/swap → pattern/synth0`;
  - each `<p>0 → <p>`;
  - each `<p> → <next>0`.
- Fit, overlap, 36 px and 60 px floors, 12 px margin, sub-units and the `STAGES` rows run on the start stages exactly as on the play stages. (The 85% disc rule is for scene spheres. Tiles have none.)

### Handoff (`docs/handoff-6-2.md`)

- **Counts.** 200 frames; 88 stages; partners (19) with the five start stages; the bench 90 slides; the equation-line check 200 frames, 342 sides.
- **The rule.** A new line in the motion section: "a stage that moves tiles or atoms opens at rest on its own frame and plays on the press". It names slide 6's start and play frames and slide 7's `mgo` as the same rule, and the chem press check.
- The labels limitation now names "the move".
- The bench count: `scratch-check.js` "(774 assertions)" became "(814 assertions)", a fact that changed.

## Verification

### Build

`python3 tools/slides-kit/build.py 6 2`:

| Item | Value |
|---|---|
| file | `unit6/slides-6-2.html` |
| md5 | **d3ae7f9edff1f52db00c43714aad4fa1** |
| size | 374946 bytes, 3278 lines |
| slides | 26 |
| frames | **200** |
| stages | **88** |

The repo build and the `--out` scratch build give the same md5.

### The bench (`artifacts/02c/checks/scratch-check.txt`)

`build.py 6 2 --scratch` gives md5 dcf23d7eaa5041a6f7ffcd0ff96b8d5d. **`scratch-check.js`: PASS 814 assertions**, exit 0 (02b: 774).
- 90 slides, 88 stages.
- 74 tweens measured out of 82 stage changes.
- Every partners glide with motion on has 0 overlaps, a 132.5 px margin or more and labels of 36 px or more.

### Final suite (`artifacts/02c/suite-run.txt`)

`python3 tools/slides-kit/suite.py 6 2 --theme both --matrix --out <scratch>/suite02c`: **`== 6.2: 23 of 23 pass, 0 fail, 2970.4 s`**, rc 0.

| Audit | Light | Dark |
|---|---|---|
| walk | 200 states, max empty 15% (s3f6), PASS | 200 states, max empty 15% (s3f6), PASS |
| back | 200 forward, 200 back, PASS | the same, PASS |
| zoom | 816 zoomed states over 200 frames (re-flow 440, transform 376); min fill 61%; Back tests 26; PASS | the same, PASS |
| zoom matrix | 12 of 12 PASS, **0 fails**, 279 states each | 12 of 12 PASS, **0 fails**, 279 states each |
| layout | 200 frames, 28 option lists, clipped 0, **overlap 0 intersections on 0 frames, no baseline**, PASS | the same, PASS |
| contact | 98 + 102 shots, PASS | 98 + 102 shots, PASS |
| zoomsheet | 102 + 9 shots, PASS | 102 + 9 shots, PASS |

Audits that run once:

| Audit | Result |
|---|---|
| fonts | PASS |
| keys | PASS, 48 checks |
| readability | PASS |
| print | PASS: 26 slides, 200 frame lines, 17 PDF pages (16 before: the run-sheet has five more frame lines) |
| render3d | PASS |
| extras | PASS |
| chem62 | **PASS, 323 checks** (02b: 311; +5 start-stage rows, +5 animation-frame rows, +2 new checks) |
| timing | **period 1 45.75 min, period 2 45.75 min** (slide 6: 4.25 min), PASS |
| supgap | 186 pairs, PASS |
| click | 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| xcheck | **103 of 103 pass** |

The matrix summary is `artifacts/02c/zoom-matrix.txt`; its fail-shot folders are empty.

**The new checks on the old deck** (`artifacts/02c/checks/chem-new-on-33926c8e-deck.txt`): the new `chem.js` against `33926c8e` gives FAIL (8):
- the five play rows;
- the placed-stages count (the five start stages are missing);
- the frame-order check;
- the press check.

### `build.py --all` (`artifacts/02c/build-all.txt`, `md5-after-build-all.txt`)

Run in the repo after the suite. The eight reference decks are byte-identical:

| Deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d3ae7f9edff1f52db00c43714aad4fa1 (this step) |

### Text, cue and notes diff against `33926c8e` (`artifacts/02c/textdiff/`)

These are 02b's three tools (`frametext.js`, `cues.js`, `notes.py`; copies in `artifacts/02c/tools/`), run on the kept copy and the new deck. Every changed line is on slide 6.

- **`frametext-diff.txt`.** Slide 6 frames f3 to f14 against old f3 to f9. The frames are renumbered, and the five play frames repeat their start frame's DOM text. f2's text is identical: by a jump it now shows the start at rest, with the same canvas texts `["A + B → AB"]`. One canvas text is new: s6f10 (`comb0`) draws `["fuel + O₂ → CO₂ + H₂O","fuel","O₂"]`, the reactant words at rest. Before, "fuel" and "O₂" showed only mid-tween. No DOM word changed.
- **`cues-diff.txt`.**
  - The five start frames (f2, f4, f6, f8, f10) now read "Next ▶ the move".
  - The play frames f3, f5, f7 and f9 read "Next ▶ pattern 2" to "Next ▶ pattern 5", and f11 reads "Next ▶ other names". These are the cues that f2 to f6 had before.
  - f12 to f14 have the old f7 to f9 cues.
  - No other slide's cue changed.
- **`notes-diff.txt`.** Five new frame notes, "The press plays the move: A + B → AB." to "… fuel + O₂ → CO₂ + H₂O.". The other slide 6 notes moved down by frame number, word for word. The slide notes (aside) are unchanged.

### Searches (final deck)

- `grep -c "…" unit6/slides-6-2.html` gives **0**.
- The mole and mass search of brief 02 gives **0** hits.

### Artifacts (`workshop/artifacts/02c/`; JPEG only, the largest 129 KB)

- **`frames/after-{light,dark}-s6f<F>-<stage>.jpg`.** Slide 6 f2 to f11, reached by PageDown at 1920 × 1080 with F5 and motion on, settled 2.5 s, both themes. The footer cue is in each shot.
- **`frames/filmstrip-light-synth.jpg` and `filmstrip-light-double.jpg`.** One press each (f2 → f3, f8 → f9), light theme. The canvas is captured in the page at 0, 150, 300, 600 and 900 ms after the PageDown keydown (actual times are printed under each image, within 9 ms). At 0 ms the tiles are at rest in their reactant places. At 150 to 600 ms they move. At 900 ms they are in the products.
- **`frames/before-light-s6f2-press.jpg`** (old deck, the press f1 → f2 at 0 and 149 ms: B is already moving at 150 ms) and **`before-light-s6f2-settled.jpg`**.
- `suite-run.txt`, `zoom-matrix.txt`, `build-all.txt`, `md5-after-build-all.txt`, `textdiff/`, `progress.md`.
- **`checks/`:**
  - the bench log;
  - the new chem lines;
  - the new chem on the old deck;
  - `entryscan.txt` (see Open questions).
- `tools/`: the shot, scan and diff scripts.

## Repo state

| File | md5 | Size |
|---|---|---|
| `unit6/slides-6-2.html` | d3ae7f9edff1f52db00c43714aad4fa1 | 374946 bytes |

The reference decks are unchanged (table above). No shared part, audit, `build.py`, `suite.py`, registry or blueprint changed.

`git status --short`:

```
 M tools/slides-kit/docs/handoff-6-2.md
 M tools/slides-kit/parts/lessons/6-2/chem.js
 M tools/slides-kit/parts/lessons/6-2/facts.js
 M tools/slides-kit/parts/lessons/6-2/gen_scratch.py
 M tools/slides-kit/parts/lessons/6-2/gen_slides.py
 M tools/slides-kit/parts/lessons/6-2/scratch-check.js
 M tools/slides-kit/parts/lessons/6-2/scratch.html
 M tools/slides-kit/parts/lessons/6-2/sims.html
 M tools/slides-kit/parts/lessons/6-2/slides.html
 M tools/slides-kit/parts/lessons/6-2/zoomchecks.js
 M unit6/slides-6-2.html
?? workshop/artifacts/
?? workshop/reports/02c-deck-6-2-patterns.md
```

All changed files are in the brief's list. No browser, node or suite process is left running.

## Deviations

None in substance. Three small notes:
1. **Slide 6 f2 and the press check.** The press check starts from f1 (the rule cover), so f2 is entered from the hidden host and fades in from blank. The brief's "from the cover" case is covered this way.
2. **The 450 ms sample.** The brief asked for the play frames at the tween's end. I added a 450 ms sample that requires a tile between its places, to prove the move plays on the press and not on frame entry. For the start frames I added a 150 ms sample (mid-fade): the tiles are already at their reactant places while the picture fades in.
3. **The `meta()` fields.** `meta()` gained the reporting fields `start`, `play`, `k0`, `drawn.at` and `drawn.places` for the tests. Nothing that is drawn changed.

## Open questions

1. **Other stages that move on frame entry with no resting start frame before them** (listed, not changed). The scan is `artifacts/02c/checks/entryscan.txt`, `tools/entryscan.js`. It takes every frame by PageDown at 1920 × 1080 with motion on, and keeps each canvas that still changes after 300 ms, with its stage before and whether its host was shown on the frame before.
   - **Slide 18 f8, `s18-weld` at `pour`.** The weld host is hidden on f0 to f7 and first shown on f8 at `pour`. It tweens from the sim's first stage (`gap`): the mold and the crucible fade in while the stream runs and the iron fills the gap, for 1.6 s, as the frame opens. The `clamp` state is never on screen at rest on slide 18. On slide 3 the same `pour` (f2) follows `clamp` at rest (f1), so it is fine there.
   - **Not listed, and why.** Every other moving stage starts from the picture the frame before left at rest:
     - the hook's dancers (slide 2);
     - the scene regroups (slides 7 to 11 and 18; each scene's first key is drawn at once and only Next regroups);
     - `mgo/start` → `mgo/form`;
     - the beakers (slide 17).
   - **Fades, not moves.** These canvases change on entry from a hidden or different picture, but nothing in them moves: they fade or build in.
     - slide 12 f1, the sorter's ladder;
     - slide 15 f1, the bench;
     - the check-subject equation stages.
