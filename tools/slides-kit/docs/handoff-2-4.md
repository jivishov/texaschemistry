# Unit 2 deck 2.4: handoff

**Deck.** `unit2/slides-2-4.html`, Lesson 2.4 Light and the quantized atom (TEKS C.6(C)): md5 `14287729dc7c2e90bd70fa172a34b346`, 349,083 bytes,
2,970 lines, 25 slides, 139 frames, two periods: slides 1 to 12 (36.75 minutes) and 13 to 25 (43.75 minutes), the lesson map's "2"
(per-slide minutes in `parts/lessons/2-4/budget.json`). Built by `python3 build.py 2 4` from `parts/shared/` and `parts/lessons/2-4/`
(markers `01-head-24`, `css-24`, `02-runtime`, `02b-shared`, `sims-24`, `slides-24`); audited by `python3 suite.py 2 4 --theme both
--strict-gaps --small-screens-warn` (add `--matrix` once per workshop). Step 02's final run with the matrix: **23 of 23 pass** in both themes (2,675.4 s; walk 139 of 139 at rest in each theme, 0 at the ceiling; zoom 662 states a theme, bare text 0 out in 1,757 re-flowed states; layout overlap 0 over 3,094 boxes; xcheck 107 of 107; `chem.js` 94, and 94 run alone in dark); the zoom matrix, 12 cells a theme (tablet 3, laptop 6, projector 3), 3,372 zoomed states a theme, **0 fails, 0 warnings** in each theme (`workshop/artifacts/02/`). The rejected older
deck is `unit2/old-slides/slides-2-4.html`, moved there unread by step 00. 2.4 is the fourth rebuilt Unit 2 deck: it keeps 2.1's color
code and legend, 2.2's play controller and 2.3's crop rule (`fitCrops`) and form, and adds light: the spectrum, photons, flame tests and
line spectra (below, "What 2.5 reuses").

