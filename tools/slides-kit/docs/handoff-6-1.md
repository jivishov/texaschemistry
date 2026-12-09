# Unit 6 deck 6.1: handoff

**Deck.** `unit6/slides-6-1.html`, Lesson 6.1 Baking soda on a balance (TEKS C.9(A)): 26 slides, 188 frames, 11 checks (slides 6 to
12 and 15 to 18) and 3 Predict-now questions on slide 4; period 1 = slides 1 to 13 (44.5 min), period 2 = 14 to 26 (45.0 min). Built by
`python3 build.py 6 1` from `parts/shared/` and `parts/lessons/6-1/` (markers `01-head-61`, `css-61`, `02-runtime`, `02b-shared`,
`sims-61`, `slides-61`); audited by `python3 suite.py 6 1 --theme both` (add `--matrix` once per workshop). The rejected older deck is in
`unit6/old-slides/` and is never read. Decks 6.2 to 6.6 start from this file.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 6.1 the timers are on slides 3 (60 s), 13 and 14 (90 s), 19 (4 min, the you-do), 21 to 23 (30, 60 and 90 s each: think, talk,
write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/6-1/sims.html`; the bench is `gen_scratch.py`, 69 scratch slides, one per stage, checked by
`scratch-check.js`; `chem.js` checks every placed stage against the independent recomputation in `facts.js`):

| Animation | Stages | Slides |
|---|---|---|
| brickToys | toys, apart, rebuild, drop, back (counts and a level beam, no mass number) | 2 |
| rxnAtoms | water/start, /break, /move, /form, /parts; vinegar/eq, /eqparts, /eqO; count/2H2O, /atoms, /molecules; vinegar/start, /break, /move, /form, /mass; water/massgiven, water/mass; pair/models, /oxygen, /student, /fixed | 6, 8, 11, 12 |
| balanceCups | open/start, open/fizz, jar/start, jar/fizz, both, both/gas, bag/start, bag/swell, bag/buoy | 9, 10 |
| balBench | methane/skeleton, /C, /H, /O, /check; propane/skeleton, /last, /C, /H, /O, /check; copper/skeleton, /nitrate, /silver; ammonia/double, /lowest; peroxide/words, /balanced; nitride/skeleton, /balanced | 15, 16, 19 |
| wordsToEq | sodium/words, /skeleton, /balanced, /start, /form; HCl/words, /balanced; mgo/words, /skeleton, /start, /form; al/words, al/balanced | 17, 18 |

Every tally and change is computed in `sims-61` from the formulas and the lesson's constants. One painter draws every equation
(formulas `--ink` with true subscripts, coefficients `--e` bold, state symbols `--muted`, 36 px or more, one line or broken only after
its arrow). The check frames stage the subject without its answer (`vinegar/eq`, `both`, `water/massgiven`, `pair/student`,
`propane/skeleton`, `peroxide/words`, `HCl/words`, `al/words`); `chem.js` asserts that no answer is on the canvas.

**Live stages, reduced motion and the motion rules.** Two stages are live: slide 12's `pair/models` and `pair/oxygen`, where two
waters and one H₂O₂ rock ±28° about their front view (a 12 s cycle), so the O stays on top and no model turns edge-on; slide 8's models
hold their still view. Every other stage is a tween of 500 to 900 ms to a still picture, except the regroups of slides 6, 11, 17 and 18
(the teacher's remarks, fix rounds 01b and 01c): each key segment eases in and out on its own, lasts 1.0 s or more and peaks at 400 px/s
or less, and the atoms rest at every key. Where a straight path would carry a sphere through another, the path curves in the plane of
the screen (a cubic offset per pivot atom, `SCN` `bends`), and the atoms bonded to the pivot move with it as one rigid group. Slide 6's
move takes 2.85 s and vinegar's 2.4 s (break and form 1.0 s each); slides 17 and 18 go from start to form in one press, three eased
segments with 0.3 s rests (sodium 3.6 s, magnesium 4.0 s). A press during a regroup does not jump: the motion finishes along its own
path, rests 0.3 s, then goes on. A scene's first frame shows its start key at once, and only Next regroups forward (the teacher's
remark, fix round 02b). Under reduced motion every stage is its end state, a scene shows each key without a glide, every model
holds its still view, and Back restores the state exactly.

**The molecules and scenes.** The reading's coordinates (pm) at one scale for the deck, 0.968 px per pm (a hydrogen sphere 60 px
across), with no perspective and no sticks: every sphere has the full Cordero 2008 covalent radius (H 31, N 71, O 66, Na 166, Mg 141 pm;
carbon by its bonds, 76 pm single, 73 pm with a double bond), Na⁺ and Mg²⁺ at their atoms' radii and O²⁻ at oxygen's, so bonded spheres
touch. `sims-61` copies the reading's `MOLS` (NIST CCCBDB and PubChem), `IONS` (drawn, not measured) and the `RX` scenes `water`,
`vinegar`, `sodium` and `mgo` with their sources, atom maps (each product atom is a named reactant atom) and step captions; `facts.js`
proves no atom is lost, repeated or changed, and the tally beside a scene never changes. The scenes keep the reading's view [−10°, 14°]
and four keys (start, break, move, form); only whole particles move, the same at every key (vinegar's Na⁺ +150, +50 pm;
vinegar's acetic acid 35 pm left and 30 pm up at start and break, so the two reactants stand 60 px or more apart (the teacher's
remark, fix round 02a; 61.6 px at both keys, 19.3 px before); sodium's two Na
∓135 pm; mgo's second formula unit +30 pm), so no two particles come within 12 px at any key. Every sphere at every key, every held model
and every sampled angle of a rocking model shows 85% or more of its disc and all of its symbol, with one named exception (`facts.js`
`FLOOR_EXC`): acetic acid's acidic H at `vinegar/start` shows 0.788 of its disc with its whole symbol (the overlap is inside the molecule;
the best rigid turn and view reach 0.836). Every whole water is mirror-symmetric about its H–O–H bisector (2 px, 2°): the models stand
with the O on top (turned −90° about z, still view [28°, 0°]; H₂O₂ the same way), the scene waters lie sideways as the reading places
them (a roll of −14.2°). Acetic acid and acetate take one rigid turn, [173.7°, −42.7°, 8.1°]. Slide 8 frame 4 (`count/molecules`, wide
room only) draws what its line "2 H₂ molecules + 1 O₂ molecule → 2 H₂O molecules" reads: two H₂ and one O₂ at the reading's view
[−32°, 30°], two waters O on top, each group under its term; the side-column frame 5 draws no model. Every scene carries "A model: real
reactions involve vastly more particles. The motion is schematic."; vinegar and sodium add "Ions are drawn the size of their atoms. The
water around them is not shown.", mgo "Ions are drawn the size of their atoms. Each MgO stands for a whole crystal.", and every frame
that draws an ion "Atom colors show the element, not the charge."

**The balances** (`balanceCups`, slides 9 and 10; 5.4's drawing style): a digital balance, its display in `--warm`, under an open cup
(27.20 → 26.68 g, change −0.52 g), a sealed, rigid jar (171.20 g → 171.20 g, change 0.00 g) and a sealed plastic bag (26.20 → 25.86 g,
change −0.34 g). Each change is computed (end − start), no reading shows before the mix, and every stage carries the badge "simulated
readings" (the readings are calculated, not measured). `bag/buoy` draws three upward arrows in `--ink` wholly inside the swollen bag,
10 px or more from its outline, labeled "air pushes up (buoyancy)": a force carries no code color. Slide 11's `vinegar/mass` shows the
jar's 171.20 g before and after, with the tally.

**Unit 6 color code** (plan section 3; legend on slide 5), for 6.2 to 6.6. Unit 6 keeps Unit 5's six legend entries word for word;
6.1 prints the five it uses, "grams (mass)", "particles (number)", "+ cation", "− anion", "atom (CPK color = element)". `--accent` stays
reserved for moles, and "moles (amount)" joins the legend in the first Unit 6 deck that teaches moles.

| Use | Token | Light | Dark |
|---|---|---|---|
| coefficients (bold), the tally's counts, count chips (bricks, molecules) | `--e` | #7a2fc0 | #cc99ff (set in `css-61`, as in `css-51`) |
| masses: balance readings, their changes, slide 11's given masses | `--warm` | #835811 | #e6bd6c |
| moles (reserved; no mole in 6.1) | `--accent` | #0b5951 | #73c7b4 |
| formulas with their subscripts, "+", "→", the side labels, the bag's arrows | `--ink` | #1b302e | #e8f0ec |
| state symbols, label lines, bridges, status badges | `--muted` | #4b5c57 | #a9bab3 |
| the tally's "=" / "≠" and a struck subscript | `--ok` / `--bad` | #1f6e4f / #a8402f | #7fd1a6 / #f39886 |
| charge badges ("+" / "−" in `--on-ion`) | `--cat` / `--an` | #c0391b / #2b55b8 | #ff8a6c / #8fb3ff |
| the hook's bricks (never a quantity color) | `--brick-h` / `--brick-o` | #f4f4f4 / #e3332a | the same |

A coefficient of 1 is not written; its slot keeps its width. Subscripts are part of the formula, the substance's name: they stay
`--ink`, and a changed subscript is struck in `--bad` (slide 12). The tally sits under "Atoms (left | right)", a matched row marked "="
and an unmatched one "≠" (a mark, never color alone). Sides are labeled, not hued: "reactants (used up)" and "products (made)" in `--ink`
with a thin `--line` bracket, "yields" over the arrow. Atoms use the CPK colors in both themes (H #f4f4f4, C #50565c, N #3a5bf0, O
#e3332a), Na and Mg 5.4's colors (#9b5ce0, #86b81e), the symbol on every sphere; Al, K, Cl, Br, Cu and Ag appear only as formula text.
Ions keep their atoms' colors and carry a charge badge in `--cat` or `--an`. Status badges are `--muted` with a dashed outline and an icon
("simulated readings", "Class activity: wear eye protection.", "Simulation only: this mixture explodes when lit." and the four other
safety lines of slides 15 to 18). The brick tokens live in `css-61`; the white brick always has its `--ink` outline. The picked option
(`css-61` only, the teacher's remark in fix round 01b): in Predict now the picked option is filled solid `--accent` with `--slide` text,
its letter badge inverted, the other options at 0.4, no ✓ or ✗; graded checks keep the shared green and red style. Moving this style into
the shared head is a later kit change for the teacher to order. Otherwise `--accent` appears in 6.1 only as the tint of three word-card
icons (`ic-reactant`, `ic-product`, `ic-ptable`). On the final deck every text, chip and badge reads 4.5:1 or more and every sphere
symbol as drawn (fog included) 3:1 or more in both themes (`workshop/artifacts/02/contrast.txt`).

**No moles in 6.1.** The teacher's class meets Unit 6 before Unit 5 ("Remove the Unit 5 issue.", 2026-12-08), so deck 6.1 shows no mole,
molar mass or molar-mass sum on any slide or in any note: a coefficient counts particles, and slide 11 shows equal mass with the tally
and the sealed jar's 171.20 g. Still teaching moles in Lesson 6.1: the blueprint's objectives 6.1.1 ("a number of particles or of
moles") and 6.1.3 ("by adding molar masses"), whose wording stays (numbers only change), and the reading, with its molar-mass sums
(144.06 g, 36.04 g) and its bench's "Change a subscript", which shows the molar mass. Decks 6.2 to 6.6 must not assume that 6.1 taught
moles.

**Answer letters.** Varied in 6.1 on the teacher's word: the checks are answered A 3 times (slides 10, 15, 18), B 4 times (6, 9, 12,
17) and C 4 times (7, 8, 11, 16); Predict now B, C, A.

**Known limitations** (reviews 01 to 01d; the 5.5, 5.1 and 4.1/4.2 limitations also apply):
- Slide 13's summary table zooms by column: the runtime makes each column of a `.g3` table a zoom unit, not each row.
- The vinegar start floor: acetic acid's acidic H at `vinegar/start` shows 0.788 of its disc, the one exception to 85% (above).
- The walk audit waits 1100 ms after each press, so its shots of s6f3, s11f3, s17f7 and s18f4 catch the regroup in motion. Walk checks
  the DOM; the settled states are checked by layout (reduced motion), chem, zoom (settle wait) and the bench.
- The regroups are long: a double tap on slide 6 takes about 4.2 s to settle.
- The legend's fifth entry wraps to a second line on slide 5; nothing overlaps or clips.
- Slide 8 frame 4's two H₂ molecules stand about 25 px apart, so the four H atoms can read as one block; the line above says "2 H₂
  molecules".
- Slide 6's caption "Their bonds break apart." (the reading: "Their bonds break."): three words fill 51% at the 2.2× zoom cap, and RULES 4
  sets 60%.
- The C–O bond-order change from HCO₃⁻ to CO₂ is not drawn: the keys keep bonds by atom pair, the caption names the bond that breaks.
- Lomonosov (slide 10): the deck uses the blueprint's "It was not published at the time."; the reading says "never published".
- CPK carbon on the dark panel reads 2.24:1 (the renderer's stroke 1.17:1); it keeps its CPK color, its lit side (9.04:1) and its white
  symbol, as in 5.5. White H spheres carry the renderer's own stroke (4.26:1 on the light panel), not a `--line` outline (a shared change).

**Blueprint form** (`unit6/blueprint.html`, registry `blueprint.form` `"unit6"`: read as `"unit5"`, except that the deck line reads
"Checkpoint", the Unit 6 blueprint's singular). Only numbers change, in eight places. In section `l61`, the Slides cells of the
objectives table (6.1.1 6 to 8; 6.1.2 9 to 11; 6.1.3 12, 15, 16; 6.1.4 17, 18; the objective wording stays) and the first item of the
card "Slides and missions": "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." (the
other lessons' cards keep the old line); in section `matrix`, C.9(A) "interpret, write and balance": "Deck 6.1, slides 6 to 12, 15 to
18", the union of the four objective cells; in section `package`, "Teacher deck of 21 slides (26 in Lesson 6.1, 22 in Lesson 6.3)."; in
section `assess`, "The three predictions from slide 3 (slide 4 in deck 6.1) are revisited on slide 19 (slide 24 in deck 6.1, slide 20 in
deck 6.3)". The blueprint prints no check count or period split: xcheck asserts those against the registry and the deck (84 of 84).
