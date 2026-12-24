# Step 01 progress: deck 8.2 (Electrolytes and nonelectrolytes)

The step's branch. Updated at each checkpoint so a new session can resume.

## Done
- Kit check: `build.py --all` left the tree clean (22 decks byte-identical).
- Bench: `tools/slides-kit/parts/lessons/8-2/` with `sims.html` (seven animations, 42 stages, `sim82`), `gen_scratch.py`,
  `scratch.html`, `facts.js` (STAGES for all 42), `scratch-check.js`, `css.css` (8.1's copy for now). Registry entry 8.2 appended
  with `"built": false` (needed by `build.py 8 2 --scratch`).
- Bench verified: scratch-check PASS 278 checks; bench suite (walk, back, fonts, zoom, layout, contact; light, matrix off) 6 of 6
  PASS; extras by hand on `#5.0`, `#13.0`, `#17.0`, `#36.0` PASS. Logs and the contact sheet in `bench/`.
- sims.html md5 eae4d1672c71f7d251764439429fe282; scratch deck md5 bf6b18f1f5764c940408203b99dbc94c.

## Next
- B: `gen_slides.py` (plan 8-2 section 5), `budget.json`, `chem.js`, `zoomchecks.js`, `css.css` trimmed to 8.1's lines 6 and 7 plus
  the kept layouts; set `"built": true`; build `unit8/slides-8-2.html`.
- C to F: registry mentions, `docs/handoff-8-2.md`, README lines, xcheck on a scratch blueprint copy, the light suite, artifacts,
  the report.

## Deck md5
- not built yet
