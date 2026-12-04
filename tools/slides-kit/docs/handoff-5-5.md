# Unit 5 deck 5.5: handoff

**Deck.** `unit5/slides-5-5.html`, Lesson 5.5 Empirical and molecular formulas (TEKS C.8(D)): 25 slides, 179 frames, 10 checks
(slides 6 to 12 and 15 to 17); period 1 = slides 1 to 13 (43.25 min), period 2 = 14 to 25 (41.5 min). Slides 15 to 17 are the
extension (5.5.3), slide 17's notes hold the Honors combustion analysis. Built by `python3 build.py 5 5` from `parts/shared/` and
`parts/lessons/5-5/` (markers `01-head-55`, `css-55`, `02-runtime`, `02b-shared`, `sims-55`, `slides-55`); audited by
`python3 suite.py 5 5 --theme both` (add `--matrix` once per workshop). The rejected older deck is in `unit5/old-slides/` and is never read.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 5.5 the timers are on slides 3 (60 s), 13 and 14 (90 s), 18 (4 min, the you-do), 20 to 22 (30, 60 and 90 s each: think, talk,
write) and 23 (3 min, the exit ticket).

**Animations** (`parts/lessons/5-5/sims.html`; the bench is `gen_scratch.py`, 72 scratch slides, one per stage, checked by
`scratch-check.js`; `chem.js` checks every placed stage against the independent recomputation in `facts.js`):

| Animation | Stages | Slides |
|---|---|---|
| beadBags | bags, pour, ratio, share, weigh (no number but counts) | 2 |
| reduceFormula | C6H12O6/model, /tiles, /factor, /divide, /result, /half; H2O2/tiles, /result; C6H14/tiles, /six, /result; C4H10/tiles, /result | 6, 7 |
| molFamily | CH2O/one, CH2O/two, CH2O/six, NO2, pairs, CH; simplest, NaCl/cell, NaCl | 8, 9 |
| multipleK | acetic/given, /fit, /divide, /multiply, /check; glucose/given, /result; benzene/given, /result; glycol/result; styrene/given, /result; CH/two; half/given, half | 10, 11, 12 |
| pctToFormula | C2H4/pct, /grams, /moles, /ratio, /formula, /k; NO2/pct, /result; CO2/pct, /wrong, /moles, /ratio; MgO/grams, /oxygen, /result; CH2/moles, /result; Fe2O3/moles, /ratio, /round, /times; third/ratio, /times; C6H12O6/pct, /formula, /k; Fe3O4/pct, /ratio, /times; run/answer | 15 to 18 |

Every molar mass, empirical formula mass, percent, mole amount, quotient and ratio is computed in `sims-55` from the formulas and the
lesson sheet's masses with exact decimal arithmetic, rounded half away from zero. The check frames stage the subject without its
answer (`glucose/given`, `styrene/given`, `half/given`, `NaCl/cell`, and so on); `chem.js` asserts that no answer is on the canvas.

**Live stages and reduced motion.** Two stages are live: slide 8's `NO2` and `CH`, where each model turns slowly (24 s a turn)
because its whole turn fits its slot. A model rocks ±30° where only that fits, and otherwise holds its still view. Every other stage
is a tween of 500 to 900 ms to a still picture. Under reduced motion every stage jumps to its end state and every model holds its
still view.

**The molecules.** The reading's coordinates (pm) at one scale for the deck, 0.968 px per pm (a hydrogen sphere 60 px across), with no
perspective and no sticks: every sphere has the full Cordero 2008 covalent radius (H 31, N 71, O 66 pm), and a carbon takes its radius
from its highest bond order (single bonds only 76, a double bond 73, a triple bond 69 pm), so bonded spheres touch. Every model starts
in the reading's view except glucose: at the full radius the reading's [−36°, 35°] hides three H spheres (one wholly), so its still
view is [−25°, 46°], the nearest view within 20° that keeps a quarter of every disc and of every symbol in sight (`facts.js` asserts
both views and the visible shares).

