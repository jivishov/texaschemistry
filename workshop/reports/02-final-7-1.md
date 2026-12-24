# Report 02: Deck 7.1, final step (F5, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Lesson: 7.1 · Commit: none (uncommitted working tree on `f258346`; the orchestrator makes every git change)

## Done

Scratch work is in `/tmp/claude-0/s/939345026845/scratchpad/impl02`, with its progress note in `progress.md`. No registry, shared part, audit or `xcheck.js` change was needed or made.

### 1. F5: two icons to the new hit mark (`gen_slides.py` only)

Both SVG arcs now draw the canvas mark of round 01a: a nearly flat 6 px `--an` arc with round caps, beside an `--ink` wall line. Only the two path strings changed, plus a two-line comment above `SW`. `css.css` is unchanged. Rendered sizes are measured on the final deck (`contrast.txt`; the slide is 1600 × 900 slide px, drawn at 1.2 on a 1920 × 1080 screen).

| | Before (deck 591199d5) | After |
|---|---|---|
| Slide 5, "pressure (P)" swatch (viewBox 40 × 46, 1.00 slide px a unit) | wall `M8 4v38`, 4 px; arc `M16 10a15 15 0 0 1 0 26`: 4 px, radius 15, chord 26, sagitta 7.5 (a deep ")") | wall `M12 4v38`, 4 px `--ink`; arc `M22.3 7A59.3 59.3 0 0 1 22.3 39`: **6 px** `--an`, round caps, radius 59.3, chord 32, sagitta 2.2; caps 5.3 px clear of the wall line |
| Slide 7, `ic-p3` "Pressure from wall collisions" (viewBox 120 × 100, drawn 150 px wide: 1.25 slide px a unit) | arc `M98 34a18 18 0 0 1 0 32`: 5 units (6.25 px), radius 18, chord 32, sagitta 9.75 units | arc `M98 34A65 65 0 0 1 98 66`: **4.8 units = 6.00 slide px** (7.20 screen px), `--an`, round caps, radius 65, chord 32 units (40 px), sagitta 2.0 units (2.5 px); caps 3.1 units (3.9 px) clear of the wall line. The wall line (5 units) and the motion line are unchanged |

The shape matches the canvas mark: sagitta over chord is 0.0625 on the canvas (4 over 64) and 0.069 and 0.063 on the two icons.

`artifacts/02/f5.jpg` (102 KB) has one crop of each: the slide 5 legend and slide 7's card 3, before (light, deck 591199d5), after in light, and after in dark. The built deck differs from the 01a deck in exactly these two lines (2106, the `ic-p3` symbol; 2217, the slide 5 legend).

### 2. The blueprint, numbers only (`unit7/blueprint.html`)

Six edits on six lines, placed by exact substring and content. The reference diff's line numbers (`xcheck-ref/blueprint-edits.diff`, 327 and on) do not match the file; the targets are lines 166 to 168, 185, 362 and 380:
- a: in section `l71` only (line 185), "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." The same old line in `l72` to `l76` is unchanged.
- b, c, d: the Slides cells of rows 7.1.1, 7.1.2 and 7.1.3: "6 to 9", "10 to 12, 15, 16", "17, 18". The objective wording is unchanged.
- e: the matrix row "C.10(A) the postulates": "Deck 7.1, slides 6 to 12, 15 to 18".
- f: the unit-wide sentence: "The three predictions from slide 3 (slide 4 in deck 7.1) are revisited on slide 19 (slide 24 in deck 7.1), and".

The result's md5 is **024ce29fd953185760b4ff3c53417253**, the reference. `git diff --numstat` reads 6 6; the file has LF line endings and 0 CR.

### 3. xcheck

- `suite.py 7 1 --only walk,xcheck --theme light`: walk PASS (179 states), **xcheck 127 of 127** (`artifacts/02/xcheck-light.txt`, `artifacts/02/logs/xcheck-walkxcheck-run.log`).
- The dry run of every registered deck (as `suite.py` builds `XCHECK`, one call per deck): `artifacts/02/xcheck-dry-all.txt`, 105 lines.
  - Lines 1 to 97 (4.1 to 6.6) are byte-identical to `artifacts/01/xcheck/xcheck-dry-before.txt` (`cmp`: no difference).
  - The `l71` block reads the new numbers: deck 26, checkpoints 20 to 23, predictions 24, exit 24, rating 25; 7.1.1 "6 to 9", 7.1.2 "10 to 12, 15, 16", 7.1.3 "17, 18"; C.10(A) "6 to 12, 15 to 18", equal to the union of the three objectives; "every item found", exit 0.

