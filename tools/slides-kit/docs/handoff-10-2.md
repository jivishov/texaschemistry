# Unit 10 deck 10.2: handoff (brief 01, the build step writes three sections; the rest of this file comes in the final step)

**State (brief 01, fix rounds 01a and 01b).** `unit10/slides-10-2.html`, md5 **8e69388e9e06c055473cb65f32c3d673** (327,742 bytes, 2,775 lines), built by `python3 build.py 10 2`
from `parts/shared/` and `parts/lessons/10-2/` (markers `01-head-102`, `css-102`, `02-runtime`, `02b-shared`, `sims-102`, `slides-102`;
`gen_slides.py` writes `slides.html` and `budget.json`). Lesson 10.2 Specific heat (TEKS C.13(D)): 25 slides, 170 frames, two periods
(slides 1 to 12, 41.5 min; slides 13 to 25, 43.5 min), 11 checks on 8 slides, 3 Predict-now questions, 8 animations with 46 stages on 14
hosts. The sections still to come (deck facts, the animations and their stages, the data, the bench, the blueprint lines, layout lessons,
the final suites in both themes) are written in the final step, with the dark theme's measured contrast.

## The Unit 10 color code: what 10.2 adds

**10.1's five meanings are unchanged** (`handoff-10-1.md`, "The Unit 10 color code"). `css-102` copies `css-101`'s token lines as they
are, `:root{--heat:var(--cat);--temp:var(--dminus);--elec:var(--warm);--chem:var(--nonmetal)}` and the dark theme's `--e: #cc99ff`, and
slide 5's legend prints 10.1's five entries word for word with 10.1's five swatches ("heat (q): energy on the move", "temperature (T)",
"thermal energy (particle motion)", "electrical energy", "chemical energy (fuel, food)"). **10.2 adds no token.** It draws only two of the
five meanings:

| Meaning | Token | Light | Dark | 10.2 uses it for |
|---|---|---|---|---|
| heat, q: energy on the move | `--heat` | `#c0391b` | `#ff8a6c` | **arrows only**, into a sample (absorbed, q positive) or out of it (released, q negative): the pans' two equal arrows (slide 2), the six and three equal "1,000 J into each" arrows (slides 6, 12, 15), the hands' arrows into the benches, the metal's wider (slide 7), the bench's arrow from the hot plate or burner into the sample and the soup's and the coffee's three arrows out into the air (slides 8, 9, 10, 16), the arrow into the sample block (slides 11, 14), the night's losses from the Gulf and the ground (slide 18). Width in proportion to the amount within a slide (slide 8: 16,736 J 35 px, 33,472 J 70 px, 3,588 J 7.5 px of shaft); where the page gives no amount (the hands, the night) the widths are qualitative and the picture says "not to scale". All heat is one color (the page's bench draws heat in blue and heat out red; the deck does not). Labels and amount chips ("q = +16,736 J", "1.43 kJ in") are `--ink`. |
| temperature, T | `--temp` | `#00777a` | `#4fd6cf` | every thermometer (pans, bench, solve); every temperature chip ("20 °C → 40 °C", "78.8 °F", "all start at 20.0 °C"); **every ΔT chip** ("ΔT = +20 °C", "ΔT = 30 − 90 = −60 °C", the columns' "+2.39 °C" to "+77.5 °C"): a temperature change is a temperature; the ΔT columns of `sameheat` and the range bars of `cities` (35% `--temp` over `--card2` with a 3 px `--temp` outline); the Pier 21 water bars (the same fill) and air bars (the 3 px outline on `--card2` only); the range brackets and their chips ("13.0 °F"); the word chips that say how a temperature moves ("hot first", "warming slowly", "warms far less", "warms far more", "cools slowly", "cools quickly", "air temperature"). |
| thermal energy, electrical energy, chemical energy | `--e`, `--elec`, `--chem` | as 10.1 | as 10.1 | not drawn in 10.2 (the legend keeps them). The hot plate and the burners are objects with a heat arrow, as 10.1 drew its engine's fuel. |

**10.2's additions** (plan section 3; rules, not tokens):
- **m and c carry no color**, nor does q's amount: their chips are `--ink` text on `--card2` with an `--ink` border ("200 g water",
  "c = 4.184 J/(g·°C)", "q = +16,736 J", "m = 478 g"). Every row of c chips has a label line with the unit ("specific heat, J/(g·°C)":
  slides 6, 12, 15). The number line of `cline` (slides 11, 14) is all `--ink`: axis, ticks every 0.1, values above the line, the four
  metals' marks and names below it (copper's on a second row with a leader); the measured value is an `--ink` pin above the line with
  a dashed leader and its chip, told apart by shape, not hue.
