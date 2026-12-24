# Review 02: Deck 7.4, final step

Report: `workshop/reports/02-final-7-4.md` · Brief: `workshop/briefs/02-final-7-4.md` · Deck md5 9acd0f50167c1a662c060628022ab23a

**Verdict: ACCEPTED.** No fix round.

## What I checked myself
- **Scope.** The working tree changes only the allowed paths: 7.4 parts, the 7.4 deck, the blueprint, the README, the new handoff, the report and `artifacts/02/`. Registry, shared parts, 7.1 parts, audits and `xcheck.js` are untouched.
- **R1.**
  - `FILL_THR=TIRE.threshold` is computed in code, 30.0132 psi. The trace ends at 26.250000000000004.
  - The lamp rule is `p<=WARN+1e-9`, so it is lit. A raw `<=` would not light it, and the tolerance is there for this.
  - `gaugeDp` gives two decimals only on `thr30`'s 6 AM chip. On the dark contact sheet, s18 f6 to f9 show "6 AM · 30 °F", "gauge: 26.25 psi" and "warning on". The I-do card still says "30.0 psi", the worked answer.
  - The frame-5 note, the slide note and the alt text now say 26.25.
- **Blueprint.** The diff has the eight lines a to h and nothing else. In the shared lines (e, g, h), the 7.2 and 7.3 entries are unchanged.
- **Final suite.** It passes 23 of 23, exit 0, after 2,478 s; it was not cut off.
  - xcheck 103 of 103.
  - Zoom matrix: 12 combinations, 2,700 states per theme, 0 fails.
  - Layout overlap 0 in both themes, no baseline.
  - chem 207 in light and in dark.
- **Dark theme.** Contact sheet dark 2a (slides 15 to 18) is right by eye: the bag, the tire, the lamp, the chips and the traces. Lowest contrast: text 5.07 (light) and 6.96 (dark); strokes 3:1 or better.
- **Slide 22 fix (deviation 1): accepted.**
  - Before, the zoomed prompt ran past the screen, clipping "(270.15/300.15) = 2.88 L." at the right edge.
  - The before/after sheet shows the fix: it now wraps inside the card at 2.2×. On the slide itself the line breaks are the same.
  - The fix is in lesson parts only. The text change is one no-break space made plain inside `span.eqz`.
- **Deviations 2 and 3: accepted.**
  - The chip column is 18 px wider on the tire stages.
  - `meta().chipsStart` is a test hook only.

## Open items for the managing session (not blocking)
1. **The zoom audit misses visible overflow.** It catches clipped or ellipsized text, but not text that runs past the screen in the re-flowed clone. Slide 22 passed every audit. This is a shared-audit change, so it is not done here. It may matter for other decks whose equations `nb_text` joins with no-break spaces.
2. **A dark-only run fails xcheck with ENOENT,** because there is no light walk file. 7.1 hit the same limit. The both-theme run passes xcheck.
