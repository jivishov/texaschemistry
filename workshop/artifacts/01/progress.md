# Step 01 (1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01-deck-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01/`.

- Phase: P1 (the bench), in progress.
- Last passing check: P1.0, the 27 registered decks rebuilt with `build.py <U> <L> --out` are byte-identical to `workshop/status.md`'s md5s (27 of 27; repo decks too).
- Done so far: `parts/lessons/1-2/css.css` (tokens and tints), `sims.html` with `boxes` (14 stages) and `dishes` (14 stages), `gen_scratch.py`
  (env `BENCH_ONLY=boxes,dishes` builds part of the bench); the registry's 1.2 entry appended with `built: false`. Bench built with
  `BENCH_ONLY=boxes,dishes python3 build.py 1 2 --scratch --out <scratch>/s12a.html`; every stage fits its room, particle rules hold
  (joined touching, 16 px apart, 12 px inside).
- Next step: `snack`, `look`, `separate`, `plan` in `sims.html`; then `facts.js`, `scratch-check.js`, the bench suite, checkpoint P1.
- Decisions to report: counts cut to fit H = 60 px (copper 6, water 5, salt 6 atoms, salt water 4 + 1 + 1, sand grain + 2 water, dish A
  3 water + 2 Na + 2 Cl, one water particle rising on pA4, dish B 3 Fe + 2 O pairs and no water); box depth 30 px; the side column
  500 px; slide 17 full width over a one-line band; the nail rests on its head and shank (the point hangs clear).
- Open doubts: dish B shows no water particle (none fits beside the rust at the deck's scale).
