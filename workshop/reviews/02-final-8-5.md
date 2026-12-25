# Review 02 (8.5): final step, accepted

Reviewed: reports/02-final-8-5.md, commits 34c8820c to 4773c81d on claude/workshop-unit8-8-5.

## Checked

- Scope: the implementer changed only the allowed files (parts/lessons/8-5/gen_slides.py, sims.html, slides.html; unit8/slides-8-5.html via build; unit8/blueprint.html; registry.json; README.md; docs/handoff-8-5.md; reports/02-final-8-5.md; artifacts/02/**). No shared part, audit, build.py, suite.py, unit.json, page, status or log change.
- Deck: a fresh `build.py 8 5 --out` gives 9c9c536eaa1347d2f108b9e314f86b27, the same as the committed deck (327,661 bytes). The frame-text diff against 36c7a41d shows only slide 2's footer.
- Blueprint: edits a to f exactly as briefed: the Teach line, the Slides column head and its four cells (6 to 9; 10 to 12; 15, 16; 17 to 19), the Deck line in Models and missions, the C.11(D) cell "Deck 8.5, slides 6 to 12, 15 to 19", the C.9(C) cell "Deck 8.5, slides 17 to 19", and the note.
- Registry: one mention added, "s18:15": "Who takes part?".
- README: the deck sentence, the gen_scratch list, the docs row, the build example, the markers line and the xcheck dry-run example, each after 8.3's.
- Slide 2: the footer reads "Hook · Reading §8.5 (everyday model)" on one line while zoomed; the height-post zoom (s2f4, zoom 3 of 5) shows the chip, the mark and the post's top with no part of the sign. Checked at full size.
- Contrast fixes: the "25 °C" chip on slide 6 now sits on the card fill; the soap charges on slide 18 carry a water-coloured halo that does not show on the water. Both checked at full size; `chipAt`'s `bg` and `lab`'s `halo`/`haloColor` options are wired through to the runtime.
- Final suite (`suite.py 8 5 --theme both --matrix --strict-gaps --small-screens-warn`): 23 of 23 pass, 0 fail, 2,380 s. Matrix: 12 cells × 212 states per theme, 0 fails, 0 gap warnings. No small-screen finding to waive.
- xcheck: 8.5 117/117, 8.1 107/107, 8.2 111/111, 8.3 106/106 (on the branch's blueprint, before the main merge).

## Open items, decided

1. Ion discs inside the gray solid (slides 10, 13, 15, 18) are below 3:1 against the gray. Kept as built: the gate accepted these pictures, the colour-difference rule passes (ΔE00 18.3 and 16.2), and each disc's label, which carries the meaning, is 6.97 to 7.71 : 1. Recorded in FINAL.md.
2. Dimmed answer options at the kit's 0.4 opacity: kit-wide, not this deck's to change. In the handoff for the kit's owner.

## Verdict

Accepted. Next: merge main (8.4 and 8.6 landed), merge prep, rebuild every deck, merge with --no-ff.
