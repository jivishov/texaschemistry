# Unit 5 deck 5.2: handoff

**Deck.** `unit5/slides-5-2.html`, Lesson 5.2 Molar mass (TEKS C.8(A)): 26 slides, 181 frames, 11 checks (slides 6, 7, 8, 9, 10,
11, 12, 15, 16, 17, 18); period 1 = slides 1 to 13 (41.5 min), period 2 = 14 to 26 (45.75 min). Built by `python3 build.py 5 2` from
`parts/shared/` and `parts/lessons/5-2/` (markers `01-head-52`, `css-52`, `02-runtime`, `02b-shared`, `sims-52`, `slides-52`); audited
by `python3 suite.py 5 2 --theme both` (add `--matrix` once per workshop). No shared part changed for 5.2. The rejected older deck is in
`unit5/old-slides/` and is never read.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 5.2 the timers are on slides 3 (60 s), 13 and 14 (90 s), 19 (180 s), 21 to 23 (30, 60 and 90 s each: think, talk, write) and 24 (180 s).

**Animations** (`parts/lessons/5-2/sims.html`; the bench is `gen_scratch.py`, 76 scratch slides, one per stage, checked by
`scratch-check.js`; `facts.js` holds the facts that `scratch-check.js` and `chem.js` both assert):

| Animation | Stages | Slides |
|---|---|---|
| dozenScale | pans, grapes, oranges, one (no masses drawn) | 2 |
| tableCell | cell, labels, mole, wrong, isotopes (carbon-13 ringed), metals | 6 |
| molarBuilder | O2/atom, molecule, seven, name; H2O/formula, count, mult, add, wrong; glu/formula, count, mult, add; CO2/formula, add; NH4SO4/formula, group, count, add, wrong; CaOH2/formula, add | 7, 8, 9, 10 |
| naclUnit | crystal, pair, six (pulled apart 1.9x), atoms, hop, mass | 11 |
| moleBench | bench, count, mass, size, sugar (one bench line, a 10 cm scale bar; zoom unit "the ruler") | 12 |
| atomToMole | one, u, gram, avogadro, dozen, mole, grams, match | 15, 16 |
| massMap | map, H2O/factors; H2O, NaClm, CO2g, glu × given, setup, cancel, result; CaCO3/given, result; H2Om/given, result; O2m/setup, result; one | 17, 18, 19 |

**Live stages and reduced motion.** No stage is live. The NaCl crystal turns only while its stages tween (a yaw per stage) and holds a
fixed three-quarter view at rest. Under reduced motion every stage jumps to its end state and the crystal holds the same fixed view.

**Unit 5 color code** (legend on slide 5; the same as 5.1):

| Quantity | Token | Light | Dark |
|---|---|---|---|
| mass in grams (and in u) | `--warm` | #835811 | #e6bd6c |
| amount in moles | `--accent` | #0b5951 | #73c7b4 |
| number of particles | `--e` | #7a2fc0 | #cc99ff (set in `css-52`, copied from `css-51`; the shared dark `--e` is amber #f6d84a) |
| conversion factor (molar mass) / canceled unit | `--muted` / `--bad` | #4b5c57 / #a8402f | #a9bab3 / #f39886 |
| cation / anion | `--cat` / `--an` | #c0391b / #2b55b8 | #ff8a6c / #8fb3ff |
| the hook's fruit (lesson tokens, `css-52`) | `--grape` / `--orange` | #4f8f2f / #dd7a14 | #8fcf63 / #ffa649 |

Atoms are CPK with the symbol on every sphere and the caption "Atom colors show the element, not the charge" on slides 10 and 11;
a polyatomic ion as 4.2's `polyIons` (a dashed outline and one badge), a neutral Na or Cl atom as 4.1's `ionHop`.

**Inside the borders** (review 01c; `facts.js` `INSIDE` = M 16, P 10, ROW 4). M: every recorded label and shape, and every mark, lies
16 px or more inside the panel's border. P: whatever has its centre in a declared box lies 10 px or more inside the innermost such box.
ROW: a station's icon and word have centre lines within 4 px, both inside the station by P. A mark that names boxes stays clear of
them. A new animation declares its boxes with the helpers in `sims.html`: `panel(g, I, band)` starts the record with the panel border;
`declare(g, kind, name, x, y, w, h, lw)` adds a box (the path the painter strokes, with its line width: station, card, chip, table box,
formula box, outline); `row(g, box, icon, word)` adds a station's header row; `mark(g, name, x0, y0, x1, y1, apart)` adds a line or path
that the painter's record misses. `meta().inside` returns the record. `insideCheck(meta().inside, host.__boxes)` checks every bench
stage (`scratch-check.js`) and every deck canvas frame (`chem.js`).

**Known limitations** (all handled by layout; none is an overlap):
- Slide 12 `sugar`: the lit sucrose cube's top sits 4.5 px under the "342.30 g" chip row (review 01d F5).
- Slide 11 `pair` in the dark theme: the 25 other ions are mixed 50% toward the dark panel, so they read darker, not lighter (report 01b).
- Slide 11 frame 2's note does not yet say the six-neighbor drawing is pulled apart (review 01b F3; not in brief 02).
- Slide 13's four-column picture zooms by columns, not by rows; both would need a runtime option (review 01, decision 1).
- The dark violet and the atomic masses live in the lesson's parts (ASSIGNMENT judgment calls 3 and 4); a shared move is a later kit round.
- The limitations of `docs/handoff-5-1.md` (the ✓ / ✗ badge pseudo-element, canvas strokes outside the overlap record) and of
  `docs/handoff-4-1-4-2.md` apply.

**Blueprint form** (`unit5/blueprint.html`, registry `blueprint.form` `"unit5"`): only numbers change. In section `l52`, the deck line
"Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." and the Slides cells of the
objectives table (5.2.1 6 to 13; 5.2.2 15, 16; 5.2.3 17 to 19); in section `matrix`, the row "C.8(A) molar mass and grams":
"Deck 5.2, slides 6 to 13, 15 to 19" (its "Deck 5.3, …" part is not checked). Of the two C.8(A) rows, xcheck keeps the one that names
"Deck 5.2, slides". The blueprint prints no check count or period split: xcheck asserts those against the registry and the deck.
