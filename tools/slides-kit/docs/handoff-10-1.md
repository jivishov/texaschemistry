# Unit 10 deck 10.1: handoff (brief 01: parts A and B; fix round 01a; step 02: the blueprint lines, the dark theme, the final suites; fix round 02a: the zoom crops and slide 19's gridlines)

**State.** `unit10/slides-10-1.html`, md5 **3632f2100a58847d9ae9b90a77b58319** (327,382 bytes, 2,800 lines), built by `python3 build.py 10 1`.
The teacher accepted the deck at the gate (2026-12-26) as md5 b058b7a4248400f51cbd54be1e16a9c3 (320,759 bytes). Step 02 changed one
number in `parts/lessons/10-1/sims.html`: the end opacity of the engine's "friction and waste" arrow on slide 16 (below, "Layout
lessons", item 6), a contrast fault found by eye in the dark-theme check (md5 0e04cb755f7a4dedd30301146018ff95). Fix round 02a changed
only `sims.html` again, under the teacher's rule for laptop and projector findings: the zoom boxes of the drawings' parts, so that no
clip cuts a drawn object ("Zoom: the clip rule", below), and the stroke of slide 19's gridlines (3 : 1 or more in both themes). Every
frame at rest is pixel-identical to 0e04cb75 except slide 19's gridlines; no word, frame, timer, minute, unit count, unit order or unit
name changed. The final suite (`suite.py 10 1 --theme both --matrix --strict-gaps --small-screens-warn`) passes on this md5 ("Final
suites", below).

## Deck facts

`unit10/slides-10-1.html`, Lesson 10.1 Energy, heat and the four laws (TEKS C.13(A)): 26 slides, 171 frames, two periods (period 1 =
slides 1 to 13, 42.0 min; period 2 = slides 14 to 26, 42.25 min), 11 checks (slides 6 to 12, 15, 16, 17 and 19; answer letters B, C, A,
C, A, B, C, A, B, A, C) and 3 Predict-now questions on slide 4 (B, C, A; their answers on slide 24). Built from `parts/shared/` and
`parts/lessons/10-1/` (markers `01-head-101`, `css-101`, `02-runtime`, `02b-shared`, `sims-101`, `slides-101`; `gen_slides.py` writes
`slides.html` and `budget.json`); audited by `python3 suite.py 10 1 --strict-gaps --small-screens-warn` (with `--matrix --theme both`
once per workshop). 10.1 is the first rebuilt Unit 10 deck: it sets the Unit 10 color code (below) and uses the cross-check form
`unit6` with no audit change. No older deck existed at the path, so nothing was moved to `unit10/old-slides/`. There is no reading file:
the lesson text is `unit10/lesson-10-1.html`.

| Slide | Title | Template | Footer | Min | Frames | Check | Animation (host) |
|---|---|---|---|---|---|---|---|
| 1 | Energy, heat and the four laws | t-cover | Reading §10.1 | 0.5 | 1 | | |
| 2 | A hot pan and iced tea | t-hook | Reading §10.1.4 (everyday examples) | 2.25 | 6 | | counter (`s02-sim`) |
| 3 | A cool house on a 100 °F day | t-launch | Reading §10.1 opener | 3.5 | 9 (60 s) | | house (`s03-sim`) |
| 4 | Predict now | t-routine pn | Reading §10.1 Before you read | 2 | 3 | B, C, A (pick) | |
| 5 | Targets and words | t-words | Reading §10.1 Vocabulary | 2.75 | 4 | | |
| 6 | A mug and a bathtub | t-concept wide | Reading §10.1.1 | 3.5 | 7 | B | tubmug (`s06-sim`) |
| 7 | Two blocks in contact | t-concept wide | Reading §10.1.1 | 4 | 8 | C | blocks (`s07-sim`) |
| 8 | System and surroundings | t-concept wide | Reading §10.1.1 | 3.5 | 7 | A | cup (`s08-sim`) |
| 9 | Joules and Calories | t-concept wide | Reading §10.1.1 | 4.25 | 9 | C (one row) | wrapper (`s09-sim`) |
| 10 | Thermal equilibrium: the zeroth law | t-concept wide | Reading §10.1.2 | 6 | 12 | A | blocks (`s10-sim`) |
| 11 | The first law: a car's fuel | t-concept wide | Reading §10.1.3 | 4 | 8 | B | account (`s11-sim`) |
| 12 | Every joule accounted for | t-concept wide | Reading §10.1.3 | 3.25 | 8 | C | account (`s12-sim`) |
| 13 | One picture: heat flows from hot to cold, and energy is kept | t-summary tfill | Reading §10.1 Review | 2.5 | 8 | | blocks (`s13-sim`) |
| 14 | Warm-up | t-turn two | Reading §10.1.1 to §10.1.3 | 2.5 | 5 (90 s) | | |
| 15 | Heat flows downhill: the second law | t-concept wide | Reading §10.1.4 | 3.5 | 7 | A | house (`s15-sim`) |
| 16 | No engine turns all its heat into work | t-concept wide | Reading §10.1.4 | 4 | 8 | B (one row) | engine (`s16-sim`) |
| 17 | The air conditioner's account | t-concept wide | Reading §10.1.4 | 3.25 | 6 | A | house (`s17-sim`) |
| 18 | The air conditioner's account: I do, we do, you do | t-example (58 : 42) | Reading §10.1.4 | 7.25 | 11 (240 s) | | house (`s18-sim`) |
| 19 | No one reaches absolute zero: the third law | t-concept wide | Reading §10.1.4 | 4 | 8 | C | ladder (`s19-sim`) |
| 20 | Checkpoint routine | t-routine | Objectives 10.1.2 to 10.1.4 | 1 | 6 | | |
| 21 to 23 | Checkpoint 1, 2, 3 | t-routine | Objective 10.1.2, 10.1.3, 10.1.4 | 3.25 each | 6 each (30, 60, 90 s) | | |
| 24 | Predictions and exit ticket | t-routine t-exit | Objectives 10.1.1 to 10.1.4 | 5.5 | 6 (180 s) | answers B, C, A | |
| 25 | Rate your learning | t-routine | All objectives | 1 | 5 | | |
| 26 | Next | t-summary tnext | Missions 10.1 | 0.5 | 1 | | |

- **Timers** (thirteen; `chem.js` checks each against its frame's minutes): s3f7 60 s (the launch's starter "I think the air
  conditioner can push heat out because ____." and its bank), s14f1 90 s (the warm-up, the start of period 2), s18f9 240 s ("you do,
  4 min"), s21 to s23 f1, f2, f3 30, 60 and 90 s each (think, talk, write), s24f3 180 s ("exit ticket, 3 min"). Frames are 0-based, as
  `gen_slides.py` counts them.
- **Checks**: 7.4's `check()`; each stem and option cut so a check frame holds 35 words or fewer, every option's feedback and every
  answer's reason as the page's bank prints them; the cut stems and options are in the frames' notes. Options stacked on slides 4, 6, 7,
  8, 10, 11, 12, 15, 17 and 19; one row on slides 9 and 16; no 2 + 1 (layout audit: 28 visible option lists, 21 stacked, 7 in a row).
- **Rate slide** (25): the four review lines "Review: slides 6 to 9", "slide 10", "slides 11 and 12", "slides 15 to 19", the same sets as
  the blueprint's Slides cells.

## Animations and their 49 stages

`parts/lessons/10-1/sims.html`: nine animations on `Deck.canvasSim`, 49 stages, placed on 15 hosts. None is live; every stage is a
scripted drawing whose parameters tween with the runtime's ease (700 ms, 900 ms for `counter` later and `engine` better) and end at
rest. Four stages play longer and open at rest on their own frame, playing on the next press: `blocks` flow (3.0 s), probe (2.0 s), sum
(3.0 s) and `house` off (2.5 s). `chem.js` checks every stage placed, in the plan's order, on the plan's hosts.

| Animation | Stages: what each shows | Slides |
|---|---|---|
| counter (3) | still: a hot pan on the kitchen counter and iced tea on a picnic table in August, the `--temp` chips "hot" and "icy", the `--muted` air chips, no number; later: both chips read "air temperature", two `--heat` arrows (out of the pan, into the tea), "An hour later"; never: a dashed `--ink` arrow back to a dashed ghost chip "icy", crossed with a 60 px ✕, "Back to icy on its own? Never seen." | 2 |
| house (12) | day: the house, "75 °F inside", "100 °F outside", the outdoor unit, no arrows; open: the window open, three `--heat` arrows in, "heat flows in on its own"; on: the window shut, "heat removed" into the unit, the `--elec` "electrical energy" arrow along the power line, "heat released" up, widths 3 : 1 : 4; off/still and off: the unit off, heat leaks in through walls and windows (off plays 2.5 s), "the house warms"; acct: the account bars removed 3 J + electrical 1 J = released 4 J, "A model unit, not a rating"; ido, ido/ans: 9.0 + 3.0 kJ, released "?" then 12.0 kJ; wedo, wedo/ans: 36,000 + 12,000 kJ, then 48,000 kJ; youdo, youdo/ans: released 20.0 kJ and 5.0 kJ, removed "?" (dashed) then 15.0 kJ | 3, 15, 17, 18 |
| tubmug (4) | still: a mug of coffee at 80 °C and a bathtub of water at 40 °C, drawn to one scale; inside: two close-up circles with 12 `--e` particle dots and trails each, the coffee's 1.062 times as fast on average, "a little faster on average"; count: a dashed ghost mug inside the tub, "hundreds of times as much water"; energy: two `--e` thermal-energy bars, the tub's "far more", "not to scale" | 6 |
| blocks (10) | apart: iron blocks A at 80 °C and B at 20 °C on a bench slab, "100 g iron" under each; touch: the blocks meet; flow (3.0 s): one `--heat` arrow A to B, thinner as the chips draw together, ending at 50 °C and 50 °C with no arrow; equal: "no net heat flows"; both: two equal thin `--e` arrows, "energy passes both ways, equally"; probe/still: a small thermometer at 25 °C on B; probe (2.0 s): its reading climbs to 50 °C; probeA: on A, 50 °C, "the same reading on A and B"; sum/still: 80 and 20 °C again; sum (3.0 s): the flow again, ending with the `--e` chips "A lost 1,347 J" and "B gained 1,347 J" | 7, 10, 13 |
| cup (4) | still: salt in a cup of water, the `--temp` chip "slightly colder"; system: the 4 px dashed `--ink` boundary hugging the heap of grains, the chip "system: the dissolving salt"; surr: "water", "cup", "air" in `--muted` and the chip "surroundings"; heat: two `--heat` arrows from the water into the system, "the water's temperature drop shows the energy the system took in" | 8 |
| wrapper (3) | label: a granola bar's label, "Calories 190"; kJ: the ladder "1 Cal = 1,000 cal", "1 cal = 4.184 J" and the `--chem` chip "190 Cal ≈ 795 kJ"; drink: a sports drink, "Calories 80", the bar beside it | 9 |
| account (6) | car/still: a car and its `--chem` fuel bar "500 kJ"; car/split: "to the wheels 100 kJ" (the `--ink` motion arrow) and three `--heat` bands to engine, exhaust and air, "thermal energy 400 kJ", thicknesses in proportion; car/sum: "100 kJ + 400 kJ = 500 kJ"; hw/still: an iron hand warmer, "released 6.0 kJ"; hw/hands: "hands 3.8 kJ"; hw/rest: "pocket and air 2.2 kJ" | 11, 12 |
| engine (3) | still: "burning fuel (hot)" (a flame outline in `--ink`, light fill), the engine block, the cooler air box; run: a wide `--heat` arrow in ("heat"), the `--ink` arrow "work: moves the car", the `--heat` arrows "heat to the cooler air: must leave" (46 px) and "friction and waste" (20 px), the chip "engine's own losses: about 68 to 72%", "not to scale"; better (900 ms): "friction and waste" thins to 3 px at 75% opacity, "less waste, never zero" under the engine | 16 |
| ladder (4) | top: a vertical log scale in kelvins (the `--ink` axis, one 2 px gridline per factor of ten in `--line` mixed 45% toward `--ink`), Surface of the Sun 5,772 K, Water boils 373.15 K, Texas record high 322 K, Ice melts 273.15 K, Texas record low 243 K; cold: Dry ice 194.65 K, Liquid nitrogen about 77 K; record: Atoms cooled in 2021, 38 pK; never: the `--ink` arrow down, "0 K: infinitely far down", "approached, never reached" | 19 |

## The Unit 10 color code (set by 10.1; plan section 3)

The idea (plan section 3): the lesson's central misconception is "heat and temperature are the same thing", so heat, temperature and
thermal energy get three different shapes and three far-apart hues, and no object is ever tinted hot or cold (hot and cold are words and
numbers, never a fill color). Every token is a site token (`parts/shared/01-head.html`) under a lesson name in `css-101`
(`:root{--heat:var(--cat);--temp:var(--dminus);--elec:var(--warm);--chem:var(--nonmetal)}`), so a drawing reads its meaning; the dark
theme's `--e` is violet `#cc99ff` (6.1's and 7.1's rule, copied into `css-101`), not the site's yellow.

The legend on slide 5 prints five entries, word for word: "heat (q): energy on the move" (its swatch a `--heat` arrow), "temperature
(T)" (a `--temp` thermometer chip), "thermal energy (particle motion)" (an `--e` bar with three dots), "electrical energy" (an `--elec`
arrow) and "chemical energy (fuel, food)" (a `--chem` bar). The same five swatches are the slide-5 word-card icons where a card names
one of them (heat, temperature, thermal energy, calorie).

| Token | Light | Dark | 10.1 uses |
|---|---|---|---|
| `--heat` (heat, q: energy on the move; = `--cat`) | `#c0391b` | `#ff8a6c` | **arrows only**, their width in proportion to the amount within a slide: the counter's heat arrows (slide 2), the house's heat leaking in, heat removed and heat released (slides 3, 15, 17, 18) and the account's removed and released bars, the cup's two arrows into the system (slide 8), the blocks' A to B arrow that thins as the temperatures meet (slides 7, 13), the car's and the hand warmer's thermal-energy bands (slides 11, 12), the engine's waste arrow (slide 16). All heat is one color. Its label ("heat", "heat removed") and its amount chip ("400 kJ", "2.2 kJ") are `--ink`: the color stays on the arrow. |
| `--temp` (temperature, T; = `--dminus`) | `#00777a` | `#4fd6cf` | the thermometer (column and bulb, slide 10) and its reading chip; every temperature chip ("80 °C", "50 °C", "75 °F inside", "100 °F outside", the ladder's rungs, "5,772 K" down to "38 pK" (slide 19), "slightly colder" on the cup); slide 5's thermometer chip. |
| `--e` (thermal energy, particle motion) | `#7a2fc0` | `#cc99ff` | the tub-and-mug close-ups' particle dots and trails, "a little faster on average", the thermal-energy bars and "far more" (slide 6); the two thin equal arrows of "energy passes both ways, equally" (slide 10); the blocks' account chips "A lost 1,347 J" and "B gained 1,347 J" (slide 13). |
| `--elec` (electrical energy; = `--warm`) | `#835811` | `#e6bd6c` | the electrical-energy arrow along the power line into the outdoor unit (slides 3, 15, 17, 18), the account's electrical bar and its chip ("1 J", "3.0 kJ", "12,000 kJ", "5.0 kJ"). |
| `--chem` (chemical energy, fuel and food; = `--nonmetal`) | `#2f7d3a` | `#80d48c` | the granola bar's and the sports drink's labels and the ladder's Calorie chips (slide 9); the fuel's and the hand warmer's input band and bar with their chips "500 kJ" and "6.0 kJ" (slides 11, 12). |
| `--ink` (neutral) | `#1b302e` | `#e8f0ec` | every object's 3 to 4 px outline; labels; amount chips that are not one of the five meanings ("100 g iron", "100 kJ", "3.8 kJ"); the car's "motion" and the engine's "work" arrows; the system's 4 px dashed boundary and its chip "system: the dissolving salt"; the counter's dashed "never" arrow. |
| `--muted` (neutral) | `#4b5c57` | `#a9bab3` | captions on the canvas ("not to scale", "A model unit, not a rating"), leader lines, the surroundings' names ("air", "cup", the "surroundings" chip), the counter's air chips, the engine's cooler-air box outline. |
| `--metal` (shared) and `--card2` | `#68707a` / `#f1f5f2` | `#aab2ad` / `#16211e` | object fills, always with an `--ink` outline: the iron blocks, the engine and the outdoor unit (a `--metal` mix), the bench slab, house, cup, mug, tub, car and hand warmer (`--card2`). |

Neutral, with no legend entry (as Unit 7's volume): motion and work are `--ink` arrows labeled "motion" or "work"; the system's boundary
is a 4 px dashed `--ink` line with an `--ink` "system" chip, the surroundings named in `--muted`; objects are `--card2` or `--metal`
fills with 3 to 4 px `--ink` outlines; labels `--ink`, captions `--muted`. The panel is `mix(--card, --slide, .5)` as in 7.1: `#fefefe`
light, `#16201e` dark. Chips: text in the token's color on `--card2` with a 3 px border of the same color, or `--ink` text where the
chip carries no meaning color. Hot and cold are never fills: the bathtub and the mug, the blocks, the house and the outdoors are told
apart by chips and words only (the outdoors is a pale neutral field, `--card` with 7% `--metal`, not a warm tint).

For 10.2 to 10.5 (plan section 3's paragraph, not drawn here): exothermic is a `--heat` arrow leaving the system's dashed boundary and
endothermic one entering it; a ΔH arrow on an energy diagram is `--heat`; substances' energy levels and bond energy are `--chem`;
specific heat and mass carry no color (labels and chips in `--ink`). Copy `css-101`'s four token lines and the dark `--e`, and the legend's
five swatches, as they are.

**Contrast, both themes, measured on step 02's deck** (md5 0e04cb755f7a4dedd30301146018ff95; colors read from its computed style in each
theme; WCAG ratio; text 4.5 : 1, shapes and strokes 3 : 1 or an `--ink` outline that does). Step 01 measured the light theme with its
suite; step 02 ran the dark suite and checked the dark contact and zoom sheets by eye. The tokens are the same in the final deck as in
step 01 (step 02 changed an opacity, fix round 02a the gridlines' mix, no token). The measurement outputs are in the workshop branch's
history; `workshop/FINAL.md` names the commit.

| Token | Light: `--slide` / `--card` / `--card2` / panel | Dark: `--slide` / `--card` / `--card2` / panel |
|---|---|---|
| `--heat` | 5.36 / 5.47 / 4.97 / 5.42 | 7.68 / 6.77 / 7.17 / 7.23 |
| `--temp` | 5.25 / 5.36 / 4.87 / 5.31 | 10.00 / 8.81 / 9.33 / 9.41 |
| `--e` | 6.88 / 7.01 / 6.37 / 6.95 | 8.08 / 7.11 / 7.53 / 7.60 |
| `--elec` | 6.11 / 6.23 / 5.66 / 6.18 | 10.01 / 8.82 / 9.34 / 9.42 |
| `--chem` | 5.00 / 5.10 / 4.64 / 5.06 | 9.89 / 8.71 / 9.22 / 9.30 |
| `--ink` | 13.65 / 13.92 / 12.65 / 13.80 | 15.28 / 13.46 / 14.25 / 14.38 |
| `--muted` | 6.94 / 7.08 / 6.43 / 7.02 | 8.75 / 7.70 / 8.16 / 8.23 |
| `--metal` | 4.92 / 5.02 / 4.56 / 4.97 | 8.17 / 7.20 / 7.62 / 7.69 |

- Text (4.5 : 1): every token passes on every ground in both themes; the lowest are the light chips on `--card2`, `--chem` 4.64 and
  `--temp` 4.87; in the dark theme the lowest token pair is `--heat` on `--card` 6.77. `--ink` labels on the blocks' metal mix 8.07 /
  6.77, on the outdoors 12.75 / 11.79. The DOM sweep of all 171 frames of the final deck finds no text under 4.5 : 1 at full opacity:
  1,706 text items per theme, lowest 6.03 light and 6.96 dark (slide 25's 34 px "Review: …" lines in both). The options dimmed to 0.4
  on answer frames (the shared rule) read 2.27 / 2.47: a shared style, the same in every deck. The picked-option style (slide 6, a wrong option clicked, then the right one): wrong
  option text 11.55 / 13.12 on its tint, its border 6.11 / 7.17 on the card, its badge letter 5.99 / 8.14, its 36 px feedback line
  6.11 / 7.17; right option text 11.60 / 12.19 on its tint, its border and its feedback line 6.17 / 8.60.
- Shapes and strokes (3 : 1), from the painter's record on the bench (rebuilt from the final `sims-101`, `scratch-check.js` 349 of 349)
  and the final deck's shots: `--ink` outlines on the panel 13.80 / 14.38 and on `--card2` 12.65 / 14.25; `--heat` arrows on the panel
  5.42 / 7.23, on the outdoors 5.01 / 5.93, across the blocks' metal mix 3.17 / 3.40; the engine's thinned "friction and waste" arrow
  on slide 16 (75% opacity) 3.55 / 4.63 computed (the token composited over the panel, the figures in the `sims-101` comment) and
  3.52 / 4.57 sampled on the final deck's shots (the antialiased 3 px line reads a little lighter) (step 02; it was 1.74 / 1.98
  computed at 35%); the `--elec` arrow on the outdoors 5.71 / 7.72; `--e`
  bars and dots on the panel 6.95 / 7.60, dots on the close-ups' `--card` 7.01 / 7.11; `--chem` bars 5.06 / 9.30; the `--temp`
  thermometer on the panel 5.31 / 9.41 and against the metal mix it touches 3.11 / 4.43; `--muted` leaders 7.02 / 8.23.
- Slide 19's gridlines (fix round 02a; the caption "Each gridline is one tenth of the one above" asks students to read them): 2 px,
  `D.mix(--line, --ink, .45)` (`LD_GRID` in `sims-101`), `#798985` light and `#889590` dark: **3.63 : 1 light and 5.36 : 1 dark**
  computed on the panel; sampled on the walk's shots at the line's core pixel, 3.63 / 5.36 on frames 0 to 2 and at least 3.22 / 4.70 on
  frames 3 and 7, where the 17 gridlines fall on fractional pixel rows (frames 4 to 6 cover the picture). Still lighter than the `--ink`
  axis and rungs (13.80 / 14.38) and the `--muted` leaders (7.02 / 8.23). They were `--line`, 1.54 / 1.78 (8.2's and 8.4's faint
  convention, whose captions do not ask students to read the gridlines). The bench asserts 3 : 1 in both themes from the tokens and that
  the ladder strokes every gridline in that color.
- Reported, not 3 : 1 on purpose: the fills `--card2` on the panel 1.09 / 1.01, the metal mix 1.71 / 2.12, the cup's water on `--card2`
  1.19 / 1.31 (each carried by its `--ink` outline); the five dissolving salt grains above the heap (`--ink` outline at 40% opacity, 8 to
  16 px, faint because they are dissolving; the heap's 29 grains have full `--ink` outlines) 2.2 / 3.1.

## The data and where it comes from

- **The lesson page** `unit10/lesson-10-1.html` is the source (there is no reading file). `facts.js` reads it at run time: `window.LIVE`
  (the item bank, the anticipation guide, the glossary and vocabulary, the worked examples `we1` to `we9`, the missions) and the models'
  constants in its script: `U2.U10`'s `SPEC.iron` (c = 0.449 J/(g·°C)), `AC` (3 J removed for each 1 J of electrical energy, "model"),
  `CAR` (the engine's own losses 68 to 72%, 12 to 30% moving the car), `RECORDS` (120 °F and −23 °F), `LADDER` (the rungs in kelvins);
  `U2.u10Blocks`'s `PAIRS` (100 g at 80 °C and 100 g at 20 °C) and room air 25 °C; `U2.u10AC`'s house 75 °F and outdoors 100 °F. It throws
  if any of them changes.
- **The deck's constants** are at the top of `sims-101` with their source on each line (`workshop/lessons/10-1.md`, "Data the deck may
  use"): 4.184 J per cal, 1,000 cal per Cal, the bar's 190 Cal (we1) and the drink's 80 Cal (u101-r3), the mug at 80 °C and the tub at
  40 °C (u101-r1), the blocks, the air conditioner, we4's 500 kJ and 20%, the hand warmer's 6.0 and 3.8 kJ, we7 to we9, the DOE losses,
  the ladder's rungs (the page's "A room" rung left out, plan call 11). Every derived number is computed there: 190 × 4.184 = 794.96,
  printed 795 kJ; 100 × 0.449 × 30 = 1,347 J; 500 − 100 = 400 kJ; 6.0 − 3.8 = 2.2 kJ; 9.0 + 3.0 = 12.0 kJ; 36,000 + 12,000 = 48,000 kJ;
  20.0 − 5.0 = 15.0 kJ; (120 − 32) × 5/9 + 273.15 = 322 K; (−23 − 32) × 5/9 + 273.15 = 243 K; 273.15 − 78.5 = 194.65 K.
- **`facts.js`** recomputes all of it independently (decimal rounding on printed digits, half away from zero): `ARITH`, 35 values of the
  lesson sheet and the slides; the stage facts `STAGES` (49), the canvas captions `CAPTIONS`, the presses between stages `MOVES`, the
  plays `PLAYS`, the covered presses `COVERED`, the color code `ROLE_TOKEN`.

## The bench and its assertions

`parts/lessons/10-1/gen_scratch.py` → `scratch.html`; `python3 build.py 10 1 --scratch --out <scratchpad>/scratch101.html` (never in a
repo deck). 50 scratch slides: one per stage (49) in the room the deck gives it (the hook and the launch with their two-line bands; a
wide concept slide over its caption band b10 or b20; slide 13's summary column; slide 18's example column, 58 : 42), and `house` on in
its second room (slide 17's band). `DECK=<bench> OUT=<folder> node parts/lessons/10-1/scratch-check.js`: 349 assertions, all PASS on the
final `sims-101` (fix round 02a; bench md5 2eba539ff913e71f8bf7b1da1afa38f6; 303 in step 02, plus 44 zoom-clip assertions and 2 gridline
assertions, below under "Zoom"). With reduced motion, in both themes: labels 36 px, shapes 60 px,
a zoom sub-unit per stage, no text cut, the 12 px panel margin, the layout in its room; the recorded items' geometry (no label meets a
label, chip, arrow, line or object edge; chips beside the drawings); the color code from the painter's record (each fill and stroke the
color of its role; no object filled in `--heat` or `--temp`); every `meta()` fact of `STAGES`; `ARITH`; the page's `U2.U10` data run in
the page and compared; every canvas text 14 words or fewer; the canvas contrast in both themes. With motion on, under the test clock
(`clock.install` then `pauseAt`, so only `runFor` moves time): each of the four plays from its rest stage (3 px or less at 150 ms,
moving at 1,100 ms, its end state at the end; flow and sum: the arrow's width falls with the difference on every paint, no arrow at the
end, the joules only at sum's end; probe: 25 to 50 °C, B's chip unchanged), and every press of `MOVES` (the first paint within 3 px of
the previous stage, the overlap check). No `Math.random`, `Date` or `performance.now` in `sims-101`. The bench suite
(`suite.py 10 1 --deck <bench> --only walk,back,fonts,layout,zoom --theme light --strict-gaps --small-screens-warn`) passed in fix round
01a: walk 50 at rest, back 50 and 50, zoom 177 states, layout 0 overlaps.

The deck's own audits: `chem.js` (with `facts.js`; 218 checks in each theme) checks every frame with a picture (floors, margin, crop
rule, room), every stage fact at each placed instance, the color code on the placed instances, the letters and the check wording against
the page's bank, the rate slide's four review lines (its assertion "the rate slide's four review lines (plan call 4; xcheck reads only the
last for a two-digit unit)"), the forbidden phrases, the captions, notes, timers, minutes, ids, titles, templates, references and the
registry, Back and reduced motion. `zoomchecks.js` names the units: every animation host on the 73 frames that show it with its
sub-units, the word cards and the legend, each check, each rule card, slide 13's review rows, the warm-up rows, the you-do, the routine
prompts and the exit ticket's starters.

## Zoom: the clip rule (fix round 02a)

A zoomed part of a drawing is clipped to the unit's box plus its pad (`02-runtime.html`, the line that sets `clipPath`: 12 px of the
element unless the unit sets `pad`, with 16 px round corners). **The clip's edge never passes through a drawn object**: each object (the
house, the outdoor unit, the mug, the tub, the cup, the blocks, the thermometer, the car, the hand warmer, the hands, the fuel box and its
flame, the engine, the cooler-air box, every chip, tag, arrow, bar, rung mark and gridline) is whole inside the clip or wholly outside
it. Only two kinds may run through an edge: **ground lines** (the bench, table, floor and road lines, the house scene's ground and fence
post line) and **joining objects** (an arrow, band or leader line that runs from one part into the next), and those only where no box
can hold them whole without cutting another object or taking in the whole neighbouring part; a joining object crosses only the edge it
travels through, an arrowhead it shows is whole, and its label is whole in the part that holds its head (or its label end). When an
object belongs to what the part names, the box grows to hold it; when it does not, the box keeps it wholly outside.

`fitCrops` holds labels but not shapes, so 02a draws the boxes that must hold shapes as **fixed clips**: a part planned as
`[box, label, 0, FIX]` is its clip exactly (pad 0; `mkUnits` passes it through without `enclose` and `fitCrops`), drawn from the plan's
geometry, normally 10 px clear of what it holds. Each animation's `bounds()` keeps its planned boxes (`parts`), so the animation's own
zoom unit and the walk's emptiness are as before; the zoom parts come from `zparts`. Every frame keeps its units, their order and
their names (171 frames, 582 units, the same list as 0e04cb75).

**The boxes changed in 02a** (the clips, x0, y0 to x1, y1 in host px, read from the final deck; slide.frame uN is the N-th unit the
Blank key zooms):
- **engine** (slide 16): the burning fuel (u2) holds its label, the fuel box and the flame whole, and, running, the heat arrow and its
  "heat" (the label is wider than the box, so no edge between the box and the arrow can hold it): 24, 32 to 334, 528 at still; to 453,
  528 running (was 32, 20 to 326, 233, cutting the box and the flame). The engine (u3) 452, 172 to 780, 528 running (the arrows' ends)
  and 444, 164 to 788, 528 at still. The cooler air (u4) 1222, 32 to 1454, 528 running (the arrow tips), 1214 at still (was 1222, 28 to
  1450, 520, the outline 2.5 px from three edges). The work (u5) 570, 26 to 1003, 173.5 now holds its arrow (it held only the label).
  The heat into the engine (u7) 258, 224 to 454, 420 (was 258, 202 to 454, 402, cutting the arrowhead's lower tip).
- **cup** (slide 8, system, surr, heat): the cup's part (u2) 81.2, 14 to 1382, 499 (from the rim, y 94, at system) holds the boundary,
  its leader line and "system: the dissolving salt" whole, with every chip and label right of the cup (was 76.7, 10 to 830, 512); the
  labels' part (u3) 820.3, 14 to 1382, 465.5 (at system 854.5, 382.5 to 1382, 465.5: the chip alone; was 863.5, 20 to 1382.5, 486 at
  system, the chip 1 px from the edge).
- **blocks** (slides 10.4 to 10.6 and 10.10): the thermometer's part (u3) 1002.5, 21.5 to 1234.7, 158 on B and 231.1, 21.5 to 469.5,
  158 on A (was 1002, 26 to 1230, 156, its edge through the middle of the block's top edge): the thermometer and its reading whole; the bulb stands 0.5 px into the block's 4 px top edge, so no straight edge keeps the
  block out, and the clip ends at the edge's lower side: the whole edge shows as the surface the bulb stands on (a ground line).
- **account** (slides 11, 12): the car (u2) 14, 110 to 438, 498 and the hand warmer (u2) 14, 150 to 378, 574 hold the band that leaves
  them up to the bar's edge (were 16, 256 to 424, 506 and 16, 170 to 364, 582, where the band crossed two edges); split, the fuel bar
  (u3) 424, 28 to 762, 296 ends at the bar's end (was 424, 24 to 786, 300); with the hands, the released bar (u3) 364, 68.5 to 695.5,
  409.1 reaches past "6.0 kJ" and down to where "the rest" band crosses its right edge (was 364.9, 64.9 to 892.6, 365.1, holding
  "hands" without its arrow, "the rest" band crossing two edges).
- **ladder** (slide 19.7): "0 K" (u6) 754, 482.5 to 1140.2, 538.5 holds "0 K: infinitely far down" (it cut the darker gridlines: they
  reach under the caption and the label's left end). The scale's part is unchanged: it holds the axis, every gridline and rung mark.
- **house** (slides 3, 15, 17, 18) and **tubmug** (slide 6): unchanged; what crosses their edges is joining arrows, the ground line and
  the floor line.

**The joining crossings left** (each crosses only the edge it travels through, its head and label whole where they show):
- house, 3.2 to 3.5, 15.4, 17.0, 17.4, 17.5, 18.0 to 18.10: the heat arrows between the house (u2) and the outdoors (u3), "heat in"
  (open, off: heads in the house) and "heat removed" (on and the accounts: head and label in the outdoors). No box holds them: the
  house's part would take in the outdoor unit's pad (x 732) and the caption, the outdoors' part would cut the wall and the window. The
  "heat in" label "heat" is drawn by the arrows' tails, so it is whole in the outdoors' part, not with the heads.
- cup, 8.4 to 8.6: the leader line enters the labels' part (u3) at its left edge; holding it would take in the boundary and cut the cup.
- account, 11.1 to 11.4 and 12.0 to 12.3: the bands from the tank and from the warmer (out of u2's right edge, into the bar part's left
  edge), the bands to the engine, exhaust and air and the motion arrow (out of the bar part's right edge, 2 px, where they start at the
  bar's end; into the outputs part u4 at its left edge), the hands arrow and "the rest" band (out of the released bar's right edge; into
  u4 and u5 at their left edges). The bands meet the bar at its 3 px edge, so no box holds a band whole without cutting the bar.
- ladder, 19.0 to 19.3 and 19.7: the scale's leader lines leave u2 through its sides to their labels; holding them would take in the
  label columns (u3, u4, u5).

**Two 2 px gaps** (objects whole; the crop probe's 5 px band sees them): on 16.2 and 16.4 u2 the heat arrow's tip is 1 px inside the
right edge and the engine's outline 1 px outside (the arrows end 4 px from the engine's body); on 19.7 u2 the axis ends 2 px inside the
bottom edge, which touches the tail of the arrow down to 0 K.

**The bench** (`scratch-check.js`, `ZSPEC`; 44 assertions): for each changed part on each scratch slide where it shows, and for the
ladder's scale, the clip as the runtime computes it holds whole the objects it names (the painter's recorded boxes, an arrow's polygon,
a rounded object's corner arcs, inside the 16 px round corners), keeps the named neighbours wholly outside, and lets each joining object
cross only its one edge (a band's two curves sampled, a leader's polyline); under the thermometer the block shows only its top edge. A
failure names the object and by how many px. The records carry `pts` for bands and leaders and `r` for rounded objects (records only).

**The crop probe** (deck 1.2's, copied as `parts/lessons/10-1/cropprobe.js` and `cropprobe.py`; `build.py` does not read them). From
`tools/slides-kit`: `DECK=<repo>/unit10/slides-10-1.html OUT=<scratch>/zcL node parts/lessons/10-1/cropprobe.js light 520`, then
`python3 parts/lessons/10-1/cropprobe.py <scratch>/zcL` (and the same with `dark`): it zooms every unit of every frame, screenshots each
clipped state at 1920 × 1080, and lists the states with ink in a 3 px band just inside a clip edge, with marked thumbnails and montages.
About 6.5 minutes per theme. On 3632f210: 582 zoomed states, 157 clipped, 82 with ink at an edge in each theme (was 91), every one a
joining object, a ground line (the floor on slide 6, the block's top edge on slide 10) or one of the two 2 px gaps.

## Blueprint lines (step 02) and what each later lesson adds

`unit10/blueprint.html`, form `unit6` (registry `{"section": "l101", "next": "l102", "form": "unit6", "teks_rows": {"C.13(A)":
["10.1.1", "10.1.2", "10.1.3", "10.1.4"]}}`), read by the unchanged `audits/xcheck.js`. Step 02 changed 32 lines, additive only (LF kept;
the diff is in the workshop branch's history, and `workshop/FINAL.md` names the commit):
- the header pill "Class periods: 2 in Lesson 10.1, the others not stated";
- the Teach line "A teacher deck of 26 slides in Lesson 10.1; the other lessons' decks come later. The lesson pages hold no slide items
  yet.";
- the lesson map's 10.1 Periods cell "2", and the paragraph under the map adds "Lesson 10.1 takes two, as its deck plans them: slides 1
  to 13, then 14 to 26.";
- in `l101`: a Slides header and one Slides cell per objective row (10.1.1 "6 to 9", 10.1.2 "10", 10.1.3 "11, 12", 10.1.4 "15 to 19");
  in the card "Models and missions" the line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24,
  self-rating 25.";
- in the matrix: a Slides column, "Deck 10.1, slides 6 to 9", "Deck 10.1, slide 10", "Deck 10.1, slides 11, 12", "Deck 10.1, slides 15 to
  19" in the four 10.1 rows and "No deck yet" (11.1's wording) in the sixteen rows of 10.2 to 10.5; the note now reads "The Slides column
  lists the slides of each deck that exists (Lesson 10.1 so far).".

xcheck passes 113 of 113. Slide 13 (the summary), slide 14 (the warm-up) and slide 18 (I do, we do, you do) stay out of the objective
cells and the rate slide's review lines, as 7.4's and 11.1's practice slides do.

**The next Unit 10 deck** (10.2 to 10.5) adds the same in its own section after its gate, with no audit change:
- its Slides header and cells in its objectives table, and its deck line in its "Models and missions" card;
- its matrix rows' "Deck 10.k, slides …" in place of "No deck yet";
- its lesson map Periods cell and its sentence in the paragraph under the map;
- its lesson in the Teach line, the header pill and the matrix note's lesson list ("(Lessons 10.1 and 10.k so far)").

Run `xcheck.js --dry` on a scratch copy first (the README's 10.1 example, with the lesson's section, next and objectives).

## Layout lessons (review 01's by-eye faults and their fixes)

No audit caught these; each was found at full size and fixed in the lesson's parts only.
1. **Caption at rest** (s7f5): a caption must be true at rest and in print, not only during the play. "The arrow thins as the
   temperatures draw together" named an arrow the rest state no longer draws; it is now "Heat flows from A to B until both reach 50 °C."
2. **Salt, not ice** (slide 8): four large tilted squares in water read as ice cubes one slide after an ice-cube card. The salt is a
   small heap of 29 fine grains (8 to 16 px, a fixed table, no `Math.random`) plus five faint dissolving grains, the dashed boundary
   hugging the heap; "the water's drop" became "the water's temperature drop".
3. **The question kept during a timer** (s18f8 to s18f10): the runtime compacts the column when a fade-in briefly overflows it, and it
   collapsed the you-do question to "✓ You do" under its 4-minute timer. The you-do is now one block (`#s18-yd`: the question, then the
   frames over the timer or the answer), so nothing earlier can compact; Back reaches the same frames.
4. **Word banks: gaps and lone pills** (s3, s14, s21 to s24): 12 px between pills and after "Word bank:", and no pill alone on a line
   (s21f3 and s24f3 in two balanced lines; s24's timer at 76 px so its ten pills fit).
5. **Footer nowrap**: the footer's reference broke onto two lines beside a long cue (s2f5, s12f7, s14f4, s17f5). `css-101` sets
   `#sec{white-space:nowrap}` and lets the footer's outer columns take their content's width; the cue sits up to 69 px right of centre on
   those four frames. No change to `parts/shared`.
6. **A faded arrow must still read** (step 02, s16f4, engine `better`): the "friction and waste" arrow faded to 35% opacity read 1.74 : 1
   light and 1.98 : 1 dark on the panel, so on a projector the "never zero" of "less waste, never zero" vanished. It now thins to 3 px at
   75% (3.55 / 4.63 computed, 3.52 / 4.57 sampled on the shots); the notes' "fades to a hairline" still holds, and no word changed. Also from review 01: the
   flame drawn as a flame (`--ink` outline, light fill, never a hot tint), the losses chip with the loss arrows it names, one-line captions
   centred in two-line bands, and no colon after a ladder name.

## Screens: the teacher's rule

"A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."

Decks 10.2 to 10.5 inherit this rule (brief 01 of the 10.1 workshop, section "Teacher's rule for every deck").

## Final suites (fix round 02a)

`python3 suite.py 10 1 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,439.2 s) on the deck md5
3632f2100a58847d9ae9b90a77b58319 and the final blueprint (step 02's suite passed 23 of 23 on 0e04cb75 in 2,432.6 s; the outputs of both
are in the workshop branch's history, and `workshop/FINAL.md` names the commit):
- **walk:** 171 of 171 frames at rest in each theme, 0 at the 6 s ceiling, max empty 30% (s12f1); its shots match step 02's pixel for
  pixel on 166 of 171 frames in each theme, and on the other five (19.0 to 19.3 and 19.7) every differing pixel lies on a gridline;
- **back:** 171 forward, 171 back, in each theme; fonts, keys (48 checks), readability, print (21 PDF pages), render3d, extras PASS;
- **chem:** 218 checks (the suite's run, light); run alone in the dark theme (`node parts/lessons/10-1/chem.js dark`) also 218 of 218;
- **timing:** period 1 42 min, period 2 42.25 min; supgap PASS (no symbol and charge pairs);
- **zoom:** 582 states in each theme, min fill 66% (63% in step 02), 19 Back tests, bare text 0 out of 1,888 re-flowed states;
- **zoom matrix:** 12 cells × 246 states = 2,952 states in each theme, 0 fails and 0 gap warnings in every cell: projector (1920 × 1080
  at ×1, ×1.25, ×1.5) 738 states, laptop (1366 × 768 and 1536 × 864, each at three zooms) 1,476, tablet (1024 × 768 at three zooms) 738;
- **click:** 11 graded checks, 3 Predict-now questions, 55 assertions;
- **layout:** 171 frames in each theme, 28 option lists (21 stacked, 7 in a row), 0 overlaps on 3,446 boxes, 0 clipped, no baseline;
- **xcheck:** 113 of 113.

No small-screen finding, so nothing is waived under the teacher's rule. Laptop and projector findings fixed after the gate: in step 02,
s16f4's "friction and waste" arrow ("Layout lessons", item 6); in fix round 02a, the zoom crops that cut drawings ("Zoom: the clip
rule") and slide 19's gridlines (the color code's contrast), each the same at every screen size.

A dark-only run (`--theme dark`) fails xcheck with ENOENT because the cross-check reads `walk-light.json`, which only a light walk writes
(the harness, as in 8.3's, 8.5's and 9.1's step 02); with the light walk in its folder it passes 113 of 113.

## For the kit's owner: two cross-check faults and a zoom gap

The teacher's reply to the gate: note only; no audit or test file changes. Both faults are in `audits/xcheck.js` (forms `unit5` and
`unit6`), as merged from main 233f5eac.
1. **The rate-slide pattern expects a one-digit unit number.** Line 135 reads each review line of the "Rate your learning" slide with
   `…Review: (slides? [0-9 ,andto]+?)(?= \d\.\d|\s*$)`. The lookahead ends a line's slide list where the next objective starts: a
   space, one digit, a dot. In Unit 10 and later the next objective is " 10.1.2", whose second character after the space is not a dot,
   and the list cannot run on past "10" (its class has no dot), so that review line does not match at all. Only the last line, which
   ends the text (`\s*$`), matches: on 10.1's deck xcheck checks 10.1.4's line and passes over 10.1.1 to 10.1.3 without a word. The
   one-character fix is `\d+\.\d` in the lookahead (`(?= \d+\.\d|\s*$)`); run on the final deck's rate slide, the pattern as merged
   reads one line ("10.1.4 → slides 15 to 19") and the fixed one reads all four. Meanwhile 10.1's `chem.js` checks all four lines: its assertion
   "the rate slide's four review lines (plan call 4; xcheck reads only the last for a two-digit unit)" (each listed slide exists, carries
   its objective in its footer reference and lies in that objective's Slides cell). 11.1's deck meets the same pattern.
2. **xcheck crashes instead of failing on a blueprint without the deck's lines.** When the lesson's objective rows are there but the
   deck's Slides cells are not (before the gate, a unit6 blueprint has "§10.1.k" in the last cell, so `ranged()` gives `null`; the
   `matrix` object that the rate-slide check reads is filled from those Slides cells), the objectives loop
   records "objectives table row … found" as FAIL and leaves `matrix[ob]` unset; the rate-slide loop then calls `range(matrix[ob])`
   (line 136) and `range` (line 32) throws `TypeError: Cannot read properties of undefined (reading 'split')`. The audit stops before it
   prints its lines, so the FAILs it had recorded (the deck line, the objective rows, the matrix row) are lost with it. 10.1 before
   step 02 and 11.1 before its step 02 hit it. A guard at line 136 (`if(!(ob in matrix)){ok(\`${L} rate slide: ${ob} has no Slides cell
   in the objectives table\`,false);continue}`) would report the objective's missing Slides cell as one failing line and let the audit
   print every line it has.
3. **A crop that cuts a drawing (fix round 02a):** neither the zoom audit nor the zoom sheet (one state per unit type per slide) finds one; the crop probe (`parts/lessons/10-1/cropprobe.js`, deck 1.2's) does, and `fitCrops` holds labels but not shapes.

No audit or test file was changed: this note is all.
