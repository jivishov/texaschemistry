# Brief 01a: Fixes to deck 6.1 from review 01

Item 6: yes (the teacher's answer to review 01 Q1, 2026-12-08: vary the letters).

Step: 01a · Kind: fix · Lesson: 6.1 · Effort: high · Time box: items 1 to 7 only

## Goal
The 6.1 deck of step 01 with the findings of `reviews/01-deck-6-1.md` fixed:
- slide 12 f2 shows its sentence once;
- slide 17's prediction no longer has its answer on screen;
- the "coefficient" icon reads "2H₂O" with a letter O;
- one card label and two zoom-unit labels repaired;
- item 6 (answer letters) only if this brief says so at its top when you receive it.

Done means:
- the light-theme suite passes as in report 01 (xcheck's 17 old-blueprint rows excepted, which step 02 writes);
- the bench passes again for the changed stages;
- the new assertions pass;
- the seven other registered decks rebuild byte-identical;
- report 01a is written.

## Read first
1. `workshop/reviews/01-deck-6-1.md` (the findings and why).
2. `workshop/plan/6-1.md` revision 3 (the note at the top; section 4 `pair/oxygen` and `wordsToEq` `sodium/words`; section 6 items 28 to 31) and your own `workshop/reports/01-deck-6-1.md`.
3. Your own step-01 files: `tools/slides-kit/parts/lessons/6-1/` (`gen_slides.py`, `slides.html`, `sims.html`, `facts.js`, `scratch-check.js`, `gen_scratch.py`, `chem.js`, `zoomchecks.js`, `css.css`, `budget.json`) and the 6.1 entry of `tools/slides-kit/registry.json`.

## Build
1. **Slide 12 f2: one copy of the sentence** (F1).
   - `pair/oxygen` draws no sentence on the canvas. It keeps both models, their labels and their chips.
   - The band caption "Both have 2 O atoms. Only one is water." on f2 is the only copy.
   - On f3 and f4 the hydrogen-peroxide card and the rule card take the band, as now.
   - Update `facts.js`, `scratch-check.js` and `chem.js` to match.
   - `chem.js` assertion: on every frame of the deck, no sentence of six words or more appears twice among the visible DOM text and the visible canvas text of the current slide. Report the count of frames checked.
2. **Slide 17: the prediction's answer off the screen** (F2).
   - `sodium/words` shows the chips "Na: a metal, single atoms" and "hydrogen: a gas". The second chip was "hydrogen gas: H₂".
   - f4's step line stays "Hydrogen gas is H₂. Now H is 2 on the left, 3 on the right."
   - Update `facts.js`, `scratch-check.js` and `chem.js`.
   - `chem.js` assertion, deck-wide: on a frame whose band or card asks a prediction, no visible DOM or canvas text states that prediction's answer. A list of each prediction frame's forbidden strings is enough. Slide 17 f3's list: "H₂". The f0 rule card that lists H₂ is not on screen at f3. Report the predictions covered.
3. **The coefficient icon** (F3). `ic-coef` (slide 5 f1, the "coefficient" word card) draws "2H₂O" with the O at its natural glyph width: no `textLength` or `lengthAdjust`. Shrink the group or move its parts so everything stays inside the 100-unit box with the ink at 34 px or more on screen.
   - `chem.js` assertion: no `textLength` or `lengthAdjust` in any sprite symbol.
   - Add a full frame of slide 5 f1 at 1600 × 900 to the sheets.
4. **Slide 12 f3's card label** (F4). The card's label is "Safety". The sentence stays "H₂O₂ is hydrogen peroxide, a bleach. Never swallow it." Update the zoom-unit name if it uses the label.
5. **Zoom-unit labels with subscripts** (F5). The slide 12 model labels read "2H₂O: water" and "H₂O₂: hydrogen peroxide". Search every `units()` label and every `aria-label` in the lesson parts for plain-digit formulas, and write each with subscript characters, as the slides print them.
6. **Answer letters (only if the line "Item 6: yes" is at the top of this brief when you receive it; otherwise skip it and say so in the report).** Each check's options are reordered so its right answer takes the letter below. The option text is unchanged unless shown.
   - Every option's feedback line moves with its option.
   - The answer line's letter changes ("B. Everything right of the arrow is made.").
   - The answer frame's note names the new letters ("B is right: …; A (NaHCO₃ and CH₃COOH): …").

   | slide | right | options in order (right one in bold) |
   |---|---|---|
   | 6 | B | A NaHCO₃ and CH₃COOH / **B NaCH₃COO, H₂O and CO₂** / C CO₂ only |
   | 7 | C | A NaHCO₃(aq) / B NaHCO₃(l) / **C NaHCO₃(s)** |
   | 8 | C | A 3 / B 4 / **C 5** |
   | 9 | B | A Some mass was destroyed. / **B Carbon dioxide gas left the cup, carrying its mass.** / C The bubbles made the liquid lighter. |
   | 10 | A | unchanged |
   | 11 | C | A 18.02 g / B 34.02 g / **C 36.04 g** |
   | 12 | B | A Nothing. The atoms now match. / **B A subscript changed, making hydrogen peroxide.** / C A coefficient was changed. |
   | 15 | A | unchanged |
   | 16 | C | A H₂O₂ → H₂O + O₂ / B H₂O₂ → H₂ + O₂ / **C 2H₂O₂ → 2H₂O + O₂** |
   | 17 | B | A H + Cl → HCl / **B H₂ + Cl₂ → 2HCl** / C H₂ + Cl₂ → H₂Cl₂ |
   | 18 | A | unchanged |

   Predict now (slide 4) and its return (slide 24):
   - Q1 is unchanged (B).
   - Q2: A "Yes, if the atoms then match." / B "Yes, but only on the product side." / **C "No: a new subscript makes a new substance."**
   - Q3, one row: **A "O₂"** / B "O" / C "2O".
   - Slide 24 shows "C" with Q2's answer and "A" with Q3's. Its notes read "Answer 2: C, …" and "Answer 3: A, O₂. …".

   Keep each list's layout (stacked or one row) and the no-2 + 1 rule.
   - `chem.js` asserts the letter of each right option against this table.
   - The click audit reads `data-ok`, so it needs no change. Run it.
7. **Record.** Change nothing else on the deck. List the changed text, as built, in report 01a.

## Verify
1. Bench: `gen_scratch.py` and the bench suite on the scratch deck, as in step 01. `scratch-check.js` must pass. The bench sheet must show the changed stages: `pair/oxygen` and its side column, and `sodium/words`.
2. Build: `python3 tools/slides-kit/build.py 6 1`.
3. Suite: the full light suite as in step 01, `python3 tools/slides-kit/suite.py 6 1 --theme light`, matrix off. xcheck must fail on the same 17 rows and no others.
4. Other decks: `python3 tools/slides-kit/build.py --all`. The seven other decks keep their md5s:
   - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
   - 4.2 `c3fa219a806963f9a66c3baf643153f4`
   - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
   - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
   - 5.3 `44876806ce72dfde1cc9639f00d621d2`
   - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
   - 5.5 `4c00c2f2362c353084281678d3145498`
5. Sheets under `workshop/artifacts/01a/`, JPEG of 800 KB or less each:
   - the walk contact sheets (all frames);
   - the zoom sheet;
   - the bench sheet for the changed stages;
   - full frames at 1600 × 900 of slide 5 f1, slide 12 f1 to f6, and slide 17 f2 to f4;
   - with item 6, also every check's answer frame (slides 6 f9, 7 f8, 8 f8, 9 f6, 10 f4, 11 f10, 12 f6, 15 f9, 16 f8, 17 f9, 18 f8), slide 4 f0 to f2, and slide 24 f0 to f2.
6. Logs and JSON as in step 01.

## Constraints
- Files allowed to change:
  - `tools/slides-kit/parts/lessons/6-1/*`;
  - the 6.1 entry of `tools/slides-kit/registry.json`, only if an id it names changes;
  - `unit6/slides-6-1.html`, built only by `build.py`;
  - `workshop/reports/01a-fixes-6-1.md`;
  - `workshop/artifacts/01a/`.
- No shared part, audit, `build.py`, `suite.py` or other deck changes.
- No git state changes: the orchestrator commits.
- Never open `unit6/old-slides/*` or `unit6/slides-6-2.html` to `unit6/slides-6-6.html`.
- Scratch work outside the repo: `/tmp/claude-0/s/783696735487/scratchpad/impl01a`.

## Report
Write `workshop/reports/01a-fixes-6-1.md` with `templates/report.md`. It holds:
- each item 1 to 7, done or not, with its evidence;
- the suite verdict lines;
- the new assertion counts;
- the deck md5 and the other seven md5s;
- `git status --short`;
- deviations and open questions.

Stop and report.
