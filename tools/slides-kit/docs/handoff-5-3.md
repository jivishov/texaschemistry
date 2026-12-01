# Unit 5 deck 5.3: handoff

**Deck.** `unit5/slides-5-3.html`, Lesson 5.3 Converting mass, moles and particles (TEKS C.8(A), C.8(B)): 25 slides, 179 frames,
10 checks (slides 6, 7, 8, 9, 10, 11, 14, 15, 16, 17); period 1 = slides 1 to 12 (39.5 min), period 2 = 13 to 25 (46.75 min). Built by
`python3 build.py 5 3` from `parts/shared/` and `parts/lessons/5-3/` (markers `01-head-53`, `css-53`, `02-runtime`, `02b-shared`,
`sims-53`, `slides-53`); audited by `python3 suite.py 5 3 --theme both` (add `--matrix` once per workshop). The rejected older deck is
in `unit5/old-slides/` and is never read.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 5.3 the timers are on slides 3 (60 s), 12 and 13 (90 s), 18 (180 s), 20 to 22 (30, 60 and 90 s each: think, talk, write) and 23 (180 s).

**The 25 slides by period** (minutes from `parts/lessons/5-3/budget.json`, which the timing audit checks against the notes):

| Slide | Title | Template | Footer reference | Frames | Min | Check |
|---|---|---|---|---|---|---|
| **Period 1** | | | | **103** | **39.5** | |
| 1 | Converting mass, moles and particles | `t-cover` | Reading §5.3 | 1 | 0.5 | |
| 2 | Count by the roll | `t-hook` | Reading §5.3 opener | 7 | 2.5 | |
| 3 | One carat | `t-launch` | Reading §5.3 opener | 5 | 3 | |
| 4 | Predict now | `t-routine pn` | Reading §5.3 Before you read | 3 | 2 | (predict-now clicks) |
| 5 | Targets and words | `t-words` | Reading §5.3 Vocabulary | 4 | 2.5 | |
| 6 | From grams to particles | `t-concept cw` | Reading §5.3.1 | 10 | 4.5 | yes |
| 7 | Let the units decide | `t-concept cw c46` | Reading §5.3.1 | 9 | 4.5 | yes |
| 8 | From particles to grams | `t-concept cw` | Reading §5.3.1 | 9 | 4 | yes |
| 9 | The mass of one particle | `t-concept cw` | Reading §5.3.1 | 8 | 3.5 | yes |
| 10 | The one-carat diamond | `t-concept wide` | Reading §5.3.1 | 11 | 5 | yes (in the band) |
| 11 | Scientific notation on a calculator | `t-concept cw` | Reading §5.3.2 | 10 | 4 | yes |
| 12 | One picture: grams, moles, particles | `t-summary s3` | Reading §5.3.1 and §5.3.2 | 9 | 3.5 | |
| **Period 2** | | | | **76** | **46.75** | |
| 13 | Warm-up | `t-turn two` | Reading §5.3.1, §5.3.2 | 5 | 2.5 | |
| 14 | Two entry errors | `t-concept cw` | Reading §5.3.2 | 8 | 3.5 | yes |
| 15 | Divide or multiply? | `t-concept` (58/42) | §5.3.2 | 7 | 3.5 | yes |
| 16 | Atoms in a sample of a compound | `t-concept cw` | Reading §5.3.3 | 11 | 4.5 | yes |
| 17 | Is the answer reasonable? | `t-concept` (58/42) | Reading §5.3.3 | 11 | 4.5 | yes |
| 18 | Convert: I do, we do, you do | `t-example w52` | Reading §5.3.1 and §5.3.3 | 14 | 6.25 | |
| 19 | Checkpoint routine | `t-routine` | Objectives 5.3.1 to 5.3.3 | 6 | 1 | |
| 20 | Checkpoint 1 | `t-routine` | Objective 5.3.1 | 6 | 4.5 | |
| 21 | Checkpoint 2 | `t-routine` | Objective 5.3.2 | 6 | 4.5 | |
| 22 | Checkpoint 3 | `t-routine` | Objective 5.3.3 | 6 | 4.5 | |
| 23 | Predictions and exit ticket | `t-routine t-exit` | Objectives 5.3.1 to 5.3.3 | 8 | 5.5 | |
| 24 | Rate your learning | `t-routine` | All objectives | 4 | 1.5 | |
| 25 | Next | `t-summary tnext` | Missions 5.3 | 1 | 0.5 | |

