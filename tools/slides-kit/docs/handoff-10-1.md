# Unit 10 deck 10.1: handoff

Step 01 writes the color-code section below and the screen rule; the rest of this handoff (deck facts, timers, animations and stages,
the bench, limitations, blueprint form, in 7.4's headings) comes in step 02.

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
specific heat and mass carry no color (labels and chips in `--ink`).

Contrast, measured on the built deck (`unit10/slides-10-1.html`, md5 `dedd3c0612f1588b6d632a3e5cee8ab0`; colors read from its
computed style in each theme; `workshop/artifacts/01/logs/contrast.txt`; WCAG ratio; text 4.5:1, shapes and strokes 3:1 or an `--ink`
outline that does). The light theme is the one the step-01 suite ran; the dark values are the same tokens resolved in the dark theme
(step 02 measures the dark deck with its suite).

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

- Text (4.5:1): every token passes on every ground in both themes; the lowest are the light chips on `--card2`, `--chem` 4.64 and
  `--temp` 4.87. `--ink` labels on the blocks' metal mix 8.07 / 6.77, on the outdoors 12.75 / 11.79. The DOM sweep of all 171 frames
  (1,706 text items per theme) finds no text under 4.5:1 at full opacity: lowest 6.03 light, 6.96 dark. The options dimmed to 0.4 on
  answer frames (the shared rule) read 2.27 / 2.47: a shared style, the same in every deck.
- Shapes and strokes (3:1), from the painter's record on the bench (same `css-101` and `sims-101`): `--ink` outlines on the panel
  13.80 / 14.38 and on `--card2` 12.65 / 14.25; `--heat` arrows on the panel 5.42 / 7.23, on the outdoors 5.01 / 5.93, across the
  blocks' metal mix 3.17 / 3.40; the `--elec` arrow on the outdoors 5.71 / 7.72; `--e` bars and dots on the panel 6.95 / 7.60, dots on
  the close-ups' `--card` 7.01 / 7.11; `--chem` bars 5.06 / 9.30; the `--temp` thermometer on the panel 5.31 / 9.41 and against the
  metal mix it touches 3.11 / 4.43; `--muted` leaders 7.02 / 8.23.
- Reported, carried by the `--ink` outline: the fills `--card2` on the panel 1.09 / 1.01, the metal mix 1.71 / 2.12, the cup's water on
  `--card2` 1.19 / 1.31.

## Screens: the teacher's rule

"A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."

Decks 10.2 to 10.5 inherit this rule (brief 01 of the 10.1 workshop, section "Teacher's rule for every deck").
