# Report 02: final step for deck 6.2 (blueprint numbers, dark theme, zoom matrix, README, handoff)

Step: 02 · Lesson: 6.2 · Commit: none. This is the working tree on `workshop/unit6-6-2`. The brief came at 6f1320d. HEAD is now b6695d7: during the run the orchestrator committed fe5b94b (status.md) and the WIP snapshot b6695d7 of this step's files. The orchestrator commits.

## Done

Every item is done.
- One lesson part changed in item 3: `sims-62` (the `railWeld` label "mold"). The deck was rebuilt (item 5).
- Nothing else changed: no shared part, audit, `build.py`, `suite.py` or `registry.json`, and `unit6/index.html` is as it was (`git diff 6f1320d` on all of them is empty).
- I did not open the rejected deck.

### 1. Blueprint (`unit6/blueprint.html`): done

I replaced the seven lines of a to e exactly as the brief words them, numbers only:
- the three objective Slides cells: "6 to 12", "15, 16", "17, 18";
- the l62 deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.";
- the matrix cell: "Deck 6.2, slides 6 to 12, 15 to 18";
- the package sentence: "(26 in Lesson 6.1, 26 in Lesson 6.2, 22 in Lesson 6.3)";
- the assess sentence: "(slide 4 in deck 6.1, slide 4 in deck 6.2)" and "(slide 24 in deck 6.1, slide 24 in deck 6.2, slide 20 in deck 6.3)". The rest of the sentence stays.

The result:
- `git diff --numstat 6f1320d -- unit6/blueprint.html` gives `7	7`;
- md5 **e69164dd83dd08e3280c3bd0331f4919**, **63048 bytes**, LF only (before: d811fe56328dbed29b2b789fd99a10c6, 62978 bytes);
- the diff is in `artifacts/02/blueprint-diff.txt`.

### 2. xcheck: done, 103 of 103

The run `suite.py 6 2 --only walk,xcheck --theme light` gave:
- walk light: 194 states, PASS;
- xcheck: **103 of 103 pass**;
- `== 6.2: 2 of 2 pass, 0 fail, 234.9 s`.

The output is in `artifacts/02/xcheck/` (`suite-walk-xcheck.txt`, `xcheck-item2.log`, `.json`). The final suite repeats the 103 of 103.

The dry runs:
- 6.2, the README example (`artifacts/02/xcheck-dry-6-2.txt`): exit 0, every item found. Objectives "6 to 12", "15, 16", "17, 18"; matrix "6 to 12, 15 to 18", equal to the union of the three cells.
- 5.1 to 6.1 (`xcheck/dry-51-61.txt`): byte-identical to `artifacts/01/xcheck/dry-before.txt`, and to the 5.1 to 6.1 part of `dry-after.txt`.
- 4.1 and 4.2: they print "form unit4 has no dry run", as before (`dry-41-61.txt`; `compare.txt`).

### 3. Dark theme: done, with one lesson-part fix

**The first dark suite** (`suite.py 6 2 --theme dark`, on the 01b deck) gave `== 6.2: 16 of 17 pass, 1 fail, 787.9 s` (`artifacts/02/logs/dark-first-run.txt`).
- The one FAIL is xcheck, `ENOENT …/walk-light.json`: xcheck reads the light walk, and a `--theme dark` run writes none. That is the suite's design, not a deck fault; xcheck passes in item 2 and in the final `--theme both` run.
- Every themed audit passed in dark, so no `css-62` or audit file needed a change.

**The eye check, dark theme.** I checked these on the full frames (`artifacts/02/frames/`) and on the dark contact and zoom sheets:
- `--e` violet on the coefficients, the tallies and the "2 pairs" chip;
- every sphere and its symbol: H (white, outlined), C, O, N, K, Cl, Br, Ag, Al, Fe, Na;
- the charge badges "+", "−", "3+", "2−", each beside its own ion, on slides 9, 10 and 18;
- the safety badges, and the `co/answer` line "No class activity makes CO.";
- the dancers and tiles with their `--ink` outlines;
- the sorting ladder;
- the bench boxes and step lines on slides 15, 16 and 19;
- the slide 17 beakers (blue copper(II) sulfate solution, gray zinc strip, red-brown coat, then the copper wire in the colorless solution) and the series card with Fe and Cu outlined;
- the slide 5 legend;
- "=" in `--ok` and "≠" in `--bad`;
- the picked options. On slide 7, wrong B shows red with ✗ and its feedback line. Right A, from a fresh frame, shows green with ✓ and "Right. Two reactants, one product." The Predict-now pick B shows the solid `--accent` fill.

