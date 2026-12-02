# Unit 5 deck 5.4: handoff

**Deck.** `unit5/slides-5-4.html`, Lesson 5.4 Percent composition (TEKS C.8(C)): 27 slides, 183 frames, 12 checks (slides 6 to 13
and 16 to 19); period 1 = slides 1 to 14 (45.75 min), period 2 = 15 to 27 (42.5 min). Built by `python3 build.py 5 4` from
`parts/shared/` and `parts/lessons/5-4/` (markers `01-head-54`, `css-54`, `02-runtime`, `02b-shared`, `sims-54`, `slides-54`); audited
by `python3 suite.py 5 4 --theme both` (add `--matrix` once per workshop). The rejected older deck is in `unit5/old-slides/` and is
never read.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 5.4 the timers are on slides 3 (60 s), 14 and 15 (90 s), 20 (180 s), 22 to 24 (30, 60 and 90 s each: think, talk, write) and 25 (180 s).

**Animations** (`parts/lessons/5-4/sims.html`; the bench is `gen_scratch.py`, 71 scratch slides, one per stage, plus `ironOres` `two`
and `iron` again under slide 13's taller check band, checked by `scratch-check.js`):

| Animation | Stages | Slides |
|---|---|---|
| ballBag | bag, count, guess, balance, share (no number anywhere; the mass slice carries "illustration") | 2 |
| pctBuilder | H2O/atoms, H2O/masses, H2O/sum, H2O/divide, H2O/all; NH3/masses, NH3/result; CaCO3/atoms, CaCO3/masses, CaCO3/divide, CaCO3/all; urea/atoms, urea/result; NaHCO3/masses, NaHCO3/all; C2H6O/answer | 6, 7, 20 |
| pctBar | H2O/glacier, H2O/lab, sums; H2O/atoms, H2O/mass, H2O/why, CO2, H2O2/atoms, H2O2/mass; CH2O, C6H12O6, same | 8, 9, 10 |
| elementMass | Fe2O3/hundred, Fe2O3/sample, Fe2O3/decimal, Fe2O3/multiply, Fe2O3/wrong; urea/given, urea/result; NaCl/spoon, NaCl/limit, NaCl/check; CaCO3/given, CaCO3/result; CuO/given, CuO/result; KNO3/answer | 11, 12, 20 |
| ironOres | two, percent, iron, three, molar, ore | 13 |
| crucible | empty, ribbon, heat, cool, masses, percent; run/readings, run/product, run/percent; compare, low | 16, 17 |
| crucibleErrors | rule, smoke, water, brief, nitride, table ("simulated runs") | 18, 19 |

Every number is computed in `sims-54` from the formulas and the course masses with exact integer arithmetic (percents rounded half
away from zero); the crucible runs come from the reading's model (0.403, 0.388, 0.371, 0.393, 0.412 g; 60.3, 62.6, 65.5, 61.8,
59.0%). `chem.js` checks every placed stage against an independent recomputation.

**Live stages and reduced motion.** 5.4 has no live stage and no turning model: every stage is a tween of 500 to 900 ms to a still
picture. The H₂O and NH₃ molecules of `pctBuilder` are `Deck.spheres` scenes in `atomCounter`'s fixed three-quarter view. Under reduced
motion every stage jumps to its end state (the extras audit checks slide 6's canvas at frame 0).

**Unit 5 color code** (legend on slide 5, 5.1's six entries word for word; plan section 3) and 5.4's additions:

| Quantity | Token | Light | Dark |
|---|---|---|---|
| mass in grams; percent by mass (label line "Percent by mass" and its chips) | `--warm` | #835811 | #e6bd6c |
| amount in moles; the "1 mol of …" chip | `--accent` | #0b5951 | #73c7b4 |
| number of particles; percent of atoms (label line "Percent of atoms", its bars, the ratio chip) | `--e` | #7a2fc0 | #cc99ff (set in `css-54`, as in `css-51`) |
| "illustration", "simulated runs", "lab compound" | `--muted` | #4b5c57 | #a9bab3 |
| the pure MgO line (60.30%), outlines and readings' labels | `--ink` | #1b302e | #e8f0ec |
| the hook's balls (never a quantity color) | `--ball-pp` / `--ball-golf` | #f07a1f / #ffffff | #ff8a33 / #f4f4f4 |

Atoms and segments use the element colors in both themes: CPK H #f4f4f4, C #50565c, N #3a5bf0, O #e3332a; Na #9b5ce0, Mg #86b81e,
Ca #3fa34d, Fe #a8692b, Cu #c88033, Cl #2e9e5b. A label on a segment takes the dark label ink #10201c or white, whichever contrasts
more (dark on H, Ca, Cu: 15.3, 5.3, 5.3:1; white on C, N, O, Na, Fe: 7.4, 5.3, 4.4, 4.2, 4.5:1). The caption "Atom colors show the
element, not the charge." stands under slides 7 and 20. Chip text on its fill reads at least 4.9:1 in light and 5.4:1 in dark; on
the dark animation panel the element fills read 3.1 to 15.2:1 except carbon (2.2:1), which always has an outline or its symbol
(`workshop/artifacts/02/contrast-dark.txt`).

**Slide 13's science** (plan revision 3, the teacher's request). The percents and the kilograms per tonne are for the pure minerals,
and the deck says so on every per-tonne line ("Per tonne of pure mineral …") and says "holds", never "gives": a furnace recovers
less iron than a mineral holds, and a mine reports the percent of iron in the whole ore, so which real ore is richer depends on how
much mineral the rock holds. Iron(II) oxide is drawn as a black powder in a lab dish with the chip "lab compound", never as a rock
or an ore (its mineral, wüstite, is rare and not mined; real samples are Fe₁₋ₓO, in the notes only). The real-ore stage shows a
veined rock with "illustration"; the caption line says "Real ore has rock in it too. It holds less iron than the pure mineral." The
rule card is limited to pure compounds; the check (staged on `two`) asks whether 3 Fe atoms against 2 means 1.5 times the iron
(answer: about 3% more, 723.6 against 699.4 kg).

**Known limitations** (report 01's open questions as accepted in review 01; the 5.1 and 4.1/4.2 limitations also apply):
- Slide 14's summary table zooms by column: the runtime makes each column of a `.g3` table a zoom unit, not each row.
- The extras audit takes the registry's `extras_cfg`, which names the deck's own ids; on the scratch bench it runs by hand with a
  bench configuration (`{"hash": "#6.0", "canvas": "#x06-sim canvas", "block": "x07-lab", "slides": 71}`).
- Iron brown against the grams amber and sodium violet against the particles violet are close in luminance; the deck never shows
  them unlabelled and never puts sodium on a slide that uses the particles violet.
- Lines, curves and polygons drawn straight on the context (the tripod, the tongs, the dish, the rock outlines) are not recorded by
  the overlap instrumentation; they were kept clear of labels by layout and checked on the bench and deck sheets.

**Blueprint form** (`unit5/blueprint.html`, registry `blueprint.form` `"unit5"`): only numbers change. In section `l54`, the deck line
"Deck: 27 slides, with the Honors hydrate at 16. Checkpoints 21 to 24, predictions revisited 25, CER exit ticket 25, self-rating 26."
and the Slides cells of the objectives table (5.4.1 6 to 8; 5.4.2 9 to 13; 5.4.3 16 to 19); in section `matrix`, C.8(C) "Deck 5.4,
slides 6 to 13, 16 to 19". The blueprint prints no check count or period split: xcheck asserts those against the registry and the deck.
