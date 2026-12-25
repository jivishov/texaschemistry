# Report 02: deck 9.1, final step (dark theme, zoom matrix, final suites, handoff)

Step: 02 · Lesson: 9.1 · Commit: the final commit "[implementer] 02: final step for deck 9.1, final suite 23 of 23" (checkpoints 15c58f22, 5821cd35; started from 85887c1c)

## Done

**Deck unchanged:** `unit9/slides-9-1.html`, md5 **80317d1e0548f3727112bd9c0925118a**, 320,663 bytes. This is the deck the teacher
accepted at the gate. No part of `parts/lessons/9-1/` changed in step 02, the registry entry is unchanged, and `build.py 9 1 --out`
reproduces the md5.

**Fixes:** none. No audit failed at laptop or projector size in either theme.

**`tools/slides-kit/docs/handoff-9-1.md`, brought to its final state:**
- the state line: final md5 and size, the final suite line in both themes, the matrix counts;
- the "Audited by" line, which now gives the final command and notes that a dark-only run fails xcheck;
- the slide-text contrast table in both themes, added beside the canvas table that was already there;
- the teacher's decisions of 2026-12-25: the blueprint stays without deck lines and its periods cell stays, so the cross-check stays
  form "unit9" (`audits/xcheck-unit9.js`), and 9.2 to 9.5 use the same form unless the teacher adds deck lines;
- the lesson 9.4 note under "For 9.2 to 9.5". The case m-3 feedback reads "Both are 0.050 M." on this branch, but
  `origin/staging/unit-9` (`_staging/unit-9/src/lessons/94/missions.js`, read by `mockups/ui2/build.sh 9`) still reads
  "Both are 0.010 M." I checked both with git.

## Verification

**1. Dark theme first.** `suite.py 9 1 --theme dark --strict-gaps --small-screens-warn` (matrix off): **16 of 17**
(`artifacts/02/dark-suite.txt`).
- The one fail is xcheck. It reads `walk-light.json`, and a dark-only run writes none (ENOENT), as in 8.3's and 8.5's step 02. It
  passes in the final run.
- Every other audit passed:
  - walk dark: 197 states, at rest 197 of 197, 0 at the ceiling;
  - back 197/197; fonts; keys 48 checks; readability; print; render3d; extras; timing; supgap 343;
  - chem: the suite's run is theme-independent; run alone in dark it gives 160 pass (`chem-dark.txt`);
  - zoom dark: 780 states, min fill 65%, bare text 0 out;
  - click 55 assertions;
  - layout dark: overlap 0, clipped 0.

