turn: done
step: merged into main (1c8235de, --no-ff) after step 02; the workshop for 11.1 is finished
waiting_for: nothing

## GATE MESSAGE

### Merged into main: 2026-12-25
- **Merge commit:** **`1c8235de`** (`--no-ff`) of `claude/workshop-unit11-11-1` (at 8643ff6) into `main` (at 745ebed), pushed. The managing session gave the go-ahead: "11.1 merges first."
- **Deck md5:** `unit11/slides-11-1.html` **1b309975632f690c2756662783817784**, as the teacher accepted at the gate. Unchanged after the gate.
- **Final suite:** `suite.py 11 1 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23**.
  - Zoom matrix: 12 cells of 235 states, with 0 fails and 0 warnings in both themes.
  - Walk: 168 of 168 frames at rest.
  - xcheck: 111 of 111.
  - chem: 190 in both themes.

  No small-screen finding to waive, and no change at laptop or projector size.
- **Changed after the gate (step 02, by the teacher's reply):**
  - the blueprint's `l111` lines: Slides cells, the deck line, the matrix Slides column, Periods 2, the status lines;
  - the Slides links on, in `unit11/index.html` and `unit11/lesson-11-1.html`, and `"11.1"` in `mockups/ui2/units/11/unit.json`;
  - the README lines;
  - the handoff completed, with the xcheck crash noted for the kit's owner;
  - FINAL.md;
  - `workshop/artifacts` removed (kept in history at 9e4c3600);
  - main merged into the branch twice more (b2faae0 before the gate, 745ebed in step 02).
- **Other decks:** all 30 registered decks rebuild byte-identical on the merged tree.

### The gate (as sent)

**Lesson 11.1, The nucleus and its stability: the deck is built and accepted by my review. I am waiting for your reply.** (2026-12-25)

**The deck**
- **Branch:** `claude/workshop-unit11-11-1`. The gate commit is the one that adds this message, right after the main merge 147cf59. The deck has not changed since 1c0fb83.
- **File:** `unit11/slides-11-1.html`, 331,465 bytes, md5 **1b309975632f690c2756662783817784**.
- **Size:** 26 slides and 168 frames.
- **Two periods:**
  - Period 1 is slides 1 to 12, 40 minutes, objectives 11.1.1 and 11.1.2.
  - Period 2 is slides 13 to 26, 46 minutes, objectives 11.1.3 and 11.1.4.
- **Checks:** nine, with answer letters B C A C B A C B A.
- **Predict now:** three questions on slide 4, answered on slides 10, 17 and 24.
- **Exit ticket:** a CER exit ticket on the driving question.
- **Animations:** eight, with 40 stages. Every stage opens at rest and plays on the next press.

**Sheets** (light theme, shot at rest by main's new walk):
- Contact sheets: `workshop/artifacts/01/deck-contact-light-1-1.jpg`, `-1-2.jpg`, `-2-1.jpg` and `-2-2.jpg`.
- Zoom sheets: `workshop/artifacts/01/deck-zoomsheet-light-1-1.jpg`, `-1-2.jpg` and `-2.jpg`.
- Animation bench: `workshop/artifacts/01/bench/bench-1` to `bench-5`.

**Checks on the merged tree**
- **The suite:** `suite.py 11 1 --strict-gaps --small-screens-warn`, light, matrix off. 16 of 17 audits pass:
  - walk: 168 of 168 frames at rest, max empty 24%;
  - back;
  - fonts: smallest text 34 px;
  - keys;
  - readability: at most 35 words per frame;
  - print;
  - render3d;
  - extras;
  - chem: 190 assertions;
  - timing;
  - supgap;
  - zoom: 550 states, 0 bare-text lines out;
  - click;
  - layout: 0 overlaps among 14,673 boxes;
  - contact;
  - zoomsheet.
- **xcheck** fails as planned. The blueprint's 11.1 slide numbers are written in the final step (judgment call 6). On a scratch blueprint with those lines, the unchanged audit passes 111 of 111.
- **Other checks:**
  - chem passes 190 assertions in the dark theme;
  - the bench's scratch-check passes 395;
  - all 27 registered decks rebuild byte-identical (`workshop/artifacts/01/logs/gate-rebuild-27-md5.txt`).
- **Small screens:** none to list as "small screen, waived by the teacher's rule". The zoom matrix runs in the final step.

**Main merged before the gate**
Main was merged at b2faae0 (decks 2.2, 7.5, 7.6, 8.1, 8.2 and 8.3, and the kit's audit-gap checks).
- **registry.json:** 27 entries, each exactly once, with 11.1 last.
- **log.md:** every line from both sides.
- **ASSIGNMENT.md and status.md:** this workshop's versions.
- **Everything else:** main's files, README included.

**Your notes**
1. **The blueprint.** Its `l111` section agrees with `unit11/lesson-11-1.html` word for word, apart from its stated format decisions, so it needed no correction.
2. **The lesson pages (commit 649aba8).** The notes list no wrong numbers, so no number changed. Two steps were written two ways, and each now uses the form the rest of the unit uses:
   - `lesson-11-2.html`, mission c-1: "protactinium-234" → "protactinium-234m" in its two "why" lines, and the correct pick's symbol 234 → 234m (aria-label "mass number 234m").
   - `lesson-11-4.html`, mission k-3: the product's symbol Tc 99 → 99m (aria-label "mass number 99m").

   Nothing listed under "Open questions" was touched.
3. **The Unit 11 color code** is recorded in `tools/slides-kit/docs/handoff-11-1.md`, with your screen rule quoted exactly. The deck uses the page's own colors:
   - protons in red with "+";
   - neutrons in grey with no mark;
   - beta decay and the electron in blue with "−";
   - alpha decay in gold, used for shapes only, never for text;
   - the strong force's pull in green: solid arrows with the word "pull";
   - pushes as dashed red arrows with the word "push";
   - stable nuclei in ink;
   - fission violet, reserved for 11.4.

   A six-entry legend appears on slide 5, and the handoff gives the contrast in both themes.
4. **The cross-check form** is "unit6", with no audit file added (judgment call 6).

**Judgment calls** (calls 1 to 9 are in `workshop/ASSIGNMENT.md`; tell me if any is wrong)
10. **Slide 24 shows each prediction statement** above its answer, as 7.1 does. The plan had the statements read aloud, as 7.4 does, but "B Disagree." on its own does not tell the class what was disagreed with.
11. **The driving question is exempt from the reading-level check on its cards.** Its words are the blueprint's, word for word; "indefinitely" puts the grade at 8.4, against a limit of 8. The audit itself is unchanged.
12. **Slide 1 has an added line**, the page's opener caption: "Two nuclei of the same element. Only the number of neutrons differs."
13. **The nuclide chart's light view uses 13.3 px cells** (15.2 px on slide 19). The plan said about 20 px. The room's height and square cells fix the cell size, so the labels were made larger instead.
14. **No "beyond lead" leak.** Slide 17's answer, "No element beyond lead has a stable isotope", appears nowhere earlier. Slide 16 says how nuclides beyond lead decay, as the plan's text for slide 16 does.
15. **Slide 11 opens on carbon-12's six protons at rest.** Its 15 pair lines draw on the next press. That adds a quarter minute, so period 1 is 40.0 minutes.
16. **Main's new rule for suites is adopted:** `--strict-gaps --small-screens-warn`, in force since the kit's audit-gap merge. It found one projector-size fault, slide 5's zoomed legend running off the slide. Fix round 01a fixed it (reviews 01-bench and 01-deck).

**Open items**
- `mockups/ui2/build.sh` regenerates the Unit 11 pages from `staging/unit-11`. A rebuild would undo commit 649aba8 unless the same two fixes are made in the staging source, which this workshop did not change.
- Contradiction 1 in the notes is left as it is (carbon-14's 5,730 years shown under an IAEA label). It is a label, not a step written two ways.
- `audits/xcheck.js` crashes with a TypeError, instead of printing FAIL lines, when a unit6 objective cell has no slide numbers. This is for the kit's owner. The final step's blueprint lines avoid the crash.
- Most 11.1 animations report their whole room as their drawn area, so the emptiness gate cannot see inside them. I judged how well the pictures fill their rooms from the sheets and full renders (handoff, "Known limitations").

**After your reply: the final step (step 02)**
1. Write the blueprint's `l111` slide numbers: the four Slides cells, the line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." and the matrix's Slides column.
2. Run the dark theme and the zoom matrix, with strict gaps.
3. Run the final suites.
4. Add the README lines.
5. Finish the handoff.
6. Merge main again.
7. Rebuild every deck and confirm each md5.

The Slides links on `unit11/index.html` and `unit11/lesson-11-1.html` go in only on your word (judgment call 9).

**Please reply with one of:**
- "accept", to go to the final step;
- numbered changes.

Please also say:
- whether the Slides links should go in;
- whether I may merge into main after the final step.


## Handoff to a new orchestrator session

**Current, 2026-12-25, the teacher gate:** step 01 is done and accepted. The deck `unit11/slides-11-1.html` has md5 1b309975632f690c2756662783817784 (review 01-bench, review 01-deck, fix round 01a F1 to F4).

main (b2faae0) is merged at 147cf59, and all 27 decks rebuild byte-identical. The strict suite passes 16 of 17, and xcheck waits for the blueprint lines.

The GATE MESSAGE is above. Wait for the teacher's reply. Then do step 02: write the blueprint's numbers with `workshop/artifacts/00/blueprint-additions.py` as a guide, run the dark theme and the matrix with `--strict-gaps --small-screens-warn`, add the README lines, finish the handoff, merge main again and rebuild every deck. Do not merge into main without the teacher's word.

**Earlier, 2026-12-24, step 00:** workshop unit 11, lesson 11.1 (in-session, lean; base `blueprint/unit11` c9ca304; branch `claude/workshop-unit11-11-1`; main 0861055 merged at setup, 43772dc). ASSIGNMENT.md written (calls 1 to 9). Teacher note 1: the blueprint's `l111` section agrees with `unit11/lesson-11-1.html` (no correction). Teacher note 2: commit 649aba8 (lesson-11-2 c-1 protactinium-234m; lesson-11-4 k-3 technetium-99m; no wrong numbers listed). The twenty registered decks rebuild byte-identical with `build.py --out`. `lessons/11-1.md` and `plan/11-1.md` (revision 1) written; the `l111` xcheck dry run in the unit6 form is in `artifacts/00/` (today's blueprint: deck line and matrix not found; with the last step's additions: every item found). No rejected deck exists for 11.1. Next: the plan's fidelity review (revision 2), brief 01, the implementer.

### Reference md5s (must stay)

| deck | md5 |
|---|---|
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 |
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
| 3.1 | fc71d7c28273a4482df585531946a64c |
| 7.2 | 150d619dead870595509d0059b792b80 |
| 7.3 | dc327a29a4d8611327a7ff659e15eb22 |
| 7.4 | 9acd0f50167c1a662c060628022ab23a |
| 2.2 | aecc460e5d5383ed31a5e8ee85fe8108 |
| 8.1 | 7ccd1888dba3ba83c9701b7324a06627 |
| 7.5 | e9fea0b8700cb8a59d2344d22d318b84 |
| 7.6 | c0ae62169b880bb80a89c7ba9aa79f77 |
| 8.3 | 27d7f5a58bda9ee656e469aee07c72a5 |
| 8.2 | 7e523e22767aa6b6101fd5a4452e458a |
| 8.4 | 87f9c922c64fdba694476e9df2d37bc7 |
| 8.5 | 9c9c536eaa1347d2f108b9e314f86b27 |
| 8.6 | dd1ab0b77da20ba9c7857fd53d55bc41 |
| 11.1 (this workshop) | 1b309975632f690c2756662783817784 |
