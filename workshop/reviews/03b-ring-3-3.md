# Review 03b: slide 15 frame 5, the ring and the "level 2: close in" chip

Orchestrator, 2026-12-26. Report: `workshop/reports/03b-ring-3-3.md`. Brief: `workshop/briefs/03b-ring-3-3.md`. Commit `24e93089`.

Verdict: **accepted.**

## Checked
- **Scope.** The files changed since `1073045` outside `workshop/artifacts/` are 3.3's `sims.html` (one placement, `ZN-20` → `ZN-7`, plus its comment), `scratch-check.js`, the deck, `handoff-3-3.md` and the report. `budget.json`, `slides.html` and `scratch.html` came out byte-identical.
- **md5:** 0aa6500f → **64841afce448bf52a89e70287960ae89** (328,288 bytes, 2,870 lines). My own `build.py 3 3 --out` reproduces it.
  - The deck's diff is that one line and its comment.
  - The 34-deck list differs from step 03's only in 3.3; 3.2 is `3261d87c…` and 2.3 `a79b1c77…`.
- **By eye.** I looked at `s15f5-1920-light-chip-ring-before-after-x3.jpg` and `s15f5-1366-light-zoom-before-after.jpg`.
  - The ring now stands free of the chip, with the chip between the two atoms' outer rings.
  - In the "sodium" zoom, the chip is whole.
  - In the "level 2" zoom, the ringed electron and the chip are whole, and a short arc of magnesium's outer ring shows at the right edge. That arc belongs to the neighbouring drawing; it does not cut the subject short.
- **Bench:** 417 assertions. The new chip-against-disc check fails before the move (−3.32 px on `na2`) and passes after. Nuclei are excluded, because the count chips sit against them by design.
  - chem passes 197 in both themes, and the stage facts 41 of 41.
- **Sweep** (`chipring.js`): no case.
- **Final suite** (`kit-out-33g`, `suite.json`): 23 of 23 in both themes, in 2,315 s.
  - The matrix has 12 cells per theme, 2,292 states each, with 0 fails and 0 warns, so there is no waiver.
  - Zoom covers 676 states per theme, with a min fill of 61.4% (slide 15 frame 5's "level 2" unit; the gate is 60%) and 0 bare text out of 1,877.
  - Layout finds 0 intersections in both themes, and xcheck passes 105 of 105.

## Deviations, all accepted
1. **Magnesium's marks are 13 px closer** (its outer ring 18 → 5.00 px, its count chip 36.19 → 23.19 px). The brief asked that no other clearance get worse. That cannot hold: the chip is 155 px wide and the gap between the outer rings is 164 px. Every clearance is now positive, and the closest is sodium's outer ring at 3.94 px. Before, that ring ran 9.06 px under the chip's corner, which my sweep missed. Its rings are recorded differently, and the sweep's own limit is noted in FINAL.md.
2. **The "level 2" zoom fills 61.4%,** down from 71.4%. It is above the gate.
3. **Without the web font, the chip is 10.25 px wider** and touches the ring by 0.57 px (before, by 13.57 px). The decks load DM Sans from Google Fonts, as every deck does, so a classroom offline shows the fallback font everywhere. Anchoring the chip by its left edge would push it into magnesium's ring instead. It is left, and listed in FINAL.md's open items.
4. **Extra artifacts:** accepted.