All of these read correctly, with one exception, below.

**The failure found by eye: slide 3, `railWeld` `clamp`.**
- The canvas label "mold" was drawn on the steel rail: right of the mold, at mid-rail height.
- `--muted` text on the steel `#8d969e` measures **2.35:1 light and 1.48:1 dark**. Text needs 4.5:1.
- No audit catches it, because the rail is not a registered canvas shape.

**Fix, in `sims-62` only** (`parts/lessons/6-2/sims.html`, the `railWeld` draw; `artifacts/02/sims-diff.txt`):
- the code is now `lab0(['mold'],G.gx,G.ly,G.gx,G.my1,{align:'center'})`. "mold" is centered under the mold on the drawing's label line, where "rail end" and "joined rails" already sit. It reads at 7.02:1 light and 8.23:1 dark (`--muted` on the panel).
- The unused `rx` is gone, and two comment lines state the rule ("Every label sits on the panel, never on a drawn part").
- No word changed. The stage's labels, their order and its badge are as before: chem.js and scratch-check assert "mold", "crucible: aluminum powder and iron oxide".
- Frames: `frames/before-fix-dark-s3f1.jpg` and `before-fix-light-s3f1.jpg` (the 01b deck), and `dark-s3f1.jpg` and `light-s3f1.jpg` (now).
- The other canvas labels on the weld already sat on the panel: "rail end", "gap: a few centimeters", "crucible: …", "Molten iron", "joined rails". So did every other canvas label in the deck's frames.

**Contrast:** `artifacts/02/contrast.txt` (with `contrast.json`), measured on the final deck in both themes. It is summed up in Verification.

### 4. Final suite: done

`suite.py 6 2 --theme both --matrix --out <scratch>`: **`== 6.2: 23 of 23 pass, 0 fail, 2720.2 s`**, rc 0.
- Zoom matrix: **light 12 of 12 combinations, 0 fails; dark 12 of 12, 0 fails** (279 zoomed states each).
- Layout overlap: 0 in both themes, no baseline. The motion-on moments are included ("46 spheres scenes (live moments included)").
- `build.py --all`: the eight reference decks are byte-identical. The 6.2 md5 is the new 59b0fc71… (item 5).

### 5. Rebuild: done (item 3 changed `sims-62`)

- `python3 tools/slides-kit/build.py 6 2`: `unit6/slides-6-2.html`, **md5 59b0fc7137194a6bd1c377c33cd8e496, 350319 bytes**, 3117 lines.
- Its diff against 01b (4e7ad758) is the same 4 added and 3 removed lines of the `railWeld` script (`artifacts/02/deck-diff.txt`).
- **The text diff of every frame against 01b is empty.** I extracted the 01b deck from HEAD and read both decks frame by frame with `artifacts/02/tools/frametext.js`. Per frame it takes the slide's visible DOM text and every canvas sim's drawn texts and labels: 194 frames, 340 lines each. `diff` gives no output (`artifacts/02/textdiff/textdiff.txt` is empty; `frames-02.txt` is the listing).
- The bench:
  - `build.py 6 2 --scratch --out <scratch>` built the scratch deck (md5 6ec8d223b1f955eb12b2a9e64153cf14, 83 scratch slides). `gen_scratch.py` rewrote `scratch.html` byte-identically, so git shows no change.
  - **scratch-check: PASS 755 assertions**, the 01b count (`artifacts/02/scratch-check/`). It includes "railWeld · clamp: every label and shape 12 px or more inside the panel's border (closest 19 px)" and "railWeld gap → clamp with motion on (917 ms) … overlaps … 0, 0, 0, 0, 0 (30 canvas boxes)".

### 6. README (`tools/slides-kit/README.md`): done

