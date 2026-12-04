# Brief 02a: Four fixes on slides 11 to 13, then the final suites again

Step: 02a · Kind: fix · Lesson: 5.5 · Effort: high · Time box: items 1 to 6 only; no other change to any slide, animation or text

## Goal
The deck of step 02 with the four findings of `reviews/02-final-5-5.md` fixed:
- slide 13's lone period;
- slide 13's header icon text under the floor;
- slide 12's crowded label line;
- slide 11's glycol blocks that hold the mass while the chip row stays empty.

Done means:
- each fix has a lesson-local assertion that fails on the step 02 deck and passes on the new one;
- the suite passes in both themes;
- the six other decks rebuild byte-identical;
- report 02a is written.

## Read first
1. `workshop/reviews/02-final-5-5.md` (F9 to F12 and the measurements).
2. Your step 02 files:
   - in `tools/slides-kit/parts/lessons/5-5/`: `gen_slides.py` (the symbols, `colh()`, slide 13), `sims.html` (`blocks()`, `geo()`, the `CH/two` branch), `css.css`, `facts.js` (`barModel()`), `chem.js` and `scratch-check.js`;
   - `workshop/reports/02-final-5-5.md`.

## Build
1. **F9: a blank keeps its punctuation.**
   - In `gen_slides.py`, wrap every `<span class="gap"></span>` that is followed by punctuation (`.` `,` `;` `:` `?` `!` `)`) together with that punctuation in one span that does not break. Add its class to `css.css`.
   - Today only slide 13 f8 breaks ("… because ____" with "." on the next line), but the rule covers every blank.
   - No word changes.
   - Assertion in `chem.js`: on every frame of the deck, the punctuation after each visible blank starts on the blank's line. Its first character's top lies above the blank's bottom. Report the count of blanks tested.
2. **F10: a text-free icon in slide 13's header.**
   - Add a symbol `ic-beadmix`: one black, two white and one red bead, the 1 : 2 : 1 mix of the hook's bags.
     - Use the fills `--bead-c`, `--bead-h` and `--bead-o`, each outlined in `--ink` as the beads of `beadBags` are.
     - In one row or a small cluster that reads at the header's 110 × 64 px. No text.
   - Use it in slide 13's "Empirical formula" column header in place of `ic-empirical`, with the aria-label "Icon: one black, two white and one red bead, a 1 : 2 : 1 mix".
   - Slides 5 and 25 keep `ic-empirical` (41 and 61 px there).
   - Assertion: widen `chem.js`'s icon check from slide 25 to the whole deck. On every frame, every visible icon's `<text>` renders at 34 px or more (its font size times the icon's scale). Report the number of icon uses and frames.
3. **F11: slide 12's label line, 12 px clear.**
   - On `CH/two`, the label line "empirical formula mass (mass of CH)" sits 12 px under the lowest of benzene's blocks and 12 px or more under benzene's "k = 6" chip, as on every other stage.
   - Reflow what follows in the room: the chip "13.02 g/mol" and the caption, still 12 px inside the panel.
   - Assertion in `barModel()`, on every frame with a label line: its top lies 12 px (±1) under the lowest block, and 12 px or more under every k chip whose horizontal span it shares.
4. **F12: the blocks hold only the formula.**
   - `blocks()` never writes the mass. Every block shows only the empirical formula, e.g. "CH₃O".
   - Every stage with a label line draws the chip "E g/mol" under it, glycol included.
   - The glycol frames (slide 11 f3 to f5) then match acetic acid's on slide 10. The chip joins "the bar and the blocks" as on the other stages.
   - Update `meta()` and every test that expects the old block text, in `chem.js` and `scratch-check.js`. Drop no assertion.
   - Assertion in `barModel()`: no block text contains "g/mol"; every frame with a label line has the chip "E g/mol" under it.
5. **Handoff.** In `tools/slides-kit/docs/handoff-5-5.md`, update the bar model paragraph (the blocks hold the formula, the mass is the chip) and the icon list (`ic-beadmix` on slide 13). Change nothing else.
6. **Report.** Write the report (see Report below).

## Verify
- `python3 tools/slides-kit/build.py 5 5`, then `build.py --all`. The six other decks keep their md5s:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
- Bench: `build.py 5 5 --scratch` to the scratchpad. `scratch-check.js` passes, with no assertion dropped.
- Show that each new assertion fails on the step 02 deck (`git show HEAD:unit5/slides-5-5.html` to the scratchpad) and passes on the new one. Log both runs.
- Deck: `suite.py 5 5 --theme both`, with the output in the scratchpad. Every audit passes in both themes:
  - overlap 0 intersections with no baseline;
  - xcheck 56 of 56;
  - every `zoomchecks.js` row passes;
  - contact and zoom sheets in both themes.
- No matrix: it ran once in step 02, and these fixes move nothing at the viewport level.
- Artifacts under `workshop/artifacts/02a/`: JPEG of 800 KB or less, and text; no PNG.
  - `sheets/`: the contact and zoom sheets of both themes. These become the final sheets.
  - `logs/`: every audit log of the final run in both themes, the bench log, and the fail-then-pass logs of the new assertions.
  - `frames/`, at 1600 × 900 in both themes:
    - slide 11 f3;
    - slide 12 f1;
    - slide 13 f8;
    - slide 10 f3, to show it is unchanged;
    - slide 11 f3 zoomed on "the bar and the blocks".

## Constraints
- **Files allowed to change:**
  - in `tools/slides-kit/parts/lessons/5-5/`: `gen_slides.py`, `slides.html` (generated), `sims.html`, `css.css`, `facts.js`, `chem.js`, `scratch-check.js`;
  - `zoomchecks.js` only if a row names the old block text;
  - `unit5/slides-5-5.html` (built only by `build.py`);
  - `tools/slides-kit/docs/handoff-5-5.md`;
  - `workshop/reports/02a-fixes-5-5.md` and `workshop/artifacts/02a/`.
- **No other changes:** no shared part, audit, `build.py`, `suite.py`, `registry.json`, README, blueprint or other deck change. If one seems needed, stop and report.
- **Text:** no slide text, card, note, cue or timing changes. The only text change is slide 13's new aria-label.
- **Rules:** never loosen a gate or skip a failing audit; never truncate text to fit.
- **Git:** no git state changes; the orchestrator commits. Do not edit `workshop/status.md` or `workshop/log.md`.
- **Rejected decks:** never read anything under `unit5/old-slides/` except its README.
- **Scratch:** work outside the repo, in `/tmp/claude-0/-home-user-texaschemistry/062790e8-acc2-53c2-9d45-898e60b5037b/scratchpad/impl02a`.

## Report
Write `workshop/reports/02a-fixes-5-5.md` with `templates/report.md`:
- each item 1 to 6, done or not, with the evidence;
- the new assertions with their fail-then-pass counts;
- the suite verdict lines for both themes;
- the md5s;
- `git status --short`;
- deviations and open questions.

Stop and report.
