# Report 02: Final step for deck 6.1 (blueprint numbers, xcheck, dark theme, final suite, README, handoff)

Step: 02 · Lesson: 6.1 · Commit: none of mine (in-session run, no git state changes by the implementer; working tree on `claude/intelligent-hypatia-vu8agw`. While the final suite ran, a commit `d218f4d` "[implementer] 02: work-in-progress snapshot …" appeared on the branch; I did not make it, see Repo state)

Summary:
- Items 1 to 8 are done. Item 5 was not needed: no dark-theme or matrix audit failed, so no lesson part changed, and the deck stays at md5 `ee49970fe1a6bdb39a3589aaa9f53b6e`.
- xcheck passes 84 of 84.
- The final suite, both themes with the zoom matrix: `== 6.1: 23 of 23 pass, 0 fail, 2870.0 s`.
- Zoom matrix: light 12 of 12 combinations pass (3048 zoomed states, 0 fails); dark 12 of 12 pass (3048 states, 0 fails).
- Layout overlap is 0 in both themes, with no baseline and with the motion-on moments.
- Contrast: every text pair reads 4.5:1 or more and every sphere symbol 3:1 or more, in both themes. One shape is under the shape rule: CPK carbon on the dark panel, as in 5.5. No audit fails on it (open question 1).
- `build.py --all`: the seven reference decks keep their md5s, and 6.1 rebuilds to `ee49970f…`.