The diff is 9 lines added and 3 removed:
- the opening deck list adds `unit6/slides-6-2.html`;
- the handoff sentence ends "`docs/handoff-6-1.md` for 6.1 and `docs/handoff-6-2.md` for 6.2.";
- the `gen_scratch.py` row: "(4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1 and 6.2 have one; 4.1's `scratch.html` is hand-written)";
- the docs row: "| `docs/handoff-6-2.md` | the 6.2 handoff (deck facts, timers, animations and stages, the scenes and their scales, the badges, the activity series, the Unit 6 color code uses, limitations, blueprint form) |";
- the build example: `python3 build.py 6 2                                   # 6.2 -> unit6/slides-6-2.html`;
- the markers paragraph: "Lesson 6.2 (built, `unit6/slides-6-2.html`): `01-head-62`, `02-runtime`, `02b-shared`, `sims-62`, `slides-62`, and the CSS marker `css-62` (it has a `css.css`)." These are the registry entry's markers; they do not differ.
- the xcheck section: the 6.2 dry-run example after 6.1's. It has `"lesson": "6.2"`, `"blueprint": "../../unit6/blueprint.html"`, `"section": "l62"`, `"next": "l63"`, `"form": "unit6"`, `"teks_rows": {"C.9(A)": ["6.2.1", "6.2.2", "6.2.3"]}` and the three objectives, with the comment `# the same for 6.2`.

No other README table or list names 6.1's lesson files (`facts.js`, `zoomchecks.js` and the like), so there was nothing more to add.

### 7. Handoff (`tools/slides-kit/docs/handoff-6-2.md`, new): done

It has the section order of `handoff-6-1.md`. It is 218 lines, about 4300 words; 6.1's is 131 lines and 2400 words (see Deviations). It covers:
- **Deck facts:** 26 slides and 194 frames; 11 checks on 6 to 12 and 15 to 18; 3 Predict-now questions on slide 4, revisited on 24; periods 45.5 and 45.75 min (`budget.json`); the build and suite commands; the markers; the rejected deck and the README's active-deck line.
- **Timers:** slide 3 60 s, 13 and 14 90 s, 19 4 min, 21 to 23 30/60/90 s each, 24 3 min; slide 20 has none.
- **The six animations,** 81 stages, with their slides; no live stage; reduced motion. 6.1's motion rules with the measured segments. Thermite's start → move press runs through `break` with a 0.3 s rest; its break → move segment is 1462 ms at a peak of 375 px/s.
- **The scenes:**
  - the deck scale 0.968 px/pm (`hcl`, `h2o2`, `methane`, CO), and halogen 0.48 (floor 0.294), silver 0.46 (floor 0.455) and thermite 0.47 (floor 0.455), with the floor rule;
  - `MOLS`, `IONS` and `RX` with the atom maps, and every re-placed particle with the data notes' sentence;
  - AgCl at 277 pm; Fe–O 198 and Al–O 187 pm; the Al and Fe atoms at the lower sides of the oxide unit (call 9);
  - the 85% disc rule and its methane exception (call 6);
  - the captions, and electron transfer in the notes only;
  - the badge rules: the one-third rule, "not between" on slide 18, slides 9 and 10 as built (call 10), `BADGE_EXC` empty.
- **Safety badges:** call 1, and the CO line drawn on the canvas (call 7).
- **The activity series** card (call 5), the beakers, and the claims chem.js checks.
- **The color code** as 6.2 uses it:
  - the four legend entries (call 9);
  - a light and dark token table;
  - this step's measured contrast and the "mold" fix.
- **No moles,** with this step's search result.
- **Answer letters:** B, A, C, A, B, C, A, B, C, A, B; Predict now B, C, A.
- **Known limitations:**
  - calls 1 to 10, including call 3 (three bank items cut to 35 words) and call 4 (two short step captions that are not zoom units);
  - CPK carbon on the dark panel;
  - item 3's additions: the dark Br, K and N spheres (open question 1), and the done-block badge outline (open question 2).
- **For 6.3:** the electron-transfer note lines on slides 9 and 18; slide 26's line "Next: Lesson 6.3 sorts reactions a second way: by what moves between the reactants."; the old 6.3 to 6.6 decks moving to `old-slides/` when they are rebuilt.
- **The blueprint form** (`unit6`) and the seven places of item 1.

### 8. Registry: done, unchanged

`tools/slides-kit/registry.json` is untouched. 6.2 keeps `built: true`, and no test needed a change.

## Verification

### Final suite (`artifacts/02/suite-run.txt`, logs in `artifacts/02/logs/`, results in `artifacts/02/deck/`)

