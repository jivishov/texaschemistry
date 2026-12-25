# Unit 8 deck 8.4: handoff

Deck `unit8/slides-8-4.html`, "How fast a solid dissolves", Lesson 8.4, TEKS C.11(C). 26 slides, 190 frames, two periods (slides 1 to 13, 44.25 min; slides 14 to 26, 46.75 min), 12 checks on 11 slides (slide 16 holds two), 7 animations with 41 stages. Built from `workshop/plan/8-4.md` (revision 2) and `workshop/lessons/8-4.md` on the pattern of decks 8.1 and 8.3. It adds `--area`, `--cut`, six trace tints and three drawing tints to the Unit 8 color code.

**State at the final step (brief 02), 25 December 2026: deck md5 `87f9c922c64fdba694476e9df2d37bc7`, 319,108 bytes, 2,770 lines. Accepted by the teacher at the gate as 7bb4fdbb; step 02 changed only slide 12's Units card (its equation as eqline pieces, for the zoom) and two light-theme colors (chip grounds under `--area` and `--temp`, the sun's rays); the words of every frame are unchanged. The final suite, both themes, zoom matrix, `--strict-gaps --small-screens-warn`, passes 23 of 23, xcheck 117 of 117 on the repo's blueprint with this lesson's lines.** Tallies: `workshop/reports/02-final-8-4.md`. The parts are in `parts/lessons/8-4/`, the settings in `registry.json` (unchanged).

## Slides

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question | |
| 2 | hook: two wet towels on a line, one folded, one open (more surface dries sooner, not more) | `towel` |
| 3 | launch: sugar in a mug of hot tea and a pitcher of iced tea; prediction (60 s); CK-12's sentence; two questions; the driving question | `tea` |
| 4 | Predict now: three questions, answered on slide 24 | |
| 5 | targets (two periods), seven words with Spanish cognates, the color legend | |
| 6 | dissolving happens at the surface: water strikes the crystal | `surface` (`crystal`, `hit`) |
| 7 | warmer water: more frequent, harder collisions | `surface` (`warm/still`, `warm`) |
| 8 | stirring: fresh water carried to the surface | `surface` (`still`, `stir`) |
| 9 | a sugar cube and granulated sugar of the same mass | `pieces` |
| 10 | three ways to speed it up, side by side | `surface` (`three`) |
| 11 | cutting a 1 cm cube in half along each edge: 8 cubes, 12 cm² | `cube` (`whole` to `cut2`) |
| 12 | 1 mm cubes: 1,000 cubes, 60 cm²; I do, we do (a 2 cm cube cut into 0.5 cm cubes) | `cube` (`mm/still`, `mm`, `wedo`) |
| 13 | period 1's summary: the chain of five rows; the write card (90 s) | `cube` (`sum`, `sum/blank`) |
| 14 | warm-up (90 s) | |
| 15 | three glasses of tea race to the same 5 g; stirred traces | `trace` (`tea3` to `stir`) |
| 16 | a jar with 250 g of sugar levels off at 203.9 g; stirring; 40 °C; oxygen (Lesson 8.3) | `trace` (`jar/still` to `jar/warm`) |
| 17 | testing stirring: a test that changes two variables, then a fair plan; the variables table | `fair` (`flaw/still` to `end`) |
| 18 | timing the beakers: three trials each, the spread | `fair` (`time`, `repeat`) |
| 19 | I do, we do, you do: checking a recipe against the solubility (4 min) | `trace` (`ex/ido/still` to `ex/wedo`) |
| 20 to 26 | routine, three checkpoints, predictions revisited and exit ticket (3 min), rating, next | |

Check letters: 6 B, 7 A, 8 C, 9 A, 10 C, 11 B, 12 A, 15 B, 16 A (rate or amount) and C (oxygen), 17 B, 18 A. Predict now: B, A, C.
Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.
Objectives: 8.4.1 slides 6 to 10; 8.4.2 slides 11, 12; 8.4.3 slides 15, 16; 8.4.4 slides 17, 18.
Every check stands alone on a cover, its options in one row or stacked, with the answer line on the next frame. Honors: slide 16's box ("leaving and returning balance"), pointed to from slide 1's notes.

## The animations, stage by stage

No stage runs live: every stage is a still picture, and a change of stage is one eased tween of **1,000 ms or less** (`dur` in `sims.html`; with reduced motion the new picture stands at once). What leaves fades out over the first 45% of a tween and what arrives fades in over the last 45%. A stage that moves opens at rest on its own frame and plays on the next press. Each `meta()` returns the facts that `facts.js` checks (41 stages). The model captions are HTML lines under each picture (`p.simcap[data-cap]`), written by the animation.

