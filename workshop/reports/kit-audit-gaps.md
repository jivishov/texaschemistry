# GATE MESSAGE

- **Branch** `kit/audit-gaps`, head: the commit that adds this report (after `f7481ff`). The change: `35d35ff` (gaps A and B, fixtures, `--strict-gaps`),
  `dccbcac` (README, ORCHESTRATOR), `e6f0715` (screen classes, `--small-screens-warn`, fixture B4); main merged in at `46e57b6`
  (`05f6b85`, the 7.5 tube fix), `1f62183` (`25c6322`, deck 7.6) and `f7481ff` (`d4edd1f`, decks 8.2 and 8.3): no conflict, 26 registry
  entries, each once, every README and log line kept. Merged into main after the gate (below).
- **What changed**: `tools/slides-kit/audits/walk.js` (gap A: the shot waits for rest after the 1,100 ms floor, up to a 6 s ceiling,
  seen by test-time instrumentation of `Deck.canvasSim`, plus lesson `playing()` and CSS animations), `audits/zoom.js` (gap B: bare
  text of every re-flowed state, main pass and every matrix cell; screen classes; `SMALL_SCREENS_WARN`), `audits/contact.js` (NOT AT
  REST cells), `audits/fixtures/` (new: two fixture decks, `run.py`, `shot-pixel.js`), `suite.py` (`--strict-gaps`,
  `--small-screens-warn`), `README.md` (the section "The audit gaps" and four lines), `workshop/ORCHESTRATOR.md` (two clauses), this
  report. Nothing under `parts/`, no registry entry.
- **Deck bytes: none changed.** No change to `parts/shared` was needed (the engine has no idle flag; the walk instruments it at test
  time, as the layout audit does). `build.py --all` after the change and after each merge: all 26 decks byte-identical to the
  committed files.
