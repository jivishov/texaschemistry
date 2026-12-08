# Report 01d: Review 01c's three findings on deck 6.1

Step: 01d · Lesson: 6.1 · Commit: none (in-session run: no git state changes; working tree on `claude/intelligent-hypatia-vu8agw`, from 64a1c4d)

Summary:
- Items 1 to 4 are done.
- The full light suite passes 16 of 17. The one failure is xcheck, on exactly the 17 old-blueprint rows.
- The bench passes 6 of 6, and `scratch-check.js` passes 567 assertions.
- The seven other decks keep their md5s.

## Done
1. **Slide 8's rule card (F1): done.**
   - The card reads "A coefficient counts how many particles there are. It multiplies each atom in its formula." Readability grades it 7 and the audit passes.
   - Frame 5's note reads "Students copy the rule card: a coefficient counts how many particles there are and multiplies every atom in its formula."
   - `chem.js` quotes the card nowhere, so it is unchanged.
2. **The "slide 9" mention (F2): done.**
   - `registry.json` gains one entry in the 6.1 `mentions`: `"s11:9": "Where did the mass go?"`. Nothing else in the registry changed.
   - xcheck now passes `6.1 s11 mentions slide 9 (target: Where did the mass go?)`. The notes keep "on slide 9".
3. **Slide 8 frame 4 shows the molecules it reads (F3): done.** Changes are in `sims.html`.
   - **The stage.** In any room but the side column, `count/molecules` adds the row "the molecules" under its reading line: two H₂, one O₂ and two H₂O.
   - **The models:**
     - Each is held at its still view (mode `hold`) at the deck's one scale, 0.968 px per pm, with H 60 px and O 127.8 px across.
     - H₂ and O₂ are the reading's molecules at the reading's own view, [−32, 30], with no turn. They have new `STILL` entries.
     - The waters are `count/2H2O`'s: turned [0, 0, −90], still view [28, 0], O on top, mirror 0 px / 0°.
   - **The layout.** Each group is centred under its own term of the line, within 1 px. A row in the line's order with "+" and "→" is kept as a fallback if the groups could not keep 32 px apart; it is not used.
   - **The equation** stays at 52 px.
   - **Measured on the deck and the bench:**
     - smallest visible disc: H₂ 1, O₂ 0.881, H₂O 0.918;
     - every symbol whole;
     - 91 px or more inside the panel's border;
     - layout finds 0 intersections and 0 covered labels;
     - the zoom unit "the molecules" is present on frame 4 and absent on frame 5.
   - **Frame 5** (side column) keeps its two text lines only, with no model.
   - **Aria label:** "…the water equation read in molecules, with two H₂, one O₂ and two H₂O molecules in 3D; then the baking soda equation."
   - **The assertion** is `facts.js`'s STAGES row `count/molecules`, run by `scratch-check.js` (bench) and `chem.js` (deck, slide 8 frame 4). In the wide room it asserts:
     - one model per particle, from the coefficients (H₂, H₂, O₂, H₂O, H₂O);
     - `molCheck` on each: the reading's coordinates, view, turn and radii, 60 px or more, 85% of every disc, every symbol whole, and the waters' mirror rule;
     - the scale: each sphere's px equals 2 × its radius × 0.968;
     - each group under its term.

     In the side column it asserts no model.
   - **`zoomchecks.js`:** slide 8 frame 4 has the unit "the molecules"; frame 5 does not.
4. **Record: done.** `artifacts/01d/text-record.txt` holds the 4 changed texts, old (01c) → new:
   - the rule card;
   - the aria label (host and canvas);
   - frame 5's note.

   No canvas text changed: the models add none.

## Verification

| Run | Result |
|---|---|
| bench: `gen_scratch.py`, `build.py 6 1 --scratch` | md5 `f2160fef37159e440dabd6e358f99a12` |
| bench suite, light (walk, back, fonts, render3d, zoom, layout) | `== 6.1: 6 of 6 pass, 0 fail, 393.4 s` |
| `scratch-check.js` | `scratch-check 6.1: PASS 567 assertions` |
| deck suite, light, matrix off | `== 6.1: 16 of 17 pass, 1 fail, 816.9 s` |
| walk | 188 states, max empty 25% (s13f8); s08f4 8.3% |
| readability | PASS (s08-rule grade 7) |
| chem | `chem61 (deck): PASS 306 checks` |
| layout | 0 intersections, 0 clipped, 28 option lists (22 stacked, 6 in one row), 49 sphere scenes |
| zoom | 775 states over 188 frames, min fill 62% |
| timing | 44.5 / 45 min |
| keys, fonts, back, print, render3d, extras, supgap, click, contact, zoomsheet | PASS |
| xcheck | `65 of 82 pass, 17 FAIL`: sorted, these are 01c's 17 old-blueprint rows exactly. The slide 9 mention passes |

**Negative test.** The new assertion fails on 01c:
- `chem.js` on the 01c deck (`git show HEAD:`, md5 `1382bc6d…`): FAIL (1) of 306, the `count/molecules` row;
- `scratch-check.js` on the 01c bench (md5 `399ebe97…`): FAIL (1) of 567, the same row.

**Sheets and logs, under `workshop/artifacts/01d/`.** 6.1 MB in all; every JPEG is 800 KB or less (largest 760 KB).
- `deck/`:
  - `contact-light-1..4.jpg` and `zoomsheet-light-1..3.jpg`;
  - the suite JSON, `logs/`, `suite-61.txt`, `chem-61.txt` and `xcheck-fail-rows.txt`.
- `bench/`:
  - `bench-sheet.jpg`, which shows `count/molecules` in the wide room and in the side column;
  - the bench suite JSON, `scratch-check.txt` and `scratch-check-61.json`.
- `frames/`: `frame-s08f4.jpg` and `frame-s08f5.jpg`, at 1600 × 900.
- `negative/`, `text-record.txt` and `build-all.txt`.

## Repo state
- `unit6/slides-6-1.html`: md5 `ee49970fe1a6bdb39a3589aaa9f53b6e`, 329388 bytes.
- `build.py --all`; the seven others are unchanged:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
  - 5.5 `4c00c2f2362c353084281678d3145498`
- `git status --short`, plus this report:

```
 M tools/slides-kit/parts/lessons/6-1/facts.js
 M tools/slides-kit/parts/lessons/6-1/gen_slides.py
 M tools/slides-kit/parts/lessons/6-1/sims.html
 M tools/slides-kit/parts/lessons/6-1/slides.html
 M tools/slides-kit/parts/lessons/6-1/zoomchecks.js
 M tools/slides-kit/registry.json
 M unit6/slides-6-1.html
?? workshop/artifacts/01d/
?? workshop/reports/01d-fixes-6-1.md
```

## Deviations
1. **`molFacts`** reports `turn: null` for a molecule with no `ORIENT` entry (H₂, O₂). Before, it assumed every model had one.
2. **The equation stays at 52 px.** The brief allows up to 56; the models fill the panel without it.

## Open questions
None.
