# Unit 7 deck 7.1: handoff

**Deck.** `unit7/slides-7-1.html`, Lesson 7.1 The kinetic molecular theory (TEKS C.10(A)): 26 slides, 179 frames, 11 checks (slides 6
to 12 and 15 to 18, answer letters C, A, B, C, B, A, C, B, A, C, B) and 3 Predict-now questions on slide 4 (B, C, A; revisited on slide
24); period 1 = slides 1 to 13 (46.5 min), period 2 = 14 to 26 (46.5 min), per-slide minutes in `parts/lessons/7-1/budget.json` (period
1: 0.5, 2.5, 3.5, 2, 2.5, 4.5, 4.5, 4, 4.75, 5, 4.25, 5, 3.5; period 2: 2.5, 4.5, 5.5, 5, 3.75, 7, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5).
Built by `python3 build.py 7 1` from `parts/shared/` and `parts/lessons/7-1/` (markers `01-head-71`, `css-71`, `02-runtime`,
`02b-shared`, `sims-71`, `slides-71`); audited by `python3 suite.py 7 1 --theme both` (add `--matrix` once per workshop). Step 02's run with
it, on md5 5cce4e8e802a15ef79aaeb615c79b0d4: 23 of 23 pass (17 audits; walk, back, zoom, layout, contact and zoomsheet in each theme),
xcheck 127 of 127, chem 219 checks (also 219 run alone in dark), layout overlap 0 in both themes with no baseline, zoom 610 zoomed
states a theme and its matrix 12 combinations of 242 states (2,904) a theme with 0 fails (`workshop/artifacts/02/`). The rejected older
deck is `unit7/old-slides/slides-7-1.html` (md5 3e2a6b4a338170bb75c054a549a7ca7d, 947,657 bytes, as recorded at setup) and was never
read; `unit7/old-slides/README.md` ends with the active-deck line "The active decks live in `unit7/` (`unit7/slides-7-1.html`)." and
the line "The 7.2 to 7.6 decks in `unit7/` are still the earlier versions and move here when they are rebuilt." 7.1 is the first Unit 7
deck: 7.2 to 7.6 start from this file (the engine, the color code, the bench) and from `docs/handoff-6-6.md` and the earlier handoffs it
names (templates, the routines, the zoom crops, the motion rules).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 7.1 the timers are on slides 3 (60 s, the launch's starter "I think the scent takes minutes because ____." with its bank "bump
into, path, still air, slow down"), 13 (90 s, the write step "A gas can be squeezed because its particles ____." with its bank "tiny,
far apart, empty space, touch"; the end of period 1), 14 (90 s, the warm-up's three frames with the bank "3, hit, lighter, faster,
293"), 19 (4 min, the you-do), 21 to 23 (30, 60 and 90 s each: think, talk, write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/7-1/sims.html`): ten animations on one particle engine (`pbox`) and one kinetic theory module (`kt`),
45 stages on 14 hosts. The deck places all 45 (`chem.js`: every stage placed, the stage order per host).

| Animation | Stages | Slides (hosts) |
|---|---|---|
| hockey (4) | still, glide, many, crowd (the hook, no chemistry: an air-hockey table, one puck gliding at a constant speed, then twelve pucks spreading from one end) | 2 (`s02-sim`) |
| room (4) | room, fly, wait (the launch: the room 8 m wide, "vanilla extract" on the desk, a student; one air molecule flies across at 500 m/s, 0.016 s), currents (the heater's air currents carry three scent discs) | 3 (`s03-sim`: room, fly, wait); 16 (`s16-sim2`: room, currents) |
| gasBox (12) | fill: fill/still, fill/play, hits; warming: t150/still, t150, t300, t300/bar; two gases: mix/still, mix/play, mix/bars; summary: sum/still, sum | 6, 10, 11, 13 (`s06-sim`, `s10-sim`, `s11-sim`, `s13-sim`) |
| syringes (3) | still, push, inside (air and water syringes, the "same push", the close-ups "far apart" and "touching") | 8 (`s08-sim`) |
| spacing (2) | cell, ruler (one nitrogen molecule's average space in air to scale, 3.44 nm, and the ruler of nine diameters) | 9 (`s09-sim`) |
| speedChart (4) | n2, n2/rms, both, both/rms (the Maxwell–Boltzmann bins at 25 °C from √(2RT/M), not counted; the rms lines 515 and 1,363 m/s) | 12 (`s12-sim`) |
| path (3) | still, play, count (one ringed molecule, its trail of straight segments, its disc-disc collision count) | 15 (`s15-sim`) |
| diffuse (4) | still, play, noair/still, noair (six ethanol molecules creep through 22 nitrogen; without the air they fly across) | 16 (`s16-sim`) |
| realGas (5) | room/still, room, squeeze, cold, stick (the moving wall, 300 K to 80 K, the attraction switch, the touching chip) | 17 (`s17-sim`) |
| rootChart (4) | start, ido, wedo, youdo (the √(6Dt) curve of ethanol in air, D 0.129 cm²/s, and the worked points) | 19 (`s19-sim`) |

The 19 live stages: hockey glide and crowd; room currents (a scripted live clock); gasBox fill/play, hits, t150, t300, t300/bar,
mix/play, mix/bars, sum; path play and count; diffuse play and noair; realGas room, squeeze, cold and stick. Every other stage is a
still or a tween (`dur` 700 ms; the room's flight and the syringes' push play about 2 to 3 s with eased ends).

## The `pbox` engine: the contract for 7.2 to 7.6

**Where it lives.** `pbox`, its controller `chainRun` and the host glue `engine()` / `liveSim()` live in
`parts/lessons/7-1/sims.html`, between the markers `/*PBOX-BEGIN*/ … /*PBOX-END*/` (the engine and the controller) and
`/*MODELS-BEGIN*/ … /*MODELS-END*/` (7.1's instances). They are lesson code, not shared code. A 7.2 deck copies them into its own
`parts/lessons/7-2/sims.html` (lessons never import each other). A later kit step may move `pbox` to `parts/shared`, but only with the
managing session's word: shared parts are frozen while the parallel workshops (1.1, 2.1, 3.1) run.

**The model and its units.** A box `{W, H, xR, wv, div, P}`: `W × H` in nm (the hockey table in px), the right wall at `xR` moving at
`wv` (nm per screen second), an optional divider at `x = div`, and discs `P` `{x, y, vx, vy, r, m, k, i}`: position in nm, velocity in nm
per screen second, the drawn radius in nm (the drawn factor × the kinetic diameter ÷ 2), the mass (the molar mass in g/mol; only ratios
matter), the species key `k` (`N2`, `He`, `EtOH`, `puck`) and the index. A drawing multiplies by the slide's px per nm (`k`) and adds the
box's inner corner. Model time is screen time: the slowdown is folded into the velocities (`vscr(sp, T, slow)`, nm per screen second).

**The step.** `pbox.step(B, h, env)` advances `h` screen seconds, event-driven: `next()` finds the earliest contact within the time
left (each wall, the moving right wall at its own speed, the divider, and every approaching pair by the exact quadratic), every disc
moves to it, the contact is resolved, and the search repeats until `h` is used. Discs touch but never overlap (least gap 0 at every
sampled moment over every bench run). The controller calls it only in whole sub-steps of `H = 1/120` s (below), so a run is the same at
any frame rate. A guard of 4,000 events per step ends in `apart()` (parts any overlapping pair, pulls every disc inside): never met
(`B.stuck` 0 over an offline Node run of every chain, 60 to 240 s each, step 02; `workshop/artifacts/02/engine-stuck.txt`).

**Contacts.** Elastic. A disc-disc contact exchanges the normal velocity components by mass (1D elastic formula along the line of
centres); the tangential parts stay. A fixed wall reverses the normal component; the moving right wall reflects `v → 2w − v` (`w` its
speed, so a wall moving in adds speed and one moving out takes it away); the divider reverses `vx`. `env.hit(p, side, at, t)` is called
for every wall contact (side `L`, `R`, `T`, `B`; `at` the coordinate along the wall in nm; never for the divider), `env.coll(a, b, t)`
for every disc-disc contact. `env.attr {range, acc}` (realGas `stick` only) adds a constant inward push to each pair closer than
`range` nm, split by mass: a square-well pull, not a potential, enough to make the slow molecules cling.

**Seeds and bit-portable arithmetic.** `pbox.rng(seed)` is mulberry32; there is no `Math.random` and no clock anywhere in a model.
`gauss(r)` is Irwin–Hall (the sum of twelve uniforms less 6). The engine and the models use only + − × ÷ and `Math.sqrt` (IEEE 754
rounds these exactly), never `log`, `exp`, `cos`, `pow` or `hypot` (which may differ in the last bit between engines), so Node and
Chromium compute the same trajectories bit for bit and the bench's offline lists equal the browser's. (`kt` uses `exp` and `pow` for
the charts; no trajectory reads them.) `place()` puts discs at random in a region, each at least `gap` nm from every other disc and the
walls (40,000 tries, else it throws); `speeds()` draws Gaussian velocities, removes each species' net momentum (more than 2 discs) and
scales each species to its exact target rms (2D speed). `make(o)` = place with `rng(seed)` + speeds with `rng(seed × 7919 + 1)`.

**Chains, rest twins and the 0.25 s gap rule** (`chainRun(cfg)`). Every live stage belongs to a chain, one slide's run of live stages
(`cfg.chainOf(stage)`); its rest twin is the still stage before it (`cfg.restOf`). The model's contract (`GBM`, `PBM`, `DBM`, `RBM`,
`HBM`): `chainOf`, `restOf`, `fresh(chain, stage)` (a new box at the seeded start), `enter(B, stage, fresh)` (sets `B.prog` for the
stage), `tick(B, h)` (one sub-step), `snap(stage)` (the stages and seconds of the reduced-motion snapshot).
- A rest stage draws its chain's seeded start, built once from the seed, never from the clock: Back to a rest frame restores it
  exactly (the back audit: 179 forward, 179 back).
- Entered from its rest twin, from another chain or on a slide change (`liveSim` resets the controller when its slide becomes active),
  the chain starts again from that seeded start, so it opens at rest; its playback rate `B.rho` eases from 0 to 1 over `RAMP = 0.8` s
  of the chain's own time with the runtime's cubic ease (`ease()`, copied). A stage change inside a chain keeps every disc where it is.
- `live(stage, clock, paused)`: the time since the last paint, in whole steps of `H`; the remainder waits for the next paint. A gap over
  0.25 s, a paint with no clock change, or a hidden host (`paused`) counts as no time, so the motion resumes where it was without a jump.
  The runtime's `info.t` resets at every stage change and is not used; the chain keeps its own time `B.tf` (screen seconds) and step
  count `B.n`; `B.prog.t` is the stage's own time scaled by `rho`.
- `hidden(host)`: an ancestor `.blk` without `.on` (a card covering the picture, a step-back). A hidden host's paints are left out of
  the motion checks.
- `engine(host, M).box(I, g)` chooses what a paint draws: a rest stage its seeded start; a live stage on screen with motion on the
  chain; reduced motion, a stopped slide or a dry render (`I.dry`, or a canvas that is not the host's) the stage's snapshot (or the
  running chain's box as it is); no dry render ever moves the model.

**Temperature and the thermostat.** A gasBox stage that changes the temperature eases it from `T0` to `T1` over `dur = 1.0` s
(`ease`), and every speed is scaled by √(T₂ ÷ T₁) at each step as the set temperature moves, so the rms follows √T. The walls hold
the set temperature with a Berendsen thermostat per species, `pbox.thermo(B, h, rms, tau)`: each species' velocities times
λ = √(1 + h/τ × (target² ÷ rms² − 1)), λ² clamped to 0.64 to 1.56. τ: gasBox 1 s (the mix 0.25 s, which holds helium and nitrogen at
one temperature with 8 + 8 discs), path and diffuse 3 s, realGas 0.5 s (squeeze 0.1 s, stick 0.3 s). realGas's `cold` eases the set
temperature from 300 to 80 K over 2.0 s and lets the thermostat carry the speeds (no √ scaling), while the wall moves back over the
same 2.0 s; `squeeze` moves the right wall in to a third (232 px of 696) over 3.0 s.

**The hit record and the marks** (gasBox `hits` and `sum`; plan section 3, review 01 finding 1, brief 01a F1). Each wall hit is pushed
to `B.hits` as `{side, at, t: B.tf, k}` (the last 80 kept). A paint draws every hit of the last 1.2 s as a mark: a 6 px `--an` arc
with round caps and joins, just outside the wall line, centred where the disc hit, opaque for 0.6 s and then fading to 0 over 0.6 s
(`MARK.hold`, `MARK.fade`, `markAlpha`). `MARK` is computed from four numbers measured from the inner edge the discs move in: chord
64 px (a disc is 60 px), ends 10.5 px out (their caps 7.5 px out, 3.5 px clear of the 4 px wall), middle 14.5 px out (radius 130 px,
sagitta 4 px), outer edge 17.5 px out (`MARK.span`, the box's mark margin). The arc is drawn as a polyline through 17 points
(`markPts`) so that `drawn()` records its tight bounds. The flat arc is set by slide 6's band: 17.9 px of room above and below the box.
Clearances (every paint of a 60 s bench run): 7.5 px from a disc's edge, 3.5 px from the wall, 12.4 px from the panel's border. On
the deck about 10 marks are seen (opacity over 0.5) at a time (`hits` mean 10.0, `sum` 9.6; `workshop/artifacts/01a/marks.txt`). The
legend swatch beside the box is the same arc (chord 48 px) beside a 60 px wall line (4 px `--ink`); slide 5's legend and slide 7's
postulate-3 icon draw it as SVG (brief 02 F5: a 6 px `--an` arc, round caps, beside an `--ink` wall line; the icon's 4.8 units at 1.25
slide px a unit are 6 px).

**The touching count and its one-second chip** (realGas; brief 01a F2). `RBM.touching(B)`: the molecules within 1.15 × the sum of the
radii of a neighbour (centre to centre). `RBM.tally` adds the count of the moment after every step of 1/120 s and every 120 steps (one
second of the chain's own time) sets `B.shown` to the rounded mean; `RBM.shown` returns it, or the count of the moment in the chain's
first second and on the rest frame. The chip "touching a neighbor: n of 12" shows `shown`; the dashed attraction lines on `stick` and
`meta().cur.touching` keep the count of the moment (`meta().cur.touchingShown` is the chip's). Settled values: room 1 to 3, squeeze 7 to
9, cold 1 to 3, stick 12 (bench means after 20 s: 2.1, 8.1, 2.3, 11.9).

**Reduced motion.** Each live stage draws a fixed snapshot: `ctl.snap(stage)` runs the chain from its seed, stage by stage, for the
seconds `cfg.snap` gives (gasBox `fill/play` 6 s, `hits` 6 + 4 s, `t300/bar` 6 + 4 + 2 s, `mix/play` 8 s; path 10 s, 10 + 8 s; diffuse
20 s; realGas room 6, squeeze 6 + 5, cold 6 + 5 + 6, stick 6 + 5 + 6 + 20 s; hockey 2.2 and 6 s), cached per stage, so the same
picture at 600 ms and 1,500 ms (bench) and the deck's `extras` audit (reduced motion on `#6.1`) passes.

**`meta()` and the probe.** Every animation's `meta(p, stage)` returns the stage's facts for `chem.js` and the bench: for a particle
box the species, counts, drawn factor, px per nm, box in nm and px, slowdown and its text, the screen rms, temperature, disc px per
species, area share, caption and its sentences, bars, chip, thermometer, marks and trail; and `cur`, the last paint's record when the
stage is the one drawn (gasBox: room, box, T, the measured rms in px/s, marks drawn and seen, the mark clearances, radii, least gap,
the texts drawn, the smallest shape; realGas: touching, touchingShown, the wall, the chips). The bench probe: with
`window.__T71REC` set, every on-screen paint of a live stage logs `{c: clock, s: stage, live, n: steps, rho, P: [[x, y, r, k, vx, vy]
in host px]}` plus extras (gasBox the box, marks and clearances, `tf`; realGas the touching counts) to `host.__t71log` (20,000 kept).
`scratch-check.js` and `chem.js` read it for the gaps, the walls, the rms windows, the openings and the jump checks.

**Sizes** (plan section 4; RULES 3). Every disc 60 px or more on every frame; box and disc sizes constant across a slide's frames;
discs at most about 20% of a box at rest (about 40% of `fill/still`'s half and `squeeze`'s third); `meta()` reports the area share.
The drawn size is the drawn factor × the reading's kinetic diameter (`SP`: N₂ 0.364 nm, He 0.26 nm, ethanol drawn at nitrogen's
size), times the slide's px per nm. The 60 px floor sets the box: a 12 nm box needs 60 ÷ (factor × d) px per nm, so N₂ at 2.5 times
(0.91 nm) needs 65.9 px/nm (791 px), at 3 times (1.092 nm) 54.9 px/nm (659 px), at 4 times (1.456 nm) 41.2 px/nm (495 px); helium at
2.5 times (0.65 nm) would need 1,108 px, which does not fit beside a legend, so slide 11 draws both gases at 3.5 times (plan call 10).
The boxes are flat (2D, call 17): a 3D box hides discs behind each other.

**Slowdowns.** One per slide (every stage of the slide shares it, so speeds compare within the slide), set by the fastest species at
the slide's highest temperature: `slowdown(M, T, k, target)` = the real rms ÷ (target px/s ÷ k px/nm), rounded to two significant
figures, so the screen rms stays at 320 px/s or less; the caption prints it ("A model, slowed about N billion times, in a box 12 nm
long.") and `chem.js` checks the printed value equals the engine's. Report 01's table (bench: least gap and rms over 60 s of each live
stage, diffuse `play` 180 s):

| Animation (slides) | Box nm | Box px | px/nm | Factor | Particles (area at rest) | Smallest disc | rms on screen | Slowdown |
|---|---|---|---|---|---|---|---|---|
| gasBox fill, sum (6, 13) | 12 × 6.2 | 792 × 409.2 | 66 | 2.5 | 12 N₂ (10.5%; 21.0% of the half on `fill/still`) | 60.06 px | 309.1 px/s | 110 billion |
| gasBox warming (10) | 12 × 6.2 | 792 × 409.2 | 66 | 2.5 | 12 N₂ | 60.06 px | 219.3 (150 K), 310.1 (300 K) px/s | 110 billion |
| gasBox mix (11) | 12 × 6.2 | 792 × 409.2 | 66 | 3.5 | 8 He + 8 N₂ (20.7%) | 60.06 px (He; N₂ 84.08) | He 282.1, N₂ 106.5 px/s (30 s; ratio 2.649); at most 305.5 in a 1 s window | 320 billion |
| path (15) | 12 × 7.5 | 696 × 435 | 58 | 4 | 12 N₂ (22.2%) | 84.45 px | 299.8 px/s | 100 billion |
| diffuse (16) | 24 × 8 | 1128 × 376 | 47 | 4 | 22 N₂ + 6 ethanol (24.3%); 6 ethanol on `noair` (5.2%) | 68.43 px | 115.3 px/s (at most 122.8 in 1 s) | 210 billion |
| realGas (17) | 12 × 7.2 | 696 × 417.6 | 58 | 3 | 12 N₂ (13.0%; 39% squeezed) | 63.34 px | 249.8 px/s (squeeze up to 303.3; 80 K 231.2; stick 178.0) | 120 billion |
| hockey (2) | table | 1120 × 400 | none | none | 1 or 12 pucks | 80 px | 280 px/s | none (no model) |

The diffusion box runs slower than the cap allows (target 115 px/s) so that, with seed 43, few scent molecules reach the right half
while the frame is up (at most 2 in the first 120 s; the third at 160.4 s); realGas's target is 260 px/s so that the squeeze's moving
wall (which adds speed) stays under 320. Seeds: gasBox fill 4, warming 17, mix 23, sum 29; path 11; diffuse 43; realGas 7; hockey 5.

**What to copy, and what is 7.1's.**
- Copy as they are: `pbox` (whole), `ease`, `chainRun`, `engine`, `liveSim`, `hidden`, `slowdown`, `vscr`, `sig`, `kt` (and its
  constants block), `disc` (species color, 3 px `--ink` outline, ethanol's inner ring), `walls`, `MARK`, `markAlpha`, `markPts`,
  `mark`, the chip and label helpers, and the crop helpers copied from 6.6 (`room`, `drawn`, `enclose`, `apart`, `fitCrops`,
  `sameUnit`); `facts.js`'s reading parser and its contrast helper; the bench pattern (`gen_scratch.py`, `scratch-check.js` with the
  paused clock) and `chem.js`'s motion check.
- Adapt: a model object per animation (`chainOf`, `restOf`, `fresh`, `enter`, `tick`, `snap`) with its own seeds, factors, px per nm,
  temperatures and thermostat τ; the caption text; `meta()`; the bench's assertion list.
- 7.1's own: the instances (`GB`, `PB`, `DB`, `RB`, `HB` and their models), the slides' layouts (`parts()` / `plan()`), the hockey table,
  the room, the syringes, the spacing cell, the two charts, slide 17's moving wall and chips, and every text.

## The `kt` module and the numbers

`kt` computes from the lesson sheet's data only (`SP` diameters and colors, molar masses N₂ 28.01 and He 4.003 by the course's display
rule, ethanol's 46.068 from its formula and the reading's element table, never printed; CODATA 2022 R = 8.314462618 and k =
1.380649 × 10⁻²³; air at 25 °C and 1 atm 2.461 × 10²² molecules per liter; 500 m/s; 8 m; D = 0.129 cm²/s): the kelvin temperature, the
average kinetic energy (3/2)kT, the rms, mean and most probable speeds, the Maxwell–Boltzmann density and a bin's share (Simpson's rule,
400 intervals), the spacing (∛ of the volume per molecule), √(6Dt) and x² ÷ 6D. Every spacing, speed, energy, ratio, bin share, distance,
time, drawn factor and slowdown on a slide is computed in `sims-71`; only the givens and the constants are typed in.

`facts.js` recomputes all of it independently (V2): it reads the reading's own constants from `unit7/reading-7-1.html` (the Avogadro
and Boltzmann constants of its `U2.gas`, the molar masses, the diameters and colors of its `SP` table, the molecules per liter and
ethanol's diffusion coefficient as its text prints them), takes R = N_A × k exactly, and does its own spacing, kinetic-energy, speed,
bin-share, diffusion, kelvin and slowdown arithmetic with decimal rounding on printed digits (6.5's and 6.6's helpers). `chem.js`
checks every printed and drawn number against it, the item bank's values where the deck prints them, and runs the reading's own
`U2.gas` functions in the reading's page. All twelve cases agree to the printed precision (`workshop/artifacts/01/deck/u2gas.txt`):

| Case | `U2.gas` | Printed |
|---|---|---|
| vrms N₂, 298.15 K | 515.2744 m/s | 515 m/s |
| vrms He, 298.15 K | 1363.020 m/s | 1,363 m/s |
| vmean N₂, 298.15 K | 474.7314 m/s | 475 m/s |
| molecules per liter, 25 °C and 1 atm | 2.461492 × 10²² | 2.461 × 10²² |
| spacing | 3.437694 nm | 3.44 nm |
| packing (0.364 nm) | 0.06215861% | 0.06% |
| √(6Dt), 1 min / 10.0 min / 1.00 h / 40 min | 6.81469 / 21.54994 / 52.78636 / 43.09988 cm | 6.8 / 21.5 / 52.8 / 43 cm |
| x² ÷ 6D, 8 m | 8.268734 × 10⁵ s (9.570294 days) | 8.27 × 10⁵ s (9.6 days) |

The one disagreement: the reading's text prints a mean free path of 65 nm for air (Seinfeld and Pandis) and "about 7 billion"
collisions a second; its `U2.gas.meanFreePath` for nitrogen (d 0.364 nm, 298.15 K, 1 atm) gives 69.0 nm and `collisionRate` 6.88 ×
10⁹ per s. The deck prints the text's 65 nm (slide 15's card and check, as the lesson sheet and the bank's `u71-r7` do) and "about 7
billion" (both 6.88 × 10⁹ and 475 ÷ 65 = 7.31 × 10⁹ round to it), on the teacher's word; the reading's two values are an open item for
the teacher, outside the deck.

## The Unit 7 color code (set by 7.1; plan section 3)

The legend on slide 5 prints four entries, word for word: "pressure (P)" (its swatch the 6 px `--an` arc beside an `--ink` wall
line), "temperature (T)" (a `--temp` badge), "particles (number, speed, energy)" (an `--e` badge) and "gas particle (color = which
gas)" (the N₂, He and ethanol discs). Volume is `--ink` with its unit and an outlined box and has no legend entry. Moles and grams keep
Unit 6's colors (`docs/handoff-6-1.md`, `docs/handoff-6-4.md`) and join the legend in 7.4 to 7.6.

| Token | Light | Dark | 7.1 uses |
|---|---|---|---|
| `--an` (pressure; shared) | `#2b55b8` | `#8fb3ff` | the 6 px wall-hit marks, their legend swatch and label, slide 5's swatch, slide 7's postulate-3 arc |
| `--temp` (temperature; lesson token in `css-71`) | `#b05500` | `#ff9a52` | the thermometer's column and reading, the temperature chips ("300 K", "80 K"), a kelvin or Celsius value when it is the subject, slide 5's badge. No thermometer beside helium: slide 11's caption says "Both gases are at 300 K." |
| `--e` (particles: number, speed, energy) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, copied into `css-71`) | counts, speeds, the energy bars and "× 2", the dashed rms lines and their chips, the ringed molecule, its trail and "collisions: N", the scent count, "touching a neighbor: n of 12", the flight's "500 m/s" |
| `--ink` (volume, labels, outlines) | `#1b302e` | `#e8f0ec` | every box, syringe barrel and cell outlined 4 px; distances and times ("8 m", "0.016 s", "3.44 nm"); labels; the 3 px disc outlines; the table's 8 px rails; the push arrows; the √(6Dt) curve; "attractions: off/on" on `--card2` |
| `--muted` | `#4b5c57` | `#a9bab3` | captions on the canvas, label lines, the dashed midline, the ruler's nine circles (2 px), the air currents (4 px), the dashed attraction lines on `stick`, "a few minutes later" |
| `--water` (lesson token, a neutral) | `#dbe7ec` | `#27414a` | the syringe's water and its close-up particles, named in words, never a quantity color |
| `--metal` (shared) | `#68707a` | `#aab2ad` | the hockey pucks (80 px, 3 px `--ink` edge and inner ring) on the `--card2` table |
| Species (`SP`, the reading's) | N₂ `#3050f8`, He `#e8912d`, ethanol `#2e9e5b` | the same | every gas particle, with a 3 px `--ink` outline; ethanol (the scent) adds an inner `--ink` ring, so color is never its only cue; the speed chart's bars (2 px `--ink` edge) |

The panel is `mix(--card, --slide, .5)`: `#fefefe` light, `#16201e` dark; a particle box's inside is `--card`. The picked option of
Predict now (`css-71`, copied from `css-66`): filled solid `--accent` with `--slide` text, its letter badge inverted, the other options
at 0.4, no ✓ or ✗; graded checks keep the shared green and red style.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5:1, shapes
and strokes 3:1 or an outline that does). Light / dark:
- Text (4.5:1): on the panel `--ink` 13.80 / 14.38, `--muted` 7.02 / 8.23, `--e` 6.95 / 7.60, `--an` (the hits label) 6.73 / 7.99,
  `--temp` (the thermometer's reading) 5.02 / 7.94; `--temp` on `--slide` 4.97 / 8.44, on `--card` 5.07 / 7.43, on `--card2` (the
  temperature chip) 4.60 / 7.87; the `--e` chip 5.79 / 5.70; `--ink` chips on `--card2` 12.65 / 14.25; `--muted` chips 6.43 / 8.16;
  picked options: wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now 8.04 / 8.91. The DOM sweep of all 179 frames finds no text
  under 4.5:1 (1,410 items per theme; lowest 5.07 / 6.96).
- Shapes and strokes (3:1): disc and box outlines `--ink` on the panel 13.80 / 14.38 and on the box's `--card` 13.92 / 13.46; the
  syringe's water edge `--ink` on `--water` 11.04 / 9.33; puck edges and rails `--ink` on `--card2` 12.65 / 14.25; the bars' edge and the
  ring `--e` 6.95 / 7.60; the thermometer `--temp` on `--card` 5.07 / 7.43; the 6 px marks `--an` on the panel 6.73 / 7.99; slide 5's
  swatch `--an` 6.66 / 8.49 and its wall line 13.65 / 15.28 on the slide; slide 7's icon arc `--an` 6.79 / 7.48, wall line 13.92 /
  13.46 and motion line `--e` 7.01 / 7.11 on the card.
- Reported, carried by the 3 px `--ink` outline (review 01 open question 3, no change): the fills on the panel N₂ 5.74 / 2.88, He 2.44 /
  6.76, ethanol 3.38 / 4.89; `--metal` on `--card2` 4.56 / 7.62; `--water` on `--card` 1.26 / 1.44; the outline against its own fill
  (not a boundary anyone reads): on N₂ 2.40 / 4.99, on He 5.65 / 2.13, on ethanol 4.08 / 2.94, on `--metal` 2.78 / 1.87. The marks
  against the wall line beside them read 2.05 / 1.80; the marks are 3.5 px clear of it, on the panel. The options dimmed to 0.4 on
  answer frames (the shared rule) read 1.85 / 2.44 at their lowest: a shared style, the same in every deck.

## Motion, the bench and its clock

**Motion rules** (plan section 10 item 9). Every stage that moves opens at rest on its own frame and plays on the next press. Openings
(bench, 150 ms after the press that enters a live stage from rest): 0.14 to 0.60 px, all moving at 1.1 s and at 3 s; on the deck
(`chem.js`, 46 entries reached by PageDown with motion on): 11 openings at rest (largest 0.38 px at 150 ms), 4 changes and 4 resumes
without a jump (the largest step of a paint in the first 1.5 s against the largest of the 3 s before: s10 t150 → t300 1.83, the heating
itself; s17 room → squeeze 1.57, squeeze → cold 0.90, cold → stick 1.36; resumes 0.77 to 1.02; the rule is 2), 27 static stages
unchanged from 1.1 s to 3 s or, a tween, settled by 4.5 s. Bench changes between live stages: gasBox fill/play → hits 0.92, t150 →
t300 1.23, t300 → t300/bar 0.96, mix/play → mix/bars 0.97; path play → count 0.89; realGas room → squeeze 1.68, squeeze → cold 0.75,
cold → stick 1.73. No disc leaves its box (farthest past a wall 0 px); no label in a box or on a disc; the layout audit's overlap check
every 5 s of every run, 0 each time.

**The bench** (`parts/lessons/7-1/gen_scratch.py` → `scratch.html`; `python3 build.py 7 1 --scratch --out <scratch>/scratch71.html`;
never in a repo deck). 46 scratch slides, 47 frames: one frame per stage in the room the deck gives it, plus one for each stage the
deck shows in a second room (`room` `room` in the launch and in slide 16's band; `syringes` `push` in the band and beside the side
column). `DECK=<bench> OUT=<folder> node parts/lessons/7-1/scratch-check.js`: 501 assertions, all PASS (round 01a; report 01 had 500,
01a added the counter's). It checks every stage's `meta()` facts and captions, labels 36 px, shapes 60 px, no canvas text cut, the
12 px panel margin, the layout in its room, both themes' contrast, the reduced-motion snapshots, and every live stage for 60 s (diffuse
`play` 180 s) with motion on: least gap, walls, the rms in every 1 s window, the marks' clearances on every paint, the path counter
(208 in 60 s, its 97 wall bounces not counted), the scent counts (right half at 5, 10, 20 and 40 s: 0, 0, 0, 1 with air, 1, 2, 3, 2
without), the touching counts, the He : N₂ rms ratio (2.649 over 30 s; 2.65 within 5%). The bench suite (`suite.py 7 1 --deck <bench>
--only walk,back,fonts,layout,extras,zoom --theme light`) passes walk, back, fonts, zoom and layout; `extras` runs by hand (below).

**The test clock.** Playwright's `clock.install` lets the page clock run on in real time between `runFor` calls, so a press's own work
(about 64 ms) passed on the page clock and the first paint after it advanced the model several frames (report 01: a false 2.06 on s17
squeeze → cold). `chem.js` and `scratch-check.js` install the clock and then `pauseAt`, so only `runFor` moves time and every paint is
1/60 s after the last (3,750 paints in 60 s). The 2× rule is unchanged. A 7.2 bench should do the same from the start. In real use a
press that costs main-thread time drops frames; the engine then advances by the elapsed time (up to 0.25 s), so discs stay on their
paths.

## Readability, checks and answers

**Answer letters** (plan section 5): the checks are answered C, A, B, C, B, A, C, B, A, C, B in slide order (A 3, B 4, C 4, never twice
in a row); Predict now B, C, A (Q1 "How close together are the molecules of air?", Q2 "In nitrogen at one temperature, do all the
molecules move at the same speed?", Q3 "Real gases are not perfect. When do they act most like the model?"). `click` grades all 11
checks and the 3 Predict-now questions (55 assertions). Option layouts: stacked on slides 6, 7, 10, 11, 12, 15, 17 and 18 and in slide
8's side column; one row on slides 9 and 16; slide 4 one question card per frame.

**Checks stand alone** (plan call 18; review 01 open question 2): a check frame shows the check alone (the cards and the picture
hidden); the answer frame marks the right option with its answer line, and the frame after it shows the answer's picture (slide 6's
`hits`, slide 8's `inside`, slide 10's `t300/bar`, slide 12's `both/rms`, slide 15's `count`). `chem.js` asserts that no answer is on the canvas or in the DOM before its answer frame and no outcome
on a prediction frame (42 cover frames listed): no energy bar before `t300/bar`, no helium line before `both/rms`, no close-up before
`inside`, no wall marks before `hits`, no collision counter before `count`, no air current or zig-zag before slide 15.

**The 35-word gate** (at most 35 words of prose visible per frame; no sentence over 14 words; rule, prompt and sample lines at grade 8
or less): slides 11 (frame 3), 16 (8) and 18 (8) stand at 35. The prose cuts of report 01 (accepted in review 01, meaning and every
bank word kept):
- On the answer frames of slides 6, 7, 8, 9, 10, 11, 15, 17 and 18 the stem steps back and the marked options and the answer line
  stay; slide 8's answer line drops its "B.".
- The check stems are cut as the plan prints them on slides 8, 9, 11, 15, 16 and 18; each slide's notes carry the bank's full stem.
- Checkpoints 21 to 23: the question steps back for the sample; the self-check criteria are shortened.
- Slide 24: the slide-4 stems are said, not shown; each Predict-now answer replaces the last; the second sample replaces the first.
- Slide 18: the prediction steps back at the century card; the timeline steps back for the check.
- Canvas sentences: 58, the longest 7 words; the spacing caption on the canvas is 13 words.

**No forbidden words**: no "STP", "effusion", "Graham" or ellipsis anywhere, notes included (`chem.js`); the cover notes say what 7.1
does not cover in other words.

**Zoom.** Every animation host is a zoom unit on every frame that shows it (67 host-frames), with 6.6's crop rule (`fitCrops`, copied;
`docs/handoff-6-6.md`, "Zoom crops and re-flow"); `zoomchecks.js` adds 17 explicit checks (word cards, postulate cards, timeline rows,
the slide 13 table rows, the warm-up answers, the you-do rows, the thermometer and bars, each chart row, each syringe and close-up,
every rule card, routine prompt and check card). Caption lines on slides 8 and 16 are grouped (`.capgrp`) so each zooms whole.

## Known limitations

(Reviews 01 and 01a; the teacher accepted the deck at gate 1 with no remarks beyond F1 to F4; the 6.6 to 4.1/4.2 limitations also
apply.)
- **The spacing caption** (deviation 3): "To scale: each nitrogen molecule's average space in air at 25 °C and 1 atm." is drawn on the
  canvas beside the 567 px square, not in the band: the square takes the picture's height.
- **The bench extras run by hand**: the registry's `extras_cfg` names deck ids (`#s06-sim canvas`, `s06-c1`) that the 46-slide bench
  does not have, so the suite's bench `extras` stops on configuration alone (as 6.6's did). Run by hand with
  `{"hash":"#11.0","canvas":"#x11-sim canvas","block":"x12-b22","slides":46}`: PASS. The deck's own `extras` passes.
- **The species fills' ratios** (above): the reading's `SP` colors, carried by the outline; no change.
- **The mean free path**: 65 nm printed (the reading's text), 69 nm from the reading's function (above).
- **The gasBox shapes** (deviation 1): 12 × 6.2 nm (aspect 0.52) with the legend at the right; 20.7% of the area on `mix` at rest (the
  plan's "at most about 20%").
- **Syringes** (deviation 2): beside the side column the whole drawing is 708 px wide with a 335 px barrel; 700 px in the band.
- **The dark theme** (step 02): no lesson change was needed. The dark suite (matrix off) passed every audit except xcheck, which reads
  the light walk's JSON and finds none in a dark-only run (`suite.py` hands xcheck `<out>/walk-light.json` whatever the theme, so a
  dark-only run into a fresh folder stops on ENOENT for any deck; run xcheck with `--theme light` or `both`). The dark contact and zoom sheets were read by eye for every animation and the picked options; the
  final suite and the contrast table cover both themes.
- The walk audit waits 1,100 ms after each press, so its shots (and the contact sheets) can catch a play in motion (slide 17's cold
  chip easing from 300 to 80 K); the settled states are checked by layout (reduced motion), chem, zoom and the bench.
- Slide 17's `stick` keeps the wall where `cold` left it and sets 80 K at once: a press before `cold`'s 2.0 s have run leaves the
  piston partway out on `stick` (the walk's sheets show it, pressed at 1.1 s). There is no jump (cold → stick 1.36, rule 2), and the
  cold frame's notes ask for no wait; a 2 s pause there shows the whole box on `stick`. A 7.x moving wall should finish its move inside
  the stage that moves it or carry it into the next.

## For the next work (7.2 to 7.6)

- Slide 26's line: "Next: Lesson 7.2 uses the third postulate to explain gas pressure."; the three mission cards Match the postulates
  (6 observations), Energy and speed (4 cases), Diffusion and real gases (4 cases).
- **Pressure.** Slide 6's `hits` frame (after the check's answer): "Each mark is one hit. In room air, each cm² of wall takes about 3 ×
  10²³ hits a second." (the bank's figure); the notes: "Lesson 7.2 builds gas pressure on these hits." 7.2 builds on the 6 px `--an` hit marks and the hit
  record (`B.hits`, `env.hit`): pressure as hits per area per second can be counted from the same record.
- **The postulate sorter** (call 20): the deck uses its observations 1 (slide 7's check), 2 (slide 8), 3 (the warm-up) and 6 (slide 11),
  and slide 13's review table is its key; observations 4 (the tire, 7.2's idea) and 5 (the insulated flask) are left to the mission.
- **The blueprint's unit-wide sentence** is now in Unit 6's list form for 7.1: "The three predictions from slide 3 (slide 4 in deck
  7.1) are revisited on slide 19 (slide 24 in deck 7.1), and the CER exit ticket returns to the driving question." Each rebuilt Unit 7
  deck adds its own entry to the parentheses ("(slide 4 in deck 7.1, slide 4 in deck 7.2)" and so on), as Unit 6's did. The pacing
  sentence stays (brief 02: still true for every Unit 7 deck). The `package` section's "Teach" line now reads "Teacher deck of 21
  slides (26 in Lesson 7.1).", Unit 6's list form; each rebuilt Unit 7 deck adds its own entry.
- Unit 7 decks use the `unit6` xcheck form; each 7.x registry entry sets `blueprint.form` `"unit6"`, `section` `l7x`, `next` the next
  section's id.
- The engine is copied, not imported (above). The speed chart, the room and the syringes are 7.1's; later decks may copy them.

## Blueprint form

`unit7/blueprint.html`, registry `blueprint.form` `"unit6"` (`{"section": "l71", "next": "l72", "form": "unit6", "teks_rows":
{"C.10(A)": ["7.1.1", "7.1.2", "7.1.3"]}}`): read as `"unit5"`, except that the deck line reads "Checkpoint". Only numbers changed,
seven edits on seven lines (brief 02 item 2 and fix round 02a; `git diff --numstat` 7 7; LF kept; md5
cdeef20a09b450bef586e13902ead22a): in the `package` section the "Teach" line "Teacher deck of 21 slides (26 in Lesson 7.1)." (fix
round 02a); in section `l71` the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24,
self-rating 25." (the same old line in the five other lesson sections stays); the Slides cells of the objectives table (7.1.1 "6 to
9"; 7.1.2 "10 to 12, 15, 16"; 7.1.3 "17, 18"; the objective wording stays); the matrix row "C.10(A) the postulates": "Deck 7.1, slides
6 to 12, 15 to 18"; and the unit-wide sentence's list form (above). No xcheck change: one C.10(A) row names Deck 7.1 (the second,
"pressure from collisions", names decks 7.2
to 7.4 and is not read), its slides equal the union of 7.1.1 to 7.1.3, and its objectives cell "§7.1.1 to §7.1.3" names the three.
Slide 25's review lines name the same ranges. The blueprint prints no check count or period split: xcheck asserts those against the
registry and the deck (127 of 127). The dry run for `l71` is the README's 7.1 example.