- **Light on its way is not heat**: on slide 18 sunlight is six thin (3 px) `--ink` rays labeled "sunlight" from an `--ink` sun outline;
  no heat arrow for sunlight. The night's losses to the sky are heat: `--heat` arrows, equal at `night`, the ground's wider and the
  Gulf's thinner at `factors`.
- **Motion is `--ink`** (10.1's rule): the Gulf's mixing loop ("waves mix it deep": one loop spanning the deep layer, about 340 px of
  6 px shaft, its 60 px head straight along the loop's end) and the sea breeze (at surface height, from the gap beside the Gulf over the
  ground's near end) are `--ink` arrows with `--ink` labels. The brackets are solid 3 px `--ink` with 20 px end ticks: "a deep layer
  warms" spans the layer the rays reach; the ground's spans a top band whose lower edge is a dashed 3 px `--ink` line, "only the top
  few inches" inside the band (fix round 01a; brief 01 drew two short curved arrows, a dashed bracket and a short bracket).
- **Water and air at Pier 21** (slide 17, `pier`) are both temperatures: the water's bars filled (35% `--temp`, 3 px `--temp` outline),
  the air's outline only (3 px `--temp`, `--card2` fill), each named in words by the summary chips ("water: 0.8 to 1.9 °C a day",
  "air: 3.1 to 6.0 °C a day") with a swatch of its bar; never told apart by hue.
- **Objects keep 10.1's neutrals**: the pans, the nail pile, the beaker, the pot, the mug, the skillet, the aluminum and metal blocks,
  the gold bar, the benches, the sample tiles, the Gulf's water and the desert ground are `--card2` or `--metal` mixes with 3 to 4 px
  `--ink` outlines; wood grain, wave lines and soil dots are thin `--ink` lines at reduced opacity; the burner flames are `--ink`
  outlines with a light fill; the hands are `--card2` with an `--ink` outline and a dark sleeve cuff. Hot and cold are never fills: the
  pans, the benches, the Gulf and the ground are told apart by chips and words only.
- **Gridlines that students read** (the °F and °C axes of `cities`, the "temperature change, °C" axis of `sameheat`): 10.1's ladder
  gridline, 2 px, `--line` mixed 45% toward `--ink`; on `cities` they span only the data (50 to 80 °F at Galveston and El Paso, 40 to
  80 °F with four cities), fading out past it. A gridline breaks around each chip, bar, column and tile it meets, ending 14 px clear
  of it, and **no run shorter than 40 px is drawn** (`GRID_MIN`, `GRID_PAD` in `sims-102`; fix round 01a: a 10 px stub beside a chip
  read as a minus sign). On `sameheat` one run per value crosses each zoom group (the pairs of six lanes, each lane of three), so a run
  between two lanes of a pair does not stop at the lane's edge; the columns are 36% of a lane wide (at most 96 px), so the runs beside
  them stay 40 px or longer. The bench asserts both rules on every `cities` and `sameheat` stage.

**For 10.3 to 10.5** (plan section 3 of 10.1 and of 10.2): copy `css-102`'s (= `css-101`'s) four token lines, the dark `--e` and the
legend's five swatches as they are; add no token without a reason the legend can print. Exothermic is a `--heat` arrow leaving the
system's dashed `--ink` boundary and endothermic one entering it; a ΔH arrow on an energy diagram is `--heat`; substances' energy levels
and bond energy are `--chem`. Specific heat, mass, moles and the amount of heat are `--ink` chips; every temperature and ΔT chip and
every thermometer is `--temp`; a calorimeter is an object (`--card2`, `--ink` outline) with its thermometer in `--temp`; light in
transit is an `--ink` ray; motion and work are `--ink` arrows. Two quantities of one meaning (water and air at Pier 21) are told apart by
fill and outline and named in words, never by a second hue.

