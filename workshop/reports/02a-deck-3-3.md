# Report 02a: three fixes to deck 3.3 (review 02)

Step: 02a · Lesson: 3.3 · Commit: `[implementer] 02a: deck 3.3, three fixes from review 02` (its hash is in the hand-off; this report is part of it)

## Done

### 1. Slide 18, steps card, step 3
- `gen_slides.py` line 566 (`STEPS4`): "Keep the unit. These values have none." is now **"Keep the unit, if there is one."**
- No audit holds a copy of the old line: `chem.js`, `scratch-check.js`, `zoomchecks.js` and `facts.js` have no match, and the lesson has no `wording.txt`. So no audit changed for this item.
- `slides.html` regenerated; `budget.json` unchanged (byte-equal to the copy taken before).

### 2. Slide 9, `atom` stages `enLF`, `enLF2`, `enCI`: the chip "shared pair"
**Form.** One word chip, **"shared pair"** (`SHT.pair`, drawn with `schip` as `share`'s pair chip: `--ink` on `--card2`, 2 px `--line`, 36 px), with one dashed leader to each atom's pair (`--ink`, 2 px, dash `[8,7]`). One chip reads more cleanly than two: it sits in the gap above the two pairs, and the two leaders fan down to them.

**Placement rule** (`sharedPair()` in `sims.html`). A search takes the lowest place above the pairs, then the place nearest the middle between them, where:
- the chip and its 2 px edge are inside the room, and its bottom is 12 px or more above the caption;
- the chip is 12 px or more from every title, chip, outer circle and electron;
- the chip is 12 px or more outside each atom's zoom box (its title, its circle with the electrons, and its chips, with the unit's 8 px pad). So a zoomed atom's crop never slices the chip.

Each leader runs from 4 px under the chip to 4 px off its atom's upper pair disc. Its end point is 22 px from the disc's centre; the disc's radius is 18. Each leader comes from the gap's side. It stays 6 px or more off every box and 4 px or more off every disc, the outer circles included. So it touches no ring, nucleus or pull arrow inside them.

**Band.** `spBand()` gives `lay()` the smallest band over the titles that lets the chip in, on every stage of the same two atoms:
- `enLF` and `enLF2` share one band, so the reveal moves nothing. Their band is 0, and their atoms are drawn exactly as before.
- `enCI` needs a band of 20 px. Its two atoms are drawn smaller (see Deviations, item 1).

**Place on each stage** (deck slide 9, canvas 749 × 687, the same at 1920 × 1080 and at 1366 × 768). Each leader is listed as from (under the chip) → to (end); the disc is the pair disc it ends at.

| Stage (slide 9 frames) | Chip box [x0, y0, x1, y1] | Leader to the left atom | Leader to the right atom |
|---|---|---|---|
| `enLF` (frames 1, 2) | [406.67, 30.46, 629.08, 86.46] | Li: (422.67, 90.46) → (370.17, 218.11); disc (361.8, 238.46) | F: (518.15, 90.46) → (562.68, 217.69); disc (569.95, 238.46) |
| `enLF2` (frame 3) | [406.67, 30.46, 629.08, 86.46] | Li: as `enLF` | F: as `enLF` |
| `enCI` (frame 4) | [155.43, 20.36, 377.84, 76.36] | Cl: (286.71, 80.36) → (247.05, 239.02); disc (241.71, 260.36) | I: (361.84, 80.36) → (423.61, 239.85); disc (431.56, 260.36) |

The pull arrows run from the nucleus to `R − 22`. Their end points, from `meta()`:
- `enLF2`: Li (232.46, 257.46) → (340.91, 257.46), 4 px; F (607.21, 257.46) → (589.42, 257.46), 8 px.
- `enCI`: Cl (178.26, 279.36) → (224.53, 279.36), 8 px; I (528.55, 279.36) → (448.1, 279.36), 4 px.

No leader comes near them (the scratch check measures it, below).

**Zoom.**
- The chip is part of the drawing unit `atom` (zoom 1 of each frame), where it shows whole.
- The per-atom units keep their members: `lithium` and `fluorine`; `chlorine` and `iodine`. So `zoomchecks.js` needed no change for this item.
- Unit boxes on `enLF`: lithium [20, 30, 364, 479], pad 18.61; fluorine [414, 99, 319, 320], pad 20.13.
- Unit boxes on `enLF2`: lithium [20, 30, 364, 541], pad 16.56; fluorine [414, 99, 319, 382], pad 17.
- Unit boxes on `enCI`: chlorine [16, 90, 336, 443], pad 15.21; iodine [390, 52, 343, 519], pad 12.37.
- In a zoomed atom the pair shows whole. The chip is outside the crop, and the leaders are cut at the crop edge as context, which the crop rule allows.