**The bar model** (`multipleK`, slides 10 to 12; brief 02 item 1, the teacher's question "What do the thick bars represent?"). The
bar is the whole: its label "molar mass · M g/mol" (the compound's own value; "molar mass" alone on the student's illustration,
`half/given` and `half`) sits inside it, centered, in `--ink` at 36 px with at least 12 px of padding. The blocks are the parts: each
is one empirical formula unit, drawn to the same scale, directly under the bar (gap 2 px), left edges aligned, and k of them end at
the bar's right end. A block holds only the empirical formula ("CH₃O"), never its mass (brief 02a): the mass is always the chip
"E g/mol" under the label line "empirical formula mass (mass of …)", which sits 12 px under the blocks on every stage, `CH/two`
included (12 px or more under benzene's "k = 6" chip too); then the k line, the tiles, the check and the result. On `CH/two` the two bars share one scale: benzene's label is inside its bar, acetylene's bar is too short, so its
label sits 12 px past the bar's end, centered on its height and clear of the k chip. The `given` stages draw the bar and one block,
with no count, k or division. One zoom unit, "the bar and the blocks", holds the name, the bar, the blocks and the label line on every
stage but `CH/two`, which keeps its four units. `facts.js` `barModel` asserts all of it on every frame (`chem.js`) and every stage
(`scratch-check.js`), with the bar label and block text at 4.5:1 or more against their fills in both themes. The icons draw the same
model: `ic-sixblocks` (six blocks filling the width under a bar), `ic-ladder` ("g", "mol", "ratio" in the finder's colors, with
arrows), `ic-crucible` (5.4's crucible on a balance reading "0.403 g", slide 16's product mass); their text renders at 36 px on
slide 25. Slide 13's "Empirical formula" header shows `ic-beadmix` (brief 02a): one black, two white and one red bead, the hook's
1 : 2 : 1 mix, in the bead tokens outlined in `--ink`, with no text; `ic-empirical` stays on slides 5 and 25. Every icon's text
renders at 34 px or more on every frame (`chem.js`).

**Unit 5 color code** (legend on slide 5, 5.1's six entries word for word; plan section 3) and 5.5's additions:

| Quantity | Token | Light | Dark |
|---|---|---|---|
| grams, molar masses, empirical formula masses, percents by mass; the bar (tint 45%, 40% in dark, so `--ink` reads 5:1 or more) and the blocks (22%) | `--warm` | #835811 | #e6bd6c |
| moles | `--accent` | #0b5951 | #73c7b4 |
| atoms, subscripts, mole ratios, k and its tiles | `--e` | #7a2fc0 | #cc99ff (set in `css-55`, as in `css-51`) |
| bridges ("÷ 6", "× 2"), "illustration", "simulated run, Lesson 5.4" | `--muted` | #4b5c57 | #a9bab3 |
| struck wrong values and "impossible" | `--bad` | #a8402f | #f39886 |
| the hook's beads (never a quantity color) | `--bead-c` / `--bead-h` / `--bead-o` | #50565c / #f4f4f4 / #e3332a | the same |

Atoms use the CPK colors in both themes (H #f4f4f4, C #50565c, N #3a5bf0, O #e3332a), iron and magnesium in 5.4's colors (Fe #a8692b,
Mg #86b81e), the symbol on every sphere and disc (white on C, N, O, Fe: 7.43, 5.34, 4.4, 4.45:1; dark ink on H, Mg: 15.33, 7.14:1). On
the dark panel the black bead and CPK carbon read 2.24:1, so the bead always has its `--ink` outline (14.38:1) and the carbon its
outline and white symbol. The bar label reads 6.88:1 in light and 5.23:1 in dark, the block text 10.07 and 8.17:1
(`workshop/artifacts/02/contrast-dark.txt`). The caption "Atom colors show the element, not the charge." stands under slides 9, 16,
17 and 18.

**Known limitations** (reviews 01 and 01a; the 5.1 and 4.1/4.2 limitations also apply):
- Slide 13's summary table zooms by column: the runtime makes each column of a `.g3` table a zoom unit, not each row.
- White hydrogen spheres carry the runtime's own stroke (`Deck.spheres`); a `--line` outline is for a later kit round, since it is a
  shared change.
- CPK carbon on the dark panel reads 2.24:1: carbon keeps its CPK color in both themes, with the sphere's outline and its white
  symbol (7.43:1); the black bead has the same color and an `--ink` outline (14.38:1).
- Iron brown against the grams amber (1.4:1 light, 2.51:1 dark) and magnesium green against `--ok` (2.61 and 1.3:1) are close. Fe and
  Mg keep 5.4's colors (plan item 26); a disc always carries its symbol and never sits where a "g" chip is expected.
- A zoomed sub-unit can show a neighbor's box sliced at the view's edge (188 distinct, in 70 sub-units). None shares a line with
  the unit's own text: where a neighbor column would, the ladder's columns (and slides 6 and 7's ÷ bridges) give way to row units.
- The runtime's zoom cue is longer than the frame cue and once wrapped the footer of slides 14 to 17; 5.5 shortened its own labels
  ("Extension", "Warm-up · Reading §5.5.1, §5.5.2") instead of changing the shared runtime.

**Blueprint form** (`unit5/blueprint.html`, registry `blueprint.form` `"unit5"`): only numbers change. In section `l55`, the Slides
cells of the objectives table (5.5.1 6 to 9; 5.5.2 10 to 12; 5.5.3 15 to 17) and the first item of the card "Slides and missions
(`formula`)": "Deck: 25 slides, extension 15 to 17, Honors combustion analysis 17. Checkpoints 19 to 22, predictions revisited 23,
CER exit ticket 23, self-rating 24."; in section `matrix`, C.8(D) "Deck 5.5, slides 6 to 12; extension 15 to 17". The blueprint
prints no check count or period split: xcheck asserts those against the registry and the deck.
