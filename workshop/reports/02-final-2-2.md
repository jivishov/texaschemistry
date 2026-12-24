# Report 02: Deck 2.2, final step (R1, T1, T2, the blueprint number, dark theme, zoom matrix, final suites, README, handoff, the 2.2 Slides links)

Step: 02 · Lesson: 2.2 · Brief: `workshop/briefs/02-final-2-2.md` · Commit: f5624ef0 (branch `workshop/unit2-2-2`; the step started at
7783dcf0; the orchestrator's checkpoint fc22295e holds R1's parts; everything after it is uncommitted, the orchestrator commits)

All items are done (R1, T1, T2, F1 to F4). The final suite, `suite.py 2 2 --theme both --matrix`, passes **23 of 23** audits on the
final deck: md5 **aecc460e5d5383ed31a5e8ee85fe8108**, 292,721 bytes, 2,615 lines, 22 slides, 140 frames (was df3e83fe…, 292,185
bytes). R1 was a capture problem, not a wrong state: every play ran longer than the walk's fixed 1.1 s wait, so the sheets showed each
played frame mid-play. Every play now lasts 1 s, and `chem.js` check 16 fails when a captured frame is not at rest. T1 is applied (FK
4.8); T2 is not (FK 9.2; the card keeps its sentence at 7.4). No shared part, audit, `build.py`, `suite.py` or registry entry changed; the
twenty other decks keep their md5s.
Order of work: R1 (cause, fix, assertion, bench, light audits), T1, T2, the build, F1 and its xcheck runs, F3 drafts during the final
suite, F2, F4, the report.

## Done

### R1. Slide 12 frame 7: the proton stage (the teacher's remark)

**Cause.** The rest state was always right; the walk captured the frame in the middle of its play.
- `s12f7` rendered at rest in step 01's deck (`set('proton')`, waited out) shows 12 protons, 11 electrons, "12 protons: a different
  element, not a sodium ion", the chip "magnesium" alone, "charge +1" and the needle at +1. That picture is byte for byte the frame the
  new walk captures (`artifacts/02/r1/s12f7-step01-deck-at-rest.jpg` and `artifacts/02/frames/s12f7-light-at-rest.jpg`, the same md5
  271fd7ed…).
- The kit's walk (`audits/walk.js`) presses PageDown, waits a fixed 1100 ms (`L.wait(page,1100)`), reads the page and takes the shot;
  the contact sheets are made from those shots. Every play of step 01 was longer than 1.1 s, so every played frame was shot mid-play.
- `ionMeter`'s play moves the discs over 0 to 0.5 of its length, the needle over 0.3 to 0.8, and swaps the texts at 0.9 (1440 ms of
  1600). At 1100 ms the twelfth proton had arrived and the needle stood near +1, but the texts were still sodium's: "11 protons (+) in the
  nucleus", "every proton is matched: no charge", "sodium", "Na", "neutral atom", "charge 0". That is the "sodium" the teacher saw.
- **Two corrections to the brief's premise.** (1) Slide 15's `mg2+` was not captured at rest either: step 01's `s15f1` shows 10
  electron discs under "12 electrons (−) in the cloud", "every proton is matched: no charge", "Mg", "neutral atom" and "charge 0" with the
  needle already at +2. The same holds for all eight played frames (`artifacts/02/r1/plays-step01-walk.jpg`: s6 f3, f5, f9; s8 f2;
  s12 f2, f7; s15 f1, f5). (2) In the `s12f7` shot the needle stood at about +1, not 0; only the label read "charge 0".

**Fix** (`parts/lessons/2-2/sims.html`, +15 −11 lines; in the checkpoint fc22295e). One constant, `PLAY_MS=1000`, sets the length of every
play, so each play has ended and painted its end before the walk's capture at 1.1 s. Nothing else in the plays changed: the same phases,
in the same proportions; Chadwick's knock times its collision from `PLAY_MS` (`T=PLAY_MS`, the speed `v=dIn/tIn·1000` from it). The
header and the stage comments say 1 s. The play controller, the stages, the rest states and every drawing are unchanged.

| Play (animation) | From | Frame the deck plays it on | Step 01 | Step 02 |
|---|---|---|---|---|
| `fire` (chadwick) | `setup` | slide 6 f3 | 2400 ms | 1000 ms |
| `fields` (chadwick) | `fire` | slide 6 f5 | 1800 ms | 1000 ms |
| `knock` (chadwick) | `fields` | slide 6 f9 | 2400 ms | 1000 ms |
| `addp` (buildAtom) | `c12` | slide 8 f2 | 1600 ms | 1000 ms |
| `addn` (buildAtom) | `c12` | not played (set on slide 8 f6 while the host is hidden) | 1600 ms | 1000 ms |
| `na+` (ionMeter) | `na` | slide 12 f2 | 1600 ms | 1000 ms |
| `proton` (ionMeter) | `na` | slide 12 f7 | 1600 ms | 1000 ms |
| `mg2+` (ionMeter) | `mg` | slide 15 f1 | 1600 ms | 1000 ms |
| `o2-` (ionMeter) | `o` | slide 15 f5 | 1600 ms | 1000 ms |

