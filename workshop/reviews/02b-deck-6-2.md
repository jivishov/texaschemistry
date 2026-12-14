# Review 02b: The fidelity review's seven items on deck 6.2

Step: 02b (fix round on the final deck) · Reviewed: 2026-12-14 (session 01QHCxih) · Verdict: **accepted**. Next: merge preparation and the merge into `main`, on the teacher's word of 2026-12-14.

## Verified here (not from the report)
- **Tree:** the changes outside `workshop/` are only the brief's allowed files:
  - `tools/slides-kit/parts/lessons/6-2/` (`chem.js`, `css.css`, `facts.js`, `gen_slides.py`, `sims.html` and the generated `slides.html`);
  - `unit6/slides-6-2.html`;
  - `tools/slides-kit/docs/handoff-6-2.md`.

  No shared part, audit, `build.py`, `suite.py`, registry, README, blueprint or `unit6/index.html` changed. `css.css` gains one rule (`.acc>#s07-mg.cmp>#s07-mgb`), commented.
- **md5s, from my own rebuild of each deck with `build.py <u> <l> --out`:**
  - 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2 and 6.1 be282a45, all unchanged;
  - 6.2 `33926c8e4a7a1e07b200fde93d93a3a4` (371,910 bytes, 3,254 lines), equal to the repo deck.
- **Suite record** (`artifacts/02b/suite-run.txt`): `== 6.2: 23 of 23 pass, 0 fail, 2913.6 s`. Read line by line:
  - walk and back: 195 states per theme, max empty 15%;
  - chem: 311 checks;
  - timing: 45.75 and 45.75 min;
  - zoom: 791 states per theme;
  - layout: 0 clipped or ellipsized text, overlap 0 in both themes, no baseline;
  - xcheck: 103 of 103.
- **Zoom matrix** (`zoom-matrix.txt`): 24 PASS lines, 12 combinations per theme, 279 zoomed states each, 0 fails.
- **Searches on the repo deck:** ellipsis 0. The mole, molar mass, gram and "Unit 5" search: 0 hits.
- **Text diff against 02a (`895b03af`), read in full** (`textdiff/`):
  - frames: slide 5 f2 and f3 (item 6), slide 7 f6 to f8 (item 2), slide 7 f8 (the badge, item 1), slide 24 f0 (item 5), slide 24 f7 and f8 (item 4);
  - cues: exactly the five of item 3;
  - notes: the cover's four scenes and scales (0.79, 0.48, 0.52 and 0.47 against 0.968, matching `SCN` in `sims.html`), slide 5 twice, slide 7's scale note and "Count the atoms aloud", slides 9, 10 and 18 "hydrogen chloride scene", slide 11 "O=O", slide 24 "In thermite";
  - slide 7's description now names the `mgo` scene between hcl and the ammonia check, in frame order.

  Nothing else changed.
- **Frames, read:**
  - slide 7 f7 (dark) and f8 (light) from the walk's own press shots: the badge "Teacher demonstration only: do not stare at the light." shows on both. On f8 it sits under the compacted "Burning magnesium" tag, beside the rule card;
  - slide 24 f7 (light): the new sample sentence on three lines, no clipping;
  - slide 5 f2 (dark): the displacement meaning on three lines.
- **Badge scan** (`checks/badgescan-02b.txt`): 195 frames pressed per theme, 0 badge differences between press and jump.

## Findings
None blocking.

**F2 of review 02a is settled.** A forward press with motion on starts `fadeUp` on the entering card while the runtime measures the column, so the 18 px start offset reads as overflow and an earlier card compacts. A jump does not, which is why the two 02a records disagreed. The lesson CSS keeps the badge under a compacted card, and `chem.js` now asserts it by press on f5 to f8 in both themes.

## Deviations of report 02b, ruled
1. **Item 4's wording:** accepted. "For example, C, H and O fuels burn completely to CO₂ and H₂O." keeps the brief's restriction and the formulas, counts 14 by the audit, and keeps frame 7 within 35 words.
2. **The magnesium nitride card compacts on f8:** accepted. Its full text was on f7; f8 is the rule frame, and the accumulating column compacts earlier cards by design.

## Open question 1 of report 02b, ruled
**The runtime measures during the entrance animation.** Ten frames per theme compact a card on a press that a jump keeps whole. None hides a safety badge any more. One note is slightly off: on s24f8 the note says the whole sample is on screen, while after a press the claim-and-evidence card shows its tag line only (its text was on f7). The fix belongs in the shared runtime (`02-runtime.html`) and changes every deck's bytes. **Not acted on here.** It goes to FINAL.md as a kit-round item.

Next: merge preparation (the 6.2 Slides link, `workshop/artifacts/` and the `workshop/briefs/02a/` images removed), then the merge into `main` and push.
