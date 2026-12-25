# Review 02: Deck 7.5, the final step

Step: 02 · Lesson: 7.5 · Report: `workshop/reports/02-final-7-5.md` · Implementer commit: `e5f76a6` · Verdict: **accepted**

The brief was `workshop/briefs/02-final-7-5.md`, run on the deck the teacher accepted at the gate (475f81b, md5 `6a6b2808…`). Deck now: `unit7/slides-7-5.html`, md5 **`a13faa8efd6605713ce56fb0f7738c3a`**, 348,098 bytes, 2,980 lines.

## What I checked myself (not from the report)

| Check | Result |
|---|---|
| Rebuild `build.py 7 5 --out <scratch>` | md5 `a13faa8e…`, byte-identical to the committed deck |
| `git status` before the commit | only the brief's files: the 7-5 `gen_slides.py`, `slides.html`, `chem.js`, the deck, `unit7/blueprint.html`, the README, the new handoff, the report and its artifacts. No PNG; 12 MB of artifacts (removed at merge prep) |
| `gen_slides.py` diff | 20 `&nbsp;` joins (no word changed), slide 8's `·&nbsp;kelvin&nbsp;temperature`, slide 4's three chips as one `span.nw` each, the header comment. Nothing else |
| My one-word-line scan (`rev01a/widow.js`, every frame by `Deck.go`) | **0** blocks (it found the 19 of R1 on the 01a deck) |
| Blueprint | byte-identical to the scratch blueprint I wrote for brief 02 (edits a to i), against which I had run xcheck 113 of 113 in review 01a |
| Audit subset, my own run: `suite.py 7 5 --theme both --only walk,back,layout,chem,click,keys,xcheck,timing` | **11 of 11 PASS**, 781.1 s: walk 174 states and back in each theme, layout overlap 0 with no baseline and clipped 0 in each theme, keys 48, chem 216, timing 44.75 + 46.75, click 12 checks and 3 Predict-now (59 assertions), xcheck 113 of 113 |
| Slide 4, before and after (`artifacts/02-7-5/picked/`) | the nested pill is real on the 01a deck and gone on the final deck |
| Dark contact sheets, all four parts (174 states) | every state readable; R1's joins visible (2.2, 6.0, 7.2, 8.0, 12.4, 15.2, 16.0, 16.8, 26.0); slide 4's chips single |
| README diff | additions beside 7.4's only (seven lines, two in-line additions) |
| `docs/handoff-7-5.md` | complete in 7.1's structure; limitations and the 7.6 notes match the reviews |

## The items

1. **R1:** done, 20 blocks, not 19: the wider `chem.js` check also caught slide 7's option-A feedback line, which my frame scan did not reach (feedback lines appear only after a click). The check fails 20 on the 01a deck and 0 now: a real regression guard.
2. **Blueprint:** edits a to i exactly as approved, nine lines, LF kept.
3. **xcheck:** 113 of 113 on the final deck (the final suite, and my run). 7.1 to 7.4 at 127, 95, 104, 103 per the implementer's runs; I rerun them after the main merge, which the merge order requires anyway.
4. **Dark theme:** accepted; the contrast numbers agree with review 01's (dark helium outline 2.13:1 stays as decided there).
5. **Final suite:** 23 of 23, both themes with the matrix, on the final deck (`artifacts/02-7-5/suite-final.txt`, logs in `logs/final/`). I did not rerun the 43-minute matrix run; my subset run above repeats the parts that the step changed (walk, layout, chem, click, xcheck).
6. **Rebuild check:** frame texts change only by the non-breaking spaces; the 21 other decks keep their md5s (I confirm again after the main merge).
7. **README** and 8. **handoff:** accepted.

## Deviations

1. **Slide 4's finger chips: accepted, and it is my miss.** Fix 1's `eqwrap` (01a) nested a `span.nw` inside each `.scale span`, and the shared `.scale span` rule drew a second pill. Review 01a passed it: my frame checks looked at equation breaks, not at chip styling. The fix is lesson-only, the text unchanged, and the new `chem.js` check (no nested span in a `.scale` or `.bank` chip) guards it.
2. **20 blocks, not 19:** accepted (above).
3. **Item 3's 7.5 run before the chip rebuild:** accepted; the final suite reran xcheck on the final deck, and so did my run.

## Open questions

1. **The chip fix and the teacher.** No new gate: the managing session released the merge without one, and the fix changes no word and no number. It goes into the final message as a named change from the accepted deck, with the before and after shots' paths in history.
2. **Shared checks** (R1, one-line equations, nested chips): a kit task for the managing session, in FINAL.md's open items. Not in this workshop (no shared change without asking).
3. **Zoomed one-word lines** (slide 10's rule card zoomed ends "… n and / T."): out of R1's scope as briefed; recorded as an open item. Joining words for a state the frames do not need would change the frames for no visible gain.

## Orchestrator's additions at merge prep

- `mockups/ui2/units/7/unit.json`: `"slides"` was `{}`, so the site generator (`mockups/ui2/convert.py`, `slides_bar` and the unit-page tiles) would switch every Unit 7 Slides link off on a `build.sh 7`. I add only `"7.5": "slides-7-5.html"` (our own entry, small and additive, the form units 1 to 6 use). 7.1 to 7.4 are absent from the map too: an open item for the managing session.
