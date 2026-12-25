# Progress, workshop 01 (deck 8.6)

Phase: P2 done (checkpoint P2, deck built). Next: P3 (the full light suite, fixes, xcheck, handoff, report).

## Last passing checks (P2)

- `unit8/slides-8-6.html` built by `build.py 8 6`: md5 50606d633554ccc883fda78e1341f657, 317,628 bytes, 26 slides, 189 frames.
- `gen_slides.py`: 26 slides, 189 frames, 71 mentions; minutes 44.25 (period 1) and 46.5 (period 2), asserted with the per-slide minutes.
- `node facts.js`: 37 printed values, 149 NUM lines, 46 stages, PASS.
- `chem.js light` on the deck: PASS, 435 checks, 71 host-frames, 189 frames.
- `zoomchecks.js`: 21 checks, all pass on the records of a zoom run of the deck before the three caption fixes (below), with those three rows lifted.
- Caption rows: 111 measured, none over its band (scratch `capcheck.js`).
- Bench (P1, rebuilt after the P2 drawing changes): `scratch-check.js` PASS, 597 checks; geometry 2,778 assertions, 0 failed; bench walk, layout and contact 3 of 3.
- Registry 8.6 entry: `"built": true`, 71 mentions, extras block `s06-c1` (the block the first press on `#6.0` reveals).

## P2 changes to remember for the report

- s08 and s17 in the b11 band (every caption one line); drawings sized to the room height (m1 r up to 140, m4 up to 118, m7 up to 125,
  kg beaker rb up to 100, dil r5 up to 110, chain rf 56 with the pipette's low 60) to pass the walk's one-third emptiness gate.
- dil: the dashed squares drawn as paths (the recorder skips strokeRect); the "8 particles before" chip from `same/still`.
- serial: the stock label on three lines ("stock", "1,000 mg/L", "fluoride").
- s06 cue label "half the volume" (was "still 1.00 M", which named the outcome).
- s21: frames at 36 px, its bank at 30 px (frame 3 overflowed the slide by 28 px).
- Three caption rows lengthened for the zoom's 60% fill at the 2.2 cap (8.1's lesson: about 25 characters): s06 "What is the smaller
  flask's molarity?" (plan "What is its molarity?"), s07 "What is the solution's molarity?" (same), s15 "0.50 M + 0.25 M = 0.75 M of
  ions in all." (plan "0.75 M of ions in all.").
- chem.js leaves the 35-word prose budget to readability.js (the kit's exclusions); it checks the plan's 30 words a check.

## Next step (P3)

1. Full light suite `suite.py 8 6 --theme light` (matrix off) into scratch; fix the deck, never the gate. Watch: s18f0 emptiness (33.2%
   in a scratch measure), s21f3 (re-walk), readability (prose budget, grades), timing.
2. xcheck on a scratch copy of `unit8/blueprint.html` with plan section 9's lines: `XCHECK_DRY=1` first, then with the deck.
3. nowrap by eye at 2.2 (`nowrap.txt`); contrast table; `docs/handoff-8-6.md`; `build.py --all` md5s; greps; artifacts; report.
4. Checkpoint P3.

## Open doubts

- 8.5's slide 12 "Sixteen wells" (a 4 × 4 plate) and 8.6's launch (48 well icons, 16 marked) repeat the word "wells" and the number 16. Not changed; an open question for the report.
- Plan section 9's README, unit.json and blueprint lines are outside this workshop's files: open questions.
