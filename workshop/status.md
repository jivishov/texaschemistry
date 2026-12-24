turn: orchestrator (cloud session: final step done, merging)
step: 02 done (final suite 23 of 23, both themes, zoom matrix); merge prep committed; merging main, then into main
waiting_for: nothing; the orchestrator merges on the managing session's word ("Then merge without a further gate")
resume: if this line is still here, the merge did not finish: read workshop/FINAL.md, fetch main, merge it into the branch, rebuild every deck, then merge into main --no-ff

## GATE MESSAGE

**Deck 8.1 is rendered, tested in Chromium and ready for the teacher gate.** No merge and no push to main.

- Branch `claude/workshop-unit8-8-1`. The deck stands at commit 2605375; the gate commit after it adds only workshop files and sheets.
- Deck `unit8/slides-8-1.html`, md5 `fd840a534be29cc593a68eed11d6f685`, 285,584 bytes.
- 26 slides, 181 frames, 11 checks, 9 animations with 45 stages. Period 1 46.5 min, period 2 46.25 min.
- Main 0861055 (decks 7.2, 7.3, 7.4) is merged into the branch (e50877d). `build.py --all`: the 20 main decks at main's md5s (table below).

### Tests (Chromium, light theme, matrix off)

| check | result |
|---|---|
| bench `scratch-check.js` | PASS, 241 checks |
| bench suite (walk, layout, contact) | PASS: 45 stages, 0 overlaps, 45 of 45 canvases instrumented, 5 sphere scenes |
| walk | PASS: 181 states, max empty 32% (gate 33%), no overflow |
| back, fonts, keys (48), readability, print (18 pages), render3d, extras, supgap (33) | PASS |
| chem | PASS, 252 checks, 69 host-frames |
| timing | PASS, 46.5 and 46.25 min |
| zoom | PASS: 625 zoomed states, min fill 65%, 16 Back tests; all 17 explicit checks pass (2 generic, 15 of `zoomchecks.js`) |
| click | PASS: 11 graded checks, 3 Predict-now questions, 55 assertions |
| layout | PASS: 0 overlaps, 0 clipped text, 28 option lists (23 stacked, 5 in a row, no 2 + 1), 15 of 15 animations instrumented |
| contact, zoomsheet | PASS |
| xcheck, repo blueprint | FAILS as planned: l81 has no Slides column until the final step |
| xcheck, scratch blueprint with the three planned additions | 107 of 107 |

Not run yet: the dark theme and the zoom matrix (final step).

### Sheets

`workshop/artifacts/01/`: `contact-light-1.jpg`, `contact-light-2.jpg` (all 181 frames), `zoomsheet-light-1.jpg`, `zoomsheet-light-2.jpg`, `bench-contact-light.jpg` (all 45 stages). Logs in `artifacts/01/logs/final/`. The writer's Node-canvas stage sheets are removed: they showed the old shell views. Every frame was also read at full size where a tile raised a question.

### What the first render changed

1. Slide 8: the molecule and its facts spread across the panel (36 to 38% empty before).
2. Slide 9: the net arrow sits just right of water, labeled "net pull" (it floated between the molecules).
3. Slide 12 shells: new fixed views, so no two waters stack (the Na⁺ view hid an O behind an O); ions at 0.6 of their radii, ratio 181 : 102 kept; every disc at least 84% visible.
4. Slide 12: the limits prompt is a caption row under the shells, not a cover that hid them.
5. Slide 7: rows 8 px tighter (the prediction card left its column by 21 px).
6. Four short captions given their full sense so each zooms to 60%: "A spoonful of salt and a beaker of water.", "About six water molecules around Cl⁻.", "Cooking oil shaken into water.", "Mixed, they fill only about 96.5 mL."
7. A non-breaking space in the hydrogen bonding word card; two code comments without an ellipsis.

### Judgment calls for the teacher

1. Ions drawn at 0.6 of their radii in the shells (the chips give the true 102 and 181 pm; the canvas says the ions share one size scale and water's atoms do not). At full size the ions crowded the waters; at 0.42 they looked lost.
2. "net pull": two words added on slide 9's picture, not in the plan.
3. The four lengthened captions (item 6) replace the plan's shorter wording.
4. The limits prompt keeps the model on screen; the limits card still follows as a lone card.
5. 7.4's conventions kept as written: one block at a time on wide slides, lone cover cards, checks alone, the stem steps back for the answer line, touching bank chips.
6. From the writer, unchanged: the hook (a car in the mud) is the deck's own; slide 19's three I-do steps are the deck's; slides 15 and 18 use the bank's questions with shorter options; hexane and iodine are drawings only, "teacher only, in a fume hood".

### Open items

- Final step: the three blueprint additions in l81 and the matrix (dry run 107 of 107), the dark theme, the zoom matrix, FINAL.md.
- The page says about 3.3 hydrogen bonds in its text and 3.4 in its script (`WATER.hbonds`). The deck says 3.3. Left alone.
- Seen and left, minor: the crystal sketch is dense at its corners with faint dashes (slides 11, 12); the mine drawing's salt body is wide rather than tall (slide 3); on the Cl⁻ shell one H covers half of its O's letter.
- This deck sets the Unit 8 color code for 8.2 to 8.6: `tools/slides-kit/docs/handoff-8-1.md`, "The Unit 8 color code".

### Verdict on the unseen draft

Very usable. About 95% kept: all 26 slides, the frame orders, every text, check, letter, note, timer and minute, eight of nine animations as drawn, `facts.js`, `chem.js` and `zoomchecks.js`. The fixes touched 25 of 1,555 source lines. Reworked: the shell views and scale, slide 8's layout, slide 9's net arrow, slide 12's prompt, slide 7's rows, four captions. The draft's one blind spot was layout it could not measure: emptiness, one overflow, one stacked view, short captions at zoom.

### Reference md5s (must stay)

| deck | md5 |
|---|---|
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 |
| 3.1 | fc71d7c28273a4482df585531946a64c |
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
| 7.1 | 5cce4e8e802a15ef79aaeb615c79b0d4 |
| 7.2 | 150d619dead870595509d0059b792b80 |
| 7.3 | dc327a29a4d8611327a7ff659e15eb22 |
| 7.4 | 9acd0f50167c1a662c060628022ab23a |
