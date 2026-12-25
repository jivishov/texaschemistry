# Step 01 (1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01-deck-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01/`.

- Phase: P1 (the bench), in progress.
- Last passing check: P1.0, the 27 registered decks rebuilt with `build.py <U> <L> --out` are byte-identical to `workshop/status.md`'s md5s (27 of 27; repo decks too).
- Done so far: `parts/lessons/1-2/css.css` (tokens and tints), `sims.html` with all six animations (`snack` 3, `dishes` 14, `boxes` 14,
  `look` 3, `separate` 8, `plan` 7 = 49 stages), `gen_scratch.py` (env `BENCH_ONLY=a,b` builds part of the bench); the registry's 1.2
  entry appended with `built: false`. Full bench: `python3 build.py 1 2 --scratch --out <scratch>/scratch12.html`; all 49 stages fit
  their rooms, labels 36 px, no console error; separate's and plan's geometry facts all true in `meta()`.
- Next step: `facts.js` and `scratch-check.js` (1.1's pattern), the bench suite (walk, layout, contact), sheets to `artifacts/01/`,
  checkpoint P1.
- Decisions to report: counts cut to fit H = 60 px (copper 6, water 5, salt 6 atoms, salt water 4 + 1 + 1, sand grain + 2 water, dish A
  3 water + 2 Na + 2 Cl, one water particle rising on pA4, dish B 3 Fe + 2 O pairs and no water); box depth 30 px; the side column
  500 px; slide 17 full width over a one-line band; the nail rests on its head and shank (the point hangs clear); the filter's beaker
  fades from the bench to its tilted pose at the funnel (a lift and a turn would pass 400 px/s inside 2.5 s), then pours; the filter
  plays 2.0 s, the magnet 1.6 s, evapDone 2.0 s, distilled 2.5 s; the distillation's inner tube bends down into the second flask's mouth
  (a straight tube would cross its rim); separate's lab drawings at scale 1.0 to 1.45 by stage to fill the room; plan's icons carry a
  small second flask and a flask under the funnel so nothing floats except the magnet (held, as on slide 15).
- Open doubts: dish B shows no water particle (none fits beside the rust at the deck's scale).