**By eye on the dark sheets** (contact and zoom sheets, plus 36 key frames at full size):
- **Pass scenes:** the `--water` box (#27414a) stands apart from the dark panel and has its `--ink` edge. CPK spheres and their letters
  read. The H⁺ ring and dashed arrow show in the dark `--e` (#cc99ff). Pair brackets carry red and blue end marks. Role words in
  `--cat` and `--an` sit under the box, and charge badges are `--ink` on `--card2`.
- **lamp:** lit and dark bulbs; close-up badges touch their ions. **cloud:** the white cloud and the solid. **tests:** litmus colors,
  zinc pieces and bubbles, the carbonate chip. **catch:** the ball in `--e`.
- **Slide text:** slide 5's legend and word cards, check cards with their answer lines, word-bank chips, timers and self-rating rows all
  read. Nothing to fix.

**Contrast, both themes** (`artifacts/02/contrast.txt`):
- **Canvas** (scratch-check, light / dark):
  - text: `--ink` on the panel 13.80 / 14.38; `--cat` 5.42 / 7.23; `--an` 6.73 / 7.99; `--e` 6.95 / 7.60; `--muted` 7.02 / 8.23;
    on `--water`: `--e` 5.56 / 4.93, OH⁻ tags in `--an` 5.38 / 5.18, ion tags in `--ink` 11.04 / 9.33; badges 12.65 / 14.25;
  - shapes: outlines 13.80 / 14.38; ring and arrow on water 5.56 / 4.93; bracket end marks 5.42 to 7.99.
  - Fills under 3:1 (`--water`, H, Cl, F, C, N) all carry a 2 px `--ink` outline and their symbol.
- **Slide text** (every text token on `--slide`, `--card`, `--card2`, `--water` and `--accent-soft`): every pair is 4.5 or more except
  `--cat` on light `--water` (4.33). No `--cat` text sits on water.

**2. Final suite.** `suite.py 9 1 --theme both --matrix --strict-gaps --small-screens-warn`: **23 of 23 pass**, 2,578 s
(`artifacts/02/final-suite.txt`).

| Audit | Light | Dark |
|---|---|---|
| walk | 197 states, max empty 31% (s10f0), at rest 197 of 197 (19 past the 1,100 ms floor, longest 2,039 ms at s11f5), 0 at the 6 s ceiling | 197 states, max empty 31%, at rest 197 of 197 (19 past the floor, longest 2,062 ms at s7f2), 0 at the ceiling |
| back | 197 forward, 197 back | 197 forward, 197 back |
| fonts | PASS (one run) | |
| keys | 48 checks | |
| readability, print, render3d, extras | PASS (print: 26 slides, 197 frame lines, 18 PDF pages) | |
| chem | 160 assertions, 44 stages placed | 160 (the dark-only run) |
| timing | period 1 46.25 min, period 2 46.25 min | |
| supgap | 343 symbol and charge pairs | |
| zoom | 780 states (re-flow 472, transform 308), min fill 65%, 15 Back tests, bare text 2,200 re-flowed states 0 out | the same |
| zoom matrix | 12 cells × 214 = 2,568 states, 0 fails, 0 gap warnings | the same |
| click | 11 graded checks, 3 Predict-now, 55 assertions | |
| layout | 28 option lists (17 stacked, 11 row), overlap 0, clipped 0, 4,663 boxes | the same |
| xcheck | 127 of 127 | |
| contact, zoomsheet | sheets written | sheets written |

- **Matrix cells** (`matrix-light.txt`, `matrix-dark.txt`): 1024 × 768 (tablet), 1366 × 768 and 1536 × 864 (laptop), 1920 × 1080
  (projector), each at ×1, ×1.25 and ×1.5. 214 zoomed states a cell, 0 fails and 0 gap warnings in every cell of both themes.
- **Gap counts:** walk at rest 197 of 197 in each theme, 0 at the ceiling; zoom bare text out 0 of 2,200 in each theme.

**Small screen, waived by the teacher's rule:** none. No tablet-size or phone-size cell had a finding.

**3. Deck unchanged:** no fix, so no rebuild, text scan or bench rerun was needed. The deck's md5 is 80317d1e (the bench last passed on
these parts in round 01b: scratch md5 6da8f44a, 534 of 534).

**4. Rebuild check** (`artifacts/02/build-all.txt`): the 29 other registered decks, rebuilt with `build.py --out`, are byte-identical to
the table in `workshop/status.md` and to the repo files (**29 of 29**). 9.1 rebuilds to 80317d1e.

Artifacts (`workshop/artifacts/02/`):
- sheets (JPEG, under 800 KB each): `contact-dark-1.jpg`, `contact-dark-2.jpg`, `zoomsheet-dark-1.jpg`, `zoomsheet-dark-2.jpg`,
  `contact-light-1.jpg`, `contact-light-2.jpg`, `zoomsheet-light-1.jpg`, `zoomsheet-light-2.jpg`;
- `matrix-light.txt`, `matrix-dark.txt`, `contrast.txt`, `build-all.txt`, `dark-suite.txt`, `final-suite.txt`, `chem-dark.txt`;
- no before/after PNGs, since no frame changed.

## Repo state

- `unit9/slides-9-1.html`: md5 80317d1e0548f3727112bd9c0925118a, 320,663 bytes (unchanged).
- Files changed in step 02: `tools/slides-kit/docs/handoff-9-1.md`, this report, `workshop/artifacts/02/`.
- The 29 other registered decks are unchanged (29 of 29).

## Seen and not fixed

- In `naoh/apart` (s8f8 and s8f9) the Na⁺ tags sit inside the water box near its floor. That is about 8 px above the border at
  1600 × 900, tight but clear in both themes. The layout audit finds no overlap, and the teacher accepted the deck as it is.
- A dark-only suite run fails xcheck because `suite.py` passes `walk-light.json` to the cross-check. This is the harness, the same for
  every deck. Both-theme runs pass.
