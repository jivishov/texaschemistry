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
  My own `--only walk,xcheck` runs on 1.2 and 1.1: PENDING.
- **Zoom probe.** The three outputs in `artifacts/02/zoomprobe/` equal my `ref/` files byte for byte (`cmp`); `zoomprobe.js` differs from
  my `zorph01a.js` in the first comment line and the relative `require` only; `node --check` passes; the deck holds no "zoomprobe" or
  "zorph".
- **Sheets.** Opened: contact light 1a, 1b, 2a, 2b; contact dark 1a, 1b, 2a, 2b; zoom sheet light 1a, 1b, 2. PENDING: the dark zoom
  sheets.
- **Docs.** `handoff-1-2.md` read in its zoom, limitations and kit-owner parts and the rust paragraph ("The rust box is not a formula",
  2 iron to 4 oxygen is no ratio, the Unit 6 decks must not cite it). README diff read: 5 lines added, 4 extended, as 1.1's.

## Found by eye (in progress)

- s15f0, zoom unit 2 "the beaker": the three leader lines run out of the crop to nothing; unit 3 shows the labels alone at 4x.
  Part box `sims.html` line 712 ends at the beaker's wall plus 10 px; the leaders reach the labels at the wall plus 40 px.
- s16f5, zoom unit 2 "the flask on its burner": the crop clips the tripod's right foot and the gauze's right end (and the side arm,
  which the next unit carries). Part box `sims.html` line 786 ends at the flask's right edge plus 10 px; the tripod is wider.
- A sweep of every clipped zoom state (my probe `scratchpad/zcrop02.js` and `.py`): PENDING.