- **Fixtures**: 6 of 6 cases pass on this branch; on main before the change (`--before d2ceda2`) 1 of 6 (only the control).
- **Findings per deck** (both themes; walk and zoom on 26 decks, the light zoom matrix on 26): 2.1: 1 A, 0 B laptop/projector, 0 B tablet only; 6.3: 0 A, 1 B laptop/projector, 0 B tablet only; 6.5: 5 A, 0 B laptop/projector, 0 B tablet only; 7.2: 0 A, 0 B laptop/projector, 1 B tablet only; 7.3: 0 A, 3 B laptop/projector, 0 B tablet only; 7.4: 0 A, 0 B laptop/projector, 1 B tablet only; 7.5: 0 A, 0 B laptop/projector, 3 B tablet only; 8.3: 0 A, 1 B laptop/projector, 0 B tablet only. No finding: 1.1, 2.2, 3.1, 4.1, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.4, 6.6, 7.1, 7.6, 8.1, 8.2.
  In default mode every suite still passes (the findings are WARN lines). With `--strict-gaps` (matrix off, the suite's default)
  4 decks would fail (2.1, 6.3, 6.5, 7.3: their findings are on the main pass); with `--matrix --strict-gaps` the 8 decks
  named (2.1, 6.3, 6.5, 7.2, 7.3, 7.4, 7.5, 8.3); with `--matrix --strict-gaps --small-screens-warn` 5 (2.1, 6.3, 6.5, 7.3, 8.3), since
  7.2, 7.4, 7.5 have findings only in tablet cells (2 to 3 px past a unit's box).
- **Matrix cells counted as**: projector 1920 x 1080 (the main pass and the three 1920 x 1080 cells), laptop 1366 x 768 and
  1536 x 864 (six cells), tablet 1024 x 768 (three cells), phone none (no cell is under 760 px wide, where the deck becomes a
  scrolling page). The device scale factor does not change the class. 1024 x 768 is also an XGA projector size: reclassify those
  three cells if the teacher's projector is XGA. The switch `--small-screens-warn` was small and clean, and is in (README, "The audit
  gaps").
- **Laptop and projector findings that may get fix rounds**: 6.3 slide 18 frame 10 (the hydrogen safety badge, 504 px past the right
  edge), 7.3 slides 8 (frames 6 and 7, the 1/V strip, 1,471 px) and 9 (frame 1, the P × V strip, 1,621 px). Gap A: 2.1 slide 18 frame 3
  (a 6.2 s play) and 6.5 slides 7 and 8 (five frames of regrouping batches) are shot before they end. Also at laptop sizes, but
  nothing shows: 8.3 slide 5 frame 6, the legend line "concentration: dissolved oxygen (mg/L)" runs 2 px past the legend's box in the
  1366 x 768 and 1536 x 864 cells (and the tablet cells), clean at 1920 x 1080; the shot shows it whole, nothing clipped.

**MERGED** into main at `fc64766b` (`--no-ff`, `kit/audit-gaps` at `c2301496` onto main `d4edd1f1`), pushed 2026-12-25 05:23 UTC.
The gate was accepted with one change, made before the merge (`c2301496`): new workshops run their suites with `--strict-gaps
--small-screens-warn` (README, ORCHESTRATOR), 1024 x 768 stays a tablet, and the README notes it is also XGA and how to reclassify
it. Main had not moved since `d4edd1f1`. Fixtures 6 of 6 before the merge; `build.py --all` on the merged main: 26 decks
byte-identical, tree clean. No deck fixed.

# Kit audit gaps A and B: the change and what it finds on every registered deck

Branch `kit/audit-gaps` (from main `d2ceda2`; main merged in three times: `05f6b85`, the 7.5 tube fix, `25c6322`, deck 7.6, and `d4edd1f`, decks 8.2 and 8.3). The teacher's request through the managing session: close two
gaps of the shared audits, prove each fix on a fixture, run the changed audits on every registered deck in both themes, fix no deck.

## What changed

| File | Change |
|---|---|
| `tools/slides-kit/audits/walk.js` | **Gap A.** After each press: the floor (the old fixed 1,100 ms), then a poll every 50 ms until the slide is at rest, up to the ceiling, 6 s after the press. At rest: no `canvasSim` tween under way on a visible host, no lesson play controller running or waiting (an animation's own `playing()`, which 2.1 and 2.2 have), no finite CSS animation or transition on the slide (a running timer's bar excepted). The tween is seen by test-time instrumentation of `Deck.canvasSim` (`page.addInitScript`, as the layout audit's overlap check does): its `spec.draw` records the progress `info.k` of every on-screen paint on the host. The runtime is not changed. A frame still playing at the ceiling is shot as it is and named, with what still plays. A frame busy at the floor is measured at the floor too, so the old verdict stands; a check that fails at rest only is a gap A finding. Each press in `walk-<theme>.json` gets `settle` (ms from the press to the shot) and, at the ceiling, `busy`. The walk fails if the instrumentation missed a canvas animation. |
| `tools/slides-kit/audits/zoom.js` | **Gap B.** In every re-flowed state of the main pass and of every matrix cell, each visible text node of the re-flowed clone is measured line by line with `Range.getClientRects()`. A line more than 2 px past the slide's edge, or out of the zoomed unit's box sideways, is named: slide, frame, unit, cell (`main 1920x1080@1`, or `<viewport>@<scale>` in the matrix), the text node's first six words, how far and which side. The verdict line adds how many re-flowed states were measured and how many had text out. Each matrix cell carries its screen class (projector, laptop, tablet, phone; Notes below), and with `SMALL_SCREENS_WARN=1` every finding of a tablet or phone cell is a warning. |
| `tools/slides-kit/audits/contact.js` | A shot taken at the ceiling has a red cell and "NOT AT REST" in its caption on the contact sheet. |
| `tools/slides-kit/suite.py` | `--small-screens-warn` (or `SMALL_SCREENS_WARN=1`): every finding of a tablet- or phone-size cell of the zoom matrix is a warning (the teacher's rule; the cells are unchanged). `--strict-gaps` (or `STRICT_GAPS=1`): the gap findings fail. Default: they are `WARN … [gap A]` / `WARN … [gap B]` lines and the verdict line ends `PASS (N gap warnings)`, so merged decks keep their recorded verdicts. The header line and `suite.json` say which mode ran. |
| `tools/slides-kit/audits/fixtures/` | `gaps-sims.html` (the fixture animation `fxBar`), `gap-a-slides.html`, `gap-b-slides.html`, `shot-pixel.js` and `run.py`, which assembles the two fixture decks outside the repo (as `build.py` assembles a lesson) and runs the cases below. |
| `tools/slides-kit/README.md` | The `audits/fixtures/` row, the `--strict-gaps` and `--small-screens-warn` examples, the `STRICT_GAPS` and `SMALL_SCREENS_WARN` rows of the environment table and the section "The audit gaps (walk capture time, zoom bare text)" with the screen classes; after the gate, every new workshop runs with `--strict-gaps --small-screens-warn`, and a note that 1024 x 768 is also an XGA projector size and how to reclassify it. |
| `workshop/ORCHESTRATOR.md` | Two clauses: every suite a brief asks for runs with `--strict-gaps --small-screens-warn` (both, after the gate); a review confirms the suites ran with them and passed. |

No file under `tools/slides-kit/parts/` changed, and no registry entry. **No deck byte changed**: `python3 build.py --all` after the
change, and again after each merge of main, writes all 26 decks byte-identical to the committed files (`git status` clean); the md5s are
listed at the end.

## The fixtures (rule 2)

`python3 audits/fixtures/run.py --matrix` (this branch) and `python3 audits/fixtures/run.py --before d2ceda2 --matrix` (the audits of
main before the change), outputs outside the repo:

```
audits: tools/slides-kit/audits; out <scratchpad>/fx
  PASS  A1 a play of 2 s is shot at rest: s1f1 centre pixel rgb(255, 0, 255) (the end colour), shot 2043 ms after the press
  PASS  A2 a play of 8 s is named at the ceiling: default exit 0: WARN press 3 (s2f1): not at rest 6 s after the press (the ceiling), shot as it is: #a8-sim grow at 75% [gap A]; strict exit 1: - press 3 (s2f1): not at rest 6 s after the press (the ceiling), shot as it is: #a8-sim grow at 75% [gap A]
  PASS  B1 a nowrap line past the slide edge is named: zoom x2.08; default exit 0: s1f0 unit 1 (card card ) in cell main 1920x1080@1: 1 text line out: "Nowrap fixture line: 3.0 L ×" runs 302 px past the slide edge (right) [gap B]; strict exit 1: named
  PASS  B2 the control (the line free to wrap) has no finding: no finding names slide 2
  PASS  B3 the nowrap line is named in every matrix cell: 12 of 12 cells (1024x768@1, 1024x768@1.25, 1024x768@1.5, 1366x768@1, 1366x768@1.25, 1366x768@1.5, 1536x864@1, 1536x864@1.25, 1536x864@1.5, 1920x1080@1, 1920x1080@1.25, 1920x1080@1.5); control lines 0
  PASS  B4 --small-screens-warn: the tablet cells warn, the laptop and projector cells fail: exit 1; warned 1024x768@1, 1024x768@1.25, 1024x768@1.5; failed 9 cells
fixtures: 6 of 6 cases pass
```

```
audits: <scratchpad>/fxb/audits-d2ceda2/tools/slides-kit/audits (d2ceda2); out <scratchpad>/fxb
  FAIL  A1 a play of 2 s is shot at rest: s1f1 centre pixel rgb(254, 76, 254) (not the end colour #ff00ff: shot mid-play)
  FAIL  A2 a play of 8 s is named at the ceiling: default exit 0: no line names s2f1; strict exit 0: no line names s2f1
  FAIL  B1 a nowrap line past the slide edge is named: zoom x2.08; default exit 0: no finding names s1f0; strict exit 0: not named
  PASS  B2 the control (the line free to wrap) has no finding: no finding names slide 2
  FAIL  B3 the nowrap line is named in every matrix cell: 0 of 12 cells (); control lines 0
  FAIL  B4 --small-screens-warn: the tablet cells warn, the laptop and projector cells fail: exit 0; warned none; failed 0 cells
fixtures: 1 of 6 cases pass
```

- A1: a play of 2 s. The old walk shoots it 1.1 s after the press, mid-play (the host's centre pixel rgb(254, 76, 254), the fill
  about 70% on its way); the new walk shoots it at rest about 2.03 s after the press (rgb(255, 0, 255), the end colour).
- A2: a play of 8 s. The old walk says nothing; the new walk names press 3 (slide 2 frame 1) at the 6 s ceiling, a warning by
  default and a failure with `STRICT_GAPS=1`.
- B1: a `white-space: nowrap` line in a card that the re-flow zooms to 2.08 x. The old zoom audit passes it; the new one names slide 1
  frame 0, unit 1, the cell and the line's first words, 302 px past the slide's right edge. B2, the same card with the line free to
  wrap: no finding, before and after. B3: in the matrix the line is named in all 12 cells, the control in none. B4: with
  `--small-screens-warn` and `--strict-gaps` the three tablet cells (1024 x 768) warn and the nine laptop and projector cells fail.
- A real case: 7.4's deck as it was at step 01a (commit `75e187e`, before its slide 22 fix) gives exactly the five states the 7.4
  handoff found by eye and by a scratch probe: slide 22 frames 0 to 4, the prompt "A student finds the soft bag's …", 387 slide px
  past the right edge (465 screen px at 1920 x 1080, the handoff's number). The deck as merged gives none.

## How the decks were run (rule 3)

`python3 suite.py <U> <L> --only walk,zoom --theme both --out <scratchpad>` for each of the 26 decks registered on the branch (7.6, 8.2 and 8.3 once they merged from main; the
default mode, gaps as warnings; the matrix off, as the suite's default; four decks at a time). 7.5 ran on its bytes after the tube fix
merged from main (`e9fea0b8…`). The main pass of the zoom audit measures every re-flowed state of every frame at projector size
(1920 x 1080). The zoom matrix (12 cells, about 15 to 25 minutes a deck) ran in the light theme on every deck,
`python3 suite.py <U> <L> --only zoom --theme light --matrix`, three or four decks at a time (26 of 26 decks). Its findings are split by
the cell's screen class, as the teacher asked: laptop and projector cells first, tablet- and phone-only findings apart, as low
priority. The matrix cycles each slide's last frame and the frames of the animation slides; the dark theme's matrix was not run (the
re-flow is laid out in slide px, the same in both themes, and the main pass found the same lines in both).

Summary (findings counted once for both themes; a finding is one slide, frame and text line, or one slide and frame for gap A):

| deck | gap A | gap B laptop/projector | gap B tablet/phone only | verdicts, default mode |
|---|---|---|---|---|
| 1.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 2.1 | 1 | 0 | 0 | walk light PASS (1 warnings); zoom light PASS; walk dark PASS (1 warnings); zoom dark PASS |
| 2.2 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 3.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 4.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 4.2 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 5.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 5.2 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 5.3 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 5.4 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 5.5 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 6.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 6.2 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 6.3 | 0 | 1 | 0 | walk light PASS; zoom light PASS (1 warnings); walk dark PASS; zoom dark PASS (1 warnings) |
| 6.4 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 6.5 | 5 | 0 | 0 | walk light PASS (5 warnings); zoom light PASS; walk dark PASS (5 warnings); zoom dark PASS |
| 6.6 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 7.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 7.2 | 0 | 0 | 1 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 7.3 | 0 | 3 | 0 | walk light PASS; zoom light PASS (3 warnings); walk dark PASS; zoom dark PASS (3 warnings) |
| 7.4 | 0 | 0 | 1 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 7.5 | 0 | 0 | 3 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 7.6 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 8.1 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 8.2 | 0 | 0 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |
| 8.3 | 0 | 1 | 0 | walk light PASS; zoom light PASS; walk dark PASS; zoom dark PASS |

## Findings per deck

### 1.1 (`unit1/slides-1-1.html`): pass

Capture: light 5 of 173 frames waited past the floor, the longest 3012 ms; dark 5 of 173 frames waited past the floor, the longest 3047 ms. Zoom matrix: light (12 cells, 4320 states).

No gap A or gap B finding in either theme.

### 2.1 (`unit2/slides-2-1.html`): 1 A

Capture: light 15 of 180 frames waited past the floor, the longest 6018 ms; dark 15 of 180 frames waited past the floor, the longest 6016 ms. Zoom matrix: light (12 cells, 3000 states).

Gap A (walk):

| slide.frame | theme | what |
|---|---|---|
| 18.3 | light, dark | still playing at the 6 s ceiling: #s18-sim thousand; #s18-sim play thousand |

Gap B at laptop and projector sizes (these matter):

None.

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

None.

### 2.2 (`unit2/slides-2-2.html`): pass

Capture: light 0 of 140 frames waited past the floor, the longest 1107 ms; dark 0 of 140 frames waited past the floor, the longest 1108 ms. Zoom matrix: light (12 cells, 2700 states).

No gap A or gap B finding in either theme.

### 3.1 (`unit3/slides-3-1.html`): pass

Capture: light 1 of 181 frames waited past the floor, the longest 2043 ms; dark 1 of 181 frames waited past the floor, the longest 2030 ms. Zoom matrix: light (12 cells, 2640 states).

No gap A or gap B finding in either theme.

### 4.1 (`unit4/slides-4-1.html`): pass

Capture: light 0 of 156 frames waited past the floor, the longest 1111 ms; dark 0 of 156 frames waited past the floor, the longest 1109 ms. Zoom matrix: light (12 cells, 2856 states).

No gap A or gap B finding in either theme.

### 4.2 (`unit4/slides-4-2.html`): pass

Capture: light 0 of 173 frames waited past the floor, the longest 1108 ms; dark 0 of 173 frames waited past the floor, the longest 1108 ms. Zoom matrix: light (12 cells, 3408 states).

No gap A or gap B finding in either theme.

### 5.1 (`unit5/slides-5-1.html`): pass

Capture: light 0 of 197 frames waited past the floor, the longest 1117 ms; dark 0 of 197 frames waited past the floor, the longest 1113 ms. Zoom matrix: light (12 cells, 4500 states).

No gap A or gap B finding in either theme.

### 5.2 (`unit5/slides-5-2.html`): pass

Capture: light 0 of 181 frames waited past the floor, the longest 1117 ms; dark 0 of 181 frames waited past the floor, the longest 1108 ms. Zoom matrix: light (12 cells, 4500 states).

No gap A or gap B finding in either theme.

### 5.3 (`unit5/slides-5-3.html`): pass

Capture: light 0 of 179 frames waited past the floor, the longest 1115 ms; dark 0 of 179 frames waited past the floor, the longest 1110 ms. Zoom matrix: light (12 cells, 4980 states).

No gap A or gap B finding in either theme.

### 5.4 (`unit5/slides-5-4.html`): pass

Capture: light 0 of 183 frames waited past the floor, the longest 1107 ms; dark 0 of 183 frames waited past the floor, the longest 1107 ms. Zoom matrix: light (12 cells, 4500 states).

No gap A or gap B finding in either theme.

### 5.5 (`unit5/slides-5-5.html`): pass

Capture: light 0 of 179 frames waited past the floor, the longest 1112 ms; dark 0 of 179 frames waited past the floor, the longest 1107 ms. Zoom matrix: light (12 cells, 3468 states).

No gap A or gap B finding in either theme.

### 6.1 (`unit6/slides-6-1.html`): pass

Capture: light 4 of 188 frames waited past the floor, the longest 4018 ms; dark 4 of 188 frames waited past the floor, the longest 4056 ms. Zoom matrix: light (12 cells, 3048 states).

No gap A or gap B finding in either theme.

### 6.2 (`unit6/slides-6-2.html`): pass

Capture: light 8 of 201 frames waited past the floor, the longest 3622 ms; dark 8 of 201 frames waited past the floor, the longest 3627 ms. Zoom matrix: light (12 cells, 3348 states).

No gap A or gap B finding in either theme.

### 6.3 (`unit6/slides-6-3.html`): 1 B laptop/projector

Capture: light 3 of 186 frames waited past the floor, the longest 2532 ms; dark 3 of 186 frames waited past the floor, the longest 2525 ms. Zoom matrix: light (12 cells, 3252 states).

Gap B at laptop and projector sizes (these matter):

| slide.frame | unit | text (first words) | how far | theme | cells |
|---|---|---|---|---|---|
| 18.10 | unit 2 (card s18-two two labels) | Hydrogen forms: no flames nearby, and | 504 px past the slide edge (right) | dark, light | main 1920x1080@1 |

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

None.

### 6.4 (`unit6/slides-6-4.html`): pass

Capture: light 1 of 175 frames waited past the floor, the longest 1706 ms; dark 1 of 175 frames waited past the floor, the longest 1664 ms. Zoom matrix: light (12 cells, 4188 states).

No gap A or gap B finding in either theme.

### 6.5 (`unit6/slides-6-5.html`): 5 A

Capture: light 5 of 168 frames waited past the floor, the longest 6046 ms; dark 5 of 168 frames waited past the floor, the longest 6034 ms. Zoom matrix: light (12 cells, 3612 states).

Gap A (walk):

| slide.frame | theme | what |
|---|---|---|
| 7.2 | light, dark | still playing at the 6 s ceiling: #s07-sim f4/b1 |
| 7.3 | light, dark | still playing at the 6 s ceiling: #s07-sim f4/b6 |
| 7.4 | light, dark | still playing at the 6 s ceiling: #s07-sim f4/tally |
| 8.2 | light, dark | still playing at the 6 s ceiling: #s08-sim r3/end |
| 8.7 | light, dark | still playing at the 6 s ceiling: #s08-sim s7/end |

Gap B at laptop and projector sizes (these matter):

None.

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

None.

### 6.6 (`unit6/slides-6-6.html`): pass

Capture: light 5 of 176 frames waited past the floor, the longest 3641 ms; dark 5 of 176 frames waited past the floor, the longest 3625 ms. Zoom matrix: light (12 cells, 3444 states).

No gap A or gap B finding in either theme.

### 7.1 (`unit7/slides-7-1.html`): pass

Capture: light 2 of 179 frames waited past the floor, the longest 3054 ms; dark 2 of 179 frames waited past the floor, the longest 3069 ms. Zoom matrix: light (12 cells, 2904 states).

No gap A or gap B finding in either theme.

### 7.2 (`unit7/slides-7-2.html`): 1 B tablet/phone only

Capture: light 4 of 144 frames waited past the floor, the longest 3018 ms; dark 4 of 144 frames waited past the floor, the longest 3059 ms. Zoom matrix: light (12 cells, 2496 states).

Gap B at laptop and projector sizes (these matter):

None.

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

| slide.frame | unit | text (first words) | how far | theme | cells |
|---|---|---|---|---|---|
| 5.3 | unit 4 legend | steam | 3 px out of the zoomed unit (right) | light | 1024x768@1, 1024x768@1.25, 1024x768@1.5 |

### 7.3 (`unit7/slides-7-3.html`): 3 B laptop/projector

Capture: light 14 of 166 frames waited past the floor, the longest 3027 ms; dark 14 of 166 frames waited past the floor, the longest 3016 ms. Zoom matrix: light (12 cells, 2664 states).

Gap B at laptop and projector sizes (these matter):

| slide.frame | unit | text (first words) | how far | theme | cells |
|---|---|---|---|---|---|
| 8.6 | unit 2 (card s08-st the 1/V strip) | ): 0.0500, 0.0556, 0.0625, 0.0714, 0.0833, | 1471 px past the slide edge (right) | dark, light | main 1920x1080@1 |
| 8.7 | unit 1 (card s08-st the 1/V strip) | ): 0.0500, 0.0556, 0.0625, 0.0714, 0.0833, | 1471 px past the slide edge (right) | dark, light | main 1920x1080@1 |
| 9.1 | unit 2 (card s09-st the P × V strip) | P × V on the scale: | 1621 px past the slide edge (right) | dark, light | main 1920x1080@1 |

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

None.

### 7.4 (`unit7/slides-7-4.html`): 1 B tablet/phone only

Capture: light 15 of 179 frames waited past the floor, the longest 3019 ms; dark 15 of 179 frames waited past the floor, the longest 3051 ms. Zoom matrix: light (12 cells, 2700 states).

Gap B at laptop and projector sizes (these matter):

None.

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

| slide.frame | unit | text (first words) | how far | theme | cells |
|---|---|---|---|---|---|
| 22.5 | unit 4 card | A lower pressure outside lets the | 2 px out of the zoomed unit (right) | light | 1024x768@1, 1024x768@1.25, 1024x768@1.5 |

### 7.5 (`unit7/slides-7-5.html`): 3 B tablet/phone only

Capture: light 4 of 174 frames waited past the floor, the longest 4021 ms; dark 4 of 174 frames waited past the floor, the longest 4015 ms. Zoom matrix: light (12 cells, 3108 states).

Gap B at laptop and projector sizes (these matter):

None.

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

| slide.frame | unit | text (first words) | how far | theme | cells |
|---|---|---|---|---|---|
| 6.7 | unit 4 caprow | V₂ = V₁ × n₂/n₁ = | 3 px out of the zoomed unit (right) | light | 1024x768@1, 1024x768@1.25, 1024x768@1.5 |
| 13.0 | unit 3 caption | A model, slowed about 300 billion | 3 px out of the zoomed unit (right) | light | 1024x768@1, 1024x768@1.25, 1024x768@1.5 |
| 14.4 | unit 1 card | L/mol | 3 px out of the zoomed unit (right) | light | 1024x768@1, 1024x768@1.25, 1024x768@1.5 |

### 7.6 (`unit7/slides-7-6.html`): pass

Capture: light 12 of 156 frames waited past the floor, the longest 4556 ms; dark 12 of 156 frames waited past the floor, the longest 4592 ms. Zoom matrix: light (12 cells, 2652 states).

No gap A or gap B finding in either theme.

### 8.1 (`unit8/slides-8-1.html`): pass

Capture: light 9 of 181 frames waited past the floor, the longest 1642 ms; dark 9 of 181 frames waited past the floor, the longest 1636 ms. Zoom matrix: light (12 cells, 2808 states).

No gap A or gap B finding in either theme.

### 8.2 (`unit8/slides-8-2.html`): pass

Capture: light 0 of 180 frames waited past the floor, the longest 1108 ms; dark 0 of 180 frames waited past the floor, the longest 1107 ms. Zoom matrix: light (12 cells, 3072 states).

No gap A or gap B finding in either theme.

### 8.3 (`unit8/slides-8-3.html`): 1 B laptop/projector

Capture: light 0 of 174 frames waited past the floor, the longest 1106 ms; dark 0 of 174 frames waited past the floor, the longest 1110 ms. Zoom matrix: light (12 cells, 2832 states).

Gap B at laptop and projector sizes (these matter):

| slide.frame | unit | text (first words) | how far | theme | cells |
|---|---|---|---|---|---|
| 5.6 | unit 2 legend | concentration: dissolved oxygen (mg/L) | 2 px out of the zoomed unit (right) | light | 1024x768@1, 1024x768@1.25, 1024x768@1.5, 1366x768@1, 1366x768@1.25, 1366x768@1.5, 1536x864@1, 1536x864@1.25, 1536x864@1.5 |

Gap B only in tablet- or phone-size cells (low priority, waived by the teacher's rule):

None.

## Notes for the teacher

- **Gap A, what plays past 6 s.** 2.1 slide 18 frame 3: the electron cloud's `thousand` play is 6.2 s (the 2.1 handoff's longest
  play), so the shot at the ceiling shows it at 97%. 6.5 slides 7 and 8: the particle batches run on 6.5's regroup controller (1 s or
  more a key segment, 0.3 s rests), and frames 7.2, 7.3, 7.4, 8.2 and 8.7 are still regrouping 6 s after the press; their walk shots
  and contact-sheet cells show them mid-play (now marked NOT AT REST). Every other frame of every deck is shot at rest; the longest
  waits that end before the ceiling are 4.5 s (2.1 slide 12 frame 7), 4.0 s (6.1, 7.5) and 3.6 s (6.2, 6.6).
- **No check fails at rest only.** On the frames that were still busy at the old 1.1 s capture, the walk's overflow, emptiness and
  cue checks give the same verdict at rest: gap A changes the shots and the sheets, not the walk's other verdicts.
- **Gap B, what runs off.** 6.3 slide 18 frame 10: the hydrogen safety badge inside the "Two labels" card ("Hydrogen forms: no flames
  nearby, and …") does not wrap when the card is zoomed, and runs 504 slide px past the right edge. 7.3 slides 8 and 9: the 1/V strip
  (frames 6 and 7, "1/V (mL⁻¹): 0.0500, 0.0556, …", 1,471 px) and the P × V strip (frame 1, 1,621 px) are one long line each and run far
  off the screen when zoomed; the first words printed for 1/V start after its superscript ("): 0.0500, …") because the audit names the
  text node that runs out. Each is a lesson-only fix of the kind 7.4 made on its slide 22 (a break the zoom may take, `normal`
  wrapping in `.zflow`); none was made here.
- **Screen classes** (the teacher's rule, from the managing session): projector 1920 x 1080 (the main pass and the matrix's
  1920 x 1080 cells), laptop 1366 x 768 and 1536 x 864, tablet 1024 x 768, phone under 760 px wide. The matrix has no phone-size cell
  (below 760 px the deck becomes a scrolling page and the zoom is off); the device scale factor (1, 1.25, 1.5) does not change the
  class. 1024 x 768 is also XGA, the size of some older projectors: if the teacher's projector is one, those three cells belong with
  the projector. `--small-screens-warn` turns every finding of a tablet or phone cell into a warning; the cells are unchanged.
- **What the matrix adds.** Six lines in four decks, all within 1 px of the 2 px tolerance. Five are in the three tablet cells only:
  7.2 slide 5 frame 3, the legend's "steam" (3 px past the legend's box); 7.4 slide 22 frame 5, a line of the last card ("A lower
  pressure outside lets the …", 2 px); 7.5 slide 6 frame 7 (a caption row, "V₂ = V₁ × n₂/n₁ = …"), slide 13 frame 0 (the caption "A
  model, slowed about 300 billion …") and slide 14 frame 4 (a card's "L/mol"), 3 px each. One reaches laptop cells: 8.3 slide 5
  frame 6, the legend's "concentration: dissolved oxygen (mg/L)", 2 px past the legend's box in the six laptop and three tablet
  cells, clean at 1920 x 1080. The shot at 1366 x 768 shows the line whole, well inside the slide, nothing clipped: by the teacher's
  rule it counts (a laptop size), but nothing shows. None of the six is past the slide's edge, and none shows at the projector. No
  cell of any deck has a geometry failure (0 matrix failures over 26 decks).
- **What the checks do not see.** Gap A: a live stage counts as at rest once its tween has ended, so motion a lesson drives by time
  inside a live stage (the Unit 7 particle boxes) is never waited for; a play that a lesson runs outside `canvasSim`'s tween and
  without a `playing()` would not be seen (none was found: every long wait above is a tween). Gap B: re-flowed (text) zooms only; the
  transform zoom of animations, their parts and table columns scales a box that the geometry checks already measure. The matrix
  cycles each slide's last frame and the animation slides' frames, not every frame, so it does not reach 6.3's slide 18 frame 10 or
  7.3's slide 8 frame 6; the main pass does, at projector size.
- **Run time.** The walk waits 1.1 s a press as before, plus each play's rest: 3 to 4 minutes a theme a deck (4 decks at a time),
  6.5 the longest. The bare-text check adds no visible time to the zoom audit (3.5 to 4.5 minutes a theme a deck, matrix off; 15 to
  25 minutes a deck with the matrix, three or four decks at a time).

## The decks' md5 (unchanged by this branch)

| deck | file | bytes | md5 |
|---|---|---|---|
| 1.1 | `unit1/slides-1-1.html` | 330160 | `d14ff7e50b65f6c48fafa9e6b369e2a5` |
| 2.1 | `unit2/slides-2-1.html` | 319231 | `3e47e582a69e0e44e89ef4b2a9e762f8` |
| 2.2 | `unit2/slides-2-2.html` | 292721 | `aecc460e5d5383ed31a5e8ee85fe8108` |
| 3.1 | `unit3/slides-3-1.html` | 331448 | `fc71d7c28273a4482df585531946a64c` |
| 4.1 | `unit4/slides-4-1.html` | 194646 | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `unit4/slides-4-2.html` | 203769 | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `unit5/slides-5-1.html` | 255203 | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `unit5/slides-5-2.html` | 269268 | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `unit5/slides-5-3.html` | 281102 | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `unit5/slides-5-4.html` | 272338 | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `unit5/slides-5-5.html` | 284502 | `4c00c2f2362c353084281678d3145498` |
| 6.1 | `unit6/slides-6-1.html` | 330837 | `be282a45170bddce53d8933fc9af9d36` |
| 6.2 | `unit6/slides-6-2.html` | 375330 | `d6bab391e43f70dd5f4ff86cb0fa5896` |
| 6.3 | `unit6/slides-6-3.html` | 382980 | `5a2509cce625d89cd171bbe7ccbf23be` |
| 6.4 | `unit6/slides-6-4.html` | 357618 | `6304c51deec914c3d57f4e020f518264` |
| 6.5 | `unit6/slides-6-5.html` | 357421 | `c447f0ac53818b335719ec7ec65df645` |
| 6.6 | `unit6/slides-6-6.html` | 426446 | `0b10674de0ee21a70fd5026821398223` |
| 7.1 | `unit7/slides-7-1.html` | 338936 | `5cce4e8e802a15ef79aaeb615c79b0d4` |
| 7.2 | `unit7/slides-7-2.html` | 326710 | `150d619dead870595509d0059b792b80` |
| 7.3 | `unit7/slides-7-3.html` | 332686 | `dc327a29a4d8611327a7ff659e15eb22` |
| 7.4 | `unit7/slides-7-4.html` | 337862 | `9acd0f50167c1a662c060628022ab23a` |
| 7.5 | `unit7/slides-7-5.html` | 348982 | `e9fea0b8700cb8a59d2344d22d318b84` |
| 7.6 | `unit7/slides-7-6.html` | 338565 | `c0ae62169b880bb80a89c7ba9aa79f77` |
| 8.1 | `unit8/slides-8-1.html` | 285507 | `7ccd1888dba3ba83c9701b7324a06627` |
| 8.2 | `unit8/slides-8-2.html` | 308458 | `7e523e22767aa6b6101fd5a4452e458a` |
| 8.3 | `unit8/slides-8-3.html` | 308260 | `27d7f5a58bda9ee656e469aee07c72a5` |