The 700 ms tweens (and atomScale's 900 ms `scale`) were already shorter than 1.1 s and are unchanged.

**The symbol chip, for the teacher (one line).** The proton stage keeps no symbol chip: a bare "Mg" would read as a neutral atom, and the
true symbol "Mg⁺" would distract from "a different element"; the dial gives the +1.

**The rest-capture assertion** (`parts/lessons/2-2/chem.js`, check 16, +35 lines; in the checkpoint). For each of the 20 stage changes
on a shown host, `chem.js` goes to the frame before, waits 1.6 s, presses PageDown with motion on and samples the host 1100 ms after the
press (the walk's moment; sampled at 1111 to 1139 ms on the final deck), then again at 3 s. It asserts that the stage is reached, that
`playing()` has no play running or waiting, and that the painter boxes and the canvas pixels equal the 3 s picture. It also asserts that
the plays met are exactly the 8 the deck shows, each from its own start stage. A second line reads `s12f7` at the capture: "12 protons
(+) in the nucleus", "11 electrons (−) in the cloud", "12 protons: a different element, not a sodium ion", "charge +1" and "magnesium"
drawn, the needle at +1 (60°), the chips exactly ["magnesium"]; none of "sodium", "Na", "neutral atom", "every proton is matched: no
charge", "charge 0", "Mg", "Mg⁺".
- **It catches the defect**: on step 01's deck (df3e83fe…, plays 1.6 to 2.4 s) the same `chem.js` fails on exactly the eight played
  frames (idle false, same false) and on `s12f7`'s texts ("charge 0", "11 protons", "every proton is matched: no charge", "sodium", "Na",
  "neutral atom"): `chem22 (deck): FAIL (2) 128 checks` (`artifacts/02/r1/chem-step01-deck.log`).
- **It passes on the final deck**: `chem22 (deck): PASS 128 checks` (126 in step 01, plus the two lines of check 16).

**The bench** (`scratch-check.js`, +11 −9 lines: `PM=1000` for every play; the press-during-a-play cases at 500, 300 and 600 ms
inside the shorter plays; Back during `addp` at 500 ms). `scratch-check.js` on the rebuilt bench (scratch deck af52b3dd…): PASS 780
assertions, both themes, motion on and reduced (`artifacts/02/bench/scratch-check-22.txt`). The plays measure 1012 to 1018 ms; a press
during a play rests 316 to 332 ms at its end; reduced motion jumps 9 of 9 plays to their end. The bench suite on the same bench deck
(`suite.py 2 2 --deck <scratch>/scratch22.html --only walk,back,fonts,layout,zoom,render3d --theme light`): 6 of 6 PASS (walk 40 states,
back 40/40, fonts, render3d, zoom 172 zoomed states with min fill 61%, layout 0 intersections over 1574 boxes); `extras` by hand with
the bench ids (`#2.0`, `#x02-sim canvas`, `x03-d1`): 7 of 7 PASS (`artifacts/02/bench/`). Rebuilt at the end
(`build.py 2 2 --scratch`), the bench deck has the same md5.

**Every played stage at its walk capture** (step 02's light walk, `artifacts/02/r1/plays-step02-walk.jpg`): s6 f3 `fire` (the line
"unknown radiation", "protons knocked out fast", the detector lit); s6 f5 `fields` (the plates, the magnet, "not bent"); s6 f9 `knock`
(the zoom panel, the neutron stopped, the proton leaving); s8 f2 `addp` (nitrogen 7, 6, 7); s12 f2 `na+` (11, 10, "1 unmatched proton:
charge +1", sodium, Na⁺, ion); s12 f7 `proton` (as above); s15 f1 `mg2+` (12, 10, "2 unmatched protons: charge +2", Mg²⁺, cation); s15
f5 `o2-` (8, 10, "2 unmatched electrons: charge −2", O²⁻, anion). Each at rest; the dark walk of the final run shows the same
(`artifacts/02/r1/plays-step02-walk-dark.jpg`).

**Audits rerun after R1** (`suite.py 2 2 --only walk,back,readability,chem,zoom,layout --theme light`, deck aecc460e…, with T1):
6 of 6 PASS (walk 140 states, back 140/140, readability, chem 128, zoom 557 zoomed states with min fill 61%, layout overlap 0);
`<scratch>/suite-r1.txt`. The final run (F2) repeats them in both themes with the matrix.

**Full frames at rest, JPEG quality 70**: `artifacts/02/frames/s12f7-light-at-rest.jpg`, `s12f8-light-at-rest.jpg` (the light walk's
shots), `s12f7-dark-at-rest.jpg` and `s12f8-dark-at-rest.jpg` (the final run's dark walk).

**Does 1 s still read on the projector?** I rendered six in-between pictures of Chadwick's `fire` and `knock` at 150, 300, 450, 600,
750 and 900 ms after the press (`artifacts/02/r1/fire-in-between.jpg`, `knock-in-between.jpg`; script `r1/mid.js`).
- `knock` reads well: the neutron's approach (to about 0.45 s), the hit, and the proton leaving with the neutron stopped (0.45 to
  1 s) are each a clear, separate motion in the zoom panel; the "billiard ball" caption is there from the start.
- `fire` is brisk but reads in order: alphas into the beryllium (0 to 0.3 s), the dashed line drawing across the gap (0.3 to 0.6 s,
  "unknown radiation" at its end), the proton out of the wax (0.6 to 0.75 s, "protons knocked out fast"), the flash (0.9 s). Each event
  lasts 0.15 to 0.3 s, so a class watching the screen sees the sequence, but a student looking down misses it. The rest picture keeps
  every part drawn and labeled, so nothing is lost when the frame is discussed, and Back then Next replays the play. If the teacher wants it
  slower, the way is a rest frame plus a second press, not a longer play (open question 1).
- `fields` shows the plates and the magnet at once, then draws the line again across them (about 0.3 to 0.8 s), straight, with "not
  bent" at its end; nothing in it needs tracking by eye (`r1/fields-in-between.jpg`: 150, 450 and 750 ms).

**The walk's fixed wait, for every deck.** `walk.js` waits a fixed 1100 ms after each press, so any play or tween longer than that is
captured mid-play in any deck, and the contact sheets show it so (the 1.1 and 2.1 handoffs list it among their limitations). `walk.js`
is unchanged (the coordinator's instruction); 2.2 now keeps every play under the wait, and check 16 guards it.

### T1, T2 (`parts/lessons/2-2/gen_slides.py`, +2 −2 lines)
- **T1. Slide 20's sample.** The line is in the card "Sample: reasoning" (`s20-sample2`), the sample's second frame; "claim and evidence"
  is its first card. Now: "An atom becomes an ion when it loses or gains electrons. Its protons never change. For example, iodine-131 and
  iodine-127 both have 53 protons." FK 4.8 (was 4.7: 4.84 against 4.65; 23 words, the audit
  counting words with letters, in sentences of 11, 4 and 8; the audit's grade line in `logs/readability.log`). Slide 20's most prose
  visible on any frame stays 35 (frame 0, the gate 35), so the sample's frame is within it.
  The slide's teacher note quoted the old split ("its third starter is split at the comma, keeping the starter's words"); it now reads
  "its third starter is split at the comma into two sentences: "An atom becomes an ion when it loses or gains electrons. Its protons never
  change."" (no "…", so F2's grep stays 0).
- **T2. Slide 10's radioactive card.** "Radioactive nuclei are not stable and give off radiation." gives the card FK 9.2
  (9.24: the audit's syllable count and sentence split, `<scratch>/tools/fk.js`), over 8. **Kept**: "Some isotopes are stable. Some,
  like carbon-14, are radioactive (radiactivo). Their nuclei are not stable and give off radiation." at FK 7.4.

### F1. The blueprint (`unit2/blueprint.html`)
- Section `l25`, the Lesson 2.2 block (`<h3>` "Lesson 2.2 · Inside the atom · C.6(B)", line 227), line 239: `<li>Deck: 23 slides</li>` →
  `<li>Deck: 22 slides</li>`. Written byte for byte (LF kept, no CR, UTF-8 unchanged).
- `git diff --numstat unit2/blueprint.html`: `1	1`; `git diff --word-diff`: `[-23-]{+22+}` only. md5 **58756f0c96519266b38db0afc0e76bdd**
  (was 412318dcc753f86a49b3215304947ec9).

```
diff --git a/unit2/blueprint.html b/unit2/blueprint.html
index ce16d473..b2ec2d29 100644
--- a/unit2/blueprint.html
+++ b/unit2/blueprint.html
@@ -239 +239 @@ Section     { id: "R2.1.4", objective: ["2.1.3"], slides: [10, 11, 12] }   // re
-  <div class="card"><p class="label">Slides and missions (<code>build</code>)</p><ul class="small"><li>Deck: 23 slides</li><li>Evidence file: 6 cases (The missing mass in helium; How many electrons make a proton?; Where is the mass of a helium atom?; Moseley puts the elements in order; Two kinds of neon; Making ions to measure mass)</li><li>Atom builder</li><li>Atoms at work: 6 cases (A capsule for the thyroid; The workhorse of nuclear medicine; Electrolytes in a bottle; The ion that moves muscles; Inside a smoke detector; Two chlorides in table salt)</li><li>Item bank: 18 items (12 reading, 6 slides)</li></ul></div>
+  <div class="card"><p class="label">Slides and missions (<code>build</code>)</p><ul class="small"><li>Deck: 22 slides</li><li>Evidence file: 6 cases (The missing mass in helium; How many electrons make a proton?; Where is the mass of a helium atom?; Moseley puts the elements in order; Two kinds of neon; Making ions to measure mass)</li><li>Atom builder</li><li>Atoms at work: 6 cases (A capsule for the thyroid; The workhorse of nuclear medicine; Electrolytes in a bottle; The ion that moves muscles; Inside a smoke detector; Two chlorides in table salt)</li><li>Item bank: 18 items (12 reading, 6 slides)</li></ul></div>
```
- `suite.py 2 2 --only xcheck` (with the light walk of the R1 rerun): **92 of 92 pass**; the final run gives the same.
- `suite.py 2 1 --only walk,xcheck --theme light`: walk 180 states, **xcheck 137 of 137**; its `xcheck.json` and `xcheck.log` are
  byte-identical to `workshop/artifacts/00/xcheck-ref-2-1/` (`cmp`; md5 c759458b067c758f1a27a40377e697c3 both).
- Dry runs (impl01's `xdry.py`): 2.3, 2.4 and 2.5 find every item (block, deck line, lesson map, objectives, section map, matrix rows
  with the chapter cell), identical to step 01's; 2.2's reads "Deck: 22 slides" and finds every item (`artifacts/02/xcheck/`).

### F2. Dark theme, zoom matrix, final suites
- **`python3 tools/slides-kit/suite.py 2 2 --theme both --matrix --out <scratch>/kit-final`**: **23 of 23 PASS**, 2342.6 s (table
  under Verification). The zoom matrix ran in both themes: 4 screens (1024×768, 1366×768, 1536×864, 1920×1080) at three browser zooms
  (×1, ×1.25, ×1.5), 225 zoomed states each, 0 fails in all 24 runs.
- **No dark-theme or matrix defect**, so no lesson change in F2 and no rebuild for it.
- **Eye check** of the dark sheets (`sheets/contact-dark-1..3.jpg`, `zoom-dark-1..2.jpg`): every frame legible on the dark panels; the
  eight played frames at rest (as in light); the `--neu` discs, the meter's tints and chips, iodine's discs and slide 10's drawn options
  read clearly; no answer before its frame (slide 6's check frames show no gray disc and no "neutral"; the ion checks show "Compare the
  two rows."); slide 20's sample frame shows T1's text.
- **Contrast in the dark theme** (`artifacts/02/contrast.txt`; the same tools as step 01: `scratch-check.js` on the bench for the
  canvas, impl01's `ctr10.js` on the deck for slide 10; dark / light):
  - the lowest text: tick labels `--muted` on the `--muted` arc tint **4.92** (light 4.81, on the `--an` tint);
  - `--neu` discs on the panel **6.51** (light 8.19); its fill 6.51, keyline 3.44;
  - iodine: the "I" on `#940094` **7.82** (both); the sphere on the panel **5.92** (light 12.50); reported, not gated: the "I" on the
    highlight 3.18, on the shade 10.34, the fill 2.13 (dark; its keyline 5.92 carries the edge);
  - "+" (`#10201c`) on `--cat` **7.31** (light, white, 5.47); "−" on `--an` **8.08** (light 6.79); the alpha "+" 8.20;
  - slide 10's symbols: A and Z `--e` on the option fill **7.53** (light 6.37); the symbol `--ink` **14.25** (light 12.65).
  The scratch-check contrast lines are byte-identical to step 01's: step 02 changed no color.
- **Sheets** (`artifacts/02/sheets/`, JPEG, split at the gutter between two rows of shots, each 800 KB or less, no PNG):
  `contact-light-1.jpg` 644 KB, `-2` 663 KB, `-3` 760 KB; `zoom-light-1.jpg` 569 KB, `-2` 526 KB; `contact-dark-1.jpg` 646 KB, `-2`
  655 KB, `-3` 753 KB; `zoom-dark-1.jpg` 570 KB, `-2` 529 KB.
- **Logs**: `artifacts/02/logs/` (the 23 audit logs and `suite.txt`, the suite's own output), `artifacts/02/json/` (every audit's JSON
  and `suite.json`), `overlap-light.txt`, `overlap-dark.txt`.
- **`python3 tools/slides-kit/build.py --all`** (exit 0, `artifacts/02/build-all.txt`): all 21 decks built; the twenty others equal
  `md5-merged.txt`. The 2.2 deck: md5 **aecc460e5d5383ed31a5e8ee85fe8108**, **292,721 bytes**, 2,615 lines, 22 slides, **140 frames**.
- **`grep -c "…" unit2/slides-2-2.html`**: **0**.

### F3. README and handoff
`tools/slides-kit/README.md`: six insertions, eleven lines, no line edited (`git diff --numstat`: `11	0`), each after the matching
2.1 (or 3.1) line (line numbers in the new file):
1. line 9, after 2.1's deck line: "The Unit 2 deck `unit2/slides-2-2.html` (Lesson 2.2, the second Unit 2 deck) is built and audited the
   same way; `docs/handoff-2-2.md` is its handoff."
2. line 56, after the `docs/handoff-2-1.md` table row: the row for `docs/handoff-2-2.md` ("the 2.2 handoff (deck facts, timers and the
   clicker map, the six animations and their 35 stages, the plays and the rest-capture rule, the Unit 2 color code with `--neu` and its
   contrast, the drawn-atom conventions added by 2.2, the Unit 2 form for the shared section `l25`, limitations, what 2.3 to 2.5
   reuse)").
3. line 80, after `python3 build.py 2 1`: `python3 build.py 2 2                                   # 2.2 -> unit2/slides-2-2.html`.
4. line 122, after 2.1's markers line: "Lesson 2.2 (built, `unit2/slides-2-2.html`): `01-head-22`, `02-runtime`, `02b-shared`,
   `sims-22`, `slides-22`, and the CSS marker `css-22` (it has a `css.css`)."
5. lines 264 to 267, after the `"unit2"` form's paragraph: "In a section that holds several lessons (`l25`, Lessons 2.2 to 2.5) the
   form reads the lesson's own block (its `<h3>` "Lesson 2.2 · …" to the next `<h3>`) and the block's line "Deck: N slides", with P from
   the lesson map; a fractional lesson-map period (2.2's "1.5") asks for ⌈P⌉ period markers, the second a half period; a chapter reading
   cell ("§2.2") stands for the sections the item bank maps to the row's objectives (`docs/handoff-2-2.md`, "The Unit 2 form for the
   shared section")."
6. lines 368 to 370, after 3.1's bench line (in the form of 2.1's and 3.1's): "Lesson 2.2's bench is built and checked the same way
   (`scratch22.html`, `parts/lessons/2-2/gen_scratch.py` and `parts/lessons/2-2/scratch-check.js`): 36 scratch slides, every stage of
   the six animations (35 stages), 780 assertions; its `extras` also runs by hand." (Not in the brief's list of five; it follows the form
   of the 2.1 and 3.1 bench lines.)

No existing line is edited: `diff <(git show HEAD:tools/slides-kit/README.md) tools/slides-kit/README.md` has no "<" line.

The handoff: `tools/slides-kit/docs/handoff-2-2.md` (new), in the form of `handoff-2-1.md`: deck facts with the slide table, the
clicker map and timers; the six animations and 35 stages, the nine plays at 1 s, reduced motion and the rest-capture rule; the color code
with `--neu` and its contrast in both themes; the drawn-atom conventions; the Unit 2 form for `l25` (the six branches, 2.1
byte-identical, how 2.3 to 2.5 register, each block's deck number set in that lesson's last step); the limitations; what 2.3 to 2.5
reuse.

### F4. The 2.2 Slides links
- `mockups/ui2/units/2/unit.json`: one line (`git diff --numstat`: `1	1`):
  `- "slides": {"2.1": "slides-2-1.html"},` → `+ "slides": {"2.1": "slides-2-1.html", "2.2": "slides-2-2.html"},`.
  md5 08b792782b7c997cc67e754dff8aaf7f.
- **`bash mockups/ui2/build.sh 2`**: exit 0, every gate passes (`artifacts/02/build-sh-2.txt`): the audit ("audit passed"; lessons 2.1
  to 2.5 and case file 2, 0 MISSING), the frame check ("all 6 pages load without a script error in all three ways"), the opener pictures
  ("2 pages with a rendered opener, 0 failing"), the leaks gate ("5 pages, … 0 failures"); then `hub.py` wrote `index.html` ("11 units,
  57 lessons"). build.sh leaves its work folder in the system temp folder (`/tmp/tmp.ylc55hEI3d`), as it says it does.
- **Pages changed: two, one line each, only the 2.2 Slides link.** `git status` after the build: `unit2/index.html` and
  `unit2/lesson-2-2.html`; every other page, `image-manifest.json` and the root `index.html` (hub.py) are byte-identical to HEAD. Word
  diff: on the unit page `aria-disabled="true" title="Slides unavailable"` → `href="slides-2-2.html"` (2.1's tile has the same form,
  `<a class="go-slides" href="slides-2-1.html">`); in the lesson page's top bar `aria-disabled="true" title="Slides unavailable"` →
  `href="slides-2-2.html" title="This lesson's slide deck"` (2.1's title text). md5s: `unit2/index.html`
  8f9920b69362d92c3f688757eea9541b, `unit2/lesson-2-2.html` faf2d820f659a09565c9f5971dc8bc9c.
- The full diff, every changed line (`git diff -U0`; with its context lines in `artifacts/02/f4-pages-diff.txt`, one of which is a
  16,921-character inline picture):

```
diff --git a/unit2/index.html b/unit2/index.html
index 5d647453..b6b409f4 100644
--- a/unit2/index.html
+++ b/unit2/index.html
@@ -1225 +1225 @@ a.ltile:hover .foot svg.ic{transform:translateX(3px)}
-      <span class="links" role="group" aria-labelledby="t-2-2"><a class="go-read" href="lesson-2-2.html#read"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6.6C10 5.1 7.1 4.6 3.5 5v13.2c3.6-.4 6.5.1 8.5 1.6 2-1.5 4.9-2 8.5-1.6V5c-3.6-.4-6.5.1-8.5 1.6zM12 6.6v13.2"/></svg><span>Reading</span></a><a class="go-slides" aria-disabled="true" title="Slides unavailable"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4.5h18M4.5 4.5v10h15v-10M12 14.5v4.5M8.5 21l3.5-2 3.5 2"/></svg><span>Slides</span></a><a class="go-miss" href="lesson-2-2.html#mission"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5.5 21V3.8M5.5 4.5h12l-2.8 4.6 2.8 4.6h-12"/></svg><span>Missions</span></a></span></div>
+      <span class="links" role="group" aria-labelledby="t-2-2"><a class="go-read" href="lesson-2-2.html#read"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6.6C10 5.1 7.1 4.6 3.5 5v13.2c3.6-.4 6.5.1 8.5 1.6 2-1.5 4.9-2 8.5-1.6V5c-3.6-.4-6.5.1-8.5 1.6zM12 6.6v13.2"/></svg><span>Reading</span></a><a class="go-slides" href="slides-2-2.html"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4.5h18M4.5 4.5v10h15v-10M12 14.5v4.5M8.5 21l3.5-2 3.5 2"/></svg><span>Slides</span></a><a class="go-miss" href="lesson-2-2.html#mission"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5.5 21V3.8M5.5 4.5h12l-2.8 4.6 2.8 4.6h-12"/></svg><span>Missions</span></a></span></div>
diff --git a/unit2/lesson-2-2.html b/unit2/lesson-2-2.html
index 4a881e01..a1c77b5a 100644
--- a/unit2/lesson-2-2.html
+++ b/unit2/lesson-2-2.html
@@ -1398 +1398 @@ table.oc .isn{font-size:1.25em}
-    <a class="slides" aria-disabled="true" title="Slides unavailable"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4.5h18M4.5 4.5v10h15v-10M12 14.5v4.5M8.5 21l3.5-2 3.5 2"/></svg><span>Slides</span></a>
+    <a class="slides" href="slides-2-2.html" title="This lesson's slide deck"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4.5h18M4.5 4.5v10h15v-10M12 14.5v4.5M8.5 21l3.5-2 3.5 2"/></svg><span>Slides</span></a>
```
- **Playwright** (`artifacts/02/frames/links.js`): on `unit2/index.html` the 2.2 tile's `a.go-slides[href="slides-2-2.html"]` (text
  "Slides", not disabled) and on `unit2/lesson-2-2.html` the top bar's `a.slides[href="slides-2-2.html"]` (title "This lesson's slide
  deck") each open `slides-2-2.html`; there `Deck` has 22 slides and the first slide (`s01`, "Inside the atom: particles, isotopes,
  ions") renders; 0 page errors on either path. Screenshots (`artifacts/02/frames/`): `unit2-index-slides-link.jpg` and
  `lesson-2-2-slides-link.jpg` (the link outlined in red for the shot), `unit2-index-slides-link-opened.jpg` and
  `lesson-2-2-slides-link-opened.jpg` (slide 1 at 1920×1080).

## Verification
### The final suite, both themes, zoom matrix on
`python3 tools/slides-kit/suite.py 2 2 --theme both --matrix --out <scratch>/kit-final` on the final deck (md5 aecc460e…):

| Audit | Verdict | Time | Verdict line |
|---|---|---|---|
| walk light | PASS | 168.0 s | walk light: 140 states, max empty 26% (s5f0), PASS |
| walk dark | PASS | 168.0 s | walk dark: 140 states, max empty 26% (s5f0), PASS |
| back light | PASS | 68.9 s | back: 140 forward, 140 back, PASS |
| back dark | PASS | 68.8 s | back: 140 forward, 140 back, PASS |
| fonts light | PASS | 42.3 s | fonts: PASS |
| keys | PASS | 36.5 s | keys: PASS 48 checks |
| readability | PASS | 2.5 s | readability: PASS |
| print | PASS | 1.7 s | print: PASS stage hidden=true, 22 slides, 140 frame lines, 15 PDF page(s) |
| render3d | PASS | 1.9 s | render3d: PASS |
| extras | PASS | 4.8 s | extras: PASS |
| chem | PASS | 181.8 s | chem22 (deck): PASS 128 checks |
| timing | PASS | 1.3 s | timing: period 1 43.75 min, period 2 25.75 min, PASS |
| supgap | PASS | 3.9 s | supgap: 0 symbol+charge pairs checked, PASS |
| zoom light | PASS | 749.0 s | zoom light: 557 zoomed states over 140 frames (re-flow 311, transform 246), prompt 37, r800 1, animation 57, part 189, card 122, frames 1, bank 1, check 22, wcard 7, legend 1, caprow 24, rule 7, row 18, rail 30, li 35, handsup 3, scale 2; min fill 61%; Back tests 17; PASS |
| zoom dark | PASS | 764.0 s | zoom dark: 557 zoomed states over 140 frames (re-flow 311, transform 246), prompt 37, r800 1, animation 57, part 189, card 122, frames 1, bank 1, check 22, wcard 7, legend 1, caprow 24, rule 7, row 18, rail 30, li 35, handsup 3, scale 2; min fill 61%; Back tests 17; PASS |
| click | PASS | 25.9 s | click: 8 graded checks, 3 Predict-now questions, 44 assertions, PASS |
| layout light | PASS | 20.9 s | layout light: 140 frames, 22 visible option lists (stacked 13, 2x2 2, row 7), max empty 26% (s5f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (3953 boxes (1877 DOM boxes, 881 canvas labels, 1195 canvas shapes), 0 covered canvas labels, 0 spheres scenes (live moments included), 11 of 11 canvas animations instrumented), live: 0 frames at two moments, PASS |
| layout dark | PASS | 20.8 s | layout dark: 140 frames, 22 visible option lists (stacked 13, 2x2 2, row 7), max empty 26% (s5f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (3953 boxes (1877 DOM boxes, 881 canvas labels, 1195 canvas shapes), 0 covered canvas labels, 0 spheres scenes (live moments included), 11 of 11 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | PASS | 1.4 s | xcheck: 92 of 92 pass |
| contact light | PASS | 3.2 s | contact sheets light: contact-light-1.png (91 shots, 3495 px tall), contact-light-2.png (49 shots, 1990 px tall) |
| contact dark | PASS | 3.3 s | contact sheets dark: contact-dark-1.png (91 shots, 3495 px tall), contact-dark-2.png (49 shots, 1990 px tall) |
| zoomsheet light | PASS | 1.9 s | zoom sheet light: zoomsheet-light-1.png (84 shots, 3065 px tall) |
| zoomsheet dark | PASS | 1.9 s | zoom sheet dark: zoomsheet-dark-1.png (84 shots, 3065 px tall) |

Summary line: `== 2.2: 23 of 23 pass, 0 fail, 2342.6 s` (`artifacts/02/logs/suite.txt`).

| | Light | Dark |
|---|---|---|
| presses (walk, back) | 140 forward, 140 back | 140 forward, 140 back |
| overflow, max empty | none, 26% (s5f0; gate 33%) | none, 26% (s5f0) |
| zoom units, min fill | 557 zoomed states over 140 frames (re-flow 311, transform 246), min fill 61% | the same |
| zoom matrix | 12 runs (4 screens × 3 browser zooms), 225 zoomed states each, 0 fails | 12 runs, 0 fails |
| option lists | 22 visible (stacked 13, 2 × 2 2, row 7) | the same |
| layout | clipped or ellipsized text 0; overlap 0 intersections in 3953 boxes (1877 DOM, 881 canvas labels, 1195 canvas shapes); 11 of 11 animations instrumented | the same |
| fonts, keys, readability, print, render3d, extras, click, timing, supgap, chem, xcheck | run once (light): all PASS; timing 43.75 + 25.75 min; chem 128 checks; xcheck 92 of 92; click 8 checks, 3 Predict now, 44 assertions; keys 48 checks; print 22 slides, 140 frame lines, 15 pages | – |

Readability: every `.reg` block FK 8 or less (highest 8.0, slide 12's ions card, unchanged), at most 35 prose words visible on any frame
(slides 5, 20 and 21, unchanged). xcheck: 92 of 92, the deck line now
`PASS  2.2 "Deck: 22 slides": 22 slides; deck has 22  (blueprint 22, deck 22)`.

### Runs for R1 (history)
| Run | Deck | Result |
|---|---|---|
| `chem.js` with check 16 on step 01's deck (`<scratch>/kit-c0`) | df3e83fe… (plays 1.6 to 2.4 s) | FAIL (2) of 128: check 16 on the eight played frames, and `s12f7`'s texts at capture (`artifacts/02/r1/chem-step01-deck.log`) |
| `chem.js` on a scratch build with the 1 s plays (`<scratch>/kit-c1`) | b6f6708c… (before T1) | PASS 128; check 16 sampled at 1113 to 1139 ms |
| `scratch-check.js` on the bench | af52b3dd… | PASS 780 (both themes, motion on and reduced) |
| `suite.py 2 2 --only walk,back,readability,chem,zoom,layout --theme light` (`<scratch>/kit-r1`) | aecc460e… | 6 of 6 PASS |
| `suite.py 2 2 --only xcheck` (kit-r1) | aecc460e… | 92 of 92 |
| `suite.py 2 1 --only walk,xcheck --theme light` (`<scratch>/x21`) | 2.1, 3e47e582… | walk 180 states, xcheck 137 of 137, `xcheck.json` and `xcheck.log` byte-identical to `artifacts/00/xcheck-ref-2-1/` |
| bench suite and extras by hand | af52b3dd… | 6 of 6, 7 of 7 |
| the final suite (above) | aecc460e… | 23 of 23 |

### Artifacts (`workshop/artifacts/02/`)
- `frames/`: `s12f7` and `s12f8` at rest, light and dark (JPEG quality 70); the four F4 screenshots and `links.js`;
- `r1/`: `chem-step01-deck.log` (check 16 failing on step 01's deck), `plays-step01-walk.jpg` (the eight played frames as step 01's walk
  shot them), `plays-step02-walk.jpg` and `plays-step02-walk-dark.jpg` (the same frames now), `s12f7-step01-walk.jpg` and
  `s12f7-step01-deck-at-rest.jpg`, `fire-in-between.jpg`, `knock-in-between.jpg` and `fields-in-between.jpg` with `mid.js`;
- `sheets/`: the contact and zoom sheets of both themes (ten JPEGs, 800 KB or less each);
- `logs/` (23 audit logs, `suite.txt`), `json/` (every audit's JSON, `suite.json`), `overlap-light.txt`, `overlap-dark.txt`;
- `contrast.txt`; `build-all.txt`; `build-sh-2.txt`; `f4-pages-diff.txt`;
- `bench/` (bench suite, extras by hand, `scratch-check-22.txt`, the bench logs); `xcheck/` (the 2.2 and 2.3 to 2.5 dry runs, 2.1's
  `xcheck.json` and `xcheck.log`, 2.2's xcheck log of the R1 run, `blueprint-diff.txt`).
No PNG.

## Repo state
- `unit2/slides-2-2.html`: md5 **aecc460e5d5383ed31a5e8ee85fe8108**, 292,721 bytes, 2,615 lines, 22 slides, 140 frames (built by
  `python3 tools/slides-kit/build.py 2 2` only; step 01's was df3e83fec8840cace423b2090d38fd1f, 292,185 bytes, 2,611 lines).
- `python3 tools/slides-kit/build.py --all` (exit 0): the 21 decks, the twenty others equal to `md5-merged.txt`:

| Deck | Bytes | Lines | md5 | Against `md5-merged.txt` |
|---|---|---|---|---|
| 1.1 (`unit1/slides-1-1.html`) | 330,160 | 2,824 | d14ff7e50b65f6c48fafa9e6b369e2a5 | equal |
| 2.1 (`unit2/slides-2-1.html`) | 319,231 | 2,692 | 3e47e582a69e0e44e89ef4b2a9e762f8 | equal |
| 4.1 (`unit4/slides-4-1.html`) | 194,646 | 2,077 | ebd342f1ee0e11c47157141cf3b2a59b | equal |
| 4.2 (`unit4/slides-4-2.html`) | 203,769 | 2,153 | c3fa219a806963f9a66c3baf643153f4 | equal |
| 5.1 (`unit5/slides-5-1.html`) | 255,203 | 2,493 | f5bdd830591d8d23583af5409ad4dc98 | equal |
| 5.2 (`unit5/slides-5-2.html`) | 269,268 | 2,544 | 6e65af0fa5ac3dd4cd087b23cb0120f8 | equal |
| 5.3 (`unit5/slides-5-3.html`) | 281,102 | 2,560 | 44876806ce72dfde1cc9639f00d621d2 | equal |
| 5.4 (`unit5/slides-5-4.html`) | 272,338 | 2,554 | adb1eab7fade3e6f2f0b30fe42d89e43 | equal |
| 5.5 (`unit5/slides-5-5.html`) | 284,502 | 2,614 | 4c00c2f2362c353084281678d3145498 | equal |
| 6.1 (`unit6/slides-6-1.html`) | 330,837 | 2,996 | be282a45170bddce53d8933fc9af9d36 | equal |
| 6.2 (`unit6/slides-6-2.html`) | 375,330 | 3,280 | d6bab391e43f70dd5f4ff86cb0fa5896 | equal |
| 6.3 (`unit6/slides-6-3.html`) | 382,980 | 3,328 | 5a2509cce625d89cd171bbe7ccbf23be | equal |
| 6.4 (`unit6/slides-6-4.html`) | 357,618 | 3,223 | 6304c51deec914c3d57f4e020f518264 | equal |
| 6.5 (`unit6/slides-6-5.html`) | 357,421 | 3,083 | c447f0ac53818b335719ec7ec65df645 | equal |
| 6.6 (`unit6/slides-6-6.html`) | 426,446 | 3,521 | 0b10674de0ee21a70fd5026821398223 | equal |
| 7.1 (`unit7/slides-7-1.html`) | 338,936 | 2,921 | 5cce4e8e802a15ef79aaeb615c79b0d4 | equal |
| 3.1 (`unit3/slides-3-1.html`) | 331,448 | 2,823 | fc71d7c28273a4482df585531946a64c | equal |
| 2.2 (`unit2/slides-2-2.html`) | 292,721 | 2,615 | aecc460e5d5383ed31a5e8ee85fe8108 | was df3e83fec8840cace423b2090d38fd1f (changed in this step) |
| 7.3 (`unit7/slides-7-3.html`) | 332,686 | 2,900 | dc327a29a4d8611327a7ff659e15eb22 | equal |
| 7.2 (`unit7/slides-7-2.html`) | 326,710 | 2,925 | 150d619dead870595509d0059b792b80 | equal |
| 7.4 (`unit7/slides-7-4.html`) | 337,862 | 2,945 | 9acd0f50167c1a662c060628022ab23a | equal |

- Other changed files (md5): `unit2/blueprint.html` 58756f0c96519266b38db0afc0e76bdd; `tools/slides-kit/README.md`
  1cb4c6379afe9b6ab348d3951d8f9d2d; `tools/slides-kit/docs/handoff-2-2.md` (new) b7410087fbd5087aa51d663e7b5407d5;
  `mockups/ui2/units/2/unit.json` 08b792782b7c997cc67e754dff8aaf7f; `unit2/index.html` 8f9920b69362d92c3f688757eea9541b;
  `unit2/lesson-2-2.html` faf2d820f659a09565c9f5971dc8bc9c; in `parts/lessons/2-2/`: `sims.html` 3b743203…, `chem.js` 5c72b574…,
  `scratch-check.js` 64355cb2… (these three in the checkpoint fc22295e), `gen_slides.py` 01b74ba8…, `slides.html` 3727f301… (its
  output).
- Since 7783dcf0, outside `workshop/` (`git diff --numstat 7783dcf0` plus the new file): `tools/slides-kit/README.md` 11 0;
  `parts/lessons/2-2/chem.js` 35 0, `gen_slides.py` 2 2, `scratch-check.js` 11 9, `sims.html` 15 11, `slides.html` 2 2;
  `unit2/blueprint.html` 1 1; `unit2/slides-2-2.html` 17 13; `mockups/ui2/units/2/unit.json` 1 1; `unit2/index.html` 1 1;
  `unit2/lesson-2-2.html` 1 1; `tools/slides-kit/docs/handoff-2-2.md` new. Every path is one the brief allows; no shared part, audit,
  `build.py`, `suite.py`, `registry.json` or 2.1 part changed. The root `index.html` (hub.py) and the other unit 2 pages are
  byte-identical to HEAD.
- `git status --short` (against f5624ef0):

```
 M mockups/ui2/units/2/unit.json
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/2-2/gen_slides.py
 M tools/slides-kit/parts/lessons/2-2/slides.html
 M unit2/blueprint.html
 M unit2/index.html
 M unit2/lesson-2-2.html
 M unit2/slides-2-2.html
 M workshop/reports/02-final-2-2.md
?? tools/slides-kit/docs/handoff-2-2.md
?? workshop/artifacts/02/bench/
?? workshop/artifacts/02/build-all.txt
?? workshop/artifacts/02/build-sh-2.txt
?? workshop/artifacts/02/contrast.txt
?? workshop/artifacts/02/f4-pages-diff.txt
?? workshop/artifacts/02/frames/
?? workshop/artifacts/02/json/
?? workshop/artifacts/02/logs/
?? workshop/artifacts/02/overlap-dark.txt
?? workshop/artifacts/02/overlap-light.txt
?? workshop/artifacts/02/r1/
?? workshop/artifacts/02/sheets/
?? workshop/artifacts/02/xcheck/
```

## Deviations
1. **The plays are 1 s, not the plan's 2.4, 1.8 and 1.6 s** (R1; accepted by the coordinator). The brief suggested looking at how the
   sim reports a running play, the frame order or a rest frame. A rest frame before each play would not help: the walk shoots the played
   frame itself 1.1 s after its press. Reporting the play differently would hide the motion from the audit, not end it. Shorter plays are
   the only lesson-side fix that makes the walk's shot the rest picture; `walk.js` stays unchanged.
2. **The bench's press times** (`scratch-check.js`): the presses during a play moved inside the shorter plays (500, 300 and 600 ms); the
   assertions are the same.
3. **Slide 20's teacher note** was reworded with T1 (it quoted the old split); no other note changed.
4. **T1's card** is "Sample: reasoning", not "claim and evidence" (the brief's name for it); the line is the one the brief quotes.
5. **The brief's premise on slide 15** (`mg2+` "captured at rest") did not hold: it was captured mid-play like the others (R1 above).
6. **README: one line more than the brief's five** (item 6 of F3, the 2.2 bench line, in the form of the 2.1 and 3.1 bench lines);
   inserted only. Two of the insertions are wrapped over several lines to the README's width.
7. **The dark sheets' JPEGs**: impl01's `tojpg.py` finds the gutter between rows by the light sheet's gray (#cccccc) and stops on the
   dark sheets; I used a copy that takes the gray range as a parameter (`<scratch>/tools/tojpg.py`, the dark gutter's gray 34), the
   same split rule and quality steps.
8. **F4's diff in this report is `git diff -U0`** (every changed line); the diff with context lines is in
   `artifacts/02/f4-pages-diff.txt`, because one context line is a 16,921-character inline picture.
9. **The R1 frames** are given in both themes (the brief asks for `s12f7` and `s12f8` at rest; light from the R1 run, dark from the final
   run).

## Open questions
1. **Chadwick's `fire` at 1 s** is brisk (each event 0.15 to 0.3 s). If the teacher wants it slower on the projector, the lesson-side way
   that keeps the walk's shot at rest is to split it: `fire` shows the alphas and the radiation, a new stage adds the protons and the
   flash on the next press. Not done; say if wanted.
2. **The walk's fixed 1100 ms wait** (`walk.js`) captures any longer play or tween mid-play in any deck. The 1.1 and 2.1 handoffs list
   it as a limitation (2.1's plays run up to 6.2 s), and no audit flags such a shot. A kit-level check (the walk waiting for `playing()`
   to clear, or flagging a frame whose drawing still changes) would need an audit change; I made none. 2.2's `chem.js` check 16 is the
   lesson-side guard.
3. **Slide 20's starter and bank** stay the reading's own: the reasoning starter is "An atom becomes an ion when it ____, but never
   when ____." with the bank chip "its protons change". T1 made the sample two sentences ("… loses or gains electrons. Its protons never
   change."), so the sample no longer mirrors the starter's "but never when" word for word. The brief changed only the sample; say if
   the starter (plan call 16: the reading's own starters) should follow.
4. **The kit's zoom gap** (step 01's open question 2) stays: 2.2 keeps its lesson CSS rule; the handoff lists it under limitations.
