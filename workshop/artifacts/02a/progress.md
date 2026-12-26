# Step 02a progress (implementer)

Brief: `workshop/briefs/02a-fix-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl02a/`.

## Done
- Box changes in `tools/slides-kit/parts/lessons/1-2/sims.html` (items 1 to 6) and a `crop` fact per stage (the objects each zoom part
  holds whole or keeps outside, host px), for the bench. Deck built: md5 e69b9be6da326c4ef9872b6dcf2404a2 (checkpoint 3d643c1d).
- Scratch crop check (`ccheck.js`, clip = unit rect plus the runtime's pad) on slides 15, 16, 19 of the deck: 277 assertions, 0 failing
  (69 of 256 failing on the step 02 boxes): `ccheck-02a-boxes.txt`, `ccheck-step02-boxes.txt`.
- At rest: 193 of 193 frames identical to the review's step 02 shots (`at-rest-compare.txt`). Shots taken from a scratch copy of the deck:
  the repo copy renders text differently from the review's shots on every frame (the step 02 deck too), the scratch copy matches.
- `cropprobe.js` (first comment line and `require` changed) and `cropprobe.py` (unchanged) in `parts/lessons/1-2/`.
- Crop probe, 813 states, 278 clipped each run: after, light 35 with ink at an edge (534 s), dark 34 (532 s), every one the bench line
  (15, 16) or the plan's ground line (19) (`crop/`); before, light 43 (review's `ref/zc02-edges.txt`), dark 42 (`crop/before-dark-edges.txt`).
  Deck 1.1 light once: 1139 states, 619 clipped, 219 with ink (752 s), `crop/deck-1-1-light-edges.txt`.
- Full-size shots before and after of the 7 states (`zoom/`), read by eye: no object cut, no drawing short of its part, no text over text.
- Zoom probe: 813 states, 2 findings in light and in dark, identical to step 02's output (`zoomprobe/`).
- chem.js: 236 of 236 light and dark (`chem-light.txt`, `chem-dark.txt`).
- Bench: 506 of 506 (475 + 31) on the scratch build (`scratch-check-02a.txt`). Checkpoint 2b6cb945.
- Zoom audit alone, light, before the final suite: PASS, 813 states, min fill 63% (`zoom-audit-light-prerun.txt`).
- Handoff: zoom parts, crop probe, limitation, bench count, kit owner's crop-probe note with 1.1's counts, the four
  `workshop/artifacts/` paths removed.

- Final suite, both themes, matrix, run once: 23 of 23, 2,659.9 s; matrix 0 fails, 0 warnings per theme (`final/`, `sheets/`).
  Checkpoint 31498519.
- Edge-pixel check (`edgepx/`): sub-pixel specks where fitCrops sets an edge on a neighbour's box; reported, no change.
- Rebuild check: 33 OK against step 02 (1.2 differs); `md5-final.txt` 34 OK.
- Handoff finished; report `workshop/reports/02a-fix-1-2.md` written. All done; final commit next.

## Open
- Items 4 and 5: the label "water out" starts at x 304.4, left of the gauze's right end (x 309), so no clip edge parts the flask's rig
  from the condenser part; both parts now hold the whole apparatus.