`== 6.2: 23 of 23 pass, 0 fail, 2720.2 s` (theme both, matrix on, rc 0).

| Audit | Light | Dark |
|---|---|---|
| walk | 194 states, max empty 15% (s3f6), PASS | 194 states, max empty 15% (s3f6), PASS |
| back | 194 forward, 194 back, PASS | 194 forward, 194 back, PASS |
| zoom | 784 zoomed states over 194 frames (re-flow 429, transform 355); min fill 61%; Back tests 26; PASS | the same counts, PASS |
| zoom matrix | 12 of 12 combinations PASS, 0 fails, 279 zoomed states each | 12 of 12 combinations PASS, 0 fails, 279 zoomed states each |
| layout | 194 frames, 28 option lists (stacked 20, row 8), clipped 0, **overlap 0 intersections on 0 frames, no baseline**, 5472 boxes (2539 DOM, 1974 canvas labels, 959 canvas shapes), 0 covered canvas labels, 46 sphere scenes (live moments included), 15 of 15 animations instrumented, live 0 frames, PASS | the same counts, PASS |
| contact | 99 + 95 shots, PASS | 99 + 95 shots, PASS |
| zoomsheet | 102 + 9 shots, PASS | 102 + 9 shots, PASS |

Audits that run once:
- fonts: PASS (the suite runs it in the light pass);
- keys: PASS 48 checks;
- readability: PASS;
- print: PASS stage hidden=true, 26 slides, 194 frame lines, 16 PDF pages;
- render3d: PASS;
- extras: PASS;
- chem62 (deck): PASS 301 checks;
- timing: period 1 45.5 min, period 2 45.75 min, PASS;
- supgap: 186 symbol and charge pairs, PASS;
- click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS;
- xcheck: **103 of 103 pass**.

**The zoom matrix** (`artifacts/02/zoom-matrix.txt`). The viewports are 1024×768, 1366×768, 1536×864 and 1920×1080, each at ×1, ×1.25 and ×1.5, loaded at another size and changed before zooming, with motion on. Light: 12 PASS, 0 fails. Dark: 12 PASS, 0 fails. The fail-shot folders are empty.

The bench is PASS 755 (`artifacts/02/scratch-check/`). The frame-text diff against 01b is empty (`artifacts/02/textdiff/`).

### Contrast (item 3; `artifacts/02/contrast.txt`, final deck, both themes, console errors 0)

Needs: text 4.5; sphere symbols 3 (large bold); shapes 3, or an outline that meets it. Tokens and the method are at the top of `contrast.txt`.

