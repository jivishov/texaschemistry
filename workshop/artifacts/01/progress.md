# Step 01 (1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01-deck-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01/`.

- Phase: P1 done (checkpoint P1 committed); P2 (the deck) next.
- Last passing checks: P1.0, the 27 registered decks rebuilt with `build.py <U> <L> --out` are byte-identical to `workshop/status.md`'s
  md5s (27 of 27). P1: `scratch-check.js` PASS 474 assertions (`artifacts/01/scratch-check-12.txt`); bench suite
  `suite.py 1 2 --deck <scratch>/scratch12.html --only walk,layout,contact --theme light` 3 of 3 (`artifacts/01/bench-suite.txt`,
  `bench-contact-light.jpg`). Bench md5 (scratch12.html) changes with every rebuild; the last one checked: a6d676a41e579f9128568f4d42e84526.
- Done so far: `parts/lessons/1-2/css.css` (tokens and tints), `sims.html` with all six animations (`snack` 3, `dishes` 14, `boxes` 14,
  `look` 3, `separate` 8, `plan` 7 = 49 stages), `facts.js` (the reading's COL, RAD, SAMPLES, SDAYS, the dishes' levels, PART, MIX, GLOSS,
  ITEMS; 49 per-stage assertions), `scratch-check.js`, `gen_scratch.py` (env `BENCH_ONLY=a,b` builds part of the bench); the registry's
  1.2 entry appended with `built: false`. Full bench: `python3 build.py 1 2 --scratch --out <scratch>/scratch12.html`.
- Next step: P2: `gen_slides.py` (26 slides, plan section 5; 1.1's gen_slides.py as the pattern), css slide rules, `chem.js` (with 8.4's
  `window.__guard84` copied whole), `zoomchecks.js`, `budget.json`, `contrast.txt`, the registry entry `built: true`, `build.py 1 2`,
  the old-slides README's two lines, checkpoint P2.
- Decisions to report: counts cut to fit H = 60 px (copper 6, water 5, salt 6 atoms, salt water 4 + 1 + 1 (slide 18's card then says
  6 particles, the count from meta()), sand grain + 2 water, dish A 3 water + 2 Na + 2 Cl, one water particle rising on pA4, dish B 3 Fe
  + 2 O pairs and no water); box depth 30 px; the side column 500 px; slide 17 full width over a one-line band; the nail rests on its
  head and shank (the point hangs clear); the filter's beaker fades from the bench to its tilted pose at the funnel (a lift and a turn
  would pass 400 px/s inside 2.5 s), then pours; the filter plays 2.0 s, the magnet 2.2 s (1.6 s peaked at 490 px/s), evapDone 2.0 s,
  distilled 2.5 s; a change into a playing stage from any stage but its own start is a plain 700 ms tween (sim12 wraps set() to know
  the stage it leaves; the runtime asks the length by the target only); the distillation's inner tube bends down into the second flask's
  mouth (a straight tube would cross its rim); separate's lab drawings at scale 1.0 to 1.45 by stage to fill the room; plan's icons carry
  a small second flask and a flask under the funnel so nothing floats except the magnet (held, as on slide 15); a key row names only the
  elements its box shows (pA8: sodium, chlorine); a key disc grows past 60 px only where its symbol's box would cut its edge (Cu: 62 px);
  dish B's readout moves left as far as "flaky orange-brown coat" needs to stay in the room.
- Looked at full size (bench): snack hot, look guess, separate mix, magnet, pour, filter (end and at 1.1 s of the play), evapDone,
  distilled, plan wedo1 and youdo1, dishes day8; the contact sheet of all 49.
- Open doubts: dish B shows no water particle (none fits beside the rust at the deck's scale).
