# Step 02a progress (implementer)

Brief: `workshop/briefs/02a-fix-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl02a/`.

## Done
- Box changes in `tools/slides-kit/parts/lessons/1-2/sims.html` (items 1 to 6) and a `crop` fact per stage (the objects each zoom part
  holds whole or keeps outside, host px), for the bench. Deck built: md5 e69b9be6da326c4ef9872b6dcf2404a2 (checkpoint 3d643c1d).
- Scratch crop check (`ccheck.js`, clip = unit rect plus the runtime's pad) on slides 15, 16, 19 of the deck: 277 assertions, 0 failing
  (69 of 256 failing on the step 02 boxes).
- At rest: 193 of 193 frames identical to the review's step 02 shots (`at-rest-compare.txt`). Shots taken from a scratch copy of the deck:
  the repo copy renders text differently from the review's shots on every frame (the step 02 deck too), the scratch copy matches.
- `cropprobe.js` (first comment line and `require` changed) and `cropprobe.py` (unchanged) in `parts/lessons/1-2/`.
- Crop probe, 813 states, 278 clipped each run: after, light 35 with ink at an edge (534 s), dark 34 (532 s), every one the bench line
  (15, 16) or the plan's ground line (19) (`crop/`); before, light 43 (review's `ref/zc02-edges.txt`), dark 42 (`crop/before-dark-edges.txt`).
- Bench assertions written in `scratch-check.js` (30 parts on 15 stages, plus one count assertion); not run yet.
- Handoff: zoom parts, crop probe, limitation, the four `workshop/artifacts/` paths removed. Deck paragraph, bench count, 1.1 count and
  suite numbers still to fill.

## Open
- Items 4 and 5: the label "water out" starts at x 304.4, left of the gauze's right end (x 309), so no clip edge parts the flask's rig
  from the condenser part; both parts now hold the whole apparatus.

## Next
- crop probe on deck 1.1 light (running); full-size shots before and after; zoom probe light and dark; chem light and dark; bench;
  final suite; rebuild check; handoff numbers; report.
