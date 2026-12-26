# Review 02, final step, deck 2.3

Orchestrator, 2026-12-25. Final commit d8fe7ebf, report `workshop/reports/02-final-2-3.md`, brief `workshop/briefs/02-final-2-3.md`.

## Checked myself
- **Rebuild:** `build.py --all` on d8fe7ebf leaves the tree clean.
  - `md5sum -c artifacts/02/md5-final.txt` gives 33 of 33 OK.
  - Against `md5-merged.txt`, the list taken after main was merged in, only 2.3 differs. The 32 other decks are byte-identical.
  - The deck has md5 `a79b1c777fd90221c2c0d9db35c74053` and 276,223 bytes.
  - There is no ellipsis in the deck.
- **Scope:** `git diff --stat bc656576 d8fe7ebf` touches only the allowed files:
  - 2.3's `css.css` and the deck;
  - one blueprint line, the "Deck: 19 slides" number;
  - one link line each in `unit2/index.html` and `unit2/lesson-2-3.html`;
  - the slides map in `unit.json`;
  - 7 added README lines, with none changed;
  - the new handoff, the report and `artifacts/02`.
  The registry, the audits, `parts/shared` and the other lessons are untouched. The `build.sh 2` gates pass, and the root `index.html` was rewritten identically.
- **Final suite:** `suite.py 2 3 --theme both --matrix --strict-gaps --small-screens-warn` was run on `a79b1c77`, the final deck. Result: **23 of 23**, exit 0, 1,722.9 s.
  - **Walk:** 95 of 95 frames at rest in each theme, 0 at the ceiling.
  - **Zoom:** 407 states in each theme, 0 bare text out in 1,286 re-flowed states.
  - **Layout:** 0 clipped and 0 overlaps over 2,577 boxes in each theme.
  - **Other audits:** xcheck 61 of 61; chem 149, and 149 again in dark, run alone; click 45 assertions; timing 46.5 min.
  - **Matrix, per theme:** 12 cells, 2,208 states, 0 fails and 0 warnings. That is tablet 552, laptop 1,104 and projector 552.
  - **Small screens waived by the teacher's rule:** none.
- **Other decks:** xcheck gives 2.1 137 of 137 and 2.2 92 of 92 on the edited blueprint. The 2.4 and 2.5 dry runs find every item.
- **Links:** both Slides links open `slides-2-3.html#1.0` in Chromium, with 19 slides and no errors.

## The two fixes made after the gate
The teacher's reply allows a fix at laptop or projector size, "words unchanged where possible, and recorded in FINAL.md". Both fixes change no word, and both are one CSS rule in `parts/lessons/2-3/css.css`.

1. **The word-bank chips (s14f3, s15f3, s17f3).** Fix round 01a wrapped the isotope names in `.isn` spans, and the kit's `.bank span` rule then drew a second pill inside the chips "carbon-12", "chlorine-35" and "chlorine-37".
   - The gate deck had this defect, and my review 01a missed it.
   - I looked at the before and after shots (`fix-bank/s14f3-light-*.jpg`). Each chip is now one pill.
   - The only change in the frame-text diff is the chips' widths. Positions, text and line breaks are unchanged.
   - Accepted.
2. **Option rows in zoomed cards (s4f0 zoom 2, s8f5 zoom 1, s17f1 and s17f2 zoom 1).** At every laptop and projector size, the last option ran into the card's padding up to its border, and on slide 17 the answer's tick stood across the border.
   - The new rule applies only under `.zflow`, so frames that are not zoomed do not change.
   - I looked at the shots `fix-zoomrow/s17f1u1-1920-before.jpg` and `-after.jpg`, `s08f5u1-1366-after.jpg` and `s04f0u2-1366-after.jpg`. In each, the tick and the options now sit inside the card, and the zoom is slightly smaller.
   - Accepted.

No audit caught either fix. The first was found by eye on the sheets and the second by the implementer's hand zoom.

## Docs
- **`docs/handoff-2-3.md`:** it covers every point the brief lists.
- **Its section for the kit's owner corrects my brief.** The zoom audit does measure bare text in re-flowed zoom units, as main's audit-gap change added (the "1,286 re-flowed states" in the suite line). What it does not see:
  - text that runs into a card's padding;
  - nowrap text in zoomed animations and columns;
  - the vertical direction.

  It gives a one-line test for the audit, which it does not add. The correction is right: the gate message's open item 3 was partly stale.
- **README:** 7 lines added, beside 2.2's.

## Open, for the teacher or the kit's owner (not 2.3's to fix)
- **2.2's option rows:** the same zoomed option-row defect shows in 4 of 2.2's zoomed states. Its parts are another lesson's, so they were not touched.
- **The oxygen swatch:** the "O" in the legend's oxygen swatch measures 4.40 : 1, under the kit's 4.5 : 1 text rule.
  - It is 34 px bold, which is large text under WCAG, where 3 : 1 is required.
  - It is identical in 2.1 and 2.2.
  - Black ink would reach 4.76 : 1, but that is a call for the three decks together.

Verdict: step 02 accepted. The final suite passes and my own review accepts it, so the merge may proceed under the teacher's reply, item 2.