**`towel`** (slide 2; caption "An everyday model: two towels on a line.")
- `wet` (500 ms): a clothesline between two posts; two towels of one size and tint (`--towelw`, darkest along each lower edge), three drips under each; one folded over the line (two layers of half the towel, the same length), one open and pinned by two pegs; chip "just as wet"; the sun high.
- `later` (1,000 ms): the open towel dry (`--towel`), no drips; the folded one still dark along its lower edge, two drips; the sun high.
- `dry` (1,000 ms): both dry, no drips; the sun low. No canvas word says which dried first or that the same water left.

**`tea`** (slide 3; caption "A kitchen example. Nothing in the lab is ever tasted.")
- `pour` (500 ms): a mug of hot tea (handle outside the wall, steam above the rim) and a pitcher of iced tea (three ice cubes that float, each top a tenth of its height above the surface, the rest under it; a spout at the rim), both `--tea` over the water, on a table; a heap of sugar grains on each inner floor; "hot tea", "iced tea".
- `later` (1,000 ms): the mug's grains gone; the pitcher's grains still on its floor, three of them smaller.

**`surface`** (slides 6, 7, 8 and 10; caption "A sketch, not to scale. Real particles are far smaller and more numerous.")
- `crystal` (500 ms): a block of 64 px `--solute` squares (6 by 3, `--ink` edge) on the floor of the water; five flat waters with short motion lines around it, none touching.
- `hit` (1,000 ms): two waters strike the top face; the two top corner squares break away into the water as discs; leader labels "surface" and "inside".
- `warm/still` (500 ms): four waters with short motion lines, one particle leaving; "room temperature".
- `warm` (1,000 ms): longer motion lines, three waters touching the surface, three particles leaving; "warmer".
- `still` (500 ms): a crowd of dissolved discs in the water just over the block; "dissolved sugar crowds the water at the surface".
- `stir` (1,000 ms): a curved flow arrow over the block; the crowd moves off downstream; two fresh waters at the surface; "fresh water is carried to the surface".
- `three` (500 ms): three panels side by side, "Not stirred", "Stirred", "Warmer", each with the reading's line. No join arrows and no counters anywhere.

**`pieces`** (slide 9; caption "A drawing of what is seen, not a measurement.")
- `same` (500 ms): a sugar cube (three-quarter view, `--solute` faces, `--ink` edges) and a heap of granulated sugar on a table, chip "the same mass"; "sugar cube", "granulated sugar".
- `drop/still` (900 ms): two beakers of water, one chip "same water, same temperature", the cube on one floor and the heap on the other; "not stirred".
- `drop` (1,000 ms): the grains gone; the cube smaller, still on its floor.

**`cube`** (slides 11, 12 and 13; no model caption: the numbers are exact)
- `whole` (500 ms): a 1 cm cube in a fixed isometric view, outside faces `--solute`; "edge 1 cm" at the left with a leader to the left vertical edge, the chip "each face 1 cm²" at the top right with a leader to the top face, "area 6 cm²" at the bottom right (area values `--area`). The numbers spread over the room the cube will explode into, so the frame is not a third empty, and the cube keeps one scale on slide 11.
- `cut2/still` (700 ms): cut lines across every visible face at the half; "2 pieces along each edge". The whole cube's three numbers stay.
- `cut2` (1,000 ms): the 8 cubes move apart, 0.5 cm sideways and 0.9 cm up, so in the isometric view no piece hides another and every new face on the cut at half height shows whole; the faces a cut makes `--cut`, a leader "new faces" to one of them; chips "8 cubes, each 0.5 cm", "each 1.5 cm²", "12 cm² in all".
- `mm/still` (500 ms): the 1 cm cube with a 10 by 10 grid on each visible face; "10 pieces along each edge".
- `mm` (900 ms): an inset "one 1 mm cube, enlarged" (60 px or more), "6 × (0.1 cm)² = 0.06 cm²", "1,000 cubes", "60 cm² in all".
- `wedo` (500 ms): a 2 cm cube with a 4 by 4 grid, "edge 2 cm", "cut into 0.5 cm cubes"; no count and no area (the we do asks both).
- `sum/blank` (500 ms): two cubes, "1 cm cube" and the gridded "cut into 1 mm cubes", "the same mass"; no area (the write card asks the ratio). `sum` (900 ms): the same with "6 cm²" and "60 cm²". Slide 13 shows `sum` beside its chain and `sum/blank` on the write frame.

