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
- Since checkpoint 2: slide 18's answer line keeps the plan's "about" twice ("C. NaCl: about 18 times the reading with about a
  tenth the solute.", 35 words on the frame); an equation may now break only right after its arrow (each side a no-wrap span),
  so at zoom slide 12's "Finish it" card and option C no longer run past their boxes; slides 9 and 10's footer tag is
  "Conduction", not "Ions carry the current" (plan call 5: nothing on a predict frame answers it).
- Full light suite, matrix off, on md5 0c30474f59c7aa9d4b17dbac932268e1: 16 of 17 PASS in 752.6 s; xcheck fails only on the repo
  blueprint (no `l82` lines yet), as the brief expects. The real xcheck with the scratch blueprint and this walk: 111 of 111 PASS;
  the dry run PASS. `build.py --all`: the 22 other decks byte-identical. No small-screen fail to waive.

- Artifacts: the deck's contact and zoom sheets (JPEG, 800 KB at most each), `runsheet.pdf`, the suite logs, the xcheck logs,
  `build-all.txt`, `contrast.md`. The bench rerun after the sulfate join: scratch-check 278 PASS, bench suite 6 of 6 PASS.
- `docs/handoff-8-2.md` final (layout lessons 14 and 15, the rendered results); `workshop/reports/01-deck-8-2.md` written.

## Fix round 01a (the review of deck 0c30474f)
- Done, not yet suite-verified: R1 `css.css` pretty wrap on the slide, balance on captions and rule cards, `TAILS` in
  `gen_slides.py` joins the last words of five blocks; the review's scan now finds only s16's two table cells and s25's
  rating row (allowed). R2 the scale axis title right-aligned 48 px clear of "0.01" (`facts.js` checks 24 px or more on all
  three stages). R3 caption "The tap water range has no stated temperature." R4 `pure`: eight waters, 4 x 2, 24 px or more
  apart, checked. R5 s24 answer 1 "Pure water is calculated to read about 0.055 µS/cm. Its few ions barely conduct." R6 s23
  curly quotes (the only straight quotes in visible text). R7 exit ticket "Word bank:" 12 px from its first chip.
- Bench rebuilt: scratch-check PASS 278 (sims.html md5 576b384937b4a6b6ffeff00387df3ad4). readability, chem, timing, supgap
  PASS on the new deck.

## Next
- Bench suite (sims.html changed), then the full light suite (matrix off), the real xcheck on the scratch blueprint, build.py
  --all; fresh sheets into `sheets/`; a "Fix round 01a" section in the report; handoff results.

## Deck md5
- `unit8/slides-8-2.html` 0ee805fe60c390e080cc20db6fece99d (308448 bytes, 2611 lines), 01a build, not yet suite-verified
- before 01a: 0c30474f59c7aa9d4b17dbac932268e1 (307400 bytes, 2603 lines)
