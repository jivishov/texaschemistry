# Review 01, bench (P1), deck 2.4

Orchestrator, 2026-12-26. Checkpoint e2fcaec3: nine animations, 45 stages, 50 bench frames.

Results as reported:
- scratch-check: 1068 of 1068 assertions, 156 of them geometry
- bench suite: 6 of 6
- extras by hand: 7 of 7
- planted-fault test of `facts.js`: 25 of 25 caught

Files: only those the brief allows:
- the 2.4 parts
- the registry entry, with `built: false`
- the bench sheets and logs
- the report

`git show --stat` lists nothing else.

Sheets read by eye: `workshop/artifacts/01/bench/bench-1-stove.jpg` to `bench-9-prints.jpg`, the five full-slide shots, and the full-size frame of `photons` `each` in the implementer's scratch.

## Physical sense: accepted

- **Stove.**
  - The pot rests on the grate, and the grate's legs stand on the drip pan. The flames rise from the cap's rim, and their tips stay under the pot's bottom.
  - In `spill`, foam forms at the rim and two drips run down the outside of the wall, falling onto the two flames that turn yellow-orange.
  - The labels point at the right flames.
- **Fireworks.** Four separate bursts with radial rays. The labels sit under their bursts. Barium's yellow-green fits the reading's lab table.
- **emSpectrum.**
  - The regions run in the reading's order with no gaps, and the wave shortens left to right.
  - Each source sits under its own region; gamma rays has none, as in the plan.
  - Inside the visible band, red sits next to infrared.
  - The 656.3 and 589.0 nm markers land where the 700 to 380 nm scale puts them; I measured both on the sheet.
  - `mw` gives the frequency only.
- **Waves.** In `two`, λA is twice λB, with the same reference point on both. In `pass`, both waves move the same distance, and the chips read "2 tops passed" and "4 tops passed".
- **Photons.**
  - Packet wavelengths follow λ.
  - On the sheet, the bar heights measure 152 : 206 : 244 px, against 3.03 : 4.09 : 4.84, a match within 1%.
  - `bars` shows no number and no unit. `pair` and `uv-q` show no energy value. All three options of slide 10's you-do are in J, so the "J" in "E = ? J" rules out none of them.
  - Ultraviolet is drawn in false color, with its dashed keyline and its label.
  - The lamps aim straight lanes at their own patches, and only the UV patch fades.
- **Flame.**
  - The flame sits on the barrel's mouth, with the inner cone inside the outer flame.
  - The loop sits in the outer flame above the cone. It is clean in `burner` and carries a white bead of salt in `li`, `na` and `ba`.
  - The grip is outside the flame, the air hole is on a collar below the mouth, and the gas hose runs into the base.
- **Scope.**
  - The parts sit on one axis: source, gas cell, slit, tube, grating, eye.
  - The glowing hydrogen is a pink discharge tube with electrodes. The cooler gas cell is colorless.
  - `ask` shows only "?".
  - In `same`, the bright and dark lines line up through the dashes.
- **Levels.**
  - The ladder is to scale above the break. I measured the gaps on the sheet: 119, 41, 20 and 10 px, against 3.03, 1.06, 0.49 and 0.27 × 10⁻¹⁹ J, about 39 px per unit throughout.
  - Arrows run from level line to level line, and the n = 5 and n = 6 arrow tails are separable at full size.
  - On `ask42`, `e32`, `e42` and `ask52`, no line is named and no arrow is colored.
  - In `all`, the colors link each arrow to its line on the strip.
- **Prints.**
  - All strips share one 380 to 720 nm scale, with pair marks at 589.3 and 578.05 nm.
  - The mystery lamp's lines coincide with mercury's.
  - In the inset, 589.0 and 589.6 nm fall at 0.40 and 0.52 of the 587 to 592 nm span. I measured 680 and 735 px against the computed 682 and 737.
  - The Sun has dark lines at hydrogen's four and at sodium's, and no 587.6 nm line.
  - Helium's 587.6 nm line and sodium's mark nearly coincide on the shared scale. That makes a useful distractor on the street-lamp check: helium also needs its six other lines, and the lamp shows none of them.

By-eye items:
- No two lines are printed over each other in one box. The two-line energy labels on the ladder keep a clear pitch.
- No crop cuts a drawing short.
- No nowrap label runs out.
- No word chip stands alone on a row.

## Open questions answered

1. **Dark absorption lines keyed `#eef0f6`** (deviation 1): accepted. A dark line on the bright band needs a light keyline. The strip's own ink does that job, and the lowest contrast rises from 2.6:1 to 4.81:1. Bright lines keep 2.1's `#8d93a6`.
2. **The electron jumps (cross-fades) on non-play changes** (deviation 5): accepted. A jump between levels is the right picture for a quantized atom: the electron is never drawn between levels except during the two drop plays, which follow their arrows as the plan asks.

## Other deviations reviewed

Accepted:
- the dye card color `#b8327a`
- the 60 px electron disc (plan call 12 meant a radius of 30)
- the electron shown only on `e32`
- the drop32 timing
- the strip labels in `all`
- "nm" in the label column
- the 100 nm tick labels in the side room
- the scope strips' right margin
- the scope side-room layout
- the two-row region names in narrow rooms
- the word chips in `each`
- the stove's late flame turn

The plan's slide 15 notes already cover the two strip directions: the spectrum chart runs red at the left, and the strips run 380 nm at the left (plan call 8).

## Nits for P2 (do if cheap; no gate depends on them)

1. **`prints` `sun`**: the "600" tick label is left out because sodium's leader would pass through it. If it fits, route the leader on a slant through the gap between the "500" and "600" labels, to a "sodium" label below the tick row, and restore "600". If it does not stay 12 px clear of both labels, leave it as it is.
2. **`photons` `lamps`, `fade`, `each`**: the packet nearest each lamp is partly hidden by the reflector. That reads as light leaving the lamp, so it is accepted. Do not add packets or move lanes for it.

## Verdict

The bench is accepted. Go on to P2 (the deck) and P3 (verification and the report) as brief 01 says.