**`trace`** (slides 15, 16 and 19; two caption lines, one zoom unit: "A simulation from a stated model, not measured data." and "Time is in model units.", on every stage but `tea3`)
- The chart: horizontal axis "Time (model units)", vertical axis "Sugar dissolved (g per 100 g of water)" (`--warm` title across the top left), 4 px axes, 36 px tick labels, light gridlines. Each trace is its sample's tint, 6 px, stirred solid and not stirred dashed. Reference lines are 3 px `--warm`, "added" dotted and "solubility" dash-dot, each labeled in the column right of the chart. Vessel icons name each sample at the left of the chart (slides 15 and 16) or in the column right of it (slide 19, whose room is narrow).
- `tea3` (500 ms): three glasses large, "iced, 0 °C" (ice), "room, 20 °C", "hot, 80 °C" (steam), a lump on each floor; "each: 5 g of sugar in 100 g of water"; no chart. The glasses are 240 px wide at 15%, 50% and 85% of the room.
- `axes` (900 ms): the glasses shrink to icons; the empty chart, 0 to 6 g against 0 to 70, the dotted "5 g added".
- `race` (1,000 ms): the three unstirred traces draw from left to right, each named at its end; all level at 5 g (tEnd 10.16, 40.94, 65.15); the lumps gone from the icons.
- `stir` (1,000 ms): the iced and hot dashed traces fade out, the room dashed trace stays, the three stirred traces draw (tEnd 2.54, 10.23, 16.29); still 5 g; names in a key with a line sample each.
- `jar/still` (900 ms): the chart on 0 to 300 g against 0 to 800; a jar icon "20 °C, 250 g of sugar in 100 g of water"; dotted "250 g added", dash-dot "solubility at 20 °C: 203.9 g"; no trace.
- `jar` (1,000 ms): the unstirred trace levels off at 203.9 g; chip "46.1 g stays solid".
- `jar/stir` (1,000 ms): the stirred trace draws, levels sooner at the same 203.9 g; a rod in the jar icon.
- `jar/warm` (1,000 ms): the 40 °C jar's unstirred trace levels off higher, at its solubility line (238.1 g); chip "34.2 g more".
- `ex/ido/still` (500 ms), `ex/ido` (1,000 ms): slide 19's I do jar (300 g in 150 g of water at 20 °C, stirred) against the 20 °C solubility; its sugar per 100 g of water as a dotted line (200 g); the stirred trace levels there, below 203.9 g; chip "all can dissolve, given time".
- `ex/wedo/still` (900 ms), `ex/wedo` (1,000 ms): the we do jar (90 g in 40 g of water at 30 °C, stirred) against 219.5 g; the trace levels at the solubility; 225 g per 100 g appears only on `ex/wedo`.

**`fair`** (slides 17 and 18; caption on `repeat` only: "A sketch of the idea, not measured times.")
- `flaw/still` (500 ms): beakers A and B (water `--solvent`, sugar `--solute` squares on each floor), a chip column under each (sugar, water, temperature, stirred); A hot and stirred (a glass rod in it), B cold and not stirred.
- `flaw` (900 ms): the two chips that differ ringed in `--ink`, a band "two variables changed".
- `plan` (1,000 ms): both 5 g of sugar, the same volume of water, 20 °C; A not stirred, B stirred (the rod in B); one chip ringed, "only this differs".
- `end` (1,000 ms): "next day": both clear, no solid; "no solid left in either".
- `time` (900 ms): fresh sugar on each floor ("a new trial"); a stopwatch beside each beaker, "time until all dissolved".
- `repeat` (900 ms): one shared time line with no numbers between the beakers, A's three trial marks above it and B's three below, each group with a bracket "spread"; the groups apart along the line.

## What 8.4 adds to the Unit 8 color code

Everything of `handoff-8-1.md`, "The Unit 8 color code", stays, with 8.3's `--temp`. 8.4 declares in `parts/lessons/8-4/css.css` (lines 17 and 18):