| # | Title | Frames | Minutes | Check (right) | Animation (stages shown) |
|---|---|---|---|---|---|
| 1 | Light and the quantized atom | 1 | 0.5 | – | – (the driving question; the four clicker keys) |
| 2 | Salt in the flame | 4 | 2 | – (think 30 s) | stove start, spill |
| 3 | Colors in the sky | 3 | 1.5 | – | fireworks sky, metals |
| 4 | Predict now | 3 | 1.5 | (B, C, A) | – |
| 5 | Targets and words | 6 | 2.75 | – | – (the targets, four word cards, 2.1's legend) |
| 6 | Light is more than you can see | 7 | 5.5 | B, C | emSpectrum visible, regions |
| 7 | Wavelength and frequency | 4 | 3.5 | A | waves two, pass |
| 8 | c = λf: I do, we do, you do | 11 | 5 | C | emSpectrum h656, na589, mw |
| 9 | Photons and energy | 5 | 3.75 | B | photons packets, bars |
| 10 | E = hf: I do, we do, you do | 8 | 4.5 | A | photons pair, e-red, e-violet, uv-q, uv |
| 11 | Brightness and energy | 8 | 4.75 | C | photons packets, lamps, fade, each |
| 12 | Light by the numbers | 2 | 1.5 | – | emSpectrum trends |
| 13 | Warm-up | 5 | 3 | – (notebook, 60 s) | – |
| 14 | Flame tests | 8 | 4.75 | B | flame burner, li, na, ba |
| 15 | Looking through a spectroscope | 5 | 3.75 | C | scope cont, emis, ask, abs, same |
| 16 | Lines reveal energy levels | 8 | 5 | A | levels ladder, up, drop32, ask42, drop42 |
| 17 | From a drop to a line: I do, we do, you do | 10 | 5.5 | B | levels e32, e42, ask52, all |
| 18 | Spectral fingerprints | 6 | 4.25 | C, A | prints library, mystery, match, lamp, sun |
| 19 | Checkpoint routine | 6 | 0.5 | – | – |
| 20 to 22 | Checkpoints 1 to 3 | 6 each | 3.25 each | – (written) | – |
| 23 | Predictions and exit ticket | 7 | 5.25 | – (slide 4's three answers; the CER exit ticket) | – |
| 24 | Rate your learning | 3 | 1.5 | – | – |
| 25 | Next | 1 | 0.5 | – | – (three missions; "Next lesson: Arranging electrons") |

**The checks.** Thirteen graded checks on eleven slides. Period 1: slide 6 `s06-check` (B) and `s06s-check` (C), slide 7 `s07-check`
(A), slide 8 `s08-check` (C), slide 9 `s09-check` (B), slide 10 `s10-check` (A), slide 11 `s11-check` (C): **B C A C B A C**. Period 2:
slide 14 (B), slide 15 (C), slide 16 (A), slide 17 (B), slide 18 `s18-check` (C) and `s18s-check` (A): **B C A B C A**. Every right
option's feedback starts with "Right." (2.2's convention); every check's question steps back on its answer frame (the 35-word budget)
but slide 10's; `chem.js` checks every stem, option, letter and feedback against the reading's item bank. Predict now (slide 4,
`s04-q1` to `s04-q3`) asks the reading's anticipation guide, answers **B, C, A**, revisited on slide 23 with the reason for each.
**The registry says `"checks": 11`** because the cross-check counts the slides that hold a check (`xcheck-unit2.js`: "slides with a
check are 6, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18"), not the checks; slides 6 and 18 hold two each.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys. The
timers: slide 2 (30 s, think alone: no new fuel was added, so where does the yellow-orange come from?), slide 3 (30 s, the starter "I
think each color comes from ____." with its bank), slide 8 (60 s, the you do), slide 10 (90 s, the you do), slide 13 (60 s, the
warm-up in the notebook), slide 17 (90 s, the you do), slides 20 to 22 (30, 60 and 90 s each: think, talk, write) and slide 23 (180 s,
the exit ticket). The registry's `keys_cfg` drives slide 8's column (`s08-sim`, card `s08-i`), slide 20's timer, slide 6's
blank-screen tests, slide 7's frame 1 (the timer tests) and slide 7's notes; `extras_cfg` is slide 16's `drop32` frame (`#16.3`, `#s16-sim canvas`,
block `s16-p3`).

**Animations** (`parts/lessons/2-4/sims.html`, marker `sims-24`; the bench is `gen_scratch.py`, 45 scratch slides of 50 frames, each
stage in the room its slide gives it, checked by `scratch-check.js`: 1,103 assertions in light and dark, reduced motion and motion
on; the bench suite walk, back, fonts, layout, zoom and render3d; extras by hand with the bench's ids). `chem.js` (94 checks;
`suite.py` runs it once, in light; run alone in dark at step 02 on the final deck) checks every placed stage against the independent
recomputation in `facts.js`, which reads the reading's own data from `unit2/reading-2-4.html` (C, H, `SPEC`, `SALTS`, `En`, `wl2rgb`,
the table "Light across the spectrum", the drop table, the item bank, the anticipation guide, `GLOSS`, `OBJ`, the worked examples) and
the lesson sheet's drawing colors, with its own arithmetic. Nine animations, 45 stages, all placed (49 placed instances on 72 frames):

