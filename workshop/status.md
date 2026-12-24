turn: orchestrator (cloud session, step 01 test and fix rounds)
step: 01 rendered for the first time in this cloud session; fix round 1 committed (50f7d31), round 2 under test
waiting_for: nothing; the orchestrator is running the light suite, then writes the teacher gate message here
resume: read workshop/log.md's last lines, then the commits after 50f7d31; the hand-over below is the writer's, kept until the gate message replaces it

## GATE MESSAGE

**Deck 8.1 is written and has never been shown in a browser.** This is a hand-over to the tester, not the teacher gate: the gate message proper follows the tests.

- Branch `claude/workshop-unit8-8-1`. The deck stands at commit f9d3be2; the commit after it adds only this message, the handoff and the sheets.
- Deck `unit8/slides-8-1.html`, md5 `c10dc0bbeb9c7df10960948f3ba513a4`, 285,182 bytes.
- 26 slides, 181 frames, 11 checks, 9 animations with 45 stages. Period 1 is 46.5 min, period 2 46.25 min.

### What is written

- `tools/slides-kit/parts/lessons/8-1/`: `gen_slides.py`, `slides.html`, `sims.html`, `css.css`, `budget.json`, `gen_scratch.py`, `scratch.html`, `scratch-check.js`, `facts.js`, `chem.js`, `zoomchecks.js` (7.1's files, one for one).
- The `registry.json` entry (65 slide mentions listed and read one by one), the README lines, `docs/handoff-8-1.md` with the Unit 8 color code and a note on every stage.
- Nothing changed in `parts/shared`, in another lesson's parts, in any audit, or in `unit8/blueprint.html`. No old 8.1 deck exists on main, so nothing was moved.
- Nothing in this lesson is a moving gas, so `pbox` was not needed and not copied.

### What was checked without a browser

Real, the same on any computer:

| check | result |
|---|---|
| `build.py --all` | 18 decks; the 17 others at their recorded md5s, git shows no change |
| `facts.js`: 20 printed values, 19 lines recomputed | PASS |
| `node --check` on every script | PASS |

Run on a stand-in page (jsdom with a Node canvas: it runs the deck's own scripts, fonts and drawing, but has no CSS layout and invents every size). The stand-in gave 7.1 the same verdicts its real run had on readability, timing, back and click. A PASS here covers text, state and drawing, never layout:

| check | result |
|---|---|
| readability (14 words a sentence, 35 a frame, grade 8) | PASS |
| timing | PASS, 46.5 and 46.25 min |
| back | PASS, 181 forward, 181 back |
| click | PASS, 55 assertions, all 33 options and their feedback |
| `chem.js`, light and dark | PASS, 251 checks each |
| `scratch-check.js` | PASS, 241 checks: 45 stages, and no overlap at six moments of each change |
| the frame lists of `zoomchecks.js` | all 15 agree with the deck; no zoom was measured |
| `xcheck` on a scratch blueprint with the three planned additions | 107 of 107 |
| `xcheck` on the repo's blueprint | FAILS until the additions go in after the gate, as planned |
| walk | no console error, every cue present, every press advances; its overflow and emptiness verdicts mean nothing here |

Text widths were measured with DM Sans: every caption row is one line, every check question two lines at most (slide 17's is three).

### What was never rendered

- All layout: no slide has been seen whole, in either theme, at any window size.
- All animations in a real browser. The sheets are Node canvas drawings of each stage in its planned room, not screenshots of slides.
- Both themes, as pages. The zoom, the overview, print, full screen, the narrow-screen page.
- Not run: fonts, keys, print, render3d, extras, supgap, zoom, layout, contact and zoomsheet, and the size half of walk.

### Sheets (Node canvas drawings, all 45 stages)

`workshop/artifacts/01/stages-light-1.png`, `stages-light-2.png`, `stages-dark-1.png`, `stages-dark-2.png`. Logs in `workshop/artifacts/01/logs/`, the stand-in in `workshop/artifacts/01/stand-in/`.

### Per-animation notes

What each of the 45 stages should look like is in `tools/slides-kit/docs/handoff-8-1.md`, "The animations, stage by stage". Compare the sheets and the browser with it. In one line each:

- `haul` (slide 2): one person pulls and the car stays; eight pull and it rolls out, once.
- `mine` (3): the cut ground with three depths; the glass; the grains shrink away.
- `bench` (6, 17, 18, 19): beaker and spoon; the balance 100.0, 110.0, 10.0 g; the cylinders 50.0, 50.0, 96.5 mL; two worked pictures with "?".
- `mol` (8, 9): water gains its numbers, arrows, then badges; water beside carbon dioxide, then the result.
- `hbond` (10): two molecules; ice with four bonds; one neighbor turns away, three left.
- `crystal` (11, 12, 13): waters come to a corner, turn, and leave with the ion; Na⁺ first, then Cl⁻.
- `shell` (12): each ion with six waters, 3D, fixed view.
- `sugar` (15): three whole molecules leave; one large molecule with eight O–H groups and four waters.
- `tubes` (16): oil on water; iodine in water and in hexane; oil in hexane.

### Changed from the plan

- Simpler animations: every stage is a still picture with one eased change. The liquid (slide 10) no longer jostles; its count changes once, 4 to 3.
- Slide 13 uses a flat picture of both ions (`crystal sum`) in place of two 3D shells in one panel.
- Ions show their charge in the label and a colored ring; the extra + and − badges are gone. Fewer waters round the crystal, so nothing crosses.
- Slide 11: the ion leaves first, then the rule card, so the motion follows its own still picture.
- Five cue words and a few lines were cut or reworded: some gave the answer away, some were too long.

### Judgment calls for the teacher

1. The hook (a car in the mud, many small pulls) is the deck's own; the page has no analogy.
2. The reading has no "I do" steps for masses; slide 19's three steps are the deck's.
3. Slides 15 and 18 use the bank's questions with shorter options.
4. Safety: hexane and iodine are drawings only, with "teacher only, in a fume hood" on the slide.

### Open items

- The page gives about 3.3 hydrogen bonds in its text and 3.4 in a constant of its script (`WATER.hbonds`). Left alone; the deck says 3.3.
- Main has moved to d217166 (deck 7.3) since this branch started at b116e5c. `registry.json`, `README.md` and the workshop files will conflict at their ends when the two meet.
- `zoomchecks.js` asks for a fill of 0.6 or more on every sub-unit; no fill was ever measured, so expect to adjust some units.

### The cloud tester's first steps

1. Check out `claude/workshop-unit8-8-1`; run `python3 tools/slides-kit/build.py 8 1` and confirm the md5 above.
2. Run the bench first: `python3 tools/slides-kit/build.py 8 1 --scratch --out <folder>/scratch81.html`, then `DECK=<folder>/scratch81.html OUT=<folder> node tools/slides-kit/parts/lessons/8-1/scratch-check.js`.
3. Run `python3 tools/slides-kit/suite.py 8 1 --out <folder> --only walk,layout,contact` and look at every frame of the contact sheets in both themes. Expect layout faults here first; the likeliest are listed at the end of the handoff.
4. Fix, then the whole suite with `--matrix`, then a review against the lesson sheet, then the real gate message. No merge and no push to main.

### Reference md5s (must stay)

| deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 6.4 | 6304c51deec914c3d57f4e020f518264 |
| 6.5 | c447f0ac53818b335719ec7ec65df645 |
| 6.6 | 0b10674de0ee21a70fd5026821398223 |
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 |
| 7.1 | 5cce4e8e802a15ef79aaeb615c79b0d4 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 |
| 3.1 | fc71d7c28273a4482df585531946a64c |
