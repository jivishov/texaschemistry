turn: orchestrator
step: done. Deck 7.6 is merged into main (f7b9f022, 2026-12-25). Unit 7's decks are complete; the next work is Unit 8.
waiting_for: nothing

## Handoff to a new orchestrator session

**Current, 2026-12-24, step 00 setup:** workshop unit 7, lesson 7.6 Dalton's law of partial pressures (in-session, lean; base `main` 0861055; branch `claude/workshop-unit7-7-6`, ASSIGNMENT judgment call 1). Run on the teacher's behalf by the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` (its replies are the teacher's word). At every gate the message goes below under "GATE MESSAGE", then commit, push, end the turn (no send_message, no send_later). ASSIGNMENT.md written (calls 1 to 12); nothing under `workshop/` deleted (call 7); the twenty registered decks rebuild byte-identical with `build.py --out`; the unit6 xcheck reader dry-runs `l76` (to `case`) with every item found. The rejected deck `unit7/slides-7-6.html` (md5 4e78e4a45ffd7cbc66f2b3be45de9251, 987,545 bytes) was moved unread to `unit7/old-slides/slides-7-6.html` with `git mv`, one README line added. The 7.5 branch's plan and lesson sheet were read once (call 9).

**Step 00 done:** lesson sheet, plan revision 1 (0334ca7e), review 00 (passes O1 to O19 and R1 to R28, none left open), plan revision 2 and brief 01. Step 01 (the bench, then the 24-slide deck) is with an in-session implementer; its report goes to `workshop/reports/01-deck-7-6.md`, its scratch to `/tmp/claude-0/s/240194922473/scratchpad/impl01`. If this session stopped mid-build, re-run brief 01 from what the parts directory and `progress.md` hold.

**Step 01 done:** report 01 and review 01 (accepted, no fix round). **Gate 01 answered:** the teacher approved step 02 and left the three open questions unanswered, so review 01's defaults hold (no zoom-audit change, short units out of the zoom cycle, tables row by row). **Teacher gate 01 (managing session, 22:53 UTC): ACCEPTED**, the seven judgment calls stand, with two remarks folded into step 02:
- **R1:** slide 17's you-do moles must read 0.002059 mol everywhere. The built HTML already shows 0.002059; the implementer is confirming it on the rendered frame and in every quote.
- **R2:** the apparatus drawings must make physical sense: the delivery tube goes through the stopper and over the trough's rim, nothing passes through glass, the tube ends under the inverted tube's mouth below the water line, and the scale grows downward. The implementer is checking every tube stage at full size.

Open questions answered:
1. A separate kit session (branch `kit/audit-gaps`) is adding the zoom text check; do not touch the audits.
2. Short zoom units staying out of the cycle is accepted.

Also in step 02, the orchestrator adds `"7.6": "slides-7-6.html"` to the `slides` map in `mockups/ui2/units/7/unit.json`.

After step 02, merge **without a further gate**:
1. Merge prep: remove `workshop/artifacts`, and switch on the 7.6 Slides links (the Unit 7 page tile and the lesson page's top-bar button).
2. Fetch `main` and merge it into the branch, by the stated conflict rules. The registry takes main's md5 values for 7.5 and 8.1.
3. Rebuild every deck and run the Unit 7 xchecks, 7.1 to 7.6.
4. Merge into `main` with `--no-ff` and push. Then rebuild, update FINAL.md, status and log, and write the final GATE MESSAGE.

**Teacher's rule (managing session, 22:49 UTC):** decks are judged for a laptop and a projector at a teacher's browser zooms. Suites run unchanged; a fail only in a phone-size or tablet-size cell is not fixed but listed as "small screen, waived by the teacher's rule" in the report and the gate message; laptop and projector fails are fixed; the projected slide is never made worse for a small screen. Passed to the implementer. Step 02 runs on brief 02: step 02 (blueprint alignment, dark theme with the two ring fixes, slide 2's footer, matrix, README, `docs/handoff-7-6.md`, FINAL.md); merge only on its word.

To resume: read ASSIGNMENT.md, this file, `workshop/log.md` (the 7.6 lines at the end), then `lessons/7-6.md` and `plan/7-6.md` if they exist, and continue at the step named above.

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

## GATE MESSAGE

**Final: deck 7.6 (Dalton's law of partial pressures) is merged into `main`.** It is the last rebuilt Unit 7 deck.

- **Merge commit:** `f7b9f022` (`--no-ff`, branch `claude/workshop-unit7-7-6` onto `main` at `05f6b851`), pushed. Main was merged into the branch first, at `0ee09e38`.
- **Deck:** `unit7/slides-7-6.html`, md5 `c0ae62169b880bb80a89c7ba9aa79f77`. 24 slides and 156 frames; 9 graded checks; periods of 40.5 and 41.75 min. Slide 24 points to the case file and then Unit 8.
- **Handoff:** `tools/slides-kit/docs/handoff-7-6.md`. The full record is in `workshop/FINAL.md`.
- **Checks:**
  - The final suite on the branch passed 23 of 23 in both themes with the zoom matrix: 2,652 states a theme, 0 fails.
  - After merging main, every Unit 7 deck passes its walk and xcheck: 7.1 127/127, 7.2 95/95, 7.3 104/104, 7.4 103/103, 7.5 113/113, 7.6 90/90.
  - `build.py --all` on the merged `main` leaves all 24 decks byte-identical. The md5 table is in FINAL.md.
  - Nothing was waived by the small-screen rule: the matrix has no phone cell, and its tablet cell passes.
- **R1:** the you-do moles on slide 17 already read 0.002059 mol everywhere, confirmed on the rendered frame; nothing changed. The 0.002058 values belong to the 22 °C I do.
- **R2:** two drawing errors were fixed. The delivery tube began at the stopper's top edge; it now rises from inside the neck through the stopper and bends above it. The tube's water showed past its chamfered top; it now stays inside. 72 geometry assertions were added to the bench, which passes 405 in both themes.
- **Merge prep:**
  - The 7.6 Slides links are switched on: the Unit 7 tile and the lesson's top bar both open the deck in Chromium.
  - `"7.6"` is in the Unit 7 slides map.
  - `workshop/artifacts` was removed; it is kept in history at `88832310`.
  - The rejected deck was moved unread to `unit7/old-slides/` at setup.
- **Open items:**
  1. Tables zoom row by row (the kit question, as in 7.4).
  2. Slide 7's dashed empty outlines (`--line`, under 3 : 1) and the water's surface edge are kept, as listed in the handoff's known limitations.
  3. The zoom audit's text-overflow check is with the kit session (`kit/audit-gaps`).
