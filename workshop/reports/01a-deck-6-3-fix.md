# Report 01a: Deck 6.3 fix round (slide 19 line spacing, one equation on slides 15 and 17, slide 9 notes)

Step: 01a · Lesson: 6.3 · Commit: the `[implementer] 01a` commit on `claude/blissful-feynman-5frtxo` (its hash is in the log line and the orchestrator message; a commit cannot name itself)

## Done

Files changed (all under `tools/slides-kit/parts/lessons/6-3/`, plus the built deck): `css.css`, `sims.html`, `chem.js`, `zoomchecks.js`, `gen_slides.py` → `slides.html`, and `unit6/slides-6-3.html` (built only by `build.py 6 3`). No shared part, audit, `build.py`, `suite.py`, registry, blueprint, index, reading, other deck or other lesson's parts changed. `unit6/old-slides/` was not opened.

### Item 1. Slide 19, the you-do rows (F1)
`css.css` line 148, was `#s19 .tbl.ydstack{border-spacing:0 4px}#s19 .tbl.ydstack td{padding:3px 12px;line-height:1.02}`, now:
```
#s19 .tbl.ydstack{border-spacing:0 2px}#s19 .tbl.ydstack td{padding:1px 12px;line-height:1.15}#s19 .tbl.ydstack .ya{margin-top:6px}#s19 .tbl.yd .sbadge{margin:2px 0}
```
- `.yq` and `.ya` inherit line-height 1.15 (39.1 px at 34 px); each answer stands 6 px under its question.
- At 1.15 the column overflowed by 21 px on frame 10 (table 708 px in a 687 px column). Only lever 1 was used: row gaps 4 → 2 px, cell paddings 3 → 1 px, row 2's badge margin 4 → 2 px. Frame 10's table is now 683 px of 687 (rows 168, 300, 207 px). Lever 2 (the "You do" line) and lever 3 (the badge's place) were not needed. No font below 34 px; no wording changed.

Measured clearances (ink, glyph to glyph of the neighbouring line, full frames at rest, 1920 × 1080 at 2×, in canvas px; `artifacts/01a/clearance/inkgap.js`, `before-s19.json`, `after-s19.json`):

| Pair | Frames | Before (ace61a76) | After |
|---|---|---|---|
| row 1: "+" of H⁺ under "?" of "Which kind is it?" | 8 to 10 | 1.25 | 10.42 |
| row 2: "3" of AgNO₃ over "K" of KNO₃ | 6 to 10 | 1.25 | 5.0 to 6.25 |
| row 2: "3" of KNO₃ over the line below ("What is the evidence?") | 6 to 10 | 7.9 to 9.2 | 12.1 to 12.9 |
| row 1: "4" of NH₄Cl over "N stays" | 8 to 10 | 10.0 | 17.9 |
| row 3: "3" of CaCO₃ over the line below | 6 to 10 | 7.5 to 8.3 | 11.3 to 12.5 |

Every pair is clear on frames 6 to 10; the closest is AgNO₃'s "3" over "K" at 5.0 px (frames 8 and 10). Crop: `frames/s19-f10-rows12-2x.jpg`.

### Item 2. The deck check for F1 (`chem.js` section 15b, two checks)
- **Line-height:** on every frame at rest, every visible block (the nearest box that is not inline) whose own text wraps to two lines or more and holds a visible `sub` or `sup` must have a computed line-height of at least 1.1 × its font size.
- **Sup gap:** for every `sup` on the first line of a block, the gap from the sup's top to the bottom of the line box above it, in the neighbouring block, must be at least 2 px. The "line box" is the line's text box grown by half its leading. The "sup's top" is the top of its glyphs: its baseline (box top plus font ascent) less the glyph ink ascent, both from canvas `measureText` with the sup's own computed font. The sup's DOM box is its whole content area raised by the runtime's offset, 18 px above the glyph, so that box would flag every sup on the deck (deviation 2).
- Both results are written to `chem63-deck.json` (`lineHeights`, `supGaps`).

Negative test (`artifacts/01a/chem-negative/`). The final `chem.js` was run on the step 01 build (ace61a76) with `suite.py 6 3 --deck <step 01 build> --only chem`: FAIL (5) of 298.
- line-height: "too tight: s19 6/7/8/9/10 `<span.yq>` 34.68/34" for rows 1, 2 and 3, and "s19 8/9/10 `[s19-a1]`", "s19 10 `[s19-a3]`" (lowest 1.02);
- sup gap: "s19 8/9/10 `[s19-a1]` "+" under `<span.yq>` −4.17 px", and "s05 1 `<p.m>` "+" under `<p.t>` −2 px" (below);
- item 3's checks fail there too (3 lines, below).

On the fixed deck: "every visible block that wraps and holds a sub or sup has a line-height of 1.1 × its font size or more, on every frame (77 block-frames, 32 blocks; lowest 1.1): none too tight" PASS; "every sup on the first line of a block is 2 px or more below the line box above it in the neighbouring block (36 sup-frames; smallest 2.04 px): none too close" PASS. The 2.04 px is row 1's "+" against its question's line box; its ink clearance is 10.42 px.

**Another block that failed, fixed the same way:** slide 5 frame 1, the "base" word card (`#s05-w3`). Its meaning "takes H⁺ from an acid…" has the "+" on its first line under the term "base (base)", −2 px from the term's line box. `css.css` (after the `.t-words .wcard` rules): `#s05-w3>.m{margin-top:6px}`, so the meaning stands 6 px under the term, as on slide 19. Now +4 px. The card stays 271 px; its centred content moves 3 px.

### Item 3. Slides 15 frame 6 and 17 frame 5 (F2)
- `sims.html`, `rxnScenes` `plan()`: under a shown picture host (`cov`) at `form`, the band room draws the tally alone at the same top-aligned place, with its label "Atoms (left | right)", and no equation. The `oxNum` picture (`cuag/ox`, `mgo/ox`) keeps the equation with its numbers. The caption line under the panel is unchanged.
- The header comment now ends "the tally stays, alone (the picture writes the equation)". `meta()` reports `eq: null` there; its `eqAll` stays (the scene's data, used by `facts.js`).
- `chem.js`: the exception now reads "a scene's equation and tally beside a side column, or its tally alone beside a picture". For a covered scene it asserts that the tally rows and the label are drawn, with no equation and no "→". A new line asserts this happens on exactly s15 f6 and s17 f5: "the scene under a shown oxNum picture draws its tally alone, labelled, and no equation, on exactly slide 15 frame 6 and slide 17 frame 5 (s15 f6 copper/form: Atoms (left | right) Cu 1 | 1 = Ag 2 | 2 =; s17 f5 mgo/form: Atoms (left | right) Mg 2 | 2 = O 2 | 2 =)" PASS (FAIL on the step 01 build).
- `zoomchecks.js` (deviation 1): s15 f6 and s17 f5 expect "the tally" only and no "the equation" unit; s15 f5 and s17 f4 keep both.
- Bench re-run on the scratch build (`build.py 6 3 --scratch`, md5 a21e7d35):
  - `scratch-check.js`: PASS 769 assertions;
  - `suite.py --only walk,back,fonts,render3d,layout,zoom --theme light`: 6 of 6 PASS. Layout reports overlap 0 intersections on 0 frames (2487 boxes); zoom 291 states, min fill 63%.

Frames: `frames/s15-f6.jpg`, `frames/s17-f5.jpg`.

### Item 4. Slide 9's notes (F3)
`gen_slides.py`: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂" is now "NaHCO₃ + CH₃COOH → NaCH₃COO + H₂O + CO₂". The `slides.html` diff is this one line.

## Verification

`python3 tools/slides-kit/suite.py 6 3 --theme light --out <scratch>/kit-out-63a` (matrix off), on the final deck: **16 of 17 PASS, 1 FAIL (xcheck, the same 16 lines as step 01), 895.5 s.**

| Audit | Verdict | Line |
|---|---|---|
| walk light | PASS | 186 states, max empty 32% (s12f4) |
| back light | PASS | 186 forward, 186 back |
| fonts light | PASS | fonts: PASS |
| keys | PASS | 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | 26 slides, 186 frame lines, 16 PDF pages |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem63 (deck): PASS 298 checks (295 + the tally-alone line + the two F1 checks) |
| timing | PASS | period 1 45 min, period 2 46 min |
| supgap | PASS | 145 symbol+charge pairs |
| zoom light | PASS | 729 zoomed states over 186 frames (re-flow 371, transform 358; step 01 731 and 360: the two scene equation units of s15 f6 and s17 f5 are gone); min fill 61%; Back tests 24 |
| click | PASS | 11 graded checks, 3 Predict-now, 55 assertions |
| layout light | PASS | 186 frames, 29 option lists (stacked 18, row 11), max empty 29% (s13f4), clipped 0, overlap: 0 intersections on 0 frames, no baseline (4821 boxes) |
| xcheck | FAIL | 95 of 111 pass, 16 FAIL: `diff` of the FAIL lines against `artifacts/01/xcheck/xcheck.log` is empty (the blueprint's old 6.3 numbers, step 02) |
| contact light | PASS | 95 + 91 shots |
| zoomsheet light | PASS | 102 + 6 shots |

Artifacts (`workshop/artifacts/01a/`, 7.5 MB, no PNG, no per-press folders):
- `deck/logs/` (every audit's log, `suite-run.log`), `deck/json/` (every audit's JSON), `deck/runsheet.pdf`;
- `chem-negative/` (the final `chem.js` on the step 01 build);
- `bench/logs/` and `bench/json/` (bench suite, `scratch-check.log` and its JSON);
- `clearance/` (the ink measure and its before and after JSON);
- `frames/`: `s19-f6.jpg`, `s19-f8.jpg`, `s19-f10.jpg`, `s15-f6.jpg`, `s17-f5.jpg` (each 400 KB or less), and `s19-f10-rows12-2x.jpg`;
- `sheets/`: `contact-light-1a`, `-1b`, `-2a`, `-2b`, `zoomsheet-light-1a`, `-1b`, `-2` (JPEG, each 800 KB or less).

## Repo state
- `unit6/slides-6-3.html`: md5 `cc3e05c2e7a98c2b045094eee889071a`, 381,467 bytes, 3318 lines (step 01: ace61a76, 380,619 bytes, 3313 lines).
- `build.py --all`, the nine other decks unchanged: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98, 5.2 6e65af0fa5ac3dd4cd087b23cb0120f8, 5.3 44876806ce72dfde1cc9639f00d621d2, 5.4 adb1eab7fade3e6f2f0b30fe42d89e43, 5.5 4c00c2f2362c353084281678d3145498, 6.1 be282a45170bddce53d8933fc9af9d36, 6.2 d3ae7f9edff1f52db00c43714aad4fa1.
- `git status --short` before the commit:
```
 M tools/slides-kit/parts/lessons/6-3/chem.js
 M tools/slides-kit/parts/lessons/6-3/css.css
 M tools/slides-kit/parts/lessons/6-3/gen_slides.py
 M tools/slides-kit/parts/lessons/6-3/sims.html
 M tools/slides-kit/parts/lessons/6-3/slides.html
 M tools/slides-kit/parts/lessons/6-3/zoomchecks.js
 M unit6/slides-6-3.html
?? workshop/artifacts/01a/
```
(plus this report, `workshop/status.md` and `workshop/log.md` in the commit).

## Deviations
1. **`zoomchecks.js` changed** (a 6.3 lesson part, inside the allowed `parts/lessons/6-3/**`; the brief does not name it). Its scene rule required the scene's equation unit on s15 f6 and s17 f5, so item 3 made zoom FAIL until it was updated to "the tally alone" there. The rule was not loosened: it now also asserts that no equation unit is on those two frames.
2. **"The sup's top" is the top of its glyph ink, from canvas text metrics.** The sup's DOM box would read every sup as overlapping its line box (−18 px on slide 5). The line box above is measured as the brief says (text box plus half leading).
3. **Slide 5's base card changed** (`#s05-w3>.m{margin-top:6px}`): it failed the new sup-gap rule. The brief's "if another block fails it, fix that block the same way and list it" covers this.
4. **Process note:** an earlier attempt put the margin on the acid card (`#s05-w2`), which the rule does not flag, because its "+" sits right of the short term. It was moved to the base card before the final build; the final suite ran on the final deck.

## Open questions
1. The sup-gap check passes at 2.04 px on slide 19 row 1. That is the line-box measure, conservative by the half leading; the ink clearance is 10.42 px. Any later tightening of slide 19 (step 02 or the dark theme) would trip it first.
2. Slide 5's "acid-base reaction" card (`#s05-w4`) has its "+" on the first line −2 px from its term's line box, but not under the term's text (the term line ends before it), so the rule does not apply. Not changed; say so if it should get the same 6 px.
3. Two stray scratch files, `/deck-a.html` and `/wc.js`, were written to the container's root by a shell slip (outside the repo, not committed). The removal was refused by a safety check, so they remain in this ephemeral container.
