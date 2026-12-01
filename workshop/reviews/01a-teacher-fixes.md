# Review 01a: The teacher's four remarks and review 01's four fixes

Step: 01a · Lesson: 5.3 · Report: `reports/01a-teacher-fixes.md` · Verdict: **accepted**; the deck goes back to the teacher with one question (the cell's view)

## Verified here
- Scope: since 84deb8c only `tools/slides-kit/parts/lessons/5-3/**` (chem.js, css.css, gen_slides.py, scratch-check.js, sims.html, slides.html, zoomchecks.js), `unit5/slides-5-3.html`, the report and `artifacts/01a/**` changed; no shared part, audit, registry or other deck.
- md5s from my own builds: 5.3 60cbc58edc70c72f21207270d2c4c6cd (275,446 B), the same as the repo file; 4.1 ebd342f1…, 4.2 c3fa219a…, 5.1 f5bdd830… unchanged.
- Re-run here, light: readability PASS, chem PASS (344 checks, with the new panel-margin assertion), timing PASS (39.5 and 46.75 min), xcheck FAIL on the blueprint's old 5.3 numbers only. The layout log: 0 intersections over 179 frames; covered canvas labels down from 107 to 11 (all in the live crystal's back rows, as accepted in 01).
- The deck has no ellipsis character; slide 12's note reads "72.11590834".
- All 19 crops opened, and the first contact sheet of slides 6 to 18.

## Items
1. Map labels: the forward labels clear the panel's top border on slides 6, 9 and 18 (crops `item1-*`); the assertion measures 12.6 px or more on every stage. Done.
2. Slide 9's molecule: inside the panel with its margin, spheres unchanged (`item2-*`). Done.
3. Ghost atoms: gone from `four`, `cell` and `across`; `crystal` keeps the block. Done.
4. Diamond atoms: `four` shows the central atom and four neighbors, thin rings, every "C" visible, bonds clear. `cell` and `across` show the 18 atoms that touch the cell with 16 bonds and 12 cube edges, no rings, every "C" readable; to get there the cell is seen almost face-on (0.04 rad off a cube axis, 0.3 rad from above), because the agent's search found that every three-quarter view hides part of some "C" (RULES 8 wants the symbol on every sphere). The picture reads as two columns of five atoms with the inner atoms and bonds between them rather than as an obvious cube: **put to the teacher** (keep the face-on view, or accept a three-quarter view with a few back labels partly hidden).
5. F1: done.
6. F2: the band check re-flows when zoomed and grows to 1.95x (`item6-*`). Done.
7. F3: "the line" holds its one-mole label on slides 15 and 17; "the zones" is one unit holding bands and labels (the brief's alternative; `zoomchecks.js` asks for it); other own-label cuts fixed (pins, paper clip, bag, nickel, atomCount). Done.
8. F4: chip padding (exponents clear the border by 4 px); slides 13 and 15 footers on one line. Done.

## Deviations accepted
Drawings in every animation moved a few px inward for the 12 px panel margin (sizes kept: labels 36 px or more, shapes 60 px or more); convMap's calculation slightly tighter (which also fixed a step-01 chip on slide 7 that ran past the canvas edge); thin rings drawn by the lesson on `four` (the shared renderer's ring is 7 px); slide 15's `data-ref` "§5.3.2" without "Reading" (the footer still names the section); a 4 px row gap in the checkpoint banks.

## Carried to step 02 (small, lesson parts only)
- Exponents touch the top border of some check options (slide 15 option A at −3 px): the same padding rule as F4 for option buttons that hold a `sup`.
- Slide 2's footer wraps on frames 4 and 6: shorten its `data-ref` (for example "Reading §5.3 opener").
- Kit round, not this workshop: the 250 × 130 px minimum of a zoom unit can show a cut piece of a neighbouring label (a shared change).
