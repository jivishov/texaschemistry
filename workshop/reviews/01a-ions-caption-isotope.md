# Review 01a: Every ion's atoms visible, the slide 11 caption on the atom frames only, a ring on carbon-13

Step: 01a · Report: `reports/01a-ions-caption-isotope.md` (in-session agent run of brief 01a, one run) · Verdict: **accepted**. F1 to F3 of review 01 are fixed, each with a check that fails on the old deck; nothing else in the deck changed. The deck, its contact sheets and its zoom sheet go to the teacher.

## Verified by the orchestrator (not from the report)
1. `git status --short` over af63207: `chem.js`, `facts.js`, `gen_slides.py`, `scratch-check.js`, `sims.html`, `slides.html` under `parts/lessons/5-2/` and `unit5/slides-5-2.html`; new `workshop/artifacts/01a/` (6.0 MB, JPEG at most 663,763 B, no PNG) and the report. No shared part, audit, `build.py`, `suite.py`, `registry.json`, `css.css` or blueprint change.
2. `build.py --out` run here for all four decks: 5.2 `5e75ba5c2d03e384723a57590b8b5221` (255,215 B, 2,450 lines) as reported; 4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…` byte-identical.
3. Diffs read: `gen_slides.py` changes two frame lists only (slide 11 frame 5 hides the caption; frame 8 no longer hides it again). `sims.html` adds `TVIEW` (yaw 0, pitch 0.3) for the two tetrahedral ions only, keeps `PVIEW` for OH⁻, records the drawn spheres for `meta()`, and draws the carbon-13 ring (7 px `--warm`, 5 px outside the sphere) with the arrow ending on it. No wording, layout or timing change.
4. Crops opened: slide 10 frame 1 shows four H around each N and four O around the S, every symbol readable, the three outlines and badges as before; slide 6 frame 5 shows the ring plainly, its "C" clear, below the "carbon-13: about 1.1%" label; slide 11 frame 5 has no caption. The negative test (`bench/negative-oldview.log`: the old view counts H 6 and O 3, and three facts fail) shows the new checks catch F1.
5. Audits re-run here on the built deck (light, matrix off): walk (181 states), readability, chem (279 checks), layout (181 frames, 0 clipped, 0 intersections on 0 frames, no baseline, 5,963 boxes, 13 of 13 canvas animations instrumented): 4 of 4 PASS, identical to the report's lines.
6. The suite's xcheck fails on the same 14 lines as step 01, all of them the blueprint's old 5.2 numbers (`deck/xcheck-vs-01.txt`, identical); zoom counts 1,031 zoomed states (step 01: 1,034), the three fewer being the slide 11 caption on frames 5 to 7.

## Findings
- **F1 to F3 (fixed).** As above.
- **F4 (nit, no change).** In the new view the bond from the central atom crosses the edge of the lower-right H of each NH₄⁺ and of the lower-right O of SO₄²⁻ (those atoms are behind the centre); the letters stay readable. That is how a ball-and-stick model looks; no change.
- **F5 (step 02).** Open question 1: slide 11's speaker notes still say "The caption shows while the inset draws neutral atoms beside the ions." It now shows only with the neutral atoms; step 02 changes the note to "The caption shows while the inset draws the neutral Na and Cl atoms." (notes only, no slide text).
- **F6 (accepted).** Deviations 1 to 4: the `CaOH2/add` stage draws no ions, so its check asserts none and the counts come from frame 7 and the table; the ring sits 5 px out rather than 9 px so the arrow fits under the label; `chem.js` loads the layout audit's recorder at test time only (the audit file is unchanged); a no-overlap check per ion stage.
- **Open question 2 answered:** no ions on the answer frame; the formula and table are the answer.

## Next
The deck, contact sheets and zoom sheet go to the teacher (`turn: teacher`). Step 02 (final: the blueprint's 5.2 numbers, the dark theme and the zoom matrix, the README, `docs/handoff-5-2.md`, the slide 11 note of F5) is written after the teacher's remarks, and released on the teacher's word.
