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
