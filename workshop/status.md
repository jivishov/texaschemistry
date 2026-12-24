turn: orchestrator
step: 02 (final: implementer running on brief 02; the teacher approved step 02 after gate 01)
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

**Gate 01, deck 7.6 (Dalton's law of partial pressures): built, verified in the light theme, reviewed and accepted. Step 02 waits for your reply.**

- **Branch:** `claude/workshop-unit7-7-6`; the deck was last changed at `87848ba8`; this message is at the branch head. Nothing is pushed to `main`.
- **Deck:** `unit7/slides-7-6.html`, md5 `9fd729f6cfcd29503825ef3c328e974d`, 336,979 bytes. 24 slides, 156 frames, 9 graded checks (slides 6 to 11 and 14 to 16), period 1 40.5 min, period 2 41.75 min. Slide 24 points to Unit 8, Solutions and Solubility.
- **Sheets:**
  - Contact: `workshop/artifacts/01/deck/contact-light-1a.jpg`, `-1b.jpg`, `-1c.jpg`, `contact-light-2.jpg`.
  - Zoom: `workshop/artifacts/01/deck/zoomsheet-light-1a.jpg`, `-1b.jpg`, `-1c.jpg`.
  - Run sheet: `workshop/artifacts/01/deck/runsheet-7-6.pdf`.
  - Bench: `workshop/artifacts/01/bench/bench-sheet-1.jpg` to `-3.jpg`.
- **Record:** report `workshop/reports/01-deck-7-6.md`; review `workshop/reviews/01-deck-7-6.md`; plan `workshop/plan/7-6.md` (revision 2); review 00 `workshop/reviews/00-plan-7-6.md`.
- **Audits (light, matrix off):** 16 of 17 pass.
  - layout: 0 overlaps on 2,940 boxes.
  - zoom: min fill 63%.
  - chem: 194 checks.
  - click: 47 assertions.
  - The animation bench: 330 assertions.
  - xcheck: 73 of 89. All 16 failures read the blueprint's old 7.6 numbers; against a scratch blueprint with the new numbers it passes 90 of 90. Step 02 updates the blueprint.
  - The twenty other decks rebuild to their md5s. No shared part, audit or other lesson's parts changed.
- **Judgment calls in the build** (all accepted in review 01):
  1. The thermostat's time constant is 0.03 s, not 1 s: with 1 s, oxygen ran about 25% fast. It is a parameter passed to the copied engine; the engine itself is byte-identical.
  2. Slide 14's Finish-it card covers the picture, so the air chart keeps one 0 to 300 kPa axis on every frame. Slide 7's three boxes carry short ticks, not guide lines across the boxes.
  3. Slide 17 uses a 52 : 48 layout; its you-do work frame is a Write card with a units bank and the 3 min timer, covering the picture.
  4. Cuts for 35 words a frame: slide 7's answer line; slides 19 to 21's self-check criteria (the full text in the notes); slide 12's review row 3; slide 15's feedback C split in two sentences.
  5. Fixes for empty space: the share sketch scaled 1.22; the vapor space up to 820 px wide; slide 11's dry-air card returns on frames 5 and 6.
  6. Zoom: the one-badge tube caption (slides 16 and 17) and slide 22's three-step rail stay out of the zoom cycle, as in 6.2.
  7. Slide 3's fizz cue reads "the hydrogen": "the gas gathers" gave the outcome away during the prediction.
- **Step 02, on your reply:**
  1. Align the blueprint's `l76`: the deck line "Deck: 24 slides. Checkpoint 18 to 21, predictions revisited 22, CER exit ticket 22, self-rating 23."; 7.6.1 "6 to 8, 11"; 7.6.2 "9 to 11, 14"; 7.6.3 "15 to 17"; C.10(C) "Deck 7.6, slides 6 to 11, 14 to 17"; C.9(C) "Deck 7.6, slide 17".
  2. Dark theme: water vapor's inner ring (1.78 : 1 on the cyan) and the hydrogen band's edges (1.06 : 1) take a dark color in 7.6's own CSS and sims.
  3. Slide 2's footer shortened to "Hook · Reading §7.6.1", so it fits on one line.
  4. The dark suite and the matrix; the README line, `docs/handoff-7-6.md` and FINAL.md.
- **Open, for you to decide:**
  1. Should `audits/zoom.js` gain a text-overflow check? The audit measures element boxes, so a no-break run of text can overflow unseen; slide 10's case was found by a scratch check and fixed. It is an audit change, so I have not touched it; I suggest a separate kit task after the unit.
  2. Short zoom units stay excluded, on 6.2's precedent, with no kit rule. Is that acceptable?
  3. Tables still zoom row by row, the same open question as in 7.4.
- **Merge:** only on your word. Then I merge `main` into the branch first, rebuild every registered deck to confirm the md5s, and merge with `--no-ff`.