| Animation | Stages | What it shows | Slides |
|---|---|---|---|
| stove (2) | start, spill | a pot of salty pasta water on a gas ring in three-quarter view: the drip pan, the cap with 12 ports and flames, four grate arms under the pot, "salty pasta water" and "blue flame"; `spill` plays 1 s: foam rises over the rim, two drips run down the outside of the wall and fall onto the flames at 0° and 30°, which turn sodium chloride's yellow-orange, "yellow-orange flame"; "Illustration." | 2 |
| fireworks (2) | sky, metals | four bursts of 240 px (144 rays, radial) on the reading's sky `#0b0d1a`; `metals` names each under it: "strontium: red", "barium: green", "sodium: yellow", "copper: blue" | 3 |
| emSpectrum (6) | visible, regions, h656, na589, mw, trends | `visible`: the visible band 700 to 380 nm with its nm scale, "red, about 700 nm", "violet, about 380 nm"; `regions`: the wave whose wavelength shrinks left to right, "longer wavelength" and "shorter wavelength", the seven regions in the reading's order with visible light drawn in `wl2rgb`, and six sources under their regions (KUT radio, microwave oven, TV remote, lamp, UV lamp, dental X-ray); `h656`, `na589`, `mw`: a marker at 656.3 nm, 589.0 nm or 2.45 × 10⁹ Hz (no wavelength: the you do's answer); `trends`: three rows, wavelength longer → shorter, frequency lower → higher, energy per photon less → more | 6, 8, 12 |
| waves (2) | two, pass | light A (λ 152 px) over light B (76 px), each with "one wavelength (λ)", and a dashed "a point"; `pass` plays 1 s: both move 304 px, "same distance, same time", and the chips "2 tops passed" and "4 tops passed"; "Slowed down. Not to scale." | 7 |
| photons (10) | packets, bars, pair, e-red, e-violet, uv-q, uv, lamps, fade, each | packets (a short wave in its envelope, inner wavelength in proportion to λ) for red 656.3, blue-green 486.1 and violet 410.2 nm; `bars`: energy per photon in proportion to E; `pair` to `uv`: the red and violet packets with "E = ?" then their energies, the UV lamp's 254 nm packet (false color, dashed keyline) and the bars with 7.82 × 10⁻¹⁹ J; `lamps`: a bright red lamp (12 packets) and a dim UV lamp (3) on one dye card with two patches; `fade` plays 1 s: only the UV patch fades, "no change" and "faded"; `each`: the chips "many photons, each about 3 × 10⁻¹⁹ J" and "few photons, each 7.82 × 10⁻¹⁹ J" | 9, 10, 11 |
| flame (4) | burner, li, na, ba | a burner with its pale blue flame and inner cone, a wire loop on its grip held in the flame, "burner alone: pale blue"; then lithium chloride red, sodium chloride yellow-orange, barium chloride yellow-green; the badge "Simulation only." | 14 |
| scope (5) | cont, emis, ask, abs, same | a source, (a cell of cooler gas), the slit, the grating and the eye on one axis, and "what you see" on a 400 to 700 nm strip: a light bulb's continuous spectrum, glowing hydrogen's four bright lines, "?", cooler hydrogen's four dark lines on a rainbow, and `same`: both strips with the lines joined by dashes, "same wavelengths"; "Simplified." | 15 |
| levels (9) | ladder, up, drop32, ask42, drop42, e32, e42, ask52, all | hydrogen's levels n = 1 to 6 to scale in E_n above a break, "n = 1, ground state", the electron (a 60 px `--an` disc); `up`: "energy from electricity", "excited state"; `drop32` plays 1 s: the electron drops 3 → 2 and a red packet leaves, "photon: 3.03 × 10⁻¹⁹ J, red line, 656.3 nm"; `ask42`, `drop42` (1 s): 4 → 2, blue-green, 486.1 nm; slide 17's stills: the drops 3, 4, 5 and 6 → 2 with their energies, and `all` the strip of the four lines under them | 16, 17 |
| prints (5) | library, mystery, match, lamp, sun | strips of hydrogen, helium, sodium and mercury on one 380 to 720 nm scale; a mystery lamp with its five values; `match`: "all five lines match"; `lamp`: a street lamp's yellow pair with the inset "589.0 and 589.6 nm", 587 to 592 nm; `sun`: sunlight with its dark lines, "Simplified. The real Sun shows thousands of dark lines." | 18 |

Every number on a canvas is computed in `sims-24` from C, H, E_n and the reading's lines; `facts.js` works each one again. No stage
shows an answer before its frame: 17 stages carry no answer (`facts.js` `NO_ANSWER`, run on the bench and in the deck), among them
`mw` (no wavelength), `uv-q` ("E = ? J"), `ask42`, `ask52`, `scope` `ask` and `prints` `mystery`.

**Motion, reduced motion and the rest-capture rule** (kept from 2.2 and 2.3).
- **Five plays of 1 s** (`PLAY_MS`): `stove` `spill` (from `start`), `waves` `pass` (from `two`), `photons` `fade` (from `lamps`),
  `levels` `drop32` (from `up`) and `levels` `drop42` (from `ask42`); measured 1012 to 1019 ms on the bench. A play stage entered from any
  other stage is a tween; every other stage change is a 700 ms tween (measured 713 to 718 ms). No live stage.
- **2.2's play controller**: a press during a play lets it finish, rests 0.3 s (measured 316 to 366 ms), then goes on; a double press
  shows the skipped stage at once, then plays the latest; Back ends a play at once (the bench asserts each, and samples every play at 0,
  0.25, 0.5, 0.75 and 1 s: the drips outside the wall, the waves the same distance, the packets on their lanes, the electron on its drop
  line).
