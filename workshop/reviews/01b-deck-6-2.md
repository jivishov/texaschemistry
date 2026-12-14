# Review 01b: Deck 6.2 fix round (slide 18's thermite badges)

Step: 01b · Reviewed: 2026-12-10 · Implementer delivery committed with this review (its parts were already in the WIP snapshots 1dee067 to 7b75180) · Verdict: **accepted**. Deck 6.2 goes to the teacher.

## Verified here (not from the report)
- **Tree:** the diff since 9dfb254 is four lesson parts (`chem.js`, `facts.js`, `scratch-check.js`, `sims.html`), the deck, the report and `artifacts/01b/**`. No shared part, audit, `build.py`, `suite.py`, registry, blueprint or other deck changed.
- **md5s:**
  - The eight reference decks are unchanged: 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45.
  - `build.py 6 2 --out` here gives 4e7ad758f5ae23984035aa8d2b925040, the deck's md5 (350206 bytes, 3116 lines).
- **Audits re-run here** (light): 6 of 6 PASS.
  - readability PASS;
  - layout: 194 frames, overlap 0 intersections, no baseline;
  - chem: 301 checks, including `BADGE_EXC` empty and "not between" on slide 18 frames 0 to 5;
  - click: 55 assertions;
  - keys: 48 checks;
  - walk: 194 states, max empty 15%.
- **Frames:** I rendered slide 18 frames 0, 2, 3 and 5 here at 1920 × 1080 and read the slide 18 contact sheet.
  - **Frames 0 and 1 (`start`):** the lower Fe³⁺'s "3+" touches its ion at the lower right. It sits below the Al–Al line, not level with it.
  - **Frames 2 to 5 (`move`, `form`):** the lower Al³⁺'s "3+" touches its ion from below, under the Fe–Fe line. The upper Al³⁺'s "3+" touches its ion at the upper left.
  - The scene is whole beside the equation on frames 3 to 5.
- **Report:**
  - The (b) assertion fails on the 01a build for exactly the three badges F5 named, and passes on 01b (smallest margin 12.1 px).
  - The one-third rule holds with no exception (largest ratio 0.33).
  - The scale stays 0.47, and the break→move segment runs 1462 ms at a peak of 375 px/s.

## Findings
None. F5 is closed.

## Deviations of report 01b, ruled
1. **The Al atoms (`start`) and Fe atoms (`move`, `form`) were raised to the lower sides of the oxide unit, not moved lower:** accepted. The report's numbers show that lower does not fit the 429 px room at 0.47. This goes to the teacher as call 9, with the alternative: rebuild at scale 0.4545 with the atoms fully below.
2. **Bends re-tuned for all seven atoms of break→move:** accepted. Key positions are unchanged, and the overlap check is at 0.
3. **The upper Al³⁺ at `form` passes narrowly (0.326):** accepted. On the frame it touches its own ion.
4. **Time box:** noted.

## Open questions of report 01b, ruled
1. Accepted at 0.47 (call 9).
2. "Not between" on slides 9 and 10: 24 of 52 badges fail it, but each touches its own ion and passes the one-third rule (checked on s9 f0 and s10 f4). They are not changed, and the teacher is told (call 10).
3. The 12 px pad is enough. On s18 f3 the "3+" hangs under its own Al³⁺, 50 px below the Fe–Fe line.
4. It reads as its own (s18 f3).

## Judgment calls for the teacher (added in this review)
9. On slide 18, the two Al atoms (`start`) and the two Fe atoms (`move`, `form`) sit at the lower sides of the oxide unit, not fully below it, so that every charge badge sits beside its own ion at scale 0.47. The alternative is a smaller scene (scale 0.4545, every sphere still 60 px or more) with the atoms fully below.
10. On slides 9 and 10 (the halogen and silver scenes), some charge badges sit on a line between two other spheres. Each touches its own ion and meets the one-third rule, so they are left as built.

Next: deck 6.2 to the teacher with its contact and zoom sheets and calls 1 to 10. Then the teacher's remarks (a fix round), or brief 02 on the teacher's go.
