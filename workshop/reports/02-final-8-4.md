# Report 02: final step for deck 8.4 (blueprint, dark theme, zoom matrix, README, handoff)

Step: 02 · Lesson: 8.4 · Commit: the commit that adds this report, "[implementer] 02: final step for deck 8.4 (blueprint, dark theme, zoom matrix, README, handoff); final suite 23 of 23" (checkpoints 7b295596 after item 2, then the dark-theme checkpoint and the zoom-matrix checkpoint, each pushed)

**Status: done. Final suite 23 of 23, both themes, zoom matrix on, `--strict-gaps --small-screens-warn`. Deck md5 `87f9c922c64fdba694476e9df2d37bc7`, 319,108 bytes. Small screen, waived by the teacher's rule: none.**

## Done

**1. Blueprint** (`unit8/blueprint.html`, edits a to f, LF kept; `artifacts/02/blueprint-edits.diff`, 9 lines changed, nothing else):
- a: Teach line, "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.4;".
- b: `l84` objectives head, `…<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr></thead>` (the `l85` table's identical head untouched).
- c: last cells `<td>6 to 10</td>`, `<td>11, 12</td>`, `<td>15, 16</td>`, `<td>17, 18</td>` on 8.4.1 to 8.4.4.
- d: `l84` "Models and missions": `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>` after the item-bank line.
- e: matrix row C.11(C) rate of dissolution, last cell `<td>Deck 8.4, slides 6 to 12, 15 to 18</td>`.
- f: note under the matrix, "(Lessons 8.1, 8.2, 8.3 and 8.4 so far)".

**2. xcheck.** `XCHECK_DRY=1` for 8.1 to 8.4 before and after (`xcheck-dry-before.txt`, `xcheck-dry-after.txt`): the 8.1, 8.2 and 8.3 blocks are byte-identical; 8.4's block goes from "2 item(s) not found" (deck line, matrix) to "every item found" (objectives "6 to 10", "11, 12", "15, 16", "17, 18"; C.11(C) "6 to 12, 15 to 18", union equal). `suite.py <U> <L> --only walk,xcheck --theme light --strict-gaps --small-screens-warn` on the edited blueprint:

| deck | xcheck | walk |
|---|---|---|
| 8.4 | 117 of 117 | 190 states, at rest 190 of 190, PASS |
| 8.1 | 107 of 107 | 181 states, at rest 181 of 181, PASS |
| 8.2 | 111 of 111 | 180 states, at rest 180 of 180, PASS |
| 8.3 | 106 of 106 | 174 states, at rest 174 of 174, PASS |

Logs `xcheck-8-1.txt` to `xcheck-8-4.txt`.

**3. Dark theme.** `suite.py 8 4 --theme dark --strict-gaps --small-screens-warn` (matrix off) on the accepted deck 7bb4fdbb: 15 of 17 (`dark-suite.log`).
- xcheck: ENOENT on `walk-light.json`, which a dark-only run does not write (as for 8.3); it passes in the final run.
- zoom dark: one gap B line at projector size, "s12f6 unit 1 (card s12-c1 units) in cell main 1920x1080@1: "." runs 20 px out of the zoomed unit (right)" (`dark-zoom.log`). Fixed (below). The light theme has the same metrics, so it was not a dark-only finding.
- By eye, full size, dark: `towel` (2.1, 2.4: both tints, the line, pegs, posts, sun high and low, drips), `tea` (3.2: mug, pitcher, ice, steam, grains), `surface` (6.4, 8.2: crystal, waters, discs, flow arrow), `pieces` (9.1 to 9.3), `cube` (11.4 the `--solute` and `--cut` faces; 12.5 the grid, the inset, the `--area` chips), `trace` (15.0, 15.8, 16.5, 16.9: every tint, dashes, reference lines, key, icons, chips), `fair` (17.3, 18.2: beakers, rods, stopwatches, time line), slide 5's legend, the warm-up table and word bank with its timer (14.1), the checkpoint, rating and Next frames on the contact sheets. Everything reads; every shape stands out by its `--ink` edge. One thing looks odd but passes: in dark, the iced tea's cubes (mix(`--card`, `--solvent`, .5)) read as dark squares with light edges, not as pale ice. I left them.
- **Contrast** (`artifacts/02/contrast.txt`, measured on the final deck in both themes by `contrast.js`: tokens through the deck's `D.tok` and `D.mix`, each drawing's colors as `sims.html` paints them, 122 drawing rows, and every visible text node on all 190 frames). Measuring found three light-theme failures, all at every screen size, so they are fixed:
  - `--area` on its chip 4.14, `--temp` on its chip 4.39 (the chip ground mix(`--muted`, `--card`, .9) is darker than `--card`);
  - the sun's rays, mix(`--oil`, `--ink`, .25), 2.39 on the panel (strokes with no edge).
  - After the fixes: `--area` 4.58 and `--temp` 4.52 on their chips, rays 3.26. Dark is unchanged: shots of slides 2, 11 and 17 are pixel-identical before and after.
  - Lowest HTML text at full opacity: light 4.68 (the legend badge cm², `--slide` on `--area`), dark 6.96.
  - Below 4.5 and not changed: the 50 unchosen options on answer frames, dimmed to opacity .4 by the shared rule `.check.done .opt:not(.right)` (2.47 to 3.41, on purpose); and the symbol O (open question 1).

**4. Final suite**: `suite.py 8 4 --theme both --matrix --strict-gaps --small-screens-warn`, **23 of 23 pass, 0 fail, 2,524.5 s** (`final-suite.log`).

| audit | light | dark |
|---|---|---|
| walk | 190 states, max empty 32% (s9f0), at rest 190 of 190 (longest 1,106 ms; 0 at the ceiling) | 190 states, max empty 32%, at rest 190 of 190 (longest 1,107 ms) |
| back | 190 forward, 190 back | 190 forward, 190 back |
| fonts | PASS | (one run) |
| keys | 48 checks | |
| readability | PASS | |
| print | 26 slides, 190 frame lines, 18 PDF pages | |
| render3d, extras | PASS | |
| chem | 385 checks, 67 host-frames, 190 frames | (one run) |
| timing | period 1 44.25 min, period 2 46.75 min | |
| supgap | 31 pairs | |
| zoom | 634 states (re-flow 403, transform 231), min fill 61%, 14 Back tests, bare text in 1,987 re-flowed states, 0 out, 0 warnings | the same |
| zoom matrix | 12 cells × 224 states = 2,688, 0 fails, 0 gap warnings | 12 cells × 224 states = 2,688, 0 fails, 0 gap warnings |
| click | 12 graded checks, 3 Predict-now, 59 assertions | |
| layout | 4,198 boxes, overlap 0, no baseline, clipped 0; 30 option lists (12 row, 18 stacked) | the same |
| xcheck | 117 of 117 | |
| contact, zoomsheet | written | written |

- Matrix cells (`matrix-light.txt`, `matrix-dark.txt`): 1024 × 768 (tablet), 1366 × 768 and 1536 × 864 (laptop), 1920 × 1080 (projector), each at ×1, ×1.25 and ×1.5.
- **Small screen, waived by the teacher's rule: none.** No tablet cell has a finding in either theme.
- Sheets (JPEG, 800 KB or less): `artifacts/02/sheets/` (contact and zoom sheets, light and dark, final run).

**5. Slide 19, row 3's answer (optional): tried, taken back.** I set the answer at its sentence break ("… = 263.4 g." / "300 g − 263.4 g = 36.6 g."). The zoom (with the matrix, both themes), the text scan and the nowrap scan stayed clean. Then the first final run's walk failed in both themes, frames 19.11 to 19.14: "#s19-yd … leaves its container #s19-col 3px" (`item5-walk-light-fail.log`). The two answer lines are taller than the frame's two lines. I stopped that run, took the break back (the answer is one line, as accepted) and ran the final suite again (the 23 of 23 above). `zoom-matrix-run.log` is the zoom-only run made while the break was in.

**6. Rebuild check.**
- Frame text against the accepted deck 7bb4fdbb, all 190 frames (`frametext-diff.txt`): the words are equal. Only s12f6 differs as extracted, and only in whitespace: the breakable space between two eqline spans takes the place of the no-break spaces around "=".
- `build.py <U> <L> --out` for every registered deck (`build-all.txt`): 27 decks, 0 mismatches. The 24 reference md5s of `workshop/status.md`, 8.2 `7e523e22…` and 8.3 `27d7f5a5…` hold; 8.4 builds to `87f9c922…`, the repo file.

**7. README** (`tools/slides-kit/README.md`; `artifacts/02/readme.diff`: 7 lines added, 1 changed, no reflow):
```
+The Unit 8 deck `unit8/slides-8-4.html` (Lesson 8.4, How fast a solid dissolves; its lesson text is `unit8/lesson-8-4.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-4.md` is its handoff.
-… as do 7.4, 8.1, 8.2 and 8.3, and so do 7.5 and 7.6 …
+… as do 7.4, 8.1, 8.2, 8.3 and 8.4, and so do 7.5 and 7.6 …
+| `docs/handoff-8-4.md` | the 8.4 handoff (deck facts, timers, the seven animations and what each of their 41 stages shows, the color code additions (`--area`, `--cut`, the trace tints, the towel and tea tints) with contrast in both themes, the rate model and its tEnds, the bench and its geometry assertions, the blueprint lines, the layout lessons, the note for the kit's owner) |
+python3 build.py 8 4                                   # 8.4 -> unit8/slides-8-4.html
+Lesson 8.4 (built, `unit8/slides-8-4.html`): `01-head-84`, `02-runtime`, `02b-shared`, `sims-84`, `slides-84`, and the CSS marker `css-84` (it has a `css.css`).
+XCHECK='[{"lesson": "8.4", "blueprint": "../../unit8/blueprint.html", "section": "l84", "next": "l85", "form": "unit6",
+  "teks_rows": {"C.11(C)": ["8.4.1", "8.4.2", "8.4.3", "8.4.4"]}, "objectives": ["8.4.1", "8.4.2", "8.4.3", "8.4.4"]}]' \
+  node audits/xcheck.js --dry          # the same for 8.4 (its C.11(C) rate of dissolution row)
```
The new dry-run example runs from `tools/slides-kit` and finds every item.

**8. Handoff** (`tools/slides-kit/docs/handoff-8-4.md`):
- the state line: final md5 and size, the gate, the step 02 changes, 23 of 23;
- the contrast tables for both themes (step 3's measurements), with the two light fixes and the O symbol;
- a new section, "The rate model and its tEnds";
- "Blueprint lines this lesson added" (the six edits, the dry runs);
- "What 8.5 and 8.6 copy": the `sim84` contract, the `trace` painter (solid for stirred, dashed for not stirred, thin 3 px `--warm` reference lines), the cube drawing, the `chem.js` guard, and what they replace;
- the two older ice phrases (the `tea` stage list, "Bench and checks") corrected to the floating rule, and lesson 14 reworded to match;
- layout lessons 16 (eqline on a card, gap B), 17 (a tint measured on its chip; a stroke with no edge) and 18 (slide 19's taller answer, taken back);
- bench and chem counts brought up to date;
- **"For the kit's owner"**: the gap (two equal text boxes count as containing each other, so slide 3's frame 3.2, two captions in one `.stack` box of 1690 × 155 px, gave 0 overlaps), the guard (8.4's `chem.js` protects this deck only), the suggested fix (nested only when strictly inside and a DOM descendant; at most one visible line per `.stack`). No audit is changed in this workshop.

**9. Registry:** no change.

## Fixes at laptop or projector size (all in `parts/lessons/8-4/`)
| slide | what | why |
|---|---|---|
| 12 (frame 6, the Units card) | `gen_slides.py`: "1 cm² = 10 mm × 10 mm = 100 mm²" goes through `eqline`: three no-wrap pieces with a breakable space after each "=". On the slide it is still one line. | zoom gap B, main pass 1920 × 1080: `nb_text` had made it one no-break run, and its "." ran 20 px out of the zoomed unit |
| 11, 12, 13 (the `--area` chips) and 17, 18 (the `--temp` "20 °C" chips) | `sims.html`: `chipBg`. A chip's ground stays mix(edge, `--card`, .9), lightened toward `--card` only as far as every word on it needs for 4.5 : 1. Light area and temp chips now paint #fafafa (sampled). Dark keeps .9. The trace chips (`--warm` and `--ink` words, 5.40) keep .9 in both themes. (`contrast.txt` also lists a `--temp` row under `trace`, but no trace chip has a °C word.) | light contrast 4.14 and 4.39 |
| 2 (the sun's rays) | `sims.html`: the rays are `--oil` mixed toward `--ink` from .25 until 3 : 1 on the panel (light .40, dark stays .25) | light contrast 2.39 |

No animation timing changed; every play stays at 1,000 ms or less (chem and the bench assert it).

## Verification
- Final suite 23 of 23 (above). Chem 385 of 385. Layout overlap 0 in both themes, no baseline.
- Bench: `scratch-check.js` **PASS 708** on the bench built from the final parts (`bench-scratch-check.txt`).
- `textscan.js` on the final deck: 0 flags (19 equation states, one more than before, the Units card; 27 three-option lists; 127 multi-line blocks). `nowrap.js` on slides 12 and 19: 132 states, 0 flags. Logs: `textscan.txt`, `nowrap-12-19.txt`.
- Full-size shots, light and dark, of 12.6 unzoomed and zoomed: one line on the slide; zoomed, it breaks after "=", with "100 mm²." inside the card. Also 2.1, 11.4, 12.5 and 17.4 in light (the chips and rays).

## Repo state
- `unit8/slides-8-4.html`: md5 **87f9c922c64fdba694476e9df2d37bc7**, 319,108 bytes, 2,770 lines. Before this step: 7bb4fdbb…, 318,172 bytes.
- The other 26 decks are byte-identical (`build-all.txt`).
- Changed in step 02:
  - `parts/lessons/8-4/gen_slides.py`, `sims.html`, `slides.html` (generated);
  - `unit8/slides-8-4.html`;
  - `unit8/blueprint.html` (edits a to f);
  - `tools/slides-kit/README.md` (item 7);
  - `docs/handoff-8-4.md`;
  - this report and `workshop/artifacts/02/`.
- Untouched: `parts/shared`, the audits, `build.py`, `suite.py`, `registry.json`, other lessons' parts, the unit and lesson pages, `unit.json`. `scratch.html` was regenerated by `build.py --scratch` and is byte-identical.
- After the final commit the tree is clean.

## Deviations
1. **Item 5 not kept.** It was tried and taken back, because the walk failed (above).
2. **Three fixes outside the dark theme.** Step 3's contrast measurement found failures in the light theme (chips, rays), and step 3's dark run found a gap B line that both themes share (slide 12). They were fixed in 8.4's parts, as the screen rule asks for findings at laptop and projector size. The words are unchanged.
3. **Contrast measured as painted.** `contrast.txt` measures colors as the painter computes them, on the panel the animations draw on. The table of step 01 measured tokens on `--slide` and `--card` only, which is why it missed the chip grounds. Its token rows are unchanged.
4. **An extra checkpoint.** A third commit, after the zoom-only matrix run, was added to the two the brief asks for.

## Open questions
1. **The symbol O.** `#ffffff` on the Unit 8 oxygen `#e3332a` is 4.40 : 1 in both themes. That is large bold text (36 px, 700), which meets WCAG 2's 3 : 1, but it is under the brief's 4.5. Neither white nor `#10201c` reaches 4.5 on that red. Since `EL` is the unit's element code (8.1 to 8.3 use the same color), I did not change it. Should the unit darken O slightly (for example #d92f26 gives 4.79), in a later step that covers every Unit 8 deck?
2. **The iced tea's cubes in dark.** They read as dark squares with light edges. They pass contrast. Should a later deck use a light fill for ice in both themes?
3. **The layout audit's blind spot** ("For the kit's owner"). The guard stays deck-local until the kit's owner acts on it.
