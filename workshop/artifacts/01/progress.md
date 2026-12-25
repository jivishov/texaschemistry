# Progress, workshop 01 (deck 8.6)

Phase: P3 done (checkpoint P3, `[implementer] 01: deck 8.6 built, light suite 16 of 17`). Nothing left to resume: the report is
`workshop/reports/01-deck-8-6.md`, the handoff `tools/slides-kit/docs/handoff-8-6.md`.

## Final state

- `unit8/slides-8-6.html` built by `build.py 8 6`: md5 a7a128566496b602ccffcb6d6d94eeff, 317,391 bytes, 26 slides, 189 frames,
  12 checks on 11 slides, 46 stages, every play 1,000 ms or less; period 1 44.25 min, period 2 46.5 min.
- Full light suite, matrix off, on that deck: 16 of 17; xcheck the expected fail (the repo blueprint has no 8.6 lines yet).
- xcheck on a scratch copy of the blueprint with plan section 9's lines: dry run every item found; with the deck 115 of 115.
- `build.py --all`: the 26 reference md5s unchanged, plus 8.6.
- Bench: `scratch-check.js` PASS 597 checks, geometry 2,778 assertions 0 failed; bench walk, layout, contact 3 of 3.
- `chem.js` PASS 435 checks in light and dark; nowrap scan 878 states, 0 off; contrast in `contrast.txt`.
- Registry 8.6 entry: `"built": true`, 71 mentions, extras block `s06-c1`, `"checks": 11` (xcheck counts the slides with a check).

## Left for the orchestrator (the report's open questions)

- Plan section 9's last-step lines: the blueprint (the diff in `deck-xcheck-scratch-blueprint.txt`), `unit.json`, the unit and
  lesson pages' Slides links, the README.
- The registry's `checks` (plan 12, the kit's reading 11); the "wells"/16 repeat with 8.5; slide 18's first frame at the 33%
  emptiness edge; the three longer caption rows; slide 25's targets; the plan's 43.75 against 44.25 for period 1; the three dots in
  the shared runtime's comments.
