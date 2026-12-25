# Review 02: the final step for deck 7.6 (report 02)

Reviewer: orchestrator. Inputs: `workshop/reports/02-final-7-6.md`, `artifacts/02/suite-final.txt`, `zoom-matrix.txt`, `frame-text-diff.txt`, the R2 before-and-after sheet (`artifacts/02/r2/tube-wide-before-after.jpg`), and a rebuild. Verdict: **accepted**. The merge follows, as the teacher authorized at gate 01.

## Checked
- **Deck.** `build.py 7 6` reproduces `c0ae62169b880bb80a89c7ba9aa79f77` with the working tree clean under `unit7/`. The deck has no ellipsis character, and none is left in 7.6's parts or the handoff.
- **Final suite.** `suite.py 7 6 --theme both --matrix` ran to its end in 2,310 s: 23 of 23 pass, exit 0.
  - The zoom matrix measured 2,652 states a theme with 0 fails (12 cells × 221).
  - xcheck passed 90 of 90 on the real blueprint, and chem 195 checks in each theme.
  - The dark-only run's xcheck error is the suite's known limitation (it has no light walk), not a fail of the deck.
- **Teacher's small-screen rule.** Nothing is waived: the matrix holds no phone cell, and its one tablet cell (1024 × 768) passes.
- **Rebuild.** Only slide 2's footer changed in the frame texts: 5 of 804 lines. R2 changes the drawing on slides 3, 16 and 17, not their text. `build.py --all` leaves the 20 other decks at their md5s.
- **R1.** The you-do moles, rendered at full size, read 0.002059 mol in every quote; the 0.002058 values belong to the 22 °C case. No change was needed.
- **R2.** The delivery tube now rises from inside the neck through the stopper, bends above it, passes over the trough's rim and opens under the inverted tube's mouth. The tube's water no longer shows past its chamfered top. 72 geometry assertions were added to the bench, which passes 405 in both themes. I checked the before-and-after sheet.
- **Blueprint.** Exactly the eight number edits (8 lines). The dry run leaves the other sections byte-identical.

## Open items, decided
1. **Slide 7's dashed empty outlines** (`--line`, 1.54 : 1 light and 1.78 : 1 dark) are kept, as plan section 4 specifies. They only stand in for the box still to come, and the box draws in full `--ink` when it fills. Recorded as a known limitation in the handoff.
2. **The water's surface edge** (1.26 and 1.44) is the same as 7.4's accepted tub. Kept.
3. **Tables zoom row by row**: the open kit question, unchanged.