### 4. The dark theme

**The dark suite first** (`suite.py 7 1 --theme dark`, matrix off; `artifacts/02/suite-dark.txt`): 16 of 17 audits pass. The one fail is xcheck, which stops because a dark-only run writes no `walk-light.json` for it to read (`ENOENT …/walk-light.json`): `suite.py` hands xcheck `<out>/walk-light.json` whatever the theme, so a dark-only run into a fresh folder cannot run it. The final both-theme run passes xcheck 127 of 127. Nothing failed on the deck, so **no lesson part changed for the dark theme**, and `sims.html` is unchanged in step 02.
- walk dark 179 states; back 179 forward and back; fonts; keys 48; readability; print; render3d; extras; chem 219; timing 46.5 + 46.5; supgap 24; click 55 assertions;
- zoom dark 610 zoomed states over 179 frames;
- layout dark: 179 frames, 28 option lists, clipped 0, overlap 0 intersections on 0 frames, no baseline (3,483 boxes);
- contact and zoom sheets dark.

**`chem.js` alone in the dark theme** (`DECK=… OUT=… node parts/lessons/7-1/chem.js dark`): **PASS 219 checks**, the same count as the suite's light run. Its motion line matches the final light run's except two opening sizes: the largest opening is 0.37 px against light's 0.38, and s06 `fill/play` opens at 0.2 px against 0.4. Its other motion numbers:
- changes: s10 t150 → t300 11.61/6.35 px a paint (1.83); s17 room → squeeze 1.57, squeeze → cold 0.90, cold → stick 1.36;
- resumes: 0.92, 1.02, 0.77, 1.01.