**Animations** (`parts/lessons/5-3/sims.html`; the bench is `gen_scratch.py`, 74 scratch slides, one per stage, checked by
`scratch-check.js`):

| Animation | Stages (as the deck uses them) | Slides |
|---|---|---|
| nickelChain | bag, roll, rolls, nickels, middle | 2 |
| convMap | map; C/given, C/f1, C/mol, C/f2, C/result, NH3/given, NH3/result (6); C/result, C/wrongM, C/wrongNA, C/combined, suc/given, suc/result (7); H2Ob/given, H2Ob/f1, H2Ob/mol, H2Ob/f2, H2Ob/result, Al/given, Al/result (8); one/ask, one/H2O, one/Cu (9); map, CO2/given, CO2/mol, CO2/molec, CO2/O, CO2/check, Alf/given, Alf/f1, Alf/f2, Alf/result (18) | 6, 7, 8, 9, 18 |
| diamondStone | scale, count, crystal (turns), four, cell, across | 10 |
| calcKeys | notation, small, key, type, neg, diamond, read (11); type, tenEE, paren, fix, ask10 (14) | 11, 14 |
| sizeLine | line, right, divided, ask12, ask12/x (15); zones, clip/ask, clip, careful, timesM, moles46 (17) | 15, 17 |
| atomCount | H2O/formula, H2O/molecules, H2O/H, H2O/all, CH4/H, NaCl/units, NaCl/ions, glu/formula, glu/C | 16 |

**Live stages and reduced motion.** One live stage: diamondStone `crystal`, the 2 × 2 × 2 block of 95 carbon atoms turning slowly;
under reduced motion every stage jumps to its end state and the block holds a fixed three-quarter view. The diamond's close-ups are
still: `four` (the lit atom and its four neighbors, 3 px rings on the neighbors), `cell` and `across` (the 18 atoms that touch the
cell, its 16 bonds and 12 edges in a three-quarter view, yaw −0.505 rad and pitch 0.335 rad, 236 px per cell edge, every sphere 60 px
or more; the edge bar 46 px below the front lower edge; `across` with the stone's top view beside the cell). Spheres are CPK carbon
with "C" on every sphere (ball and stick at 0.6 of the Cordero radius 76 pm in the close-ups, the full radius in the block).

**Unit 5 color code** (legend on slide 5; plan section 3; the same as 5.1):

| Quantity | Token | Light | Dark |
|---|---|---|---|
| mass in grams | `--warm` | #835811 | #e6bd6c |
| amount in moles | `--accent` | #0b5951 | #73c7b4 |
| number of particles | `--e` | #7a2fc0 | #cc99ff (set in `css-53`; the shared dark `--e` is amber #f6d84a) |
| conversion factor / canceled unit | `--muted` / `--bad` | #4b5c57 / #a8402f | #a9bab3 / #f39886 |

Ions keep Unit 4's cation red "+" and anion blue "−" (`--cat`, `--an`); atoms are CPK with the symbol on every sphere and the caption
"Atom colors show the element, not the charge." on slide 16, where ions and atoms share a slide; nickel `--metal`, copper
`--rope`. **Lesson tokens** (`css-53`, never a quantity color):

| Token | Use | Light | Dark |
|---|---|---|---|
| `--stone` | the diamond, clear with pale facet shading | #e4eef3 | #283a42 |
| `--zone-n` | the size line's zone of particle counts | #efe4f8 | #34294a |
| `--zone-m` | the size line's zone of moles | #d9eee9 | #173731 |
| `--zone-g` | the size line's zone of one particle's mass | #f5e8d0 | #3b3120 |

**The lesson's own checks** (beside the shared audits):
- `chem.js` (the suite's `chem` audit): `meta()` of every placed animation at the deck's own stages against the reading's data, the
  label (36 px) and shape (60 px) floors, the animation on screen with each check, the calculator screens against an independent
  evaluator written there, the deck's text facts, and two rules of the 5.3 workshop:
  - **the panel margin** (brief 01a, `PANEL53`, copied into `scratch-check.js`): on every placed stage, read in a reduced-motion page
    through the layout audit's painter instrumentation, every canvas label at its glyph extents (raised and lowered runs included)
    and every recorded shape (half its stroke included) lies 12 px or more inside the inner edge of the animation panel's 2 px border.
    Lines drawn straight on the context (the cell's edge bar, arcs, ticks) are not recorded, so the rule does not cover them;
  - **the diamond's labels** (briefs 01a and 02): `meta().close` counts, at ink level, every "C" with any pixel under an item painted
    after it (a nearer sphere, another atom's bond, the atom's own bond, a ring, the edge bar) and names the atoms. `four`: no "C" under
    a sphere, another atom's bond, a ring or a chip (the lit atom's own bond touches 3% of its "C", as accepted in step 01a). `cell`
    and `across`: the view is three-quarter (each of the three faces in sight 100 px or more); the "C" of the 9 atoms nearest the
    viewer is wholly visible; no "C" is under a bond, a ring, the edge bar or a chip; only back atoms have a "C" partly under a nearer
    sphere (6 atoms, 27% to 67% of the ink), each keeping a quarter of its ink or more.
- `scratch-check.js` (the bench, by hand: `DECK=<scratch deck> OUT=<folder> node parts/lessons/5-3/scratch-check.js`): every stage's
  `meta()` facts, the floors, the live flag, the reduced-motion still frame and the turn with motion on, the calculator, the panel
  margin on all 74 stages and the diamond's label rule.
- `zoomchecks.js` (run by the zoom audit after its two generic checks): every animation host and sub-unit fills 0.6 or more; the word
  cards, the targets and legend, slide 12's table columns, the warm-up and you-do answer rows, each station, arrow label, factor, result
  and struck setup of the map, the diamond's parts, the calculator's screen and keys, the size line's line, zones (one unit with their
  labels), zone labels and pins, the nickel chain's parts, atomCount's parts, every rule card, every routine prompt, slide 16's caption
  and every check card with its options are units.
- `budget.json`: the per-slide minutes the timing audit checks (each period 47 min or less).

**Known limitations** (reports 01, 01a and 02; candidates for a later kit round, all handled by layout in 5.3):
- **The `.zflow` dependency.** `css-53` styles the runtime's re-flow overlay by its class name `.zflow`: the warm-up and you-do rows
  (slides 13 and 18) stack question over answer, and slide 10's band check stacks its options, so they zoom to the full 2.2x. If the
  runtime renames that class, those units re-flow without the rules. A shared re-flow option for long rows would replace it.
- **The 250 × 130 px zoom-unit minimum.** `unit()` in `sims-53` makes every part unit at least 250 × 130 px, growing right and down, so
  a small unit (a forward label, "the given", a zone label line, the left of two pins) can show a cut piece of a neighbor's label
  when zoomed. Smaller units or a clip to the unit's own rectangle are a shared or zoom-audit question.
- **Slide 12's table zooms by column.** The runtime zooms a `.g3` table by column only, so its rows are not zoom units (RULES 4 asks
  for each row or column; accepted in review 01).
