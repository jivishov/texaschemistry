# Review 01c: No moles, curved regrouping, and review 01b's two findings

Step: 01c · Report: `reports/01c-fixes-6-1.md` (in-session agent run of brief 01c, high effort, about 59 min) · Verdict: **fix round 01d** (three small items, below)

All six items of brief 01c are met.
- **No moles or molar mass:** none in anything the deck shows or says.
- **Curved regrouping:** no two atoms pass through each other on slides 6, 11, 17 and 18. Where straight paths crossed, the closest approach is now 8 px or more apart.
- **A press during a regroup** keeps 378.6 px/s or less, against 2480 to 30,555 px/s before.
- **Slide 12** says its models rock.
- **The vinegar start floor** is a named exception of one sphere.

The suite fails on two rows. Both come from the orchestrator's brief, not the build:
- slide 8's rule card grades 9.05 (F1);
- slide 11's notes add a "slide 9" mention the registry does not list (F2).

One frame is visibly sparse, though the walk audit passes it (F3).

## Verified by the orchestrator (not from the report)
1. **No stray processes** of the agent's.
2. **Working tree.** `git status --short` matched the report:
   - ten lesson parts and `unit6/slides-6-1.html` changed;
   - new: the report and `workshop/artifacts/01c/` (8.8 MB, no JPEG over 800 KB).

   Every file is inside the brief's allowed list. No shared part, audit, `registry.json`, reading or other deck changed.
3. **Rebuild and md5s.** `build.py U L --out` for all eight decks:
   - 6.1 rebuilds to `1382bc6d984f87c9d35723375a7495ca`;
   - the seven others keep theirs (4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`, 5.5 `4c00c2f2…`).
4. **No mole anywhere.** My own search of the built file:
   - `\bmol\b`, `moles?`, `molar`, `g/mol`, `Avogadro`, `6.022`: one hit, the Spanish "molécula".
   - The molar masses and sums (84.01, 60.05, 82.03, 44.01, 18.02, 34.01, 34.02, 144.06, 100.04, 126.04): none.
   - 36.04: only in slide 11's check, its note, and the constant that draws the check's stages.
5. **Text.** `text-record.txt`'s 58 changes read against brief 01c item by item.
   - Every changed line is the brief's wording.
   - One deviation, accepted: the brief's slide 11 note said "asked without molar masses", which breaks its own rule. It reads "asked with the reactants' total mass only".
   - No other text changed.
6. **Audits re-run here** (light theme, full suite, matrix off, 827 s), identical to the report:

   | Audit | Result |
   |---|---|
   | walk | 188 states, max empty 25% (s13f8) |
   | back | 188 forward, 188 back |
   | fonts, keys (48), print, render3d, extras, supgap (186) | PASS |
   | readability | FAIL, only slide 8's rule card at 9.1 (F1) |
   | chem | PASS, 306 checks |
   | timing | 44.5 / 45.0 min |
   | zoom | 774 states over 188 frames, min fill 62% |
   | click | 11 checks, 3 Predict-now questions, 55 assertions |
   | layout | 0 overlaps, 0 clipped, 28 option lists (22 stacked, 6 in one row), none 2 + 1; 44 sphere scenes with live moments |
   | xcheck | 64 of 82. The same 17 old-blueprint rows as 01b, plus `6.1 s11 mentions slide 9` (F2) |

   15 of 17 pass.
7. **Frames and sheets opened:**
   - slide 5's legend (five entries, the last on a second line);
   - slide 8 frames 4 and 5;
   - slide 11 frames 7, 9, 10 and 10 with A clicked (red A with its own feedback line, C marked right);
   - slide 12 frame 2;
   - slide 13's last frame;
   - slide 21's sample;
   - the five motion strips;
   - full-size moments of slide 6's move at 407, 814, 1221 and 1629 ms (the agent's PNGs). The four H atoms pass around the O atoms and each other with a visible gap. In 01b's strip, two H discs merged at 657 to 986 ms.

## Findings
- **F1: slide 8's rule card grades 9.05 (limit 8).**
  - The cause is the orchestrator's wording in brief 01c: "A coefficient counts particles, such as molecules. It multiplies each atom in its formula."
  - 01d: "A coefficient counts how many particles there are. It multiplies each atom in its formula." This grades 7.00 by the audit's own formula and repeats the word card's "how many particles".
  - Not the agent's suggestion "…so 2H₂O has 4 H.", which adds content the card does not need.
- **F2: xcheck's 18th row.**
  - Brief 01c's slide 11 notes name slide 9, correctly ("Where did the mass go?").
  - The expected mentions come from the 6.1 registry entry's `mentions`, which `suite.py` passes to `xcheck.js`. The agent read them as a table in the shared audit.
  - 01d adds `"s11:9": "Where did the mass go?"` to the registry entry. It is no audit change, and the useful cross-reference stays.
- **F3: slide 8 frame 4 is mostly empty panel.**
  - `count/molecules` draws the equation and one reading line in a 1450 × 580 px panel, about a fifth of it.
  - The walk audit measures the canvas host as filled (8.3% empty), so the brief's 56 px allowance did not trigger. RULES 3 asks an animation to fill its column, and 01b's third line (the mole reading) used to take some of that room.
  - 01d draws the molecules the line reads, under it: two H₂, one O₂ and two H₂O in 3D, held at the still view, at the deck's scale. This is in the wide room only; frame 5 beside the rule card keeps its text.
  - The orchestrator's call. A picture of the particles is the slide's subject ("Coefficients count particles").

## Deviations
1. **Slide 11's note wording:** accepted (above).
2. **`.i-mol` and `.chip.mol` removed** with their drawings: accepted.
3. **`NO_NUMBERS` also holds 100.05:** accepted.
4. **The bench double press emulates the deck's next frame,** and real presses are tested on the deck: accepted.
5. **Extra press tests:** accepted.
6. **The snap rule** now compares steps scaled to a 16 ms frame, and `tallyEq` returns false instead of throwing. Accepted.
   - The snap test still catches the 01b deck's 30,555 px/s jump.
   - On evenly spaced frames the rule is the same as before.
7. **`CHAINS_MIN` 9:** accepted. The molar-mass chains left with item 1, and the numbers row catches them.
8. **Curved paths as rigid groups** bent on a pivot's cubic, not a Bézier per atom: accepted. Brief 01c asked that bonded atoms move as one group, and the rule's measurements hold.

## Open questions, decided
1. Readability: F1.
2. xcheck: F2.
3. Slide 8 frame 4: F3.

## Also seen, for the teacher
- **Longer motion.** The regroup tweens on slides 6, 11 and 18 take longer than in 01b:
  - water's move 2.85 s (was 2.3);
  - vinegar's move 2.35 s (was 2.0);
  - the magnesium glide 4.0 s (was 3.6).

  The curved paths are longer at the same speed cap. A press during a regroup no longer jumps. The motion finishes, rests 0.3 s, and goes on, so a double tap on slide 6 takes about 4.2 s to settle.
- **The legend's fifth entry** wraps to a second line on slide 5. Nothing overlaps or clips.

## Next
1. Brief 01d (F1 to F3), high effort, to the same agent.
2. After review 01d, send the teacher:
   - the deck;
   - the frames of slides 5, 8, 11, 12, 13 and 21;
   - the motion strips;
   - this review.
3. Step 02 (the final step) follows the teacher's go.
