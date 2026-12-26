# Report 03b: slide 15 frame 5, the "level 2: close in" chip moved clear of the ring

Step: 03b · Lesson: 3.3 · Commit: the one commit that carries this report (its hash is in the hand-off message and `git log`)

## Done

### Item 1: the chip moved (13 px right)
`tools/slides-kit/parts/lessons/3-3/sims.html`, `ions`, stage `na2` only (the comment line and one constant):

```diff
-    /* na2: sodium's next electron on the level 2 ring, ringed, and its chip */
-    if(s==='na2'){const A=G.na,e=at(A,-35,RG[1]),L2=[IOT.l2a,IOT.l2b],cx1=A.cx+Ra+ZN-20,cb=chipBox(g,L2,cx1,A.cy-Ra+52,{align:'right',pad:14});
+    /* na2: sodium's next electron on the level 2 ring, ringed, and its chip, its right edge 7 px left of the Na⁺ symbol's (brief 03b:
+       in DM Sans it sits between the two atoms' outer rings, 9.7 px clear of the --accent ring) */
+    if(s==='na2'){const A=G.na,e=at(A,-35,RG[1]),L2=[IOT.l2a,IOT.l2b],cx1=A.cx+Ra+ZN-7,cb=chipBox(g,L2,cx1,A.cy-Ra+52,{align:'right',pad:14});
```

No word, size, color, alignment (`align:'right'`, the same `y`) or other stage changed; the zoom unit "level 2" still unites the chip
and the ring (`cb` follows `cx1`). The words stay "level 2:" / "close in".

The chip's box and its clearance to the marks of the stage (canvas px at 1920 × 1080, the deck's fonts loaded; full table in
`workshop/artifacts/03b/s15f5-na2-chip-clearance.txt`, full listings in `ions-chip-clearances-before.txt` and `-after.txt`):

| | before (0aa6500f…) | after |
|---|---|---|
| chip box | [207.94, 18, 363, 118] | [220.94, 18, 376, 118] |
| `--accent` ring around the level 2 electron (r 29 with the stroke) | **−3.32** | **9.68** |
| the level 2 electron (r 18) | 7.68 | 20.68 |
| sodium's outer ring (r 96, an arc the painter does not record) | −9.06 (crossed the chip's lower left corner) | 3.94 |
| sodium's level 2 and level 1 rings | 10.94, 28.94 | 23.94, 41.94 |
| sodium's removed electron (262.8, 164.0) | 27.99 | 27.99 |
| label "Na⁺" | 40.00 | 40.00 |
| the second bar's chip "second: 4562 kJ/mol" | 162.50 | 162.50 |
| the first bar's chip "Na⁺: 496 kJ/mol" | 96.50 | 96.50 |
| magnesium's outer ring (r 96, arc) | 18.00 | **5.00** |
| magnesium's count chip "2" [399, 89, 441, 135] | 36.19 | **23.19** |
| magnesium's level 2 ring, count chip "8", nucleus, "+12" | 38.00, 49.64, 80.50, 88.92 | 25.00, 36.64, 67.50, 75.92 |

