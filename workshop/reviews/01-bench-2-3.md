# Review 01, bench (P1), deck 2.3

Orchestrator, 2026-12-25. Checkpoint b7d05114: seven animations, 24 stages, bench suite 6 of 6, extras 7 of 7 by hand, scratch-check 531 assertions. Files: only those the brief allows (2.3 parts, the registry entry with `built: false`, the bench sheets, the report).

Sheets read by eye: `workshop/artifacts/01/bench/bench-sheet-1.jpg` to `-4.jpg` and the three full-size frames.

## Physical sense: accepted

- **Hoop** (front view): the rim centered under the inner rectangle, its top on the rectangle's bottom edge, the net hanging from the rim and narrowing, the ball above the rim inside the rectangle and clear of rim and net. Reads as a real hoop.
- **Spectrometer**: the ions start inside the ionizing chamber, pass straight through the chamber's hole and both plate slits ("+" then "−", so positive ions speed up), curve only inside the magnet, leave along the tangent and end on the detector's face with two separated spots. The radii (560 and 1000 px against a real ratio near 0.97) exaggerate the split; the caption "The bend is exaggerated" covers it. Accepted.
- **Jar**: closed walls, a neck and an open mouth, 100 discs inside the walls and below the neck; the sort keeps 76 and 24 and fills the last rows with the ringed chlorine-37.
- **Carbon-12 and the bar**: 2.2's atom; the 12-segment bar spans the whole atom and its segments do not line up with the nucleons.

## To fix before or during P2

1. **Spectrum `cl-avg`, `mg-avg`, `b-avg`**: the average pointer and its label sit under the axis between the tick labels and the isotope labels, so the label stands in a column with an isotope's mass and name: "average 24.31 u" over "24.99 u" over "magnesium -25"; "average 10.81 u" over "10.01 u" and "boron-10". It reads as one label stack. Move the average above the axis inside the plot: a solid `--warm` arrow, its tip on the axis at the computed average, at least 100 px long, crossing no bar; its label beside the arrow's top, at least 16 px clear of every bar, percent label and the axis titles. Bench assertion: the label's box lies above the axis and touches no other text box or bar (16 px).
2. **`baskets` `avg`**: "average: 2.25 points per basket" sits directly over "halfway: 2.5" and runs across the halfway mark, so the two labels read as one two-line label. Separate them: the two labels on opposite sides of the number line, or side by side at one height with no shared horizontal extent; neither label crosses the other's mark; no tick label hidden or crossed by a pointer. Bench assertion: the two label boxes share no horizontal band on the same side of the axis.
3. **`massLine` `cu-q`**: "average ?" sits under the copper-63 end of the axis, so its place hints at an answer. Set it at the panel's top left, outside the axis's x-span (plan section 4, as amended).
4. **`massLine` labels**: at the bench widths the "plain mean 35.97 u" label nearly touches the chlorine-35 label stack (`cl-avg`, `sum`). Keep at least 24 px between labels of different items at the deck's real room widths; assert it.
5. **Carbon-12 bar wording** (the implementer's question): the bracket keeps section 4's "1 u: one twelfth of the atom's mass"; the bar's label becomes "the whole carbon-12 atom: exactly 12 u". Plan section 5 slide 6 no longer gives the bar a third label (amended).

## Deviations reviewed

- Caption band in the top-right corner on slides 6 and 8, the panel stepping around it: accepted for now; judged again on the built slides (the cards and the side-column check must still fit and read at projector zooms).
- Slide 8 side column 560 px, slide 9 room 55/45, the hoop rim at 0.34 of the board, the baskets line built from its chips, the bar's marked segment tinted more strongly, whole-number labels on the mass line, the symbol ink choosing the stronger contrast (copper: dark ink, 5.29:1), plays still for their last 50 ms: accepted.