**Contrast, measured on the built deck** (md5 ca65889b13a4ed6f455ebd86886df9c5, brief 01; fix round 01a changed no color, opacity or token; WCAG ratio; text 4.5 : 1, shapes and strokes 3 : 1 or an
`--ink` outline that does). Both columns read the tokens from the built deck's computed style in Chromium (light, and with
`data-theme="dark"`), mix them with the runtime's `Deck.mix` as the painter does, and composite the painter's opacities (the faded
textures). The light theme is the one the brief-01 suite ran; the dark column is computed from the dark tokens, not from a dark suite
run (the final step runs it); by eye, the dark shots of slides 3, 6, 7, 17 and 18 show the gridlines, grain, waves and soil dots
plainly. Panel = `--card` 50% toward `--slide`; metal mix = `--card2` 35% toward `--metal`; water = `--card2` 14% toward `--metal`;
coffee = `--card2` 18% toward `--ink`; shade band = `--card` 7% toward `--metal`; gridline = `--line` 45% toward `--ink`; 35% `--temp` =
`--card2` 35% toward `--temp`.

| pair | light (measured on the built deck) | dark (computed from the tokens) | needs |
|---|---|---|---|
| **text** | | | |
| --ink text on --slide | 13.65 | 15.28 | 4.5 |
| --temp text (chips) on --slide | 5.25 | 10.00 | 4.5 |
| --muted captions on --slide | 6.94 | 8.75 | 4.5 |
| --ink text on --card | 13.92 | 13.46 | 4.5 |
| --temp text (chips) on --card | 5.36 | 8.81 | 4.5 |
| --muted captions on --card | 7.08 | 7.70 | 4.5 |
| --ink text on --card2 | 12.65 | 14.25 | 4.5 |
| --temp text (chips) on --card2 | 4.87 | 9.33 | 4.5 |
| --muted captions on --card2 | 6.43 | 8.16 | 4.5 |
| --ink text on --panel | 13.80 | 14.38 | 4.5 |
| --temp text (chips) on --panel | 5.31 | 9.41 | 4.5 |
| --muted captions on --panel | 7.02 | 8.23 | 4.5 |
| --ink names on the metal tiles (the metal mix) | 8.07 | 6.77 | 4.5 |
| --ink labels on the shade band (benches) | 12.75 | 11.79 | 4.5 |
| --ink labels on the water (sun) | 10.65 | 10.92 | 4.5 |
| --muted captions on the shade band | 6.48 | 6.75 | 4.5 |
| **shapes and strokes** | | | |
| --heat arrows on --slide | 5.36 | 7.68 | 3 |
| --temp outlines on --slide | 5.25 | 10.00 | 3 |
| --heat arrows on --card | 5.47 | 6.77 | 3 |
| --temp outlines on --card | 5.36 | 8.81 | 3 |
| --heat arrows on --card2 | 4.97 | 7.17 | 3 |
| --temp outlines on --card2 | 4.87 | 9.33 | 3 |
| --heat arrows on --panel | 5.42 | 7.23 | 3 |
| --temp outlines on --panel | 5.31 | 9.41 | 3 |
| --heat arrows on the metal mix (bench seat, sample block) | 3.17 | 3.40 | 3 |
| --heat arrows on the water (beaker, pot) | 4.18 | 5.49 | 3 |
| --heat arrows on the shade band | 5.01 | 5.93 | 3 |
| --temp thermometer on the water | 4.10 | 7.15 | 3 |
| --temp thermometer on the coffee | 3.48 | 5.51 | 3 |
| --temp thermometer and columns on the metal mix | 3.11 | 4.43 | 3 |
| --ink outlines, sunlight rays, the pin and the number line on the panel | 13.80 | 14.38 | 3 |
| --ink wave lines at 62% on the water (the faded color) | 3.74 | 5.26 | 3 |
| --ink wood grain at 55% on --card2 (the faded color) | 3.31 | 5.24 | 3 |
| --ink soil dots at 55% on --card2 (the faded color) | 3.31 | 5.24 | 3 |
| --ink outlines on the metal mix | 8.07 | 6.77 | 3 |
| --muted moon outline on the panel | 7.02 | 8.23 | 3 |
| gridlines (cities, sameheat, Pier 21: --line 45% toward --ink) on the panel | 3.63 | 5.36 | 3 |
| **fills (reported; each carried by its 3 px outline or its --ink outline)** | | | |
| 35% --temp fill (ΔT columns, range bars, Pier 21 water bars) on the panel | 1.79 | 2.32 | 0 |
| the 3 px --temp outline on the panel (carries the 35% fill) | 5.31 | 9.41 | 3 |
| the 3 px --temp outline on its own 35% fill | 2.97 | 4.05 | 0 |
| Pier 21 air bars: 3 px --temp outline on --card2 fill | 4.87 | 9.33 | 3 |
| --card2 objects on the panel (carried by --ink outlines) | 1.09 | 1.01 | 0 |
| the metal mix on the panel | 1.71 | 2.12 | 0 |
| the shade band on the panel | 1.08 | 1.22 | 0 |