**`meta()`.** The atom's facts carry:
- `sharedPair: {chip, box, leaders: [{atom, from, to, disc}]}` on the three en stages, and nothing on the other stages;
- `pulls: {Li|F|Cl|I: {from, to, lw}}` on `enLF2` and `enCI`;
- `fits`, which is now false if an en stage finds no place for the chip.

**Checks added.**
- **`facts.js`** (inside the existing atom stage fact, so there are still 41 stages). On each en stage:
  - the chip "shared pair" is in `meta().texts` and in `facts.sharedPair`, with a box and 2 leaders;
  - each leader names its atom in order, and its `disc` is one of that atom's pair discs;
  - each leader ends 18 to 24 px from that disc's centre, that is 0 to 6 px off the disc;
  - each leader starts under the chip, inside the chip's width;
  - each leader keeps 18 px or more from every electron's centre, so it crosses no disc.

  Off the en stages, any `sharedPair` fails. The fact's text says so.
- **`scratch-check.js`**, one new assertion per en stage (3 in all). It takes the bench's own layout-audit records: every canvas label, and every shape except the panel. Then it checks:
  - the chip: every label and shape not its own is 8 px or more away (discs by distance minus radius);
  - each leader: 4 px or more from every label and rounded box, 2 px or more outside every disc, and 2 px or more beyond the half-width of each pull arrow;
  - the two leaders do not meet.

