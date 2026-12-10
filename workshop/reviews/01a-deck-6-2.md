# Review 01a: Deck 6.2 fix round (readability, slide 17 beakers, slide 18 badges)

Step: 01a · Reviewed: 2026-12-10 · Implementer delivery committed with this review · Verdict: **fix round 01b** (slide 18's thermite badges only). Items 1 to 3 and 5 to 7 of brief 01a are accepted.

## Verified here (not from the report)
- **Tree:** `git status --short` shows nine lesson parts in `parts/lessons/6-2/`, the deck, the report and the artifacts. No shared part, audit, `build.py`, `suite.py`, registry, blueprint or other deck changed.
- **md5s:** 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2 and 6.1 be282a45 are unchanged. `build.py 6 2 --out` here gives 56cce258a3c590236fa1612792f4cca3, the deck's md5 (346950 bytes, 3085 lines).
- **Grep of the deck:**
  - no "…";
  - no mass, mole, molar, gram, g/mol, Avogadro or "Unit 5".
- **Answer letters** (from the picked options): B, A, C, A, B, C, A, B, C, A, B on slides 6 to 12 and 15 to 18.
- **Wording:** every changed line of revision 4 reads in the built deck as written, including:
  - the stems, options, reasons and feedback of slides 10, 11 and 18;
  - the rule cards of 6, 8, 9, 10 and 11;
  - the meanings on slide 5;
  - the steps and I do lines on 19;
  - the prompt, frames and samples of 22, 23 and 24;
  - slide 18's answer-frame note on "the reverse".
- **Audits re-run here on the built deck** (light): 6 of 6 PASS.
  - readability PASS;
  - layout: 194 frames, overlap 0 intersections, no baseline, 15 of 15 canvases;
  - chem: 299 checks;
  - click: 55 assertions;
  - keys: 48 checks;
  - walk: 194 states, max empty 15%.
- **Sheets:** I opened all three contact sheets and regenerated these full frames: s9 f0, f3; s10 f0, f4; s18 f1 to f4. I also read the report's frames s10 f6, f7; s11 f7, f8; s17 f3; s18 f0, f1, f6, f7.

## What is good
- **Check frames:** the check frames of slides 10, 11 and 18 now show the check alone, as in 6.1:
  - 10 and 18 show the equation (on 10's answer frame, "(s)" is outlined and labeled "solid");
  - 11 shows the products picture with "No class activity makes CO." drawn in it.
- **Readability:** PASS. The changed frames are at 33 or 34 words. The slide grades are 1.5 to 7.8, with no sentence over 14 words.
- **Slide 17:** the beakers span 81% of the panel on frame 3 (they spanned 44%).
- **Badge rule:** it is measured edge to edge and asserted in both checks. 42 of 47 badges pass, and the negative test fails on the step 01 bench as it should.
- **Suite:** 16 of 17 audits pass. xcheck fails on the same 14 old-blueprint lines.
- **Bench:** scratch-check passes 752 assertions, and the bench suite passes 6 of 6 with overlap 0.

## Findings
F5. **Slide 18: the thermite badges still read as their neighbors'.** Badges alone could not fix this. The full frames show:
- **Frames 0 and 1 (`start`):** the lower Fe³⁺'s "3+" sits straight under its ion (ratio 0.18). It is on the line between the two neutral Al atoms and level with them, so the row reads "Al 3+ Al". F3 is not met.
- **Frame 2 (`move`) and frames 3 to 5 (`form`):** the lower Al³⁺'s "3+" sits under its ion, between the two neutral Fe atoms. The caption on frame 3 says "two iron atoms", yet the frame shows "Fe 3+ Fe". That is a charge misreading on the slide that teaches that the iron ends neutral.
- **Exceptions:** the five `BADGE_EXC` entries are all in this scene.

The plan lets this scene's particles be re-placed, with every move reported (rule 4; the `thermite` row puts the Al atoms "below it"). Brief 01b allows moving the two Al atoms and the two Fe atoms in this scene only. It also adds a "not between" assertion and empties `BADGE_EXC`.

## Deviations of report 01a, ruled
1. **Slide 5 "displacement reaction" split into two sentences:** accepted. My line was 15 words; the split keeps every word.
2. **The lower Fe³⁺ badge:** F5.
3. **The negative test singles out other badges, not the lower Fe³⁺:** accepted. The edge-to-edge measure stays. Brief 01b's "not between" assertion is the test for this badge.
4. **The five thermite exceptions:** F5. Brief 01b removes them.
5. **Badges moved on slides 9, 10 and 18 (badges only):** accepted. I checked s9 f0 and s10 f4: each badge touches its own ion.
6. **Bench extras run directly:** accepted.
7. **The labels on slide 11's CO frames sit 6 px over the pictures, not 12:** accepted. Neither the plan nor RULES sets a 12 px label gap, and the overlap check is at 0.
8. **Slide 17 frames 0 to 2 show one beaker:** accepted.
9. **Slide 18's check frames keep the collapsed "✓ Rule" card:** accepted, as on slide 9.
10. **The md5 glob hashed the bytes of 6.3 to 6.6 without opening them:** noted. Brief 01b asks for the eight decks by name.

## Open questions of report 01a, ruled
1. Allow particle moves in the thermite scene (brief 01b).
2. Keep the edge-to-edge measure.
3. No exceptions are left; the moves are allowed in brief 01b.
4. The time box is noted: brief 01b has one hour.

## Judgment calls for the teacher (added in this review)
8. Slide 18's thermite scene moves its two Al atoms and its two Fe atoms apart (the reading's arrangement of the oxide units is kept), so that every charge badge sits beside its own ion.

Next: brief 01b (high effort, about one hour). Then review 01b, and the deck goes to the teacher with its contact and zoom sheets.