Tokens as the deck resolves them:

| token | light | dark |
|---|---|---|
| --heat | #c0391b | #ff8a6c |
| --temp | #00777a | #4fd6cf |
| --e | #7a2fc0 | #cc99ff |
| --elec | #835811 | #e6bd6c |
| --chem | #2f7d3a | #80d48c |
| --ink | #1b302e | #e8f0ec |
| --muted | #4b5c57 | #a9bab3 |
| --card | #ffffff | #1a2623 |
| --card2 | #f1f5f2 | #16211e |
| --slide | #fcfdfc | #111a18 |
| --metal | #68707a | #aab2ad |
| --line | #c6d2cc | #3a4a45 |

Mixes: panel = --card 50% toward --slide; metal mix = --card2 35% toward --metal; water = --card2 14% toward --metal; shade = --card 7% toward --metal; coffee = --card2 18% toward --ink; gridline = --line 45% toward --ink; 35% --temp = --card2 35% toward --temp.

- Text: every text pair passes 4.5 : 1 in both themes; the lowest are the light `--temp` chips on `--card2`, 4.87, and in the dark
  theme the `--ink` names on the metal tiles, 6.77.
- Shapes: the lowest are the heat arrows where they run over the metal mix (the metal bench's seat on slide 7, the aluminum block on
  slide 8, the metal samples on slide 16) 3.17 / 3.40, the `--temp` thermometer against the metal mix 3.11 / 4.43 and in the coffee
  3.48 / 5.51, all 3 : 1 or more.
- Gridlines (cities, sameheat): **3.63 : 1 light, 5.36 : 1 dark** on the panel, lighter than the `--ink` axes (13.80 / 14.38).
- The 35% `--temp` fills (ΔT columns, range bars, Pier 21 water bars) read 1.79 / 2.32 against the panel: they are carried by their
  3 px `--temp` outline, 5.31 / 9.41 on the panel (2.97 / 4.05 against the fill itself, inside). The air bars' 3 px `--temp` outline on
  their `--card2` fill 4.87 / 9.33.
- The thinnest heat arrows: slide 8's aluminum arrow (3,588 J, a 7.5 px shaft, in proportion to 16,736 J's 35 px), slide 18's Gulf
  arrow at `factors` (8 px) and slide 7's wooden-bench arrow (12 px); each has a 60 px head or more. The Gulf's arrow reads 5.42 / 7.23
  on the panel, the wooden-bench arrow, drawn on the seat, 4.97 / 7.17 (`--card2`), the aluminum
  arrow, drawn wholly on the block's metal mix, 3.17 / 3.40.
- Faded textures: the wave lines at 62% on the water 3.74 / 5.26, the wood grain and the soil dots at 55% on `--card2` 3.31 / 5.24 (the
  waves were 50%, 2.77 light, raised to 62% in this step).
- Reported, not 3 : 1 on purpose (each carried by its `--ink` outline): `--card2` objects on the panel 1.09 / 1.01, the metal mix 1.71 /
  2.12, the shade band 1.08 / 1.22.

## Zoom

**The clip rule from the start** (`handoff-10-1.md`, "Zoom: the clip rule"): every zoom part of every 10.2 animation is a **fixed clip**,
planned as `[box, label, 0, FIX]` in the animation's `zparts` and passed through `mkUnits` without `enclose` or `fitCrops`, drawn from
the animation's geometry 10 px clear of what it holds (11.5 px for chip rows with a 3 px border). No clip edge passes through a drawn
object: each object, chip, tag, arrow, bar, column, tick, gridline and label is whole inside the clip or wholly outside it. Only ground
lines and joining objects (leaders, rays and arrows that run from one part into the next) may cross an edge, and only the edge they
travel through.