Every mark on the right-hand atom is 13 px closer; see Deviations 1. The chip stays inside the canvas (its top 18 px from the canvas
top, as before) and inside the panel margin (bench: every label and shape 12 px or more inside the panel's border on na2).

### Item 2: the bench assertion
`tools/slides-kit/parts/lessons/3-3/scratch-check.js` (+20 lines, one block after the "shared pair" checks, and the header line):
on each of the 5 `ions` stages, every chip (an rrect the painter recorded that holds a label, at most 420 × 170 px: the count chips,
the value chips and na2's "level 2: close in") must clear every ring and electron disc the painter recorded by 4 px or more
(centre to the box's nearest point, less the radius with the stroke; a centre inside the box counts as minus the radius). The nuclei
are left out (the brief names rings and electrons; the count chips "2" sit 2.69 px beside the nucleus on the level 1 ring by design).
On na2 the chip "level 2: close in" and the r 29 ring must both be found, so the check cannot pass empty. `meta()` was not changed:
the painter's `__boxes` (the layout instrument) carries the chips and the discs, and `meta().facts.atoms` the nuclei's centres.

- **Before** (bench built from the step 03 parts, `scratch-check-before.txt`): FAIL (1) of 417; the one failure is the new one:
  `ions na2: … "level 2: close in" [207.9, 18, 363, 118] -3.32 px from the edge of the disc r 29 at (182.3, 68.4)`. The other
  four ions stages pass it.
- **After** (`scratch-check-after.txt`): **PASS 417 assertions** (412 in step 03, + 5); na2's closest: "level 2: close in" 9.68 px
  (the ring), the count chips 72.56 and 89.04 px, the bar chips 32.51 px or more.

### Item 3: regenerate and build
- `python3 gen_slides.py` (25 slides, 175 frames) and `python3 gen_scratch.py` (41 slides): `budget.json`, `slides.html` and
  `scratch.html` byte-identical (md5 check before and after).
- `python3 build.py 3 3`: `unit3/slides-3-3.html` 64841afce448bf52a89e70287960ae89, 328,288 bytes, 2,870 lines.
- The bench as above; the stage facts **41 of 41** (`stage-facts.txt`); `chem.js` **197 PASS** in light and in dark
  (`chem-light.txt`, `chem-dark.txt`).
- **The sweep** (`rev03/chipring.js`, every frame at 1920 × 1080): before, one case (slide 15 frame 5, `na2`, r 29, 3.32 px into
  [208, 18, 363, 118]); after, **no case** (`done 0`). `chipring-sweep-before.txt`, `chipring-sweep-after.txt`.

### Item 4: by eye
Slide 15 frames 4, 5 and 6 at 1920 × 1080 and 1366 × 768, light and dark, unzoomed and in every zoom state of the slide (frames 4
and 5: 5 and 6 states; frame 6: 1), before and after (128 shots; the crops and pairs are in `workshop/artifacts/03b/`:
`s15f5-<size>-<theme>-chip-ring-before-after-x3.jpg`, ×3, and `s15f5-<size>-<theme>-zoom-before-after.jpg`, zoom 2 "sodium" and
zoom 4 "level 2").
- Frame 5: the accent ring now stands free with a clear gap to the chip's left edge in both themes and both sizes; the chip sits in
  the gap between the two atoms, sodium's outer ring passing just below its lower left corner and magnesium's just right of its right
  edge, both with a visible gap. Before, the ring cut the chip's border and sodium's outer ring ran under the chip's corner.
- Zoomed: "sodium" shows the chip whole near the crop's right edge; "level 2" shows the ring, the electron and the chip with room
  around them; "magnesium" does not show the chip.
- Frame 4 (`sum`, no chip) and frame 6 (the text frame, no animation) are unchanged.

### Item 5: the final suite
`python3 suite.py 3 3 --theme both --matrix --strict-gaps --small-screens-warn --out …/impl33/kit-out-33g` (no `suite.py` was
running before it): **23 of 23 pass, 0 fail, 2,315 s**, on md5 64841afc… (unchanged during the run).

| audit | light | dark |
|---|---|---|
| walk | 175 states, at rest 175/175, 0 at the ceiling, max empty 24% | the same |
| back | 175/175 | 175/175 |
| fonts | PASS | — |
| keys | 48 checks PASS | — |
| readability, print (17 pages), render3d, extras | PASS | — |
| chem | 197 PASS | (197 PASS by hand, `chem-dark.txt`) |
| timing | 41.75 and 46.5 min | — |
| supgap | 17 pairs | — |
| zoom | 676 states, min fill 61% (s15f5 "level 2"), bare text 0 of 1,877, PASS | the same |
| zoom matrix | 12 cells, 2,292 states, 0 fails, 0 warns | 12 cells, 2,292 states, 0 fails, 0 warns |
| click | 51 assertions | — |
| layout | 0 intersections over 5,869 boxes, 0 clipped | the same |
| xcheck | 105 of 105 | — |
| contact, zoomsheet | made | made |

No cell has a fail or a warn, so no finding is waived as "small screen, waived by the teacher's rule", and no laptop or projector fix
was needed. Artifacts: `workshop/artifacts/03b/suite/` (`suite.json`, `suite-stdout.txt`, `logs/*.log` (23),
`sheets/contact-{light,dark}-{1,2}.jpg` and `sheets/zoomsheet-{light,dark}-1.jpg`, 1600 px wide, each ≤ 800,000 bytes,
`zoom-matrix-summary.txt`).

### Item 6: build --all and records
- `python3 build.py --all` (`build-all.log`): 34 decks; only 3.3 differs from step 03's list
  (`workshop/artifacts/03b/md5-build-all.txt`, same 34 paths in the same order); 3.2 3261d87c9b5ed29af976cc8ff689c1e9, 2.3
  a79b1c777fd90221c2c0d9db35c74053; `git status` shows no other deck changed.
- `tools/slides-kit/docs/handoff-3-3.md`: the md5, bytes and lines; the suite paragraph (step 03b's run, min fill 61%); a history line
  for 03b; the geometry (Ions) with the chip's box and clearances; the bench count (417) and a paragraph on the new assertion; the
  ring item removed from Known limitations.

## Verification
| deck / theme | presses | overflow | min font | zoom units, min fill | option lists | timing | chemistry | cross-check |
|---|---|---|---|---|---|---|---|---|
| 3.3 light | 175 states, back 175/175 | 0 clipped, 0 intersections | fonts PASS | 676 states, 61%; matrix 2,292, 0/0 | 26 (20 stacked, 6 row) | 41.75 / 46.5 min | chem 197; bench 417 | 105 of 105 |
| 3.3 dark | 175 states, back 175/175 | 0 clipped, 0 intersections | — | 676 states, 61%; matrix 2,292, 0/0 | 26 | — | chem 197 (by hand) | — |

## Repo state
| deck | md5 | bytes | lines |
|---|---|---|---|
| `unit3/slides-3-3.html` before | 0aa6500f476f045a23999e37f4a5788c | 328,132 | 2,869 |
| `unit3/slides-3-3.html` after | 64841afce448bf52a89e70287960ae89 | 328,288 | 2,870 |
| `unit3/slides-3-2.html` (unchanged) | 3261d87c9b5ed29af976cc8ff689c1e9 | 301,525 | |
| `unit2/slides-2-3.html` (unchanged) | a79b1c777fd90221c2c0d9db35c74053 | 276,223 | |

All 34: `workshop/artifacts/03b/md5-build-all.txt`. No shared part changed. `git status --short` before the commit:

```
 M tools/slides-kit/docs/handoff-3-3.md
 M tools/slides-kit/parts/lessons/3-3/scratch-check.js
 M tools/slides-kit/parts/lessons/3-3/sims.html
 M unit3/slides-3-3.html
?? workshop/artifacts/03b/
?? workshop/reports/03b-ring-3-3.md
```

## Deviations
1. **The right-hand atom is 13 px closer.** The brief asks for at least as much clearance as before to every other mark, magnesium
   included. That cannot hold together with 6 px from the ring: the chip (155.06 px wide) must start at x 217.3 or more, and at its
   height the gap between the two atoms' outer rings runs from x 217 to 381 (164 px). Any placement that clears the ring by 6 px
   brings the right edge 9.4 px or more closer to magnesium. Moving it up does not help: the ring is beside the chip's middle, the
   outer rings are near vertical at its lower corners, and its top is 18 px from the canvas top. I took 13 px, not the 9.4 px
   minimum. At 10 px sodium's outer ring (an arc the sweep and gap15b do not see) would sit 0.94 px from the chip's left edge and
   read as touching. At 13 px both outer rings keep a gap (3.94 and 5.00 px). Magnesium's count chip "2" goes from 36.19 to
   23.19 px, the outer ring from 18 to 5 px, and the rest of the right-hand atom loses 13 px each. "Na⁺", the removed electron and
   both bar chips are unchanged.
2. **The "level 2" zoom fills less.** Its unit is the chip and the ring together. Before, the chip crossed sodium's outer ring, and
   the crop came out larger ([95.38, 11, 381, 134.3]); now it is [142.92, 11, 388.63, 125]. At the ×4 cap it fills 61.4%, down from
   71.4%. That is the deck's new minimum (step 03: 62.5%, slide 2 frame 3); the gate is 60%. The "sodium" unit's zoom scale went from
   3.93 to 3.78 (fill unchanged, 94.2%). The units are not mine to change in a placement fix, so I left them.
3. **The chip's left edge depends on the font.** The chip is right-aligned, so its left edge moves with the font's width. With
   fonts.googleapis.com blocked (`nofont.js`), the fallback font makes the chip 10.25 px wider: before it reached 13.57 px into the
   ring, after 0.57 px. With DM Sans loaded, as in the suite, it is 9.68 px clear. I kept the right alignment as the brief asks.
4. **Extra artifacts:** the zoom before/after pairs, the clearance listings and scripts (`ionsgaps.js`, `nofont.js`, `crops.js`,
   `shots.js`), `chem-dark.txt`, `stage-facts.txt` and `build-all.log`.

## Open questions
1. Is the right-hand atom's smaller clearance acceptable (magnesium's outer ring 5.00 px, its count chip 23.19 px)? If not, the chip
   would have to change size or words, which this brief rules out.
2. The "level 2" zoom now fills 61% (gate 60%). Keep it, or widen that unit's box in a later step?
3. With the fallback font (fonts offline), the chip's left edge still touches the ring (0.57 px into it). Should the chip be placed
   by its left edge (a fixed gap from the ring) instead? Then its right edge, not its left, would move with the font, and with the
   fallback font it would cross magnesium's outer ring by about 6 px.
