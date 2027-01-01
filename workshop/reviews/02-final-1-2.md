# Review 02: deck 1.2, final step

Reviewer: orchestrator. Step: 02 (brief `workshop/briefs/02-final-1-2.md`, report `workshop/reports/02-final-1-2.md`).
Branch `claude/workshop-unit1-1-2`, implementer head 19e0734b (local head equals origin).

## Verified myself

- **Head and status.** `git fetch`, local 19e0734b = origin; `git status --short` empty. The step's 53 changed files are all allowed
  paths: the deck, `parts/lessons/1-2/css.css` and the new `zoomprobe.js`, `README.md`, `docs/handoff-1-2.md`, the blueprint,
  `unit1/index.html`, `unit1/lesson-1-2.html`, `mockups/ui2/units/1/unit.json`, and `workshop/artifacts/02/`, `workshop/reports/`.
  No change to `parts/shared`, the audits, `build.py`, `suite.py`, `registry.json`, other lessons or deck 1.1.
- **Deck.** `unit1/slides-1-2.html` md5 7a25f0d10558a0a11cfa0a82c3cc5f5e, 336,379 bytes. The diff from the gate deck (246e4ac5) is the
  two comment lines of `css.css` only (read).
- **Rebuild.** My own rebuild of every registry deck (34) with `build.py --out` into scratch: 34 of 34 equal to the repo files, 1.2 is
  7a25f0d1, 1.1 d14ff7e5; the tree stayed clean.
- **At rest.** All 193 frames shot again (light, 1920 × 1080) and compared with my 01b shots of the gate deck: 193 of 193 identical.
- **Blueprint.** md5 1418df556e80858c15606b1006517e1e, numstat 10/10, `cmp` equal to my expected file `scratchpad/bp/blueprint.html`.
- **Links.** `unit1/index.html` and `unit1/lesson-1-2.html` change one attribute each, the same markup as 1.1's links (word diff read);
  `unit.json` gains `"1.2": "slides-1-2.html"`. `build.sh` not run.
- **Final suite.** `final-suite.txt` read: 23 of 23, 2,645 s, both themes, matrix on, strict gaps, small screens warn. The matrix
  numbers come from the raw `zoom-light.json` and `zoom-dark.json` (`matrix` key: 12 cells each, 250 states and 121 re-flowed per cell,
  `fails` and `warns` empty in every cell). Overlap 0 in both themes. Nothing waived, nothing fixed.
- **xcheck.** The suite's log reads 100 of 100 for 1.2 (the four objective rows, the three TEKS rows, the deck line, the rate slide).
  My own `suite.py 1 2 --only walk,xcheck` run: walk 193 of 193 at rest, xcheck **100 of 100**; `suite.py 1 1 --only walk,xcheck`:
  xcheck **120 of 120**.
- **Zoom probe.** The three outputs in `artifacts/02/zoomprobe/` equal my `ref/` files byte for byte (`cmp`); `zoomprobe.js` differs from
  my `zorph01a.js` in the first comment line and the relative `require` only; `node --check` passes; the deck holds no "zoomprobe" or
  "zorph".
- **Sheets.** Opened all fourteen: contact light 1a, 1b, 2a, 2b; contact dark 1a, 1b, 2a, 2b; zoom sheet light 1a, 1b, 2; zoom sheet
  dark 1a, 1b, 2. At rest nothing wrong in either theme (the frames are the gate's, pixel for pixel). Zoomed: the finding below.
- **Docs.** `handoff-1-2.md` read in its zoom, limitations and kit-owner parts and the rust paragraph ("The rust box is not a formula",
  2 iron to 4 oxygen is no ratio, the Unit 6 decks must not cite it). README diff read: 5 lines added, 4 extended, as 1.1's.

## Finding C: zoom crops that cut a drawing (by eye, then swept)

The teacher's rule: "check by eye ... for zoom crops that cut a drawing short: the audits miss both." The zoom sheets show one state
per unit type per slide, so most part crops are on no sheet, and no audit looks at them. The runtime clips a sub-unit (a drawing's
part) at its box plus a 12 px pad (`02-runtime.html` lines 243 to 258).

- Seen first in the zoom sheet and the step 02 report's open question: 15.0 u2 "the beaker", whose three leader lines run out of the
  clip to nothing (unit 3 shows the labels alone at 4x). Then in my own shots: 16.5 u2 "the flask on its burner" clips the tripod's
  right foot and the gauze's right end.
- **Sweep.** My probe (`workshop/artifacts/02a/ref/zcrop02.js`, `.py`) zooms every unit of every frame, and for each clipped state
  screenshots the clip and counts ink in a 3 px band inside each edge. 813 zoomed states, 278 clipped, **43 with ink at an edge**
  (`zc02-edges.txt`, marked montages). Triaged by eye at full size:
  - **Allowed by design (24 states):** the bench line and its fill (15.4 u2 and u3, 16.0 to 16.4 u2, 16.8 and 16.9 u2), the plan's
    ground line (the 21 px bands on slide 19), and the side arm from the distillation flask into the next part.
  - **Cuts (19 states; projector and laptop alike, as the zoom is the same at every size):**
    - 15.0 to 15.3 u2 "the beaker": the leader lines (box line 712);
    - 15.5 to 15.9 u2 "the funnel and flask": the tilted pouring beaker shows as a sliver in the corner (line 739);
    - 16.2 to 16.4 u4 "the tags": the union of the two tags cuts the dish in half (line 788);
    - 16.5 to 16.7 u2 "the flask on its burner": the tripod's foot and the gauze (line 786);
    - 16.5 to 16.7 u3 "the condenser and second flask": the second flask cut in half, pieces of the first tripod at the left (line 786);
    - 19.6 u4, the magnet step of the plan: arrow stubs at both edges, the magnet's top on the edge (line 851).
- These are in the gate deck too: I read its zoom sheets in review 01b and missed them, since the sheets show few part crops. They
  are zoom only; the slides at rest are right.

## Verdict
Step 02 is accepted for items 0 to 9 as reported (every number above checked). Finding C is a laptop and projector finding of the
teacher's rule 5. Under the teacher's reply (item 1: a laptop or projector finding is fixed, words unchanged, and recorded in
FINAL.md) it is fixed before the merge: **fix round 02a** (`workshop/briefs/02a-fix-1-2.md`). It changes only the drawings' zoom
boxes, with bench assertions for them, keeps the 193 frames at rest pixel-identical, and reruns the final suite in both themes with
the matrix. The handoff also stops pointing at `workshop/artifacts/` paths, which leave main at the merge.