The parts (names as the Blank key's units list them; u1 is the whole animation):
- **pans** (slide 2): "the water, its pan and burner" and "the iron nails, their pan and burner", each from its chip to the stove's slab
  (the chip, the pan, the contents, the thermometer, the flame, the burner and the heat arrow whole); "the same heat" (the label) at
  `heat` and `later`.
- **cities** (slides 3, 17): "the axis label"; "the °F scale" (the tick values); one lane per city ("Galveston", "El Paso", "Houston",
  "Amarillo") from 4 px above the plot top (so the highest chip, Houston's "80.4 °F", is whole) to its setting line, holding the bar,
  both chips, the bracket and its range chip, the name and the setting, and its gridline runs (each ends 10 px inside the lane's
  clip). At `pier`:
  "the axis label", "the °C scale", "the week of water and air" (the 14 bars and the seven days), "the water and air summaries" and
  "the station".
- **sameheat** (slides 6, 12, 15): "the heat and the start" (the arrows, their label and "all start at 20.0 °C", before the columns),
  "the heat into each" after; "the axis label" and "the scale" (with the columns); one part per pair of lanes ("water and ethanol",
  "aluminum and iron", "copper and gold"), one per lane with three tiles ("water", "aluminum", "copper"), from the arrows' tails or the
  tallest chip to below the tiles, each holding its gridline runs whole; "the specific heats" (the label line and the c chips).
- **benches** (slide 7): "the metal bench" and "the wooden bench", each from its "air temperature" chip (or the seat's top face) down to
  10 px below the ground line, across to the seat's oblique right end; the ground line and the shade band cross the sides.
- **bench** (slides 8, 9, 10) and **solve** (slide 16): "the sample, its stand and its thermometer" (the sample, the stand or the
  burner, the thermometer and every heat arrow) and "the setup" (the chip column, 11.5 px round).
- **cline** (slides 11, 14): "the number line and the four metals" (the axis, every tick and value, the four marks, names and copper's
  leader, the pin when shown); "the sample and its numbers" (the block, its heat arrow and its chips) or "the measured value" (the chip
  alone, slide 14); "the pin and its chip" (the pin, its chip and its dashed leader).
- **sun** (slide 18): "the Gulf" and "desert ground" (each section from the panel's top to 10 px below its bottom, with its rays,
  arrows, brackets, band line and chips); "the sun" (with its "sunlight" label) or "the moon". At `factors` the sea breeze starts in
  the gap between the sections, outside both parts, and enters "desert ground" through its left edge (a joining arrow, declared in the
  bench's `ZJOIN`); its head and its label are whole in the ground's part.

**What the crop probe found** (`parts/lessons/10-2/cropprobe.js` and `cropprobe.py`, copied from 10.1 with their headers changed; from
`tools/slides-kit`: `DECK=<repo>/unit10/slides-10-2.html OUT=<scratch>/zcL node parts/lessons/10-2/cropprobe.js light 520`, then
`python3 parts/lessons/10-2/cropprobe.py <scratch>/zcL`). About 6.5 minutes. On d885fb96 (fix round 01b changed no canvas part, so the clips and drawings are the same on 8e69388e): **635 zoomed states, 217 clipped, 17 with ink in the 3 px band inside a clip edge, every one a
joining object**: the sea breeze entering "desert ground" (u3) through its left edge at `factors` (18.6; fix round 01a), the dashed leader of the measured-value pin, which leaves "the pin and its chip" through its bottom edge on its way
down to the number line (11.6 and 11.11 u4, 14.4 u4, 14.5 u3), and the six sunlight rays at `day/still` and `day` (18.0 to 18.3), which
leave "the sun" (u4) through its bottom edge and enter "the Gulf" (u2) through its right edge and "desert ground" (u3) through its left
edge. No box can hold them whole without taking in the neighbouring part (the pin's leader would take in the number line's values, the
rays the other section, the breeze's tail the gap under the moon); each crosses only the edge it travels through, the pin and its chip
are whole, the breeze's head and label are whole in the ground's part, and the rays' one label, "sunlight", beside the sun, is whole in
the sun's part and in the Gulf's.
Brief 01's deck (ca65889b) gave 16: the same without the sea breeze, which then stood wholly inside the ground's part, too close to the
"cools quickly" chip. Brief 01's first probe run (deck cd62a5af) found 18: those 16 and Houston's "80.4 °F" chip touching the top edge of
the Houston lane on 17.1 and 17.4 (u5; the lanes' clips began 6 px below the plot's top, and Houston's high is the tallest chip): the
lanes now begin 4 px above the plot's top (`cities` `zparts`, `L.top-4`), and the probe no longer finds it. Its
montage also showed, by eye, the last wave of two rows in the Gulf crossing the section's right border on slide 18 (not a clip edge):
the wave rows now end inside the border (their step is `(gx1 - gx0 - 164) / 5`).
The clips' coordinates, in the bench's host px, are listed with the bench's 144 zoom-clip assertions in
`workshop/artifacts/01/bench/scratch-check.txt` (brief 01) and `workshop/artifacts/01a/bench/scratch-check.txt` (fix round 01a).

**The bench** (`scratch-check.js`, 474 assertions since fix round 01a (458 in brief 01; 01a added the gridline, mixing-loop, bracket
and sea-breeze checks), of which the zoom group checks, for each part on each scratch stage, that the clip as
the runtime computes it holds whole the objects it names from the painter's record and keeps the others wholly outside) and the
deck's `zoomchecks.js` (73 host frames, their parts' names and order) pass on this md5.

**Zoomed text: the rule and its check (fix round 01b).** The Blank key re-flows every text unit (every unit but an animation and its
parts): the runtime clones the unit, with its ancestors' classes, into a `.zflow` layer and scales it up until it fills the screen less
60 px margins (`02-runtime`, `zoomReflow`). The kit's zoom audit measures the clone against the slide and the unit's box, not the
pieces inside it, so a piece can outgrow its own box unseen. Two faults did: the one-row, four-option checks (9.7, 9.8, 15.5 to 15.8),
whose options are grid columns that may shrink to nothing (`minmax(0, 1fr)`), so each option's number and unit ran under the next one;
and answer lines that broke after an "=" or left the answer letter alone (13.3, 13.4, 15.6; also 8.3's caption). The rule now:
- **A zoomed check keeps every option whole in its own box.** `css-102` lays a one-row check of four out 2 × 2 when zoomed
  (`.zflow .pchk .check .opts.r4`: two columns, each at least as wide as its longest option, gaps of 30 and 34 px that leave room for
  the answer's corner mark); at rest the row of four stays. A new lesson that puts options in a grid should do the same, or let each
  option wrap inside its box without splitting a number from its unit.
- **An answer line keeps its letter with the words after it, and an equation breaks only before an "="**, the next line starting with
  "=" (`gen_slides.py`: `ansline` for the check answers, `eqlead` for worked lines, rows and captions with two "=" or more, `eqtext`
  for a sample sentence that is a chain of equations). A line that is only a symbol and its "=" over a long expression (10.3, 16.6) is
  the layout brief 01a kept; a fill-in frame may break after an "=" before its blank.
- **The check:** `zoomchecks.js` runs `parts/lessons/10-2/zoomfit.js` (it opens the deck in its own browser with the audit's DECK and
  theme, zooms every unit of every frame as the audit does, and measures each re-flowed clone) and adds three checks to the zoom audit:
  in every zoomed check each option's text inside its own box and no two option boxes overlapping; in every re-flowed state no text line
  past the box it sits in (its nearest element with a border or a background); no zoomed line ending in "=" after a right-hand side and
  no answer letter alone on a line (fill-in frames and word banks aside). On d885fb96 all three failed (22 option overflows, 22 text
  lines past their boxes, 4 bad breaks); on this md5 all three pass (28 zoomed check states, 333 re-flowed states of 635). It adds about
  five minutes to the zoom audit. The zoomed feedback lines (shown after a click, not on a frame) were checked once by hand with a
  scratch script: every option of every check, no bad break.

## Screens: the teacher's rule

"A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."

10.2 inherits this rule (brief 01 of the 10.2 workshop; `handoff-10-1.md`, "Screens: the teacher's rule"). Brief 01 ran the suite with
`--strict-gaps --small-screens-warn` in the light theme with the matrix off; the final step runs the matrix in both themes.