### 3. Slide 17, `ptable` `two`: "react faster up the group"
"reacts faster up the group" is now **"react faster up the group"** everywhere:
- `sims.html` line 555 (`PTT.up`), line 602 (unit name `'react faster up'`) and the comment on line 549;
- `facts.js` line 171;
- `zoomchecks.js` lines 53 (the check's description) and 55 (the unit name);
- `gen_slides.py` line 544 (alt text), so `slides.html` line 524.

The bench (`gen_scratch.py`, `scratch.html`) does not copy the string, so it is not regenerated.

The chip's position rule is unchanged. It still sits right-aligned to group 17 in row 1's lane, clear of He and of the up arrow (seen by eye at both sizes).

### Source diff
| File | Lines (after) | What |
|---|---|---|
| `gen_slides.py` | 544, 566 | alt text "react faster up the group"; step 3 |
| `slides.html` (generated) | 524, 566 | the same two lines |
| `sims.html` | 549, 555, 602 | ptable comment, `PTT.up`, unit name |
| `sims.html` | 620–621 | atom header comment |
| `sims.html` | 640–642 | `lay(g,R,s,spb)`: the band `spb` added to the title band `TT` |
| `sims.html` | 667–719 | new `sharedPair()`, `rowsOf()` (the chip-row code moved out of `plan()`, unchanged), `spOf()`, `spBand()` |
| `sims.html` | 720–723 | `plan()` takes the band, the rows and `SP` |
| `sims.html` | 736–737 | the pull arrows' end points computed once; `facts.pulls` |
| `sims.html` | 747–750 | chip and leaders drawn; `facts.sharedPair`; `fits` |
| `facts.js` | 171 | ptable `two` chip list |
| `facts.js` | 191–198, 202 | atom: the shared-pair fact and its text |
| `scratch-check.js` | 56–82 | the overlap assertion |
| `zoomchecks.js` | 53, 55 | "react faster up" |

`chem.js`, `gen_scratch.py` and `scratch.html` are unchanged.

## Verification

### Bench (scratch deck `scratch-g.html`, md5 4856fd73dc9c266ad8cf5b26b7748419)
- **`scratch-check.js`**, run with the suite's environment (`MATRIX=0 STRICT_GAPS=1 SMALL_SCREENS_WARN=1 EMPTY_MAX=1`): **PASS, 407 assertions** (404 before, plus the 3 new). Output: `artifacts/02a/bench/scratch-check.txt`. The new lines:
  - `enLF`: chip [407, 30, 629, 86]; 11 labels, 17 shapes; the chip's closest mark is 26.2 px away; a leader's closest is 4.0 px.
  - `enLF2`: the same, with 15 labels, 21 shapes and 2 pull arrows.
  - `enCI`: chip [155, 20, 378, 76]; 15 labels, 27 shapes, 2 pull arrows; the chip's closest mark is 33.7 px; a leader's closest is 4.0 px.
- **Stage facts** on the bench's 41 stages: **41 of 41 pass** (`artifacts/02a/bench/stage-facts.txt`).
  - As a test of the new fact, I mutated the bench metas, and it fails 4 stages (`stage-facts-mutated.txt`):
    - Li's leader moved 12 px off its pair: `enLF` fails;
    - the chip removed: `enLF2` fails;
    - I's leader pointed at no pair disc: `enCI` fails;
    - a chip put on `lose0`: `lose0` fails.
- **Stills at full size** (`artifacts/02a/bench/bench-enLF-1920.jpg`, `bench-enLF2-1920.jpg`, `bench-enCI-1920.jpg`), looked at:
  - the chip sits in the gap above and between the atoms;
  - each leader ends just off the upper disc of its pair, on the side facing the other atom;
  - nothing touches.

An earlier bench run (on `scratch-f.html`) failed 2 assertions. On `enCI`, the chip's 2 px edge stood 11.4 px from the panel border, where 12 is the floor. I fixed it by keeping the chip's box 1 px inside the room (`b.x0<R.x0+1`…). The `enCI` atoms then shrank a little more: scale 1.032 → 1.017 px/pm. The run above is after that fix.

### Build
- `python3 build.py 3 3`: `unit3/slides-3-3.html`, **327,777 bytes, 2,866 lines, md5 623eb48a515752c7bf4e7a3bd5ce2151**. Step 02 was 67e48219696c8f1fb37d012e36160871 (322,301 bytes, 2,820 lines).
- `python3 build.py --all`: 33 decks, listed in `artifacts/02a/md5-build-all.txt`.
  - The 31 others equal `artifacts/00/md5-setup.txt`.
  - 3.2 is `bd5dacca03b256d8fb71ee3c00f0ebbc`.
  - 3.3 is as above.

### Suite (`suite.py 3 3 --theme light --strict-gaps --small-screens-warn`, out `<scratch>/impl33/kit-out-33e/3-3`, 686 s): 16 of 17 pass; the one fail is xcheck, on the same 12 lines
| Audit | Verdict | Line |
|---|---|---|
| walk light | PASS | 175 states, max empty 24% (s20f5), at rest 175 of 175 (0 past the 1100 ms floor, longest 1105 ms at s19f2; 0 at the ceiling) |
| back light | PASS | 175 forward, 175 back |
| fonts light | PASS | |
| keys | PASS | 48 checks |
| readability | PASS | |
| print | PASS | stage hidden, 25 slides, 175 frame lines, 17 PDF pages |
| render3d | PASS | |
| extras | PASS | |
| chem | PASS | chem 3.3 (light): **197 assertions** |
| timing | PASS | period 1 41.75 min, period 2 46.5 min |
| supgap | PASS | 17 symbol and charge pairs |
| zoom light | PASS | 676 zoomed states over 175 frames (re-flow 329, transform 347), animation 65, part 282; min fill 63%; 13 Back tests; 0 bare text out |
| click | PASS | 10 graded checks, 3 Predict now questions, 51 assertions |
| layout light | PASS | 175 frames, 26 option lists, 0 clipped, **0 intersections**; 5869 boxes (2092 DOM, 1835 canvas labels, 1942 canvas shapes; step 02 had 1831 and 1938: the chip on 4 frames), 0 covered canvas labels, 16 of 16 animations instrumented |
| xcheck | **FAIL** | 101 of 113 pass, 12 FAIL |
| contact light | PASS | 2 sheets (93 and 82 shots) |
| zoomsheet light | PASS | 1 sheet (98 shots) |

**xcheck.** The FAIL lines of `logs/xcheck.log` are byte-equal to step 02's run 4 (`kit-out-33d`); `diff` of every non-PASS line is empty. They are the same 12 old blueprint lines:
1. "Deck: 24 slides"
2. "Checkpoints 18 to 21"
3. "predictions revisited 22 / CER 23"
4. 3.3.1 → slide 5
5. 3.3.2 → slide 9
6. 3.3.3 → slide 12
7. 3.3.3 → slide 13
8. 3.3.4 → slide 14
9. 3.3.4 → slide 15
10. matrix C.5(C) → slide 5
11. rate slide 24, 3.3.1
12. rate slide 24, 3.3.3

**Scratch blueprint.** `bp/patch.py` writes a fresh copy, `blueprint-33b.html`. Its md5 is f4e7d3ab…, the same as step 02's copy. On it, with this run's walk: **3.3 105 of 105 PASS** (`artifacts/02a/xcheck-scratch-33.txt`).

**chem.js** passes 197 of 197. The count is unchanged: the new stage fact runs inside the existing per-stage assertions on every placed instance.

### Slide 18 readability (the audit's `readability.json`)
| | Whole-slide FK | Prose FK | Max prose words per frame (at frame) | Words | Sentences |
|---|---|---|---|---|---|
| Before (step 02 run 4) | 3.7 | 4.4 | 26 (frame 4) | 158 | 32 |
| After | 3.7 | 4.3 | 26 (frame 4) | 158 | 31 |

### By eye (Playwright, deviceScaleFactor 1, light, reduced motion, deck 623eb48a)
The JPEGs are in `workshop/artifacts/02a/eye/`, 52 in all, each under 800 KB. Each is named `sSSfF-W[-zN].jpg`: W is 1920 or 1366, and zN is the Nth zoom unit, reached by pressing `.` with 700 ms per unit.
- **Slide 9, frames 1, 3, 4, unzoomed** (`s09f1-*`, `s09f3-*`, `s09f4-*`):
  - frames 1 and 3: the chip sits between "Li lithium" and "F fluorine", above the gap;
  - frame 4: it sits above chlorine's title and to the left of iodine's;
  - in all three, the two dashed leaders fan down and each ends just off the upper disc of its pair;
  - no two lines lie on top of each other, and nothing touches the chip;
  - on frames 3 and 4, the leaders run well clear of the pull arrows and the rows of chips.
- **Slide 9 zooms** (`-z1` to `-z4`):
  - z1, `atom`: the whole drawing, with the chip and both leaders whole;
  - lithium, fluorine, chlorine and iodine: each atom whole, its pair whole, and its title and chips whole; a leader enters from the crop edge as cut context; the chip is outside the crop;
  - caption: the caption.
  - No crop cuts a drawing short.
- **Slide 17, frame 6** (`s17f6-*`):
  - "react faster up the group" sits in row 1's lane, right-aligned to group 17, clear of He, of the up arrow and of the F cell;
  - z2 (the table) shows the whole table with both lane chips;
  - z5 is the chip itself.
- **Slide 18** (`s18f0-*`, `s18f9-*`): the steps card reads "3. Keep the unit, if there is one." on one line at frame 0 and in the compact card at the last frame, at both sizes.

### Artifacts (`workshop/artifacts/02a/`)
- `suite.json`, `suite-console.txt` and `logs/*.log` (the 17 audit logs);
- `readability.json`;
- `md5-build-all.txt`;
- `xcheck-scratch-33.txt`;
- `bench/`: `scratch-check.txt`, `stage-facts.txt`, `stage-facts-mutated.txt` and the 3 stills;
- `eye/`: the 52 screenshots.

## Repo state
- `unit3/slides-3-3.html`: md5 623eb48a515752c7bf4e7a3bd5ce2151, 327,777 bytes, 2,866 lines.
- The reference decks are unchanged. The 31 others match `artifacts/00/md5-setup.txt`, and 3.2 is bd5dacca03b256d8fb71ee3c00f0ebbc.
- `git status --short` before the commit shows only the brief's files:
  ```
   M tools/slides-kit/parts/lessons/3-3/facts.js
   M tools/slides-kit/parts/lessons/3-3/gen_slides.py
   M tools/slides-kit/parts/lessons/3-3/scratch-check.js
   M tools/slides-kit/parts/lessons/3-3/sims.html
   M tools/slides-kit/parts/lessons/3-3/slides.html
   M tools/slides-kit/parts/lessons/3-3/zoomchecks.js
   M unit3/slides-3-3.html
  ?? workshop/artifacts/02a/
  ?? workshop/reports/02a-deck-3-3.md
  ```

## Deviations
1. **`enCI`'s atoms are drawn smaller.** At the old scale (1.176 px/pm: Cl R 120, I R 163.46), there was no place for the chip that was:
   - clear of both atoms' marks;
   - clear of their zoom crops;
   - inside the room.

   One option was to union the chip into the atom units. I tried it, and the crops cascaded until one atom's crop held the whole drawing.

   So `enCI` now opens a 20 px band over the titles. The scale is 1.017 px/pm: Cl R 103.73, I R 141.36. Both radii still come from the same px-per-pm scale, so the stage fact on radii still passes. The size ratio is unchanged.

   This is a change to the drawing beyond the chip. It is the smallest band that fits, and `enLF`/`enLF2` are unchanged (band 0).
2. **The leaders are dashed, which `share`'s pair leader is not on screen.** The brief asks for a leader "drawn as in `share` lines 452 and after". There, the dash is set and then `g.line` is called; but `g.line` resets the dash to solid unless it is given one. So `share`'s leader and its halfway line are drawn solid. My leader passes its dash, `[8,7]`, to `g.line`, so it is dashed as the brief says. I did not change `share`; see Open questions, item 1.
3. **One shell slip.** Once, I ran a Bash command holding an empty heredoc (`python3 - <<'EOF'` then `EOF`). It ran nothing, but it breaks the teacher's rule; no file came from it.

## Open questions
1. `share`'s "dashed" leader to the pair chip, and its halfway line, are drawn solid: `g.line` resets the dash. If they should be dashed, that is a one-argument change in `share`, which is outside this brief.
2. Slide 18's frame 0 speaker note still says "keep the unit (electronegativity values have none)". Notes were not in the brief, and the plan's wording for them is unchanged. Say if the note should follow the card.