- **Covered back labels.** On `crystal` the turning block's back atoms have their "C" behind nearer spheres (the layout audit counts
  them as covered canvas labels, all on that stage). On `cell` and `across` the "C" of 6 back atoms is partly under a nearer sphere
  (the teacher's choice of the angled view, brief 02); the front half's labels are whole. The renderer draws far to near, so inside one
  `D.spheres` scene the overlap check does not test a nearer sphere against a farther label.
- **The cell's edge bar near the panel's bottom border.** In the angled view the bar (46 px below the front lower edge, its ticks to
  1.4 × that) ends about 4 px inside the panel's bottom border: the cell and its bar need about 426 px, the panel gives 419 px inside
  its 12 px margins, and the top spheres keep their 12 px. The bar is a line, outside the panel-margin rule.
- Lines, arcs, arrowheads and markers drawn straight on the context (the map's arcs, the size line's ticks, the cell's edge bar) are
  not recorded by the overlap instrumentation; they are kept clear of labels by layout and checked on the sheets (as in 5.1).
- The limitations of `docs/handoff-4-1-4-2.md` (Escape keyboard lock, offline fonts, narrow screens, projector ratio, zoom re-flow) apply.

**Blueprint form** (`unit5/blueprint.html`, registry `blueprint.form` `"unit5"`): only numbers change. In section `l53`, the deck line
"Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24." and the Slides cells of the
objectives table (5.3.1 6 to 10, 18; 5.3.2 11, 14, 15; 5.3.3 16 to 18; slide 18, the I do, we do, you do, counts under the objectives
it practices, as 5.1 counts its slide 20); in section `matrix`, C.8(A) "Deck 5.3, slides 6 to 10, 18" (after Deck 5.2's part) and
C.8(B) "Deck 5.3, slides 6 to 11, 14 to 18" (after Deck 5.1's part, so 5.1's xcheck reads the same row). The blueprint prints no
check count or period split: xcheck asserts those against the registry (checks 10, periods 1 to 12 and 13 to 25) and the deck.