- **`levels`**: a change that is not a play moves the electron by a jump (a cross-fade), never a slide between levels.
- **The rest-capture rule** (2.2's R1): every play ends before the walk's capture (1 s against 1.1 s), so every walk shot and every
  contact sheet shows its frame at rest. The walk reports 139 of 139 frames at rest in both themes, 0 waited past the 1100 ms floor.
- **Reduced motion**: each play is one jump to its end state (5 of 5 on the bench); revealed blocks do not fade; Back restores the state.

**The color code** (2.1's Unit 2 code, `docs/handoff-2-1.md`, with 2.2's `--neu` and `--glow`; 2.4 adds the lesson tokens `--h-glow`
(2.1's) and a dark `--e`, and these lesson constants).
- **Light in its own color**: every visible wavelength is drawn in 2.1's `wl2rgb` (the reading's), so red 656.3 nm is `#ff0000` and
  the strips, the bar's visible band, the packets and the ladder's drops share one mapping.
- **Ultraviolet in false color**: `#8a7fd6` below 380 nm, always with a dashed `--ink` keyline and the caption "UV light, shown in false
  color" wherever UV is drawn.
- **Line keylines**: a bright line on the black strip `#0b0b12` has a 2 px `#8d93a6` keyline (2.1's); a dark line on the rainbow has a
  2 px `#eef0f6` keyline (2.4's, since `#8d93a6` reached only 2.6 : 1 on the band's blue). Pairs under 3 nm are one mark at their mean.
- **Fixed drawing colors** from the lesson sheet: the fireworks (strontium `#ff2030`, barium `#b6e64a`, sodium `#ffa21a`, copper
  `#4f8dff`) on the sky `#0b0d1a`; the flame salts (lithium chloride `#ff2d55`, sodium chloride `#ffa21a`, barium chloride `#b6e64a`);
  the burner's pale blue `#9cc8ff`; the stove's cores `#3d7bff`; the dye `#b8327a`, fading 78 % toward white; the lamp's bulb `#fff1b8`
  with a fixed `#1b302e` filament (round 01b: `--ink` made it 1.02 : 1 in dark).
- **Slide 5's legend** keeps 2.1's six entries and caption word for word (`chem.js` reads them from `unit2/slides-2-1.html`).

Contrast (WCAG ratio; `scratch-check.js` on the bench for the canvas, a scripted pass over every frame of the deck for the slide text,
26 colour pairs a theme, every text 34 px or more; text 4.5 : 1, marks 3 : 1; the full list is `workshop/artifacts/02/contrast.txt`).
Light / dark:

| What | Light | Dark |
|---|---|---|
| slide text: `--ink`, lowest / `--muted`, lowest / `--accent`, lowest | 11.60 / 5.90 / 6.98 | 12.16 / 6.96 / 7.09 |
| check feedback, right (`--ok`) | 6.17 | 8.60 |
| legend "+", "−", "g", "#" | 5.47 / 6.79 / 6.23 / 7.01 | 7.97 / 8.81 / 10.39 / 8.38 |
| canvas labels `--ink` / `--muted` on the panel | 13.80 / 7.02 | 14.38 / 8.23 |
| word chips / count chips / the badge | 12.65 / 5.60 / 6.13 | 14.25 / 5.48 / 6.30 |
| fireworks labels `#eef0f6` on the sky / "?" on the strip | 16.96 / 17.21 | 16.96 / 17.21 |
| marks: "−" on `--an` / `--an` discs / waves and light path | 6.79 / 11.15 / 8.13 | 8.08 / 7.99 / 8.38 |
| packets' keyline, UV keyline, outlines, levels and arrows (`--ink`) | 13.80 | 14.38 |
| hydrogen tube keyline on `--h-glow` | 9.34 | 5.32 |
| lamp filament on the bulb / the bulb's edge on the panel | 12.28 / 13.80 | 12.28 / 14.71 |
| spectral lines through their keyline (20 wavelengths, bright and dark) | lowest 4.81 (a dark 706.5 nm line on the band's red) | the same |

Reported, not gated: UV `#8a7fd6` on the light panel 3.42 (its keyline separates it); the UV lamp icon's dashed keyline on its own fill
2.97 in dark (13.46 against the panel); the burner's pale blue 1.72 as a fill (its outline about 3.9); the stove's cores 3.80; the
fireworks on the sky 5.06 to 13.26. Under the targets, all from the shared kit: the stepped-back wrong options and the legend's "O"
(below, "For the kit's owner").

**The drawings and their physical sense** (each assertion runs on the bench at every stage and room, and in the deck through `chem.js`;
the coordinates come from each animation's `meta()`).
- **The stove** (`stoveGeo`): the pot's bottom rests on the grate (bottom height 122, grate top 122, 0 px apart); the four arms reach
  from radius 92 to 236, under the pot's edge (radius 160); 12 flames, each based on its port on the cap's rim (radius 118), their tips at
  height 110, below the pot's bottom; the flame ring spans the pot's bottom; on `spill` the two drips run down the outside of the wall
  (radius 162) from the rim to the bottom edge and fall onto the flames at 0° and 30° (landing at height 86.5, inside the flame); only
  those two flames turn yellow-orange.
- **The fireworks** (`fireGeo`): four bursts of 240 px, outer radii 119.8 px or more apart, 144 rays at most 0.17° off radial, each
  label under its burst.
- **The spectrum** (`emGeo`, `markerGeo`): the regions in the reading's order with no gaps, visible light 160 px, red (700 nm) toward
  infrared; the wave's local wavelength falls strictly (129 to 16.9 px over 20 samples); each source under its own region; the markers at
  656.3 nm (x 355.6) and 589.0 nm (x 389.3), worked within 1 px; `mw` reads "2.45 × 10⁹ Hz" and no wavelength.
- **The waves** (`wavesGeo`): λA = 152 px = 2 λB; both move 4 λB = 304 px; the counts 2 and 4 from distance ÷ λ and from the crests that
  pass the point.
- **The photons** (`lampsGeo`): inner wavelengths in proportion to λ (red 30, blue-green 22.2, violet 18.8, UV 11.6 px, within 5 %); bar
  heights in proportion to E (within 1 px); `lamps`: 12 red and 3 UV packets on straight lanes from each lamp to its own patch; only the
  UV patch fades.
- **The burner and loop** (`flameGeo`): the flame's base on the barrel's mouth (0 px), centred; the inner cone inside the outer flame;
  the loop's centre inside the outer flame and the whole loop above the cone's tip (loop bottom 174.5, tip 206.5); the grip outside the
  flame (416.9 against 551.1); the air hole on the barrel below the mouth.
- **The spectroscope row** (`scopeGeo`): source, cell, tube and eye on one axis (within 2 px), in the order source < cell < slit <
  grating < eye; every line at its wavelength within 1 px; on `same` the bright and dark lines line up within 1 px, joined by four
  dashes; `ask` shows no line, only "?".
- **The ladder to scale above a break** (`ladderGeo`): the levels' y linear in E_n (worst 0.04 px), the gaps shrinking upward; every
  arrow from level line to level line and, if it does not cross the break, as long as its gap to scale (within 1 px; `up`'s broken arrow
  exempt); the electron centred on its level; the drops work out to 3.03, 4.09, 4.58 and 4.84 × 10⁻¹⁹ J, at λ 656.1, 486.0, 433.9 and
  410.1 nm against the reading's 656.3, 486.1, 434.0 and 410.2.
- **The strips at their wavelengths** (`printsGeo`): every line or pair mark on the shared 380 to 720 nm scale, at most 0.08 px off
  (sodium's pair at 589.3, mercury's 577.0 and 579.1 at 578.05); the mystery lamp's lines on mercury's (0 px); the inset's 0.6 nm as
  45.6 px (worked 45.6); the Sun's dark lines at hydrogen's four and at sodium's mark, and none at 587.6 nm.

**The zoom parts** (fix rounds 01a and 01b, step 02; each rule is asserted by `facts.js` on the bench and in the deck).
- **The sources as column bands** (01a, `srcPartsGeo`): on one row (slides 6 and 12) each source's part is its icon and label; on two
  rows (slide 8) each is a column band pushed straight into `X.U`, the first row's from 4 px under the marker row (or the bar) to 13 px
  over the second row's icons, the second row's from 4 px under that to 8 px under its labels, 6 px beside icon and label. No two parts
  meet; no crop with its clip pad takes in another source's icon or label; 12 px or more at 1920 × 1080 from a first-row label to the icon
  under it (the row spacing `sr` 38 px).
- **The drops** (01a, `dropPartsGeo`): each drop's part is its energy label plus 6 px each side, from 12 px above the top row to 16 px
  under n = 2; no other level's label within 30 px of its start line.
- **The bar, the visible band and the marker** (01b, `barPartsGeo`): built from their content boxes (`pend`, then `snug` after the
  caption is drawn), no clip pad; margins min(4, gap ÷ 3) above, 2 gap ÷ 3 below, gap ÷ 2 at the sides. The bar's part holds the seven
  region names, the band's "visible light", the marker's its pointer, its value and its region's name; no crop of the three cuts a name,
  value label or caption. **The marker's left edge**: a marker part over the bar's middle starts at min(its own x0, the bar's x0 − 8), so
  the crop code's corner rule (below) cannot grow it over the panel's border.
- **The band part dropped on slide 6 f2** (step 02, the teacher's judgment call 6): with the names on one row the band's part, widened
  to the bar, gave the bar's picture again, so it is not made (`Lo.o.nr>1`); slides 8 and 12 (names on two or more rows) and slide 6 f0
  (`visible`, the nm scale's band) keep theirs. Slide 6 f2 cycles 10 units (was 11).
- **The pot part holds the whole pot** (step 02's crop probe, `potPartsGeo`): the pot's outline is recorded as one clear-filled path
  (nothing drawn), so `fitCrops` keeps the part whole; before, on `start`, it stopped above the grate arms and cut the pot across its body.

**The data and its sources** (the reading `unit2/reading-2-4.html` and the lesson sheet; `facts.js` reads them and works every printed
value again; three significant figures, each step from the rounded value a student carries).
- **Constants**: c = 2.998 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J·s, E_n = −2.18 × 10⁻¹⁸ J ÷ n² (drawing and drops only, never printed as a
  level).
- **Slide 8**: hydrogen's red 656.3 nm = 6.563 × 10⁻⁷ m, f = 4.57 × 10¹⁴ Hz; sodium's 589.0 nm, f = 5.09 × 10¹⁴ Hz; the microwave oven's
  2.45 GHz = 2.45 × 10⁹ Hz, λ = 0.122 m, about 12.2 cm (slips 8.17 m, f ÷ c, and 1.22 × 10⁸ m, GHz not changed to Hz).
- **Slides 9 and 10**: red 656.3 nm 3.03 × 10⁻¹⁹ J; blue-green 486.1 nm 6.17 × 10¹⁴ Hz, 4.09 × 10⁻¹⁹ J; violet 410.2 nm 7.31 × 10¹⁴
  Hz, 4.84 × 10⁻¹⁹ J; the germicidal lamp's 254 nm: 1.18 × 10¹⁵ Hz, 7.82 × 10⁻¹⁹ J, about 2.6 times a red photon's (slips 7.82 × 10⁻²⁸
  J and 1.18 × 10¹⁵ J).
- **Slide 11's table** ("Light across the spectrum"): KUT radio 9.05 × 10⁷ Hz, 3.31 m, 6.00 × 10⁻²⁶ J; microwave oven 2.45 × 10⁹ Hz,
  12.2 cm, 1.62 × 10⁻²⁴ J; TV remote 940 nm, 3.19 × 10¹⁴ Hz, 2.11 × 10⁻¹⁹ J; hydrogen red and violet; germicidal UV.
- **Slide 13**: KUT 90.5 MHz = 9.05 × 10⁷ Hz, λ = 3.31 m (slip 0.302, f ÷ c).
- **Slides 16 and 17**: the drops 3, 4, 5 and 6 → 2: 3.03, 4.09, 4.58 and 4.84 × 10⁻¹⁹ J; the you do 5 → 2: f = 6.91 × 10¹⁴ Hz, λ =
  4.34 × 10⁻⁷ m = 434 nm (slips 2.30 × 10⁶ m and 6.91 × 10¹⁴ m).
- **The lines** (nm, in air): hydrogen 656.3, 486.1, 434.0, 410.2; mercury 404.7, 435.8, 546.1, 577.0, 579.1; sodium 589.0 and 589.6
  (0.6 nm apart); helium 447.1, 471.3, 492.2, 501.6, 587.6, 667.8, 706.5; lithium 670.8 (the reading's text).
- **History** (slide 18's Sun): in 1859 Kirchhoff matched two of the Sun's dark lines to sodium; in 1868 a new yellow line, 587.6 nm,
  seen in light from the Sun's edge during the eclipse, led to helium. It was a bright line, so the Sun's strip draws no line there.

**The Unit 2 form** (`audits/xcheck-unit2.js`, `blueprint.form` `"unit2"`; 2.2's handoff, "The Unit 2 form for the shared section").
2.4's registry entry: `"blueprint": {"section": "l25", "next": "case", "form": "unit2", "teks_rows": {"C.6(C)": ["2.4.1", "2.4.2",
"2.4.3", "2.4.4", "2.4.5", "2.4.6"]}}`, `matrix` 2.4.1 to 2.4.6, `periods` [[1, 12], [13, 25]], `"checks": 11`. The form reads 2.4's
block of `l25` in `unit2/blueprint.html`, its line 266 "Deck: 25 slides" (unchanged at step 02: the deck has 25), the two periods
from the lesson map (line 166), the objectives 2.4.1 to 2.4.6 (C.6(C)), the reading's section map and the matrix row C.6(C). Each
objective is reached by a footer and by a slide with a check (2.4.1 slide 6; 2.4.2 slides 7 and 8; 2.4.3 slides 9 to 11; 2.4.4 slides
14, 15 and 20; 2.4.5 slides 16, 17 and 21; 2.4.6 slides 18 and 22). Step 02: xcheck 107 of 107.

**The layout lessons**.
- **Stacked options.** A check marked `data-lay="row"` whose options overflow its card is stacked by the shared runtime (`02-runtime`,
  line 275): slides 6 (`s06s-check`), 8, 10 and 17. The layout audit counts 32 visible option lists, 28 stacked and 4 in a row, never
  2 + 1.
- **The region names on two rows.** In a narrow room `emSpectrum` sets the names on two rows (three visual rows on slide 8, where
  "visible light" takes two lines), each on a tick to its region, and the source labels on two lines. The bar's part holds every row;
  the band's the lower rows only (so it stays on slides 8 and 12).
- **The source row on two rows** (slide 8): the second row sits `sr` = 38 px below the first (34 px in the tighter spacing), so an icon
  is never read with the label above it, and the zoom parts are column bands (above).
- **The readability audit's periods.** A line that ends in a period counts as prose (the 35-word budget and the grade-8 limit). Slide
  12's two thread lines, slide 24's six targets and slide 25's "Next lesson: Arranging electrons" have no final period; with them those
  slides measure above FK 8 (the targets' own words give 10.0). Terms and their Spanish moved from the rule cards of slides 6, 9 and 15
  into word chips under the cards, which brought slide 6's card from grade 9.6 to 7.5.
- **The d3 caption band** (three 44 px lines) on slides 6 and 16, where the prediction or the answer with its three chips needs three
  lines.
- **Left as they are (the teacher's word):** slide 2 f3's last word alone on its line; the wrong options' stepped-back contrast (shared).

## For the kit's owner

Nothing here was changed in a shared part or an audit; each item is for whoever owns them.

- **(a) Stepped-back wrong options in the dark theme.** After an answer the shared runtime sets the wrong options to opacity 0.40. In
  2.4's dark theme their text measures **2.44 : 1** (s17f9, "2.30 × 10⁶ m"), **2.47 : 1** (the letter badges, s6f4) and **3.41 : 1**
  (s6f4, "Microwaves in an oven"); in light 1.85, 2.27 and 3.49. They are meant to read as set aside, and the right option and the
  feedback stay at full contrast. Re-blended from their full-strength colours, at opacity 0.60 the six pairs measure 2.66, 3.82 and
  5.92 in light and 3.82, 4.45 and 5.96 in dark; 4.5 : 1 for every pair takes about 0.86 (the weakest is the `--muted` option text
  `#4b5c57` on `#f1f5f2` in light; dark alone needs 0.68), so meeting the text target needs the fade near full strength, or another
  cue for a set-aside option; a call for the kit's owner.
- **(b) The Unit 2 legend's white "O".** The legend (2.1's, copied word for word into every Unit 2 deck) draws "O" in white on
  `#e3332a`: **4.40 : 1** in both themes, under the 4.5 : 1 text target. A slightly darker red would clear it (`#d42f27`: 4.96 : 1 with white;
  the kit's dark ink `#10201c` gives only 3.83; black gives 4.77); changing it means changing the legend in 2.1 to 2.5 together.
- **(c) The slide 13 f1 pixel difference.** One anti-aliased row of the light walk shot of s13f1 (y 709, x 100 to 254, at the top
  edge of the second question row) reads blue 243 in some runs and 242 in others, one level: 243 in step 01's P3 run, 242 in round
  01a's, 243 in round 01b's and in step 02's run after item 1, 242 in step 02's final suite. The frame is DOM only, with the live timer;
  no canvas, and no text or style of it changed between those runs, so it changes between runs, not between builds. The cause was not
  found; it cannot be seen. In step 02 the dark walk's s3f2 also differed once, in 6 px at the end of the live countdown bar (timing).
- **(d) The crop code** (`fitCrops`, `enclose` and `apart`, 2.3's, copied unchanged into `sims-24`):
  - `enclose` widens a part to any non-path box whose centre lies inside it. The bar's outline is a box whose centre is the bar's
    middle, where the visible band is, so the band's part grew to the bar's full width: on slide 6 f2 it gave the bar's picture again
    (the reason for judgment call 6).
  - `apart` grows the larger of two parts whose top-left corners lie within 3 px of each other by 6 px on every side. The marker's part
    and the band's shared a corner, so the marker's grew over the panel's border (the 2 px stroke at x = 3) and showed a sliver of it;
    2.4 starts a marker part 8 px left of the bar to keep the corners apart.
  - `fitCrops` shrinks a part away from any path that crosses it unless the part's own paths would be cut, and it records an ellipse as
    max(rx, ry) each way, so a drawing made of ellipses (the pot) is not its part's own and can be cut; 2.4 records one clear-filled
    path over the pot. A crop rule that treats an ellipse as its real box, and a flag for "this part holds this drawing whole", would
    make both workarounds unneeded.
  - No audit finds a crop that cuts a drawing: the zoom audit measures text only. Deck 1.2's crop probe (a screenshot per clipped state and
    the ink along each clip edge) found the pot; it lives in the workshop branch's history (`ee5a2d3f:workshop/artifacts/02a/ref/`).

**What 2.5 reuses** (lessons never import each other: copy the parts).
- **The helpers**: `content24.py`'s `nb_text()`, `nb_fb()`, `nb_html()` (no-break joins), `eqline()` (a working breaks only after "="),
  `sig()`, `P()` and `nm_m()` (three significant figures, each step from the rounded value; a wavelength in nm to meters with the
  reading's digits); `sims-24`'s `wl2rgb` with the UV false color, `wavy()` and `kArrow()` (2.1's photon and colored arrow), the packet,
  the keyed line strip, `sdisc()` and `electron()`, the text runs with powers of ten (`textRuns`, `line`, `lab`), the word chip
  (`wchip`), `pend`/`snug` for parts built from their content boxes, and 2.2's play controller with `PLAY_MS`; `chem.js`'s rest-capture
  and one-line-box checks as patterns.
- **The form**: the `"unit2"` form above, an entry like 2.4's with `"section": "l25"`, `"next": "case"` and 2.5's `teks_rows`
  (`{"C.6(E)": ["2.5.1", … "2.5.4"], "C.5(B)": ["2.5.5", "2.5.6"]}`, two periods); write the block's "Deck: N slides" in the lesson's
  last step (the blueprint says "Deck: 23 slides").
- **The bench method**: `gen_scratch.py` (every stage in the room its slide gives it), `scratch-check.js` with `facts.js` (both themes,
  reduced motion and motion on, the per-stage facts, the no-answer list, the geometry of every apparatus drawn, the zoom part rules), the
  bench suite (`--only walk,back,fonts,layout,zoom,render3d`) and extras by hand; then the crop probe on the deck and a look at every
  zoom part of every animation at full size.