**By eye on the dark sheets** (the dark suite's contact and zoom sheets and its full-size frame shots; nothing needed a change):
- **hockey (slide 2):** the `--metal` pucks with their light `--ink` edge and inner ring stand out on the dark `--card2` table; the 8 px rails are clear.
- **room (slides 3 and 16):** the sketch (the floor, the furniture, the bottle, the student), "vanilla extract", "an air molecule", the N₂ disc with its outline, the "500 m/s" chip (`--e` lilac), the "8 m" line, "a few minutes later", "heater", the `--muted` currents and "air currents", the three ethanol discs with inner rings, and the caption.
- **gasBox (slides 6, 10, 11, 13):**
  - the box's light `--ink` outline on the dark `--card`, and the divider on `fill/still`;
  - N₂ `#3050f8` and He `#e8912d`, each with a light outline;
  - the 6 px `--an` hit marks (light blue arcs outside the wall, fading) and the legend swatch with "each mark: one hit on a wall";
  - the `--temp` thermometer and "150 K" / "300 K", and slide 13's thermometer lying down with "298 K";
  - the `--e` bars and the "× 2" chip;
  - slide 11 with no thermometer beside helium.
- **syringes (slide 8):** the barrels, the dark `--water`, the plungers, "same push", the arrows, and the close-ups (air far apart, water touching).
- **spacing (slide 9):** the square, the dot, "0.364 nm" and "3.44 nm", the ruler of nine `--muted` circles, "about 9 diameters", and the canvas caption.
- **speedChart (slide 12):** the bars in the species colors with edges, the axis labels, "share of molecules", "speed (m/s)", and the dashed `--e` rms lines with "515 m/s" and "1,363 m/s".
- **path (slide 15):** the `--e` ring over the ringed molecule's edge, its trail, and "collisions: N".
- **diffuse (slide 16):** the ethanol discs (`#2e9e5b`, inner ring), the dashed midline, "right half", and "scent in the right half: 0 of 6".
- **realGas (slide 17):** the moving wall (piston `--card2` with an `--ink` edge); the chips "300 K" / "80 K" (`--temp`), "attractions: off/on" and "touching a neighbor: n of 12" (`--e`); and, on `stick`, the dashed `--muted` attraction lines. They are short, because they join near-touching discs, the same as in light.
- **rootChart (slide 19):** the `--ink` √(6Dt) curve, the two ring points, "10.0 min", "21.5 cm", "60 min", "52.8 cm", and the axes. There is no curve on `youdo`.
- **The picked-option style** (`artifacts/02/picked.jpg`, both themes):
  - Slide 6's check: A picked shows the `--bad` tint, ✗ and its feedback; then C picked shows the `--ok` tint, ✓ and "Right. …", with A's wrong mark cleared (the shared runtime).
  - Slide 4: the Predict-now pick is solid `--accent` with `--slide` text, and the other options are dimmed to 0.4.

**Contrast** (`artifacts/02/contrast.txt`, measured on the final deck in both themes):
- It covers every row of `artifacts/01/deck/contrast.txt`, plus the 6 px marks, the F5 icons (each stroke at its rendered size, on its own rendered background), the picked options and feedback lines, and a DOM sweep of every frame's text.
- No text is under 4.5 : 1 and no stroke under 3 : 1. The lowest values, light / dark:
  - Text:
    - the temperature chip `--temp` on `--card2`: 4.60 / 7.87;
    - the DOM sweep (1,410 text items per theme): lowest 5.07 / 6.96, none under 4.5;
    - feedback lines: wrong 6.11 / 7.17, right 6.17 / 8.60;
    - picked options: wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now 8.04 / 8.91.
  - Strokes:
    - the 6 px marks on the panel: 6.73 / 7.99;
    - slide 5's swatch arc: 6.66 / 8.49; its wall line: 13.65 / 15.28;
    - slide 7's icon arc: 6.79 / 7.48; its wall line: 13.92 / 13.46;
    - the thermometer `--temp` on `--card`: 5.07 / 7.43;
    - every outline: 9.33 or more.
- Reported, not changed:
  - **The species fills:** N₂ 5.74 / 2.88, He 2.44 / 6.76, ethanol 3.38 / 4.89 on the panel. `--metal` 4.56 / 7.62. The outline against its own fill: on N₂ 2.40 / 4.99, on He 5.65 / 2.13, on ethanol 4.08 / 2.94, on `--metal` 2.78 / 1.87.
  - **The marks against the wall line:** 2.05 / 1.80. They sit 3.5 px clear of it, on the panel.
  - **The options dimmed to 0.4** (the shared answer-frame and Predict-now rule): lowest 1.85 / 2.44.

### 5. The final suite

`suite.py 7 1 --theme both --matrix --out <scratch>/final`, run in the background with a 7,200,000 ms timeout. The run completed; it was not cut off. See Verification.

### 6. Rebuild check

- **Frame texts against the 01a deck** (591199d5, a copy taken from `git show HEAD:unit7/slides-7-1.html`): **no difference**.
  - The walk JSON has no frame text, so I walked both decks frame by frame in the same order with a scratch script (`textwalk.js`: light theme, reduced motion, 1920 × 1080).
  - Per frame it records the visible DOM text of the current slide (each element's own text, opacity over 0), the footer cue, the frame's note and label, and every string the canvases draw with `fillText`.
  - Over 179 frames (1,454 DOM text items, 489 canvas strings, 179 cues, plus notes and labels), 0 frames differ.
  - The walk audit's own records (cue, stages, shown ids, classes, overflow, errors) of the 01a light walk and step 02's light walk are identical on all 179 frames.
  - The built deck's byte diff is the two SVG lines of item 1.
- **The bench:** `sims.html` did not change in step 02, so the bench was not rerun; round 01a's `scratch-check.js` result stands, PASS 501. I also ran every `pbox` chain offline in Node for 60 to 240 s of screen time each: the stuck guard was never met and every gap stayed positive (`artifacts/02/engine-stuck.txt`).
- **`build.py --all`:** see Repo state.

### 7. README (`tools/slides-kit/README.md`): additions only

The changes are 8 insertions in the 7 places listed. A character-level diff against the original shows only inserts, with no character removed. `git diff` counts 10 lines added and 4 lines removed: the 4 are lines that only had text appended to them. No other line was touched or reflowed.
1. **The opening deck list:** "…`unit6/slides-6-6.html`, and Unit 7's `unit7/slides-7-1.html`)".
2. **The handoff sentence:** "`docs/handoff-7-1.md` has the same for 7.1, with the Unit 7 particle engine `pbox`."
3. **The docs table row**, after 6.6's: "| `docs/handoff-7-1.md` | the 7.1 handoff (deck facts, timers, animations and stages, the `pbox` engine and the `kt` module, the Unit 7 color code, sizes and slowdowns, the bench and its clock, limitations, blueprint form) |".
4. **The `gen_scratch.py` row:** "…6.5 and 6.6 have one, and so does 7.1; …".
5. **The build command:** "python3 build.py 7 1                                   # 7.1 -> unit7/slides-7-1.html".
6. **The Build markers paragraph:** "Lesson 7.1 (built, `unit7/slides-7-1.html`): `01-head-71`, `02-runtime`, `02b-shared`, `sims-71`, `slides-71`, and the CSS marker `css-71` (it has a `css.css`)." These are the registry entry's `markers` and `css`.
7. **The audits row:** "Unit 7 decks use the `unit6` form."
8. **The xcheck section,** after 6.6's example: the 7.1 dry-run example, with `"lesson": "7.1"`, `"blueprint": "../../unit7/blueprint.html"`, `"section": "l71"`, `"next": "l72"`, `"form": "unit6"`, `"teks_rows": {"C.10(A)": ["7.1.1", "7.1.2", "7.1.3"]}` and `"objectives": ["7.1.1", "7.1.2", "7.1.3"]`. I ran it as written; it prints the new `l71` numbers, "every item found".

### 8. The handoff (`tools/slides-kit/docs/handoff-7-1.md`, new, 371 lines)

It follows `handoff-6-6.md`'s structure and is longer for the engine. Its sections:
- **Deck facts:** slides, frames, checks and letters, Predict now, periods and minutes, the commands and markers, and the rejected deck with its README lines.
- **Timers:** read from the deck.
- **The animation table:** 10 animations, 45 stages, 14 hosts, and the 19 live stages.
- **The `pbox` contract:**
  - where it lives: `parts/lessons/7-1/sims.html`, copied and never imported; a move to `parts/shared` needs the managing session's word, since shared parts are frozen while the parallel workshops run;
  - the model and its units, and the event-driven step in sub-steps of H = 1/120 s;
  - contacts, the moving wall and `env`;
  - seeds and the bit-portable arithmetic;
  - chains, rest twins, the 0.8 s ramp, the 0.25 s gap rule, hidden hosts and `engine().box`;
  - √(T₂ ÷ T₁) heating, the Berendsen thermostat and every τ;
  - the hit record and the `MARK` geometry;
  - the touching count and its one-second chip;
  - the reduced-motion snapshots;
  - `meta()` and `__T71REC`;
  - the size rules and the 60 px size math;
  - the slowdown rule and report 01's table with the seeds;
  - what to copy and what is 7.1's.
- **`kt` and `facts.js`:** the `U2.gas` table, and 65 nm against 69 nm.
- **The Unit 7 color code:** the token table in both themes, the slide 5 legend, and item 4's ratios.
- **Motion, the bench and its clock.**
- **Readability, checks and answers:** call 18, the 35-word gate and the prose cuts.
- **Known limitations,** including the two that step 02 adds: the dark-only xcheck run, and slide 17's wall on an early press.
- **For the next work:** the "Next" line, the 3 × 10²³ hits and the hit record, OBS 4 and 5, and the unit-wide sentence.
- **The blueprint form.**

### Artifacts (`workshop/artifacts/02/`)

All under `workshop/artifacts/02/`. There are no PNGs, and `xcheck-ref/` is untouched (tracked, no diff).
- `f5.jpg` (item 1).
- `xcheck-light.txt`, `logs/xcheck-walkxcheck-run.log` and `xcheck-dry-all.txt` (item 3).
- `suite-dark.txt`, `picked.jpg` and `contrast.txt` (item 4).
- `suite-final.txt`, the final suite's log, complete to its "23 of 23 pass" and "exit 0" lines (item 5), with:
  - `zoom-matrix.txt`, the matrix per theme;
  - `logs/final/` (23 audit logs);
  - `json/` (19 audit JSONs);
  - `runsheet.pdf`;
  - `sheets/`: the final run's light and dark contact sheets (`contact-{light,dark}-1-1`, `1-2`, `2-1`, `2-2`) and zoom sheets (`zoomsheet-{light,dark}-1-1`, `1-2`, `2`), 14 JPEGs of 102 to 677 KB, each cut only at blank rows.
- `engine-stuck.txt` (item 6).
- `build-all.txt`, the `build.py --all` output (Repo state).

## Verification

**Final suite**:
- Command: `python3 -u suite.py 7 1 --theme both --matrix --out <scratch>/impl02/final`, on deck md5 5cce4e8e802a15ef79aaeb615c79b0d4 (the same md5 before and after the run).
- Result: **23 of 23 pass, 0 fail, 2,599.8 s, exit 0**, and the log is complete (`artifacts/02/suite-final.txt`).
- The 17 audits:
  - walk, back, zoom, layout, contact and zoomsheet run once per theme;
  - fonts runs once (light here; dark in the dark run, also PASS);
  - the rest are theme-independent and run once.

| Audit | Light | Dark |
|---|---|---|
| walk | PASS, 179 states, max empty 32% (s15f4) | PASS, 179 states, max empty 32% (s15f4) |
| back | PASS, 179 forward, 179 back | PASS, 179 forward, 179 back |
| fonts | PASS | PASS (dark run, `suite-dark.txt`) |
| zoom | PASS, 610 zoomed states over 179 frames (re-flow 437, transform 173), min fill 63%, Back tests 19 | PASS, the same 610 (437 + 173), min fill 63%, Back tests 19 |
| zoom matrix | **12 combinations (1024 × 768, 1366 × 768, 1536 × 864, 1920 × 1080, each at × 1, 1.25, 1.5), 242 states each: 2,904 measured, 0 fails** | **12 combinations, 242 states each: 2,904 measured, 0 fails** |
| layout | PASS, 179 frames, 28 option lists (21 stacked, 7 in a row), clipped 0, **overlap 0 intersections on 0 frames, no baseline**, 3,483 boxes (2,260 DOM, 335 canvas labels, 888 canvas shapes), 14 of 14 canvas animations instrumented, 27 live frames at two moments | PASS, the same counts, **overlap 0, no baseline** |
| contact | PASS, 96 + 83 shots | PASS, 96 + 83 shots |
| zoomsheet | PASS, 102 + 7 shots | PASS, 102 + 7 shots |

| Audit (once) | Verdict |
|---|---|
| keys | PASS, 48 checks |
| readability | PASS |
| print | PASS, 26 slides, 179 frame lines, 19 PDF pages |
| render3d | PASS (light and dark renders) |
| extras | PASS |
| chem | PASS, **219 checks** (suite, light); run alone in dark: **PASS, 219 checks** |
| timing | PASS, period 1 46.5 min, period 2 46.5 min |
| supgap | PASS, 24 pairs |
| click | PASS, 11 graded checks, 3 Predict-now questions, 55 assertions |
| xcheck | PASS, **127 of 127** |

**Other checks**
- **Builds:**
  - `build.py 7 1`: `unit7/slides-7-1.html`, 338,936 bytes, 2,921 lines, md5 **5cce4e8e802a15ef79aaeb615c79b0d4**.
  - `build.py --all`: the same 7.1, and all 13 reference md5s unchanged (`artifacts/02/build-all.txt`); `git status` shows no other deck changed.
- **The blueprint:** md5 024ce29fd953185760b4ff3c53417253 (the reference).
- **The xcheck dry run:** lines 1 to 97 (4.1 to 6.6) are byte-identical to `artifacts/01/xcheck/xcheck-dry-before.txt`.
- **Frame texts against the 01a deck:** 0 differences in 179 frames. The bench was not rerun because `sims.html` is unchanged; 01a's 501 stands.
- **Contrast** (`contrast.txt`):
  - text: 0 items under 4.5 : 1 in either theme;
  - strokes and shapes: every one at 3 : 1 or more, or outlined;
  - species fills: reported, unchanged.

## Repo state

Branch `claude/workshop-unit7-7-1`, HEAD `f258346 Workshop 7.1 step 02: brief 02 and the xcheck reference run (gate 1 accepted)`. I made no git state change.

`git status --short`:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/7-1/gen_slides.py
 M tools/slides-kit/parts/lessons/7-1/slides.html
 M unit7/blueprint.html
 M unit7/slides-7-1.html
?? tools/slides-kit/docs/handoff-7-1.md
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/engine-stuck.txt
?? workshop/artifacts/02/f5.jpg
?? workshop/artifacts/02/json/
?? workshop/artifacts/02/logs/
?? workshop/artifacts/02/picked.jpg
?? workshop/artifacts/02/runsheet.pdf
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-dark.txt
?? workshop/artifacts/02/suite-final.txt
?? workshop/artifacts/02/xcheck-dry-all.txt
?? workshop/artifacts/02/xcheck-light.txt
?? workshop/artifacts/02/zoom-matrix.txt
?? workshop/reports/02-final-7-1.md
```

What changed:
- `unit7/slides-7-1.html`: rebuilt by `build.py 7 1`; two lines differ from 01a.
- `slides.html`: regenerated by the build from `gen_slides.py`.
- `gen_slides.py`: F5.
- `unit7/blueprint.html`: the six edits.
- `README.md`: additions only.
- `docs/handoff-7-1.md`: new.

Not changed: `registry.json`, every shared part, every audit, `xcheck.js`, `build.py`, `suite.py`, `sims.html`, `css.css`, `chem.js`, `scratch-check.js`, every other deck, `unit7/index.html` and `unit7/old-slides/`. I never opened `unit7/old-slides/slides-7-1.html` or `unit7/slides-7-2.html` to `7-6.html`.

| Deck | md5 (reference = `build.py --all`) |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 6.4 | 6304c51deec914c3d57f4e020f518264 |
| 6.5 | c447f0ac53818b335719ec7ec65df645 |
| 6.6 | 0b10674de0ee21a70fd5026821398223 |
| **7.1** | **5cce4e8e802a15ef79aaeb615c79b0d4** (was 591199d5dbaa67ec418ba51f43b4cef6 at 01a; the change is item 1's two lines) |

## Deviations

1. **The F5 icon's stroke is 4.8 units, not 6.** The icon's viewBox is drawn at 1.25 slide px a unit, so 4.8 units render at exactly 6 px (the brief: "keep the stroke at 6 px in the rendered size"). The swatch's viewBox is 1 : 1, so its stroke is 6 units.
2. **The F5 arcs are shorter than the canvas mark** (a 32 px chord on the swatch and 40 px on the icon, against the canvas mark's 64 px and the canvas legend swatch's 48 px). The 46 px legend row and the icon box leave no more room. The proportions match (sagitta over chord about 0.065).
3. **The frame-text diff** comes from my own walk of both decks plus the walk audit's records, because the kit's walk JSON holds no frame text (item 6).
4. **The blueprint edits were placed by content,** because the reference diff's line numbers do not match the file. The result's md5 is the reference's.

## Open questions

1. **The `package` line "Teacher deck of 21 slides."** (`unit7/blueprint.html` line 109) still reads 21 for every Unit 7 lesson; 7.1 now has 26.
   - It was not one of brief 02's six edits, so I left it.
   - xcheck does not read it.
   - Unit 6's blueprint gives it the list form "Teacher deck of 21 slides (26 in Lesson 6.1, … 26 in Lesson 6.6)."
   - Should a later step (or 7.2's) add "(26 in Lesson 7.1)"?
2. **Slide 17's `stick` keeps the wall where `cold` left it.** A press within `cold`'s 2.0 s leaves the piston partway out on `stick`; the walk's sheets, pressed at 1.1 s, show it.
   - It is not a jump: chem's cold → stick ratio is 1.36.
   - The cold frame's notes ask for no pause.
   - The deck is accepted as it is, so I changed nothing. A one-line note ("Wait two seconds for the wall.") or carrying the wall's move into `stick` would remove it. Wanted?
3. **The options dimmed to 0.4** (the shared answer-frame and Predict-now rule) read 1.85 : 1 light and 2.44 : 1 dark at their lowest (slide 8's side-column option). This is a shared style, as in 6.6 (2.41 / 3.30), and it is reported only.