## Done
1. **Blueprint, numbers only: done.** `unit6/blueprint.html`, exactly eight lines. The file keeps its LF line endings (no CR before or after).
   - Line 109, section `package`: "Teacher deck of 21 slides (26 in Lesson 6.1, 22 in Lesson 6.3)."
   - Lines 166 to 169, section `l61`, the objectives' Slides cells:
     - 6.1.1 "6 to 8";
     - 6.1.2 "9 to 11";
     - 6.1.3 "12, 15, 16";
     - 6.1.4 "17, 18".

     The objective wording stays.
   - Line 186, section `l61`, card "Slides and missions", first item: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." The other lessons' cards keep the old line.
   - Line 363, section `matrix`, C.9(A) "interpret, write and balance": "Deck 6.1, slides 6 to 12, 15 to 18". The other cells stay.
   - Line 380, section `assess`: "The three predictions from slide 3 (slide 4 in deck 6.1) are revisited on slide 19 (slide 24 in deck 6.1, slide 20 in deck 6.3)". The rest of the sentence stays.
   - `git diff --numstat unit6/blueprint.html` (against `7f0a376`, the brief's commit) gives `8	8`. The diff is saved as `artifacts/02/blueprint-diff.txt`.
   - md5 `d811fe56328dbed29b2b789fd99a10c6`, 62978 bytes. Before: `4caa8cd784b140237adc32f5784e2160`, 62902 bytes.
2. **xcheck: done, 84 of 84.**
   - xcheck reads the light walk's `walk-light.json` from its out folder, so I ran `suite.py 6 1 --only walk,xcheck --out <scratch>/xc` (deviation 1):
     - `walk light: 188 states, max empty 25% (s13f8), PASS`;
     - `xcheck: 84 of 84 pass`, log `artifacts/02/logs/xcheck-item2.log`.
   - The final suite's xcheck also gives `xcheck: 84 of 84 pass`.
   - The 6.1 dry run is the README example of item 6, run from `tools/slides-kit`; its output is `artifacts/02/xcheck-dry-6-1.txt`. It parses:
     - the deck line: 26; checkpoints 20 to 23; predictions 24; exit 24; rating 25;
     - the four objective cells;
     - the matrix cell "6 to 12, 15 to 18".

     It exits 0.
3. **Dark theme: done, with nothing to fix.**
   - `suite.py 6 1 --theme dark --out <scratch>/dark` took 910.0 s, and every dark audit passed. Run summary: `artifacts/02/suite-dark-item3.txt`; logs: `artifacts/02/logs/item3-dark/`.
   - The run's one failure line is xcheck. It stops with `ENOENT … walk-light.json`, because a dark-only run has no light walk for xcheck to read. That is the suite's dependency, not a deck failure. xcheck passes 84 of 84 in item 2 and in the final run.
   - No audit failed, so no lesson part changed. `css-61`, `sims-61` and the lesson's audit files are as 01d left them.
   - **By eye.** I checked these on the dark contact and zoom sheets of that run, again on the final sheets, and on the 1600 × 900 frames. All are fine:
     - `--e` (#cc99ff) on the coefficients, the tally counts and the count chips: 7.60:1 on the panel, 5.48:1 on the chip fill.
     - The white H sphere with the renderer's grey stroke: its body is 15.16:1 on the dark panel. CPK carbon is dark grey on a dark panel, so its body is 2.24:1 and its stroke 1.17:1. It reads by its lit side (9.04:1) and its white symbol (7.67:1 as drawn). See open question 1.
     - The Na (#9b5ce0) and Mg (#86b81e) discs: bodies 3.97:1 and 7.06:1. Their symbols are 4.20:1 and 5.78:1 as drawn, fog included.
     - The ion charge badges in `--cat` and `--an`, with "+" and "−" in `--on-ion`: 7.97:1 and 8.81:1.
     - The hook's bricks on slide 2: the white brick with its `--ink` outline, the red brick (3.79:1), and the count chips in `--e`.
     - The three balances on slides 9 and 10:
       - the displays in `--warm` (8.82:1);
       - the pans, the open cup, the jar and the bag;
       - the bag's three arrows in `--ink`, inside the bag (14.08:1 on its fill);
       - the dashed "simulated readings" badge.
     - The safety status badges (`--muted`, dashed outline, icon): 8.75:1 on the slide.
     - The tally marks: "=" in `--ok` (9.19:1) and "≠" in `--bad` (7.66:1). Slide 12's struck subscript is in `--bad`, with its note.
     - The bench's coefficient boxes and step line on slides 15, 16 and 19.
     - The 3D models on slide 8 frame 4 and on slide 12 (models, oxygen, fixed).
     - Slide 5's legend (five entries, the fifth on its second line), the `ic-coef` icon, and the three `--accent` word-card icons.
     - The picked-option style:
       - slide 9's check with A (wrong) clicked, then B (right);
       - slide 4's Predict now with B picked.
   - **Contrast.** The ratios are in `artifacts/02/contrast.txt`, measured in Chromium on the final deck in both themes. The table is under Verification.
4. **Final suite: done.** `suite.py 6 1 --theme both --matrix --out <scratch>/final` gives `== 6.1: 23 of 23 pass, 0 fail, 2870.0 s`.
   - Every audit passes in both themes.
   - The zoom matrix has 0 fails in each theme.
   - Layout overlap is 0 in both themes, with the live moments.
   - `build.py --all` is byte-identical for all eight decks (Repo state).
5. **Rebuild: not needed.** Item 3 changed no lesson part.
   - `build.py 6 1 --out <scratch>` and `build.py --all` both give `ee49970fe1a6bdb39a3589aaa9f53b6e`, 329388 bytes.
   - I did not re-run the bench.
6. **README: done.** `tools/slides-kit/README.md`: 12 lines added and 4 changed; every other line kept.
   - The opening deck list ends "… `unit5/slides-5-5.html` and `unit6/slides-6-1.html`)".
   - The handoff sentence ends "… `docs/handoff-5-5.md` for 5.5 and `docs/handoff-6-1.md` for 6.1."
   - The `gen_scratch.py` row reads "(4.2, 5.1, 5.2, 5.3, 5.4, 5.5 and 6.1 have one; …)".
   - The new docs row: "| `docs/handoff-6-1.md` | the 6.1 handoff (deck facts, timers, animations and stages, the molecules and scenes, the balances, the motion rules, the Unit 6 color code, no moles in 6.1, limitations, blueprint form) |".
   - The new build example: `python3 build.py 6 1                                   # 6.1 -> unit6/slides-6-1.html`, aligned with the others.
   - The new markers line: "Lesson 6.1 (built, `unit6/slides-6-1.html`): `01-head-61`, `02-runtime`, `02b-shared`, `sims-61`, `slides-61`, and the CSS marker `css-61` (it has a `css.css`)."
   - No other README table or list names a 5.5 lesson file, so nothing else was added.
   - In the xcheck section:
     - the new bullet, worded after the header comment of `xcheck.js`: "- `"unit6"`: read exactly as `"unit5"`, except that the deck line reads "Checkpoint" (the Unit 6 blueprint's singular): "Deck: N slides. Checkpoint A to B, predictions revisited C, CER exit ticket D, self-rating E.""
     - the opening now reads "A dry run reads a Unit 5 or Unit 6 blueprint …";
     - the new 6.1 dry-run example has `"lesson": "6.1"`, `"blueprint": "../../unit6/blueprint.html"`, `"section": "l61"`, `"next": "l62"`, `"form": "unit6"`, `"teks_rows": {"C.9(A)": ["6.1.1", "6.1.2", "6.1.3", "6.1.4"]}` and the four objectives. Run as printed, it gives the output of item 2.
7. **Handoff: done.** `tools/slides-kit/docs/handoff-6-1.md` is new: 128 lines, 13494 bytes, in the order of `handoff-5-5.md`.
   - **Deck:**
     - 26 slides, 188 frames;
     - 11 checks on slides 6 to 12 and 15 to 18, and 3 Predict-now questions on slide 4;
     - periods: slides 1 to 13 (44.5 min) and 14 to 26 (45.0 min);
     - the build and suite commands, and the six markers;
     - the rejected deck in `unit6/old-slides/`, never read.
   - **Timers:** slides 3 (60 s), 13 and 14 (90 s), 19 (4 min), 21 to 23 (30, 60 and 90 s) and 24 (3 min).
   - **Animations:**
     - a table of the five with their stages: brickToys 2; rxnAtoms 6, 8, 11, 12; balanceCups 9, 10; balBench 15, 16, 19; wordsToEq 17, 18;
     - the answer-free check frames;
     - the live stages (slide 12's rocking models) and reduced motion;
     - the motion rules: eased segments of 1.0 s or more at 400 px/s or less, and curved paths moved as rigid groups. A press during a regroup lets the motion finish, rests 0.3 s, then goes on;
     - the durations: slide 6 2.85 s, vinegar 2.35 s, sodium 3.6 s, magnesium 4.0 s.
   - **Molecules and scenes:**
     - 0.968 px per pm and the full Cordero radii;
     - `MOLS`, `IONS`, `RX` and the atom maps;
     - the 85% disc and whole-symbol rule, with its one exception (the acetic acid H at vinegar start, 0.788 of its disc);
     - water: mirror-symmetric, models O on top, scene waters sideways;
     - the views and turns;
     - slide 8 frame 4's models;
     - the scene captions.
   - **Balances:**
     - open cup 27.20 → 26.68 g, sealed jar 171.20 g, bag 26.20 → 25.86 g;
     - "simulated readings";
     - the bag's arrows in `--ink`.
   - **Unit 6 color code** for 6.2 to 6.6, in light and dark:
     - the five legend entries;
     - `--accent` reserved for moles, and "moles (amount)" joining the legend in the first deck that teaches moles;
     - coefficients in `--e` bold, subscripts in `--ink`;
     - the tally;
     - masses in `--warm`;
     - sides labeled, not hued;
     - CPK atoms, with Na and Mg in 5.4's colors;
     - charge badges, status badges and the brick tokens;
     - the picked-option style of `css-61`.
   - **No moles in 6.1:**
     - the teacher's reason: the class meets Unit 6 before Unit 5;
     - what still teaches moles: the wording of objectives 6.1.1 and 6.1.3, the reading's molar-mass sums, and its bench's "Change a subscript";
     - decks 6.2 to 6.6 must not assume that 6.1 taught moles.
   - **Answer letters:** checks A 3, B 4, C 4; Predict now B, C, A.
   - **Known limitations:** the nine of reviews 01 to 01d, plus carbon on the dark panel (item 3):
     - slide 13 zooms by column;
     - the vinegar start floor;
     - walk shots mid-regroup;
     - the long regroups (about 4.2 s for a double tap on slide 6);
     - the legend's fifth entry on a second line;
     - slide 8 frame 4's two H₂, about 25 px apart;
     - slide 6's "Their bonds break apart.";
     - the C–O bond order, not drawn;
     - the Lomonosov wording.
   - **Blueprint form:** the `unit6` form and the eight places of item 1.
8. **Registry: unchanged.** `built` stays true. No test needed a change: `tools/slides-kit/registry.json` has no diff against `7f0a376`.

## Verification

### Final suite, both themes, matrix on
`suite.py 6 1 --theme both --matrix --out <scratch>/final`. The full output is `artifacts/02/suite-run.txt`, and every audit's log is in `artifacts/02/logs/final/`.

```
  PASS  walk light          235.1 s  walk light: 188 states, max empty 25% (s13f8), PASS
  PASS  walk dark           235.8 s  walk dark: 188 states, max empty 25% (s13f8), PASS
  PASS  back light           95.0 s  back: 188 forward, 188 back, PASS
  PASS  back dark            94.7 s  back: 188 forward, 188 back, PASS
  PASS  fonts light          54.6 s  fonts: PASS
  PASS  keys                 36.9 s  keys: PASS 48 checks
  PASS  readability           4.7 s  readability: PASS
  PASS  print                 2.5 s  print: PASS stage hidden=true, 26 slides, 188 frame lines, 15 PDF page(s)
  PASS  render3d              2.9 s  render3d: PASS
  PASS  extras                6.2 s  extras: PASS
  PASS  chem                 47.9 s  chem61 (deck): PASS 306 checks
  PASS  timing                1.7 s  timing: period 1 44.5 min, period 2 45 min, PASS
  PASS  supgap                5.0 s  supgap: 186 symbol+charge pairs checked, PASS
  PASS  zoom light          947.0 s  zoom light: 775 zoomed states over 188 frames (re-flow 402, transform 373), prompt 38, r800 1, animation 106, part 245, card 117, frames 2, check 29, wcard 13, legend 1, caprow 53, rule 28, table 1, column 21, line 1, bank 1, row 30, rail 30, li 50, handsup 3, scale 5; min fill 62%; Back tests 25; PASS
  PASS  zoom dark           961.6 s  zoom dark: 775 zoomed states over 188 frames (re-flow 402, transform 373), prompt 38, r800 1, animation 106, part 245, card 117, frames 2, check 29, wcard 13, legend 1, caprow 53, rule 28, table 1, column 21, line 1, bank 1, row 30, rail 30, li 50, handsup 3, scale 5; min fill 62%; Back tests 25; PASS
  PASS  click                35.7 s  click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS
  PASS  layout light         42.6 s  layout light: 188 frames, 28 visible option lists (stacked 22, row 6), max empty 25% (s13f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (4985 boxes (2410 DOM boxes, 1692 canvas labels, 883 canvas shapes), 0 covered canvas labels, 49 spheres scenes (live moments included), 12 of 12 canvas animations instrumented), live: 4 frames at two moments, PASS
  PASS  layout dark          42.2 s  layout dark: 188 frames, 28 visible option lists (stacked 22, row 6), max empty 25% (s13f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (4985 boxes (2410 DOM boxes, 1692 canvas labels, 883 canvas shapes), 0 covered canvas labels, 49 spheres scenes (live moments included), 12 of 12 canvas animations instrumented), live: 4 frames at two moments, PASS
  PASS  xcheck                1.5 s  xcheck: 84 of 84 pass
  PASS  contact light         4.4 s  contact sheets light: contact-light-1.png (98 shots, 3710 px tall), contact-light-2.png (90 shots, 3280 px tall)
  PASS  contact dark          4.5 s  contact sheets dark: contact-dark-1.png (98 shots, 3710 px tall), contact-dark-2.png (90 shots, 3280 px tall)
  PASS  zoomsheet light       3.7 s  zoom sheet light: zoomsheet-light-1.png (102 shots, 3710 px tall), zoomsheet-light-2.png (1 shots, 1000 px tall)
  PASS  zoomsheet dark        3.6 s  zoom sheet dark: zoomsheet-dark-1.png (102 shots, 3710 px tall), zoomsheet-dark-2.png (1 shots, 1000 px tall)
== 6.1: 23 of 23 pass, 0 fail, 2870.0 s
```

In a `--theme both` run, `suite.py` runs fonts once, in light (its header: "fonts runs once (light, or dark with --theme dark)"). Fonts dark passed in item 3's dark run: `PASS  fonts dark  54.1 s  fonts: PASS`.

| Audit | Light | Dark |
|---|---|---|
| walk | 188 states, max empty 25% (s13f8) | 188 states, max empty 25% (s13f8) |
| back | 188 forward, 188 back | 188 forward, 188 back |
| fonts | PASS | PASS (item 3 run) |
| zoom | 775 states over 188 frames, min fill 62%, Back tests 25 | the same |
| zoom matrix | 12 of 12 combinations, 3048 states, 0 fails | 12 of 12, 3048 states, 0 fails |
| layout | 0 intersections, 0 clipped, 0 covered labels, 28 option lists (22 stacked, 6 in a row), 49 sphere scenes, live 4 frames at two moments | the same |
| contact, zoomsheet | PASS | PASS |
| keys, readability, print, render3d, extras, chem (306), timing (44.5 / 45 min), supgap (186), click (55 assertions), xcheck (84 of 84) | PASS, run once | (theme-free) |

### Zoom matrix (`artifacts/02/matrix-summary.txt`)
Each theme runs 4 viewports × 3 device scale factors, motion on. Each combination is loaded at another size and changed before zooming.

| Viewport | x1 | x1.25 | x1.5 |
|---|---|---|---|
| 1024 × 768 (loaded at 1366 × 768) | light 254 / 0 fails, dark 254 / 0 | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 |
| 1366 × 768 (loaded at 1536 × 864) | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 |
| 1536 × 864 (loaded at 1920 × 1080) | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 |
| 1920 × 1080 (loaded at 1024 × 768) | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 | light 254 / 0, dark 254 / 0 |

Per theme: **light 12 of 12 pass, 3048 zoomed states, 0 fails; dark 12 of 12 pass, 3048 zoomed states, 0 fails.** The main pass (loaded at 1366 × 768, zoomed at 1920 × 1080) has 775 states and 0 fails in each theme.

### Layout overlap (`artifacts/02/overlap-light.txt`, `overlap-dark.txt`)
- Both themes: "no intersections, 188 frames, 4985 boxes (2410 DOM boxes, 1692 canvas labels, 883 canvas shapes); 0 covered canvas labels, 49 spheres scenes (live moments included)". No baseline.
- The motion-on moments: slide 12 frames 1 to 4 (the rocking models), measured 1.4 s and 2.4 s after `Deck.go`, have 0 intersections at both moments in both themes.

### Contrast (item 3; `artifacts/02/contrast.txt`)
- Measured in Chromium on the built deck (`unit6/slides-6-1.html`, `ee49970f…`), with each theme's computed tokens:
  - light: panel #fefefe, card #ffffff;
  - dark: panel #16201e, card #1a2623, slide #111a18.
- The sphere rows "as drawn" are the lowest over every labelled sphere painted on all 188 frames (reduced motion), fog included.
- Page errors: 0 in both themes.
- Gates: text 4.5:1; sphere symbols 3:1; shapes 3:1, or an outline that does.

| Pair | Gate | Light | Dark |
|---|---|---|---|
| labels `--ink` on the panel | 4.5 | 13.80 | 14.38 |
| captions and state symbols `--muted` on the panel | 4.5 | 7.02 | 8.23 |
| subscript note and strike `--bad` on the panel | 4.5 | 6.05 | 7.66 |
| balance display `--warm` on `--card` | 4.5 | 6.23 | 8.82 |
| chip `--e` on its fill | 4.5 | 5.60 | 5.48 |
| chip `--warm` on its fill | 4.5 | 5.12 | 6.50 |
| chip `--accent` on its fill | 4.5 | 6.55 | 5.85 |
| chip `--ink` on its fill | 4.5 | 10.68 | 8.99 |
| chip `--muted` on its fill | 4.5 | 5.75 | 5.77 |
| badge "simulated readings" `--muted` on its fill | 4.5 | 6.13 | 6.30 |
| charge mark `--on-ion` on `--cat` | 4.5 | 5.47 | 7.97 |
| charge mark `--on-ion` on `--an` | 4.5 | 6.79 | 8.81 |
| coefficients and tally counts `--e` on the panel | 4.5 | 6.95 | 7.60 |
| tally mark "=" `--ok` on the panel | 4.5 | 6.12 | 9.19 |
| tally mark "≠" `--bad` on the panel | 4.5 | 6.05 | 7.66 |
| bag arrows `--ink` on the bag fill | 3 | 13.80 | 14.08 |
| sphere symbols as drawn, lowest: H / C / O / Na / Mg | 3 | 15.33 / 6.00 / 3.85 / 3.48 / 7.14 | 12.04 / 7.67 / 4.40 / 4.20 / 5.78 |
| white brick on the panel (shape) | 3 or outline | 1.09, outline `--ink` 13.80 | 15.16 |
| red brick on the panel | 3 | 4.36 | 3.79 |
| sphere H: body / renderer's stroke / lit side | 3 or outline | 1.09 / 4.26 / 1.03 | 15.16 / 3.88 / 16.11 |
| sphere C: body / stroke / lit side | 3 or outline | 7.37 / 14.11 / 1.83 | **2.24 / 1.17** / 9.04 |
| sphere O: body / stroke / lit side | 3 or outline | 4.36 / 11.11 / 1.77 | 3.79 / 1.49 / 9.33 |
| sphere Na: body / stroke / lit side | 3 or outline | 4.16 / 10.69 / 1.62 | 3.97 / 1.55 / 10.22 |
| sphere Mg: body / stroke / lit side | 3 or outline | 2.34 / 7.50 / 1.35 | 7.06 / 2.20 / 12.22 |
| clicked wrong option: text on its fill (`--bad-soft`) | 4.5 | 11.55 | 13.12 |
| clicked wrong option: letter on its badge (`--bad`) | 4.5 | 5.99 | 8.14 |
| clicked wrong option: feedback line on the card | 4.5 | 6.11 | 7.17 |
| clicked wrong option: ✗ on the option fill | 3 | 5.07 | 6.99 |
| clicked right option: text on its fill (`--ok-soft`) | 4.5 | 11.60 | 12.19 |
| clicked right option: letter on its badge (`--ok`) | 4.5 | 6.17 | 9.13 |
| clicked right option: reason line on the card | 4.5 | 6.17 | 8.60 |
| clicked right option: ✓ on the option fill | 3 | 5.14 | 7.79 |
| Predict now picked: `--slide` text on `--accent` | 4.5 | 8.04 | 8.91 |
| Predict now picked: `--accent` letter on its `--slide` badge | 4.5 | 8.04 | 8.91 |
| status badge "simulated readings" text on its background | 4.5 | 6.43 | 8.16 |
| the six safety badges' text on its background (each the same) | 4.5 | 6.94 | 8.75 |

**Shapes, by what passes the rule:**
- Light:
  - H and Mg pass by their outlines (4.26 and 7.50);
  - C, O and Na pass by their bodies;
  - the white brick passes by its `--ink` outline.
- Dark:
  - H, O, Na and Mg pass by their bodies;
  - the white brick passes by its body.
- **Not met:** carbon on the dark panel. Its body is 2.24:1 and the renderer's stroke 1.17:1; its lit side is 9.04:1 and its symbol 7.67:1. See open question 1.

### Other checks
- `grep -c "…" unit6/slides-6-1.html`: **0**.
- Mole search, `grep -c -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022' unit6/slides-6-1.html`: **1**.
  - The one hit is line 2240, the Spanish gloss "diatomic molecule (molécula diatómica)". `moles?\b` matches the "mol" of "molécula", because "é" is not a word character.
  - No mole, molar mass, g/mol, Avogadro or 6.022 appears on any slide or in any note.
- `unit6/index.html`, the shared parts, the audits, `build.py` and `suite.py` have no diff.

### Artifacts (`workshop/artifacts/02/`, 11 MB)
JPEG only, every JPEG 800 KB or less (largest 652 KB); no PNG; no per-press folders.
- `frames/`: 21 frames at 1600 × 900, with `frames.txt`. Frame numbers are the deck's, 0-based within a slide.
  - Dark:
    - `s02f3`: bricks rebuilt, with chips;
    - `s05f4`: the legend, slide 5's last frame;
    - `s06f9`: slide 6's last frame;
    - `s08f4`: count/molecules;
    - `s09f6` and `s10f4`: both balances mixed; the bag swollen, with its arrows;
    - `s11f10`: slide 11's last frame;
    - `s12f2` and `s12f6`: the models; the struck subscript;
    - `s15f9`, `s17f9` and `s19f12`: last frames;
    - `s09f5-click-wrong` and `s09f5-click-right`: slide 9's check, A then B;
    - for the by-eye list (deviation 2): `s04f0-pick-B` (Predict now picked), `s05f1` (the word cards with the `--accent` icons), and `s11f4`, `s17f7` and `s18f4` (the formed scenes with carbon, the Na and Mg discs and the charge badges).
  - Light: `s09f6` and `s15f9`.
- `sheets/`: the final run's sheets, each PNG split into JPEG halves:
  - `contact-light-1-a/b`, `contact-light-2-a/b`;
  - `contact-dark-1-a/b`, `contact-dark-2-a/b`;
  - `zoomsheet-light-1-a/b`, `zoomsheet-light-2`;
  - `zoomsheet-dark-1-a/b`, `zoomsheet-dark-2`.
- From the final run: `suite-run.txt`, `suite.json`, `matrix-summary.txt`, `overlap-light.txt`, `overlap-dark.txt` and `logs/final/` (every audit's log).
- From item 3: `suite-dark-item3.txt` and `logs/item3-dark/`.
- From item 2: `logs/xcheck-item2.log` and `xcheck-dry-6-1.txt`.
- Also `contrast.txt`, `blueprint-diff.txt` and `build-all.txt`.

## Repo state
- `unit6/slides-6-1.html`: md5 `ee49970fe1a6bdb39a3589aaa9f53b6e`, 329388 bytes (unchanged).
- `unit6/blueprint.html`: md5 `d811fe56328dbed29b2b789fd99a10c6`, 62978 bytes.
- `build.py --all` (`artifacts/02/build-all.txt`): all eight decks are byte-identical, and so is each deck built with `--out` to the scratchpad:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
  - 5.5 `4c00c2f2362c353084281678d3145498`
  - 6.1 `ee49970fe1a6bdb39a3589aaa9f53b6e`
- **A commit I did not make.** At 22:51:53, while the final suite ran, the branch gained the commit `d218f4d` "[implementer] 02: work-in-progress snapshot (blueprint numbers, README, handoff draft, artifacts so far; the final suite still running; not yet reviewed)". Its parent is `7f0a376`, the brief's commit. It holds the blueprint, the README, the handoff and the artifacts made by then. I ran no git command that changes state. So `git status --short` now shows only what came after the snapshot:

```
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/logs/final/
?? workshop/artifacts/02/matrix-summary.txt
?? workshop/artifacts/02/overlap-dark.txt
?? workshop/artifacts/02/overlap-light.txt
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-run.txt
?? workshop/artifacts/02/suite.json
?? workshop/reports/02-final-6-1.md
```

- Against `7f0a376` (the brief's base), the step's changes are only the allowed files:
  - `M tools/slides-kit/README.md`;
  - `M unit6/blueprint.html`;
  - `A tools/slides-kit/docs/handoff-6-1.md`;
  - `workshop/artifacts/02/` (new);
  - `workshop/reports/02-final-6-1.md` (new).

  No lesson part, deck or registry file changed.

## Deviations
1. **Item 2 ran walk with xcheck** (`--only walk,xcheck`), not `--only xcheck` alone. xcheck reads `walk-light.json` from the out folder (`suite.py` passes `<out>/walk-light.json`), and a fresh scratch out folder has none. The same dependency is why item 3's dark-only run lists xcheck as failed (`ENOENT … walk-light.json`); that line is not a deck result. The final run (both themes) runs walk light first, and xcheck passes there, 84 of 84.
2. **Extra frames beyond the brief's list:** `s04f0-pick-B`, `s05f1`, `s11f4`, `s17f7` and `s18f4`. They serve the by-eye checks of:
   - the Predict-now picked style;
   - the `--accent` icons;
   - carbon on the dark panel;
   - the Na and Mg discs with their charge badges.
3. **The handoff is longer than `handoff-5-5.md`:** 128 lines and 13.5 KB, against 92 lines and 9.1 KB. It follows 5.5's structure. The extra length is the content item 7 lists that 5.5 has no counterpart for:
   - the motion rules;
   - the scenes;
   - the balances;
   - no moles;
   - answer letters;
   - nine limitations;
   - the eight blueprint places.
4. **Contrast was measured by a scratch script** (Playwright on the built deck, outside the repo), not by a kit audit. No audit prints these ratios, and the brief forbids audit changes.
5. **Fonts runs in light only in the final run.** That is `suite.py`'s design for `--theme both`. The dark fonts result comes from item 3's dark run (PASS).

## Open questions
1. **CPK carbon on the dark panel is under the shape rule.** Its body is 2.24:1 and the renderer's stroke (`mix(col, #000, .5)`) 1.17:1.
   - It reads by its lit side (9.04:1) and its white symbol (7.67:1 as drawn).
   - No audit fails on it, so per the brief no lesson part changed. It is 5.5's recorded limitation (`docs/handoff-5-5.md`), and the 6.1 handoff records it too.
   - A fix would be in the shared `Deck.spheres` renderer: a lighter stroke on dark, or a `--line` outline on every sphere. That is a shared change for the teacher to order, not made here.
2. **Three README lines still read as if there were two blueprint forms:**
   - the layout table's "xcheck (Unit 4 and Unit 5 blueprint forms)";
   - the registry table's `form` row;
   - the bullet "- Both forms: …".

   I kept them, since the brief says "Keep every other line as it is". Should a later kit step say "the three forms"?
3. **The snapshot commit `d218f4d`** was made during my run by someone other than me. The orchestrator may want to fold the files listed under Repo state into it, or replace it, when committing step 02.
