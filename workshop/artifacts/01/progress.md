# Progress, workshop 01 (deck 8.6)

Phase: P1 done (checkpoint P1). Next: P2 (the deck).

## Last passing checks (P1)

- Step 0: the 26 registered decks rebuilt to scratch (each with `build.py U L --out`, since `build.py --all` refuses `--out`); every md5 matches `workshop/status.md`.
- Bench build: `build.py 8 6 --scratch --out <scratch>/scratch86.html`, md5 87609d3138aede83303836a6dd5b72b1 (197,425 bytes).
- `scratch-check.js`: PASS, 597 checks; geometry 2,778 assertions, 0 failed (`geometry.txt`, `bench-scratch-check.json`).
- Bench suite `suite.py 8 6 --deck <scratch> --only walk,layout,contact --theme light`: 3 of 3 pass (walk 60 states, max empty 78% s37f0; layout 0 overlaps; contact sheet) (`bench-suite.txt`, `bench-contact-light.jpg`).
- `node facts.js`: 37 printed values, 46 stages, PASS.
- Stages: pail 4, wells 2, bench 12, flask 10, ions 7, dil 4, serial 7 = 46. Every play 1,000 ms or less.

## Full-size looks (1920 × 1080 bench frames, /tmp/slides-kit-out/8-6/shots-light)

| Stage(s) | Frame(s) | Found |
|---|---|---|
| pail two/still, two, top/still, top | s1 to s4 | Buckets stand on the floor; the caps read as cups after a body tint was added (an empty cap had read as a bracket). |
| wells sample, lab | s5, s6 | lab: the three flasks' liquid filled only the neck's width down the bulb; vflask's fill path fixed (full width below the neck) and a pixel test added (42 flasks, 0 fail). |
| bench words, liter, half/still, half | s7 to s10 | OK. |
| bench m1/still, m1, m4/still, m4, m7/still, m7, hyd/still, hyd | s11 to s18 (b10 and b20 frames) | OK. |
| flask parts, weigh, half, swirl | s19 to s22 | OK; the grains on the paper and in the flask are counted. |
| flask near, mark, mix | s23 to s26 (mix twice: with and without the sum) | OK: the dropper's tip in the neck, its filler inside the room; the inset's level is the flask's own. |
| flask kg/still, kg, flask1 | s27 to s29 | The old beaker (230 × 280) looked far bigger than the 1 L flask: redrawn on one volume scale (beaker volume / flask volume asserted = 1.000 or 1.021); the "1.000 kg of water" chip on two lines above the rim. OK. |
| ions na2so4/still, na2so4, all, alcl3/still, alcl3, total/still, total | s30 to s36 | OK; the all-ions blocks fade in place one after another (they had slid across labels). |
| dil same/still, same, pipette, fill | s37 to s40 (b11 and b21 frames) | OK; in the b21 fill frame the bulb (r 85) is too small for the 36 px "500.0 mL" print, which is left off there. |
| serial stock, step1, step2, times | s41 to s44 | The flasks that give some of their contents now stand below their marks by that volume (stock 10%, 100 mg/L flask 7%), asserted. OK. |
| serial acid, ex/ido, ex/wedo | s45 to s47 | OK; ex/wedo's 100.0 mL flask stands 10% below its mark after giving 10.00 mL. |

## Next step (P2)

1. `gen_slides.py` (8.3's pattern, with 8.2's TAILS, EQ and nb_text and its text-wrap css lines in `css.css`), slide by slide from plan section 5.
2. `budget.json`, `chem.js` (facts from `unit8/lesson-8-6.html` through `facts.js`; items from `workshop/lessons/8-6.md`), `zoomchecks.js`, NUM in `facts.js`.
3. Registry 8.6 entry: mentions, checks, periods; then `"built": true`; `build.py 8 6`.
4. Checkpoint P2.

## Open doubts

- suite.py 8 6 --deck and build.py 8 6 --scratch need a registry entry: the 8.6 entry is appended with "built": false, set true in P2.
- 8.5's slide 12 "Sixteen wells" (a 4 × 4 plate) and 8.6's launch (48 well icons, 16 marked) repeat the word "wells" and the number 16. Not changed; an open question for the report.