| Row | Light | Dark | Need |
|---|---|---|---|
| labels --ink on the panel | 13.80 | 14.38 | 4.5 |
| captions --muted on the panel | 7.02 | 8.23 | 4.5 |
| "yes ✓" --ok on the panel | 6.12 | 9.19 | 4.5 |
| "=" --ok on --card / on the panel | 6.17 / 6.12 | 8.60 / 9.19 | 4.5 |
| "≠" --bad on --card / on the panel | 6.11 / 6.05 | 7.17 / 7.66 | 4.5 |
| formula --ink on --card | 13.92 | 13.46 | 4.5 |
| coefficient --e on --card / panel / --slide | 7.01 / 6.95 / 6.88 | 7.11 / 7.60 / 8.08 | 4.5 |
| neutral chip --ink on --card | 13.92 | 13.46 | 4.5 |
| count chip --e on its fill | 5.60 | 5.48 | 4.5 |
| "yes ✓" --ok on its fill | 5.21 | 6.59 | 4.5 |
| "no ✗" --muted on its fill | 5.91 | 6.03 | 4.5 |
| status badge (canvas; the railWeld and metalSwap badges, the co/answer line) --muted on its fill | 6.13 | 6.30 | 4.5 |
| **charge badge text** --on-ion on --cat / --an | 5.47 / 6.79 | 7.97 / 8.81 | 4.5 |
| dancer letter --ink on --dancer-a / b / c / d | 10.43 / 10.37 / 11.10 / 9.54 | 6.37 / 7.47 / 5.54 / 7.60 | 4.5 |
| dancer and tile fills on the panel (with their --ink outline 13.80 / 14.38) | 1.24 to 1.45 | 1.89 to 2.59 | 3 by outline |
| railWeld labels --muted on the panel (now) | 7.02 | 8.23 | 4.5 |
| railWeld "mold" before the fix: --muted on the steel | 2.35 | 1.48 | 4.5 (fixed) |
| railWeld steel / mold / crucible / iron fills on the panel | 2.98 / 1.96 / 5.02 / 2.49 | 5.55 / 8.45 / 3.29 / 6.64 | 3, or the --ink outline 13.80 / 14.38 |
| legend icon "#" / "+" / "−" on its fill (34 px, 700) | 7.01 / 5.47 / 6.79 | 8.38 / 7.97 / 8.81 | 4.5 |
| legend icon "O" (#ffffff on #e3332a, 34 px, 700) | 4.40 | 4.40 | 3 (large bold; open question 3) |
| legend entry texts | 13.65 | 15.28 | 4.5 |
| **safety badge (DOM) text**: "Thermite is never done…", "Simulation only.", "Silver nitrate stains skin…", "Fuels burn only…", "Teacher demonstration only." | 6.94 | 8.75 | 4.5 |
| safety badge (DOM) text: "Teacher demonstration only: do not stare at the light." (in a card) | 7.08 | 7.70 | 4.5 |
| safety badge dashed outline | 6.94 to 7.08 | 7.70 to 8.75 | 3 |
| the same outline on slide 9's "Teacher demonstration only." as a done block (`.acc>.adone`, `--line`) | 1.53 | 1.90 | open question 2 |
| **picked wrong option** (slide 7, B): text on its fill / letter on its badge / border / feedback | 11.55 / 5.99 / 6.11 / 6.11 | 13.12 / 8.14 / 7.17 / 7.17 | 4.5 (border 3) |
| **picked right option** (slide 7, A): text on its fill / letter / border / feedback | 11.60 / 6.17 / 6.17 / 6.17 | 12.19 / 9.13 / 8.60 / 8.60 | 4.5 (border 3) |
| Predict-now picked option (slide 4, B): text / letter / border | 8.04 / 8.04 / 8.20 | 8.91 / 8.91 / 7.85 | 4.5 (border 3) |

The spheres, at the front plane, fog 0.06 and fog 0.12 (the 6.2 scenes' fog):

| Sphere | Symbol on its fill, light | Symbol, dark | Fill or outline on the panel, light | Fill or outline, dark |
|---|---|---|---|---|
| H | 15.33 / 15.43 / 15.47 | 15.33 / 13.61 / 12.04 | 4.26 / 4.21 / 4.20 | 15.16 / 13.46 / 11.90 |
| C | 7.43 / 6.36 / 5.46 | 7.43 / 7.91 / 8.33 | 14.11 / 13.16 / 12.20 | **2.24 / 2.11 / 2.00** (6.1's named limitation) |
| N | 5.34 / 4.78 / 4.33 | 5.34 / 5.77 / 6.25 | 12.15 / 11.43 / 10.86 | 3.12 / **2.89 / 2.67** |
| O | 4.40 / 4.12 / 3.85 | 4.40 / 4.83 / 5.30 | 11.11 / 10.67 / 10.26 | 3.79 / 3.45 / 3.15 |
| Na `#9b5ce0` | 4.20 / 3.81 / 3.48 | 4.20 / 4.58 / 5.02 | 10.69 / 10.10 / 9.53 | 3.97 / 3.64 / 3.32 |
| K `#8f40d4` | 5.45 / 4.91 / 4.39 | 5.45 / 5.89 / 6.41 | 12.32 / 11.64 / 10.93 | 3.06 / **2.83 / 2.60** |
| Cl `#35c635` | 7.45 / 7.75 / 8.15 | 7.45 / 6.73 / 5.99 | 7.31 / 7.06 / 6.81 | 7.37 / 6.66 / 5.93 |
| Br `#a62929` | 7.07 / 6.34 / 5.67 | 7.07 / 7.59 / 8.14 | 14.01 / 13.28 / 12.59 | **2.36 / 2.20 / 2.05** |
| Ag `#c0c0c0` | 9.27 / 9.67 / 9.97 | 9.27 / 8.32 / 7.41 | 6.24 / 6.05 / 5.87 | 9.16 / 8.22 / 7.33 |
| Al `#bfa6a6` | 7.40 / 7.82 / 8.22 | 7.40 / 6.70 / 5.98 | 7.28 / 6.98 / 6.79 | 7.32 / 6.62 / 5.91 |
| Fe `#e06633` | 3.43 / 3.19 / 5.66 | 3.43 / 3.78 / 4.17 | 9.56 / 9.10 / 8.71 | 4.86 / 4.41 / 4.00 |

- Every text row passes 4.5, apart from the old "mold" position, now fixed.
- Every sphere symbol passes 3 (the lowest is Fe at 3.19, light, fog 0.06).
- In light, every sphere passes by its fill or by the renderer's outline.
- In dark, these are under 3: C, 6.1's limitation; and Br, K and N at depth, which is open question 1. The dark lit sides are 8.29 or more for all of them (full list in `contrast.txt`).

### Frames (`artifacts/02/frames/`, 1600 × 900, reduced motion, JPEG, each 90 to 184 KiB; console errors 0)

Dark theme:
- `dark-s2f7` (dancers, last);
- `dark-s3f6`, slide 3's last frame. It shows the driving question with the safety badge; the drawing is hidden there. I added `dark-s3f4` (the last frame with the weld: joined rails, "No electricity was used."), `dark-s3f1` (clamp: mold, crucible, the fixed label) and `dark-s3f2` (pour: liquid iron, "about 2500 °C");
- `dark-s5f3` (legend);
- `dark-s7f4` (hcl/form);
- `dark-s9f4` (halogen/form, badges);
- `dark-s10f4` (silver/form);
- `dark-s11f9` (co/answer, last);
- `dark-s12f6` (ladder filled, "fits none") and `dark-s12f9` (the check's answer);
- `dark-s15f9` and `dark-s16f8` (last frames);
- `dark-s17f4` (the beakers) and `dark-s17f9` (last: the series card and check);
- `dark-s18f3` (thermite/form beside the equation);
- `dark-s19f12` (last);
- `dark-s7f8-pickB` (wrong) and `dark-s7f8-pickA` (right, from a fresh frame);
- `dark-s4f0-pickB` (Predict-now pick).

Light theme:
- `light-s9f4`, `light-s17f9`, and `light-s3f1` (the fix).

Before the fix (the 01b deck):
- `before-fix-dark-s3f1`, `before-fix-light-s3f1`.

### Sheets (`artifacts/02/sheets/`, JPEG, 142 to 768 KiB, each at most 800 KB)

- `contact-light-1-a/b`, `contact-light-2-a/b`, `contact-dark-1-a/b`, `contact-dark-2-a/b`: 194 presses per theme;
- `zoomsheet-light-1-a/b`, `zoomsheet-light-2`, `zoomsheet-dark-1-a/b`, `zoomsheet-dark-2`: 111 zoomed states per theme.

`artifacts/02/` holds no PNG and no per-press folder.

### Searches

- `grep -c "…" unit6/slides-6-2.html` → **0**.
- `grep -o -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022|\bmass(es)?\b|\bgrams?\b|Unit 5' unit6/slides-6-2.html | sort | uniq -c` → **no output** (grep exit 1): there are no hits to name or place. The only words in the deck that begin with "mole" are "molecule" (16), "molecules" (20) and "Molecules" (1), which the pattern does not match.

## Repo state

| File | md5 | Size |
|---|---|---|
| `unit6/slides-6-2.html` | 59b0fc7137194a6bd1c377c33cd8e496 | 350319 bytes |
| `unit6/blueprint.html` | e69164dd83dd08e3280c3bd0331f4919 | 63048 bytes |

`python3 tools/slides-kit/build.py --all` (`artifacts/02/build-all.txt`, `md5-after-build-all.txt`): every reference deck is byte-identical to the brief's md5.

| Deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | 59b0fc7137194a6bd1c377c33cd8e496 (rebuilt, item 5) |

`git status --short` on top of the orchestrator's WIP snapshot b6695d7, which already holds the repository files of this step:

```
 M workshop/artifacts/02/progress.md
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/contrast.json
?? workshop/artifacts/02/deck/
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/logs/
?? workshop/artifacts/02/md5-after-build-all.txt
?? workshop/artifacts/02/scratch-check/
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/suite-run.txt
?? workshop/artifacts/02/textdiff/
?? workshop/artifacts/02/tools/
?? workshop/artifacts/02/zoom-matrix.txt
?? workshop/reports/02-final-6-2.md
```

The whole change against the brief's commit (`git diff --name-only 6f1320d`, the working tree), leaving out `workshop/artifacts/02/` and the orchestrator's `workshop/status.md`:
- `tools/slides-kit/README.md`
- `tools/slides-kit/docs/handoff-6-2.md` (new)
- `tools/slides-kit/parts/lessons/6-2/sims.html` (item 3)
- `unit6/blueprint.html`
- `unit6/slides-6-2.html` (item 5)

There is also `workshop/reports/02-final-6-2.md`. All of these are in the brief's list. `registry.json` is not changed.

No browser, server or suite process is left running.

## Deviations

1. **A lesson part changed in item 3 for a failure the suite does not catch.**
   - I found the label "mold" by eye. It is text at 2.35:1 light and 1.48:1 dark, and it is in the brief's eye-check list (slide 3, the mold).
   - I fixed it under item 3's rule, in `sims-62` only.
   - The fix moves the label rather than recoloring it: no `--muted` value reaches 4.5:1 on the steel gray in both themes, and a dark-only color would leave the light theme failing.
   - So the 6.2 md5 is 59b0fc71… and not 4e7ad758…, as item 4 provides for; the bench count is 755, and the frame-text diff is empty.
2. **The dark-only run's xcheck FAIL** (no `walk-light.json`) comes from the suite's design for `--theme dark`. I left it as it is; the final `--theme both` run passes xcheck at 103 of 103.
3. **"Slide 3's last frame (rail weld)"**: the last frame, f6, shows the driving question, not the drawing. I give f6, and also f4 (the last frame with the weld), f1 and f2.
4. **The handoff is longer than 6.1's** (about 4300 words against 2400). Item 7 asks for more than 6.1 holds: every re-placed particle, six animations, the badge rules, the safety badges, the series and the contrast. I kept 6.1's section order. If you want it closer to 6.1's length, the extents line and the per-particle pm list are the places to cut.
5. **The contrast tool** (`artifacts/02/tools/contrast.js`) reads the deck's tokens and the painters' own mixes, as 01's measurements did, plus DOM computed colors after real clicks. Its first run labelled the right-option class wrongly: the runtime marks a clicked right option `okmk`, not `right`. I corrected the label and re-ran it on the final deck; the measured values did not change.

## Open questions

1. **Dark-theme spheres under 3:1 with their outline.** Item 3's rule applies: the CPK colors are kept and the renderer is not changed. On the dark panel, the better of fill and outline at the front plane, fog 0.06 and fog 0.12:
   - **Br** `#a62929` (slide 9, `halogen`): 2.36, 2.20 and 2.05. Lit side 8.53, 8.39 and 8.29. Symbol 7.07, 7.59 and 8.14.
   - **K** `#8f40d4` (slide 9): 3.06 (passes), then 2.83 and 2.60. Lit side 9.20 and 9.06 at depth. Symbol 5.89 and 6.41.
   - **N** (the shared CPK color; slide 10's NO₃⁻): 3.12 (passes), then 2.89 and 2.67. Lit side 9.27 and 9.13. Symbol 5.77 and 6.25.

   In light, all three pass by the outline (10.86 or more). On the dark frames each reads as a lit sphere with a clear symbol (`frames/dark-s9f4.jpg`, `dark-s10f4.jpg`). Should they join CPK carbon as named dark-theme limitations? The handoff words them that way for now. Any other treatment means a renderer change, which is shared.
2. **A done side-column badge's outline.** From frame 7, slide 9's "Teacher demonstration only." becomes an earlier block of the accumulating side column. The shared rule `.acc>.adone` then draws its dashed outline in `--line`, as it does for every done card: 1.53:1 light, 1.90:1 dark. Its text stays at 6.94 and 8.75. I left it, because it is the shared done-block style and the text carries the badge. The handoff lists it. A lesson rule in `css-62` could keep the badge outline `--muted` if you want that.
3. **The legend's "O" icon** reads 4.40:1 in both themes (`#ffffff` on `#e3332a`, bold 34 px). I counted it as large bold text at 3:1, like the sphere symbols. It is the same pair as the O sphere, and as the legends of 5.2, 5.4 and 6.1 (their `css.css` carries the same rule). Please confirm that reading.
