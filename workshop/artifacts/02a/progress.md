# Step 02a progress (implementer)

Brief: `workshop/briefs/02a-fix-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl02a/`.

## Done
- Box changes in `tools/slides-kit/parts/lessons/1-2/sims.html` (items 1 to 6) and a `crop` fact per stage (the objects each zoom part
  holds whole or keeps outside, host px), for the bench. Deck built: md5 e69b9be6da326c4ef9872b6dcf2404a2.
- Scratch crop check (`ccheck.js`, clip = unit rect plus the runtime's pad) on slides 15, 16, 19 of the deck: 277 assertions, 0 failing
  (69 of 256 failing on the step 02 boxes).
- At rest: 193 of 193 frames identical to the review's step 02 shots (`at-rest-compare.txt`). Shots taken from a scratch copy of the deck:
  the repo copy renders text differently from the review's shots on every frame (the step 02 deck too), the scratch copy matches.

## Open
- Items 4 and 5: the label "water out" starts at x 304.4, left of the gauze's right end (x 309), so no clip edge parts the flask's rig
  from the condenser part; both parts now hold the whole apparatus.

## Next
- bench assertions in `scratch-check.js`; crop probe into the lesson parts; probe runs light and dark; full-size shots; zoom probe; chem;
  bench; final suite; rebuild check; handoff; report.