| meaning | token | light | dark | always with |
|---|---|---|---|---|
| surface area | `--area` | #6a7a00 | #c8d43a | the unit cm² or mm²; the cube's area chips; the legend badge |
| iced tea, 0 °C | `--t0` | #0a6aa3 | #5cbcf2 | the name at the trace or in the key, °C in `--temp` |
| room tea, 20 °C | `--t20` | #2a7a2e | #6fd37a | as above |
| hot tea, 80 °C | `--t80` | #c2185b | #ff7aa8 | as above |
| the 20 °C jar (and slide 19's I do jar) | `--j20` | #4f3fbf | #a99cff | as above |
| the 40 °C jar | `--j40` | #b0207a | #ff7ac0 | as above |
| slide 19's 30 °C jar | `--j30` | #3d7d00 | #93d94a | as above |
| the faces a cut makes (fill) | `--cut` | #f9cbd5 | #6e2a3e | "new faces" in words where first drawn; `--ink` on it 9.63 and 8.77 |
| tea (fill) | `--tea` | #d8a062 | #6b4220 | "hot tea", "iced tea"; no meaning |
| a dry towel, a wet towel (fills) | `--towel`, `--towelw` | #b9dbe6, #5b93ab | #4f7f90, #2a4f5e | the towels are named beside them; no text on a towel |

### Contrast in both themes (step 02, measured on the final deck)

Measured in Chromium on the built deck in each theme, with the deck's own tokens and `D.mix`, each drawing's colors resolved as `sims.html` paints them; the full table (122 drawing rows and every text node of all 190 frames) is `workshop/artifacts/02/contrast.txt`. Text needs 4.5 : 1; a shape 3 : 1 by its fill or by its outline; a stroke 3 : 1 on its ground.

| token, as text | light: on `--slide`, `--card`, its chip | dark: on `--slide`, `--card`, its chip |
|---|---|---|
| `--area` | 4.68, 4.78, 4.58 | 10.92, 9.61, 7.87 |
| `--t0` | 5.72, 5.83 | 8.38, 7.38 |
| `--t20` | 5.25, 5.35 | 9.52, 8.38 |
| `--t80` | 5.76, 5.87 | 7.26, 6.39 |
| `--j20` | 7.37, 7.51 | 7.50, 6.60 |
| `--j40` | 6.18, 6.30 | 7.42, 6.54 |
| `--j30` | 4.98, 5.08 | 10.35, 9.12 |
| `--warm` | 6.11, 6.23, 5.40 | 10.01, 8.82, 7.22 |
| `--temp` | 4.97, 5.07, 4.52 | 8.44, 7.43, 6.08 |

| drawing (ground: the panel, mix(`--card`, `--slide`, .5), unless named) | light: fill, edge | dark: fill, edge |
|---|---|---|
| towel: the dry towel (`--towel`) | 1.45, 13.80 | 3.79, 14.38 |
| towel: the wet towel (`--towelw`), its lower edge | 3.35 and 5.93, 13.80 | 1.89 and 1.43, 14.38 |
| towel: pegs (`--card2`), posts (`--mud`) | 1.09 and 3.52, 13.80 | 1.01 and 1.86, 14.38 |
| towel: the sun (`--oil`), its rays (5 px, no edge) | 1.52, 13.80; rays 3.26 | 3.72, 14.38; rays 5.48 |
| towel: drips (`--towelw`) | 3.35, 13.80 | 1.89, 14.38 |
| tea: the tea (`--tea`) | 2.28, 13.80 | 1.93, 14.38 |
| tea: ice, grains (on `--tea`) | 2.08 and 1.83, 6.05 | 1.53 and 1.10, 7.47 |
| tea: steam (`--muted`, 5 px) | 7.02 | 8.23 |
| surface: crystal squares, O atoms (on `--solvent`) | 1.02 and 3.55, 11.24 | 1.17 and 2.53, 9.61 |
| surface: motion lines (`--muted`, 4 px), flow arrow (`--ink`, 6 px) (on `--solvent`) | 5.71, 11.24 | 5.50, 9.61 |
| cube: `--solute` faces (top, right) | 1.25 and 1.98, 13.80 | 1.75 and 1.41, 14.38 |
| cube: `--cut` faces (top, right) | 1.43 and 2.27, 13.80 | 1.64 and 1.34, 14.38 |
| cube: grid lines (`--ink`, 2 px, on `--solute`) | 11.05 | 8.23 |
| cube: the inset (`--card`), chips (`--muted` edge) | 1.01 and 1.15, 7.02 | 1.07 and 1.31, 8.23 |
| trace: the six tints as 6 px traces (solid or dashed) | 5.04 to 7.45 | 6.83 to 9.74 |
| trace: reference lines (`--warm`, 3 px), axes (`--ink`, 4 px) | 6.18, 13.80 | 9.42, 14.38 |
| trace: gridlines (`--line`, 2 px; light on purpose, recorded only) | 1.54 | 1.78 |
| fair: beakers (`--solvent`), stopwatch dials (`--card`) | 1.23 and 1.01, 13.80 | 1.50 and 1.07, 14.38 |
| fair: rod core (on `--solvent`); time line, marks, brackets, rings (`--ink`) | 1.08, 11.24; 13.80 | 1.29, 9.61; 14.38 |

- Every shape reaches 3 : 1 by its `--ink` (or `--muted`) edge; the fills are kept soft on purpose and carry no meaning alone. `--towel` with `--ink` is 3.80 in dark (no text on a towel).
- **Two light-theme fixes in step 02** (`sims.html`; the dark theme's colors are unchanged, its shots pixel-identical): a chip's ground is `chipBg`, mix(edge, `--card`, .9) made lighter only as far as every word on it needs for 4.5 : 1 (`--area` was 4.14 and `--temp` 4.39 on the old ground; now 4.58 and 4.52); the sun's rays are `--oil` mixed toward `--ink` until 3 : 1 on the panel (.25 gave 2.39; light now .40, 3.26).
- The symbol O, `#ffffff` on the Unit 8 oxygen `#e3332a` (8.1's `EL`, both themes), is 4.40 : 1: large bold text (36 px, 700), 3 : 1 by WCAG 2, but under 4.5. Neither white nor `#10201c` reaches 4.5 on that red; the element colors are the unit's, so it is left as in 8.1 to 8.3.
- HTML text: in light every visible text node is 4.68 : 1 or more (the legend badge cm², `--slide` on `--area`), in dark 6.96 or more. The options not chosen on an answer frame are dimmed to opacity .4 by the shared rule `.check.done .opt:not(.right)` (2.47 to 3.41), on purpose. The picked option (8.4's style: `--slide` on `--accent`) and the timers are in `contrast.txt`.
- `--ink` on the fills: `--cut` 9.63 and 8.77, `--tea` 6.05 and 7.47. The nearest code hue of each new tint is 19° or more away (closest: `--t0` and `--an`, 19° dark). `chem.js` asserts the token contrast and the 15° rule in the theme it runs in; `workshop/artifacts/01/contrast.txt` is the step 01 table.

Rules for 8.5 and 8.6:
- The trace tints name samples, not substances: a later lesson that draws a sugar trace reuses them for the same samples.
- `--towel` with `--ink` is 3.80 in the dark theme: never write on a towel.
- Number values on cards stay `--ink`; the colors are on the canvas, the axis titles and the legend (as 8.3).
- The slide 5 legend gains the badge `i.i-a` (cm² on `--area`), the `--cut` swatch "new faces" and the trace line "each glass or jar: its own color", "solid: stirred", "dashed: not stirred".

## Data

`facts.js` copies the lesson sheet's data ("Data the deck may use"): sucrose's solubility at 0 to 100 °C, the page's dissolving model (`U2.soln.dissolve`: rate constants by temperature, the stir factor, the lump and the grains) and its nine runs (the tea glasses, the jars, the recipe jars), the cube areas, oxygen at 0 and 30 °C (14.62 and 7.56 mg/L, Lesson 8.3), the missions. `chem.js` compares them with the page itself (`window.LIVE`, `U2.U8`, `U2.soln.dissolve`, items, worked examples, glossary, anticipation guide, missions) and with the sheet's bold right options. Every number on a slide is on a `NUM` line of `facts.js` (91 lines) or is not a quantity (a timer, a step or question number, an objective code, a slide list).

## The rate model and its tEnds

The traces of `trace` are runs of the page's own model, `U2.soln.dissolve(g, cs, {T, stir, n})`, which `facts.js` copies byte for byte with `DIS = {K: 0.1, stir: 4, dbl: 30, near: 0.01}`:
- the rate is a · (g − c)^(2/3) · max(0, 1 − c/cs), with a = K · ∛n · (4 when stirred) · 2^((T − 20)/30): it grows with the exposed area, four times when stirred, doubles every 30 °C and falls to zero near saturation (the factors are chosen, not measured);
- the final amount is min(g, cs), "ran out" when g ≤ cs and "saturated" otherwise; tEnd is the first time the amount reaches 99% of the final. Time is in model units.
- The sheet's tEnds (model units, not stirred / stirred): iced 0 °C 65.15 / 16.29; room 20 °C 40.94 / 10.23; hot 80 °C 10.16 / 2.54; the 20 °C jar 533 / 133; the 40 °C jar 654 / 164; slide 19's I do jar 1119 / 280 (only the stirred trace is drawn); the we do jar 985 / 246 (stirred drawn); 300 g at 20 °C 369 / 92 (a check, not drawn). Levels: every tea glass 5 g; the jars 203.9 g and 238.1 g (46.1 g and 11.9 g solid; 34.2 g more at 40 °C); the I do jar 200 g, the we do jar 219.5 g.
- `facts.js` recomputes every drawn trace (final, why, tEnd within 0.5% of the sheet) and `chem.js` compares the model with the page's own `U2.soln.dissolve`.

## Bench and checks

- The bench (`gen_scratch.py` → `scratch.html`, `scratch-check.js`): one scratch slide per stage, in the room the deck gives it (41 slides). The geometry assertions (`facts.js`, `GEO`) are the plan's physical sense: each towel's top edge on the line, the pegs on the line and on the open towel, the folded towel's two layers the same length, a wet towel darkest along its lower edge, every drip below its towel and above the ground, the sun high then low; grains on the inner floors and inside the walls, the ice floating (each cube's top 5% to 15% of its height above the surface, its bottom below it, inside the walls, under the rim and the spout tip, apart), the steam above the mug, the handle outside it; the crystal's squares touching on the floor, discs and waters inside the water and clear of each other and of the block; the cube and the heap on the table, then on their inner floors under the water line; the 8 pieces drawn back to front with no intersecting boxes, new faces only on the cut planes, the face the leader names 60 px or more across and not covered; gridlines inside their face; the 1 mm cube in its inset at 60 px or more; every trace name in its trace's tint, the key, every name and chip clear of the lines; the rod inside the beaker above the floor, the stopwatches outside the beakers, both groups of trial marks on the one time line.
- Its numbers: `scratch-check.js` PASS 708 checks at the final step (696 at the build step; 01a added the iced glass's float check and the other glasses' "no ice" check) (every stage in its room, reduced motion and in real time: at rest 150 ms, 1.1 s and 3 s after entering; every tween 1,000 ms or less; the overlap and label-against-line checks at six moments of every change); `suite.py 8 4 --deck <scratch> --only walk,layout,contact`: 3 of 3 (41 states, max empty 36% with the gate off, 0 overlaps). Sheets in `workshop/artifacts/01/bench/`.
- `chem.js`: 385 checks (67 host-frames, 190 frames; 382 at the build step, then 01a's guard, section 9, three checks): labels 36 px, shapes 60 px, the 12 px margin, a zoom sub-unit, the room; the 41 stages' facts where placed and in the plan's order; every moving stage entered from its still; the numbers; predictions before outcomes and no cue naming an outcome; the checks (letters, one right option, feedback, the sheet's right option or a tightening of it); notes, timers, Honors, safety; contrast and hue.
- `zoomchecks.js`: 18 explicit checks (67 host-frames on 15 slides, 34 cover frames, 12 lone checks, caption rows, model captions, the cards and rows of slides 1 to 5, 13, 14, 17, 19 to 26, the sub-units of every animation).

## Blueprint lines this lesson added (step 02, after the gate)

In `unit8/blueprint.html` (Unit 6 form; handoff-8-1, "Blueprint form"), six edits and nothing else (`workshop/artifacts/02/blueprint-edits.diff`, 9 lines):
- the Teach line: "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.4;";
- the `l84` objectives table: a `<th style="width:12%">Slides</th>` header cell, and the last cells 8.4.1 "6 to 10", 8.4.2 "11, 12", 8.4.3 "15, 16", 8.4.4 "17, 18";
- the `l84` "Models and missions" card, after the item-bank line: `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>`;
- the matrix row C.11(C) rate of dissolution: a last cell "Deck 8.4, slides 6 to 12, 15 to 18";
- the note under the matrix: "(Lessons 8.1, 8.2, 8.3 and 8.4 so far)".

The `XCHECK_DRY=1` runs before and after (`workshop/artifacts/02/xcheck-dry-before.txt`, `xcheck-dry-after.txt`): the 8.1, 8.2 and 8.3 blocks are byte-identical; only 8.4's block changes, from two items not found to every item found. xcheck passes 117 of 117 for 8.4 on the repo's blueprint.

The registry's `blueprint` entry: section `l84`, next `l85`, form `unit6`, `teks_rows` C.11(C) 8.4.1 to 8.4.4; `"checks": 11`, the slides that hold a check (xcheck counts slides; slide 16 holds two checks).

## What 8.5 and 8.6 copy from 8.4, and what they replace

- **The `sim84` contract** (8.3's `sim83`, renamed) and the crop helpers (`fitCrops`, `enclose`, `apart`, `chipAt` with `g.mark`), unchanged: copy them whole.
- **The trace painter** (`tplan`, `taxes`, `refText`, `nameOf`, `jarText`, the key and the placer) over the page's model (`dissolve`): copy its conventions as they are: each sample's trace in its own tint at 6 px, **solid for stirred and dashed for not stirred**; **thin reference lines** (3 px `--warm`, "added" dotted, "solubility" dash-dot) labeled in the column right of the chart; names at the trace's end or in a key with a line sample, vessel icons beside the chart. Replace `TS` (the stages: axis, reference lines, traces, icons, chips) for other samples. A trace is only drawn from the model's own run: never smooth it.
- **The cube drawing** (`isoBox`, `isoHex`, `faceGrid` and the exploded pieces with their back-to-front order, the `--cut` faces only on the cut planes, the inset for a piece too small to see): copy it for any cut or ground solid; keep one scale for a whole cube and its pieces, and spread the numbers over the room the pieces will take rather than zooming the whole cube.
- **The `chem.js` guard** (section 9: one visible line per `.stack`, no two text blocks that are not nested overlapping by more than 4 × 4 canvas px, no line box that starts with a bare unit or ends with "per" or with a blank whose unit starts the next line): copy it whole into each later deck's `chem.js` until the layout audit closes the gap below ("For the kit's owner"); only its unit list may need new units.
- **The checks**: `facts.js` (`NUM` lines, rounding half up, `GEO` and its `floats()` rule), `chem.js` and `zoomchecks.js` are 8.3's pattern; replace the data and the assertions.
- **Replace**: the stages, captions and samples of each animation, the data, the slide text and the registry entry; the `towel`, `tea`, `surface`, `pieces` and `fair` drawings are 8.4's own and are not meant for reuse beyond their painters' helpers.

## Layout lessons of this render

1. **A legend that waits for its frame takes no room.** On slide 5 the legend (`.blk`) shows only on the last frame; while hidden it kept its row, and the word cards left the body 37% empty. `display:none` until its frame (`.t-words>.body>.legend.blk:not(.on)`) brings it to 3%.
2. **A raised ² leaves a flex legend.** The shared rule `#stage sup{font-size:max(.78em,34px)}` with `top:-.5em` lifts the ² of "cm²" 15 px above the legend's top edge (walk: "<sup> leaves its container"); a lesson rule `.legend sup` loses to `#stage sup`. Give the legend room above its first row (`#s05-leg{padding-top:26px}`); never smaller type.
3. **Fill the column without changing scale.** Slide 11's whole cube left the frame 58% empty. Zooming the whole cube would make the pieces look smaller than the cube on the next press, against "the same mass". Its three numbers spread over the room instead, two with leaders, and stay while the cut lines are drawn (24%).
4. **A predict caption needs about 26 characters to zoom.** A caption row zooms (re-flow) to 2.2 at most; "Which is gone first?" (20 characters) filled 53%. The predict row keeps its setup words: "Neither is stirred. Which is gone first?". 8.3's shortest rows were 26 characters.
5. **Two short caption lines zoom as one unit.** Slide 19's model caption lines stood as two units in the side column; "Time is in model units." alone filled 46%. They are one `.capgrp`, as in the band of slides 15 and 16.
6. **A table row re-flows at its own width.** The re-flow clone keeps a row's table layout at `width:auto`, so a long cell makes the row wider than the slide's 60 px margins even at 1x (zoom: "re-flowed text at x1.00 outside the 60 px margins", slide 17's controlled variables). A `<br>` after a comma bounds the cell's width; on the slide it is also the better line break.
7. **A cue must not name an outcome** (8.3's lesson 4): slide 11's last caption was labeled "8 cubes"; it is "pieces apart".
8. **Equations end at their result.** "300 g × 100 g ÷ 150 g = 200 g per 100 g" broke after "=" in slide 19's I do card at full size. The equation now ends at "= 200 g" (one no-wrap span on each side of "=", as `eqline`), and "per 100 g" follows as text. The same on the we do line.
9. **No last line of one word** (handoff-8-2 lesson 16): 8.2's `text-wrap-style` rule (pretty on the slide, balance on captions and rule cards) left five one-word last lines, joined with `&nbsp;` (`TAILS`) or a no-wrap span around a blank's last words ("because ____.", "= ____ g.", "only ____ g."). A blank is an inline block, so a line can break right after it: keep its period with it.
10. **The readability register binds rule cards** (FK 8 or less): "Water molecules strike the particles of the solid." read at 10.4; "Water strikes the particles of the solid." reads 8.0.
11. **xcheck counts slides with a check.** Slide 16 holds two checks (rate or amount, then oxygen), so the registry's `checks` is 11 while the deck has 12 checks; `chem.js` asserts both counts.
12. **Nowrap at the 2.2 zoom, by hand** (brief step 7; the report has the counts): every frame, unzoomed and at each zoom unit, 700 ms after the press. The footer, the re-flowed text and the canvas labels in each crop all stay on screen. A scan by geometry alone also flags HTML text that lies under a transform zoom's layer (slide 19's I do and we do equations, under the zoomed chart): judge each flag on its zoom shot, and test only text inside the zoomed element.
13. **One line at a time in a `.stack`** (review 01, fix 1): the shared `.stack` lays its children on one grid cell, so a frame that shows a new line must hide the one before it (slide 3's frame 3.2 showed `s03-l1` over `s03-l0`). The layout audit misses it, because two equal boxes contain each other; `chem.js` now checks every frame: one visible line per `.stack`, and no two text blocks that are not nested overlapping by more than 4 × 4 px.
14. **Ice floats** (review 01, fix 2; teacher's note 5): each cube's top stands a tenth of its height above the liquid's surface (6 px at full size in `tea`), the rest under it, in `tea` and in `trace`'s iced glass. The two older phrases above that put the ice in the liquid's top band (the `tea` stage list and "Bench and checks") now state this floating rule; `facts.js` `GEO` asserts a top 5% to 15% of its height above the surface and a bottom below it.
15. **A value keeps its unit, and a blank keeps its unit** (review 01, fix 3): on slide 19 "N g per 100 g" is one no-wrap span (brackets with it), and a scaling line is two no-wrap steps ("90 g × 100 g ÷ 40 g" / "= 225 g per 100 g. Above 219.5 g."); on every slide a blank, its unit and its punctuation are one no-wrap span (`unitkeep`), and a long frame breaks at its sentence (`<br>`). `chem.js` flags a line box that starts with a bare unit or ends with "per" or with a blank whose unit starts the next line.
16. **A long equation is eqline's pieces, even on a card** (step 02, the zoom audit's gap B): `nb_text` joins every operator with no-break spaces, so slide 12's Units card, "1 cm² = 10 mm × 10 mm = 100 mm².", was one unbreakable run; re-flowed at the zoom its "." ran 20 px out of the unit (projector size, 1920 × 1080). As `eqline` pieces it stays one line on the slide and breaks after "=" when zoomed. Any equation of three or more terms goes through `eqline`.
17. **A tint on a chip is measured on the chip** (step 02): a chip's ground is a tenth of its edge color over `--card`, darker than `--card`, so a tint that passes on `--card` can fail there (`--area` 4.14, `--temp` 4.39 in light). `chipBg` lightens the ground only as far as its words need. Measure every tint on every ground it is drawn on, not only on `--slide` and `--card`; and a stroke with no edge (the sun's rays) needs 3 : 1 by itself.
18. **A taller answer can push the column** (step 02, review 01a's open question 2, tried and taken back): with slide 19's row 3 answer broken at its sentence, its two lines were taller than the write frame's two lines, and the you-do table left `#s19-col` by 3 px on frames 19.11 to 19.14 (walk overflow, both themes). The answer stays on one line, as accepted; a slot sized by a two-line frame must not get a taller answer.

## For the kit's owner

The teacher's word: this note is for whoever owns the kit's audits.
- **The gap.** The layout audit does not flag two text boxes of equal size on top of each other. Two equal boxes count as containing each other (each lies inside the other within 2 px), so the pair is skipped. Deck 8.4's slide 3, frame 3.2, had two captions in one `.stack` box (1690 × 155 px), and layout reported 0 overlaps.
- **The guard.** 8.4's `chem.js` (section 9: the stack, overlap and break guards) protects this deck only.
- **The suggested fix.** Treat a pair as nested only when one box is strictly inside the other and the inner element is a DOM descendant of the outer. Also check that each `.stack` shows at most one visible line.
- No audit is changed in this workshop.
