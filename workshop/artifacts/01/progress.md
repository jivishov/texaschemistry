# Step 01 progress: deck 8.2 (Electrolytes and nonelectrolytes)

The step's branch. Updated at each checkpoint so a new session can resume.

## Standing rule (the teacher's managing session, 22:49 UTC)
- The decks are used on a laptop and projected on a wall: design and judge for laptop and projector screens at the browser zooms a
  teacher uses. Run the suites unchanged (no edits to shared audits or the matrix).
- A fail that occurs only in a phone-size or only in a tablet-size cell (layout, zoom or any audit with viewport cells) is not
  fixed: list it in the report as "small screen, waived by the teacher's rule", with the audit, cell and slide, and go on.
- Fails at laptop or projector sizes are fixed as before. Never make the projected slide worse to satisfy a small screen; no fix
  rounds or design compromises on small-screen cells.

## Done
- Kit check: `build.py --all` left the tree clean (22 decks byte-identical).
- Bench (checkpoint 1): `tools/slides-kit/parts/lessons/8-2/` with `sims.html` (seven animations, 42 stages, `sim82`),
  `gen_scratch.py`, `scratch.html`, `facts.js`, `scratch-check.js`. Bench suite 6 of 6 PASS; extras by hand PASS. Logs in `bench/`.
- Deck (checkpoint 2): `gen_slides.py` (26 slides, 180 frames, 46.5 + 46.5 min), `slides.html`, `budget.json`, `css.css` (8.1's
  lines 6 and 7 byte for byte, the kept layouts, 8.2's rules), `facts.js` (reads `unit8/lesson-8-2.html`: its text and `COND`;
  34 printed values, 59 slide lines, 33 page phrases), `chem.js` (336 checks, items against `workshop/lessons/8-2.md`),
  `zoomchecks.js` (from the measured zoom records). Registry 8.2: `"built": true`, 69 mentions, extras ids `#6.0`, `s06-p1`.
- Since the bench checkpoint: the sulfate label joined to its ion's zoom unit in `dissoc` (sims.html md5
  9bdb555435bb9a3190c569067efc2bc5); scratch-check rerun PASS 278 checks (scratch md5 b8a6165b79f2cfeaa5d3b51c433432db).
- On the scratch copy of the deck: readability, timing, supgap, fonts PASS; chem PASS in both themes. On
  `unit8/slides-8-2.html`: walk (180 states, max empty 32%), keys (48), extras, chem (336), zoom (717 states, min fill 63%, 19
  explicit checks) and layout (0 overlaps, no baseline) PASS, light, matrix off.
- `docs/handoff-8-2.md` drafted; README's two 8.2 lines added. xcheck dry run on a scratch blueprint copy (the handoff's three
  lines for `l82`, plus the Teach line and the note under the matrix) PASS: every item found.

## Next
- The real xcheck run with the scratch blueprint; the full light suite (matrix off); `build.py --all` (22 other md5s); artifacts
  (sheets, run-sheet PDF, logs, contrast table); look at every sheet; the report.
- Considered: slide 18's answer line dropped "about" twice for the 35-word frame budget; try to restore it.

## Deck md5
- `unit8/slides-8-2.html` 3258bc079d60fe2a4d8538d08a3241dc (307190 bytes, 2603 lines)
