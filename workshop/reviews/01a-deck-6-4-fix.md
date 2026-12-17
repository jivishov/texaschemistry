# Review 01a: Deck 6.4 fix round

Step: 01a · Lesson: 6.4 · Reviewer: orchestrator · Date: 2026-12-16 · Verdict: **accepted; the deck goes to the teacher**

## What I verified myself

- **Tree:** `git status --short` lists exactly the files the brief allows:
  - six lesson parts;
  - the deck;
  - `reports/01a-deck-6-4-fix.md`;
  - `artifacts/01a/`.

  No shared part, audit, registry or other deck changed.
- **md5s:** I rebuilt all eleven decks with `build.py` into scratch.
  - The ten reference decks are byte-identical.
  - The 6.4 build matches the deck in the tree: d75599b64fad652bf426d1c8c450b51b.
  - The moved rejected deck is still ee60ae00… and was not opened.
- **Diff of `gen_slides.py`:** only the six items changed. The frame lists, minutes, check wording and letters are untouched.
- **Full frames:** I checked s8f6, s10f7, s17f4, s3f3, s18f5 and s19f0 at full size. Each finding is fixed as the brief asked:

  | Finding | Frame | What I saw |
  |---|---|---|
  | F1 | s8f6 | Both counts are on the card. The octane line breaks after "in," only. |
  | F2 | s10f7 | The one-line setup is in the wide room, with the sentence as its caption. |
  | F3 | s17f4 | No EPA bar. |
  | F4 | s3f3 and s18f5 | Clear space between EPA's bar and the ticks. The implementer's measurement: 14.5 px in every room. |
- **Audits:** my own run of walk, chem, layout, readability, click, keys, timing and fonts (results below). The implementer's full light suite (`logs/suite-64a.txt`): 16 of 17 pass. xcheck shows the same 15 old-blueprint lines.
- **New check:** the `chem.js` EPA check and its two negative tests (`logs/chem-epa-check.txt`). Both fail on the old geometry and pass on the new.

## Deviations, ruled

1. **F6, slide 19, step 5.** The brief's wording "Check that only the wanted unit is left." puts frame 0 at 39 prose words, over the gate of 35. The deck shows "Only wanted unit left?" instead.
   - Accepted for now. It is correct and readable, but it is the only step that is not an instruction.
   - I recommend "Check the unit left." (4 words, an instruction like steps 1 to 4) and put it to the teacher, to change with their remarks in one round.
2. **Slide 17's wide room no longer reserves an empty EPA row.** Accepted: it follows from F3, and it is the rule the side room already used.
3. **Slide 3's row gaps went from 20 to 15 px.** The x3 bracket still clears both bars by 21.5 px. Accepted.
4. **The line break between slide 10's two caption sentences.** Accepted: no words changed, and it avoids "5." wrapping onto a line alone.
5. **The card keeps `data-label="octane"`, so the footer cue stays.** Accepted.
6. **The negative test ran on a patched copy, because the step 01 deck cannot report boxes.** Accepted. Both negative runs are logged.

## Orchestrator audit run (light, the eight audits above)

walk PASS (175 states, max empty 29%), fonts PASS, keys PASS (48), readability PASS, chem64 PASS (286), timing PASS (45.75 / 44.25 min), click PASS (11 checks, 3 Predict now, 56 assertions), layout PASS (0 intersections over 6,393 boxes, 0 clipped, no 2 + 1, 17 of 17 animations instrumented): 8 of 8. print PASS (26 slides, 18 pages); the run-sheet is `artifacts/01a/deck/runsheet.pdf`.
