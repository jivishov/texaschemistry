# Brief 02a: The teacher's remarks on deck 6.2 (slides 3, 7, 9, 10, 11, 12, 19 and every equation)

Step: 02a (fix round on the final deck) · Kind: fix · Lesson: 6.2 · Effort: high · Time box: items 1 to 6 only, about 4 hours plus the final suite run; no refactoring · Implementer: a new in-session agent

## Goal
Deck 6.2 was accepted in review 02 (`unit6/slides-6-2.html`, md5 `59b0fc7137194a6bd1c377c33cd8e496`, 26 slides, 194 frames). The teacher sent six remarks on 2026-12-11, with screenshots in `workshop/briefs/02a/`. Do each one as written here, then run the final suite again in both themes with the matrix, and update the handoff where its facts change.

The teacher's words, verbatim:
> Slide 3: Make the welding process look more realistic. It is not clear now from the picture.
> Attached image: Is it better to show the Mg and O related atoms/molecules on Slide 7?
> Slide 9: Make KCl molecules more distinct, maybe by putting the + sign of K on top of the atom to align with the - sign of Cl. Same slide and ensure on all slides (e.g. 19), the reaction can't be wrapping with single reactant or product, so either full single line or wrap at the arrow.
> Slide 10: make atomic charges of the same ionic compound to be placed appropriately to indicate that they are in the same compound.
> Slide 11: The top H on C looks weird. Refine the position(s) of H on C.
> Slide 12 and next slides: Put dot after each item number to separate the sentence start from the number.

Done means:
- items 1 to 6 are built and shown in before and after frames;
- the full suite passes in both themes with the matrix (0 fails, overlap 0, xcheck 103 of 103);
- the eight other decks are byte-identical;
- the handoff is updated and report 02a is written.

## Read first
1. This brief, then the screenshots in `workshop/briefs/02a/`:
   - `r2-slide07-burning-magnesium.png` (item 2);
   - `r3-slide09-kcl-badges.png`, `r3-slide09-zinc-card-wrap.png` and `r3-slide19-you-do-wrap.png` (items 3 and 4);
   - `r4-slide10-badges.png` (item 3);
   - `r5-slide11-methane.png` (item 5);
   - `r6-slide12-numbers.png` (item 6).
2. `workshop/reviews/02-final-6-2.md` and `workshop/reports/02-final-6-2.md`: the state you start from.
3. `workshop/plan/6-2.md` revision 4:
   - section 4 (the scene rules, above all rules 3 to 8);
   - section 5, slides 3, 7, 9, 10, 11 and 12;
   - section 7 (the safety badges).

   Where this brief differs from the plan, this brief wins: it is revision 5.
4. `tools/slides-kit/docs/handoff-6-2.md` and `docs/handoff-6-1.md` (6.1's `mgo` scene, its motion rules and the teacher's 6.1 remark 02b: "separate atoms first, then MgO on your click").
5. RULES.md 3, 4, 7, 8 and 11; KIT.md; `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
6. The lesson parts in `tools/slides-kit/parts/lessons/6-2/` (`sims.html`, `gen_slides.py`, `css.css`, `chem.js`, `facts.js`, `zoomchecks.js`, `budget.json`, `gen_scratch.py`, `scratch-check.js`). Also, for item 2, `tools/slides-kit/parts/lessons/6-1/sims.html` (the `mgo` scene, to copy, never import) and the `mgo` entry of `RX` in `unit6/reading-6-1.html` (line 6759).

## Build
1. **Slide 3 (and slide 18's weld frames): a weld that looks real** (`railWeld`, all four stages).
   - The reading's three steps, captions, labels and chip stay word for word:
     - "rail end";
     - "gap: a few centimeters";
     - "mold";
     - "crucible: aluminum powder and iron oxide";
     - "Molten iron" and "about 2500 °C";
     - "joined rails".

     Add no new words to the picture.
   - Draw the objects as a rail crew sees them, in a side view:
     - **The rails:** each has a real rail profile, with a wide rounded head on top, a thin web and a wide flat foot. The cut rail ends face each other across the gap. Both rails rest on two or three sleepers on a gravel bed, drawn as a background band in muted tones.
     - **The mold:** two refractory sand halves clamped around the gap, fitting the rail's profile. A pouring cup on top leads into the gap.
     - **The crucible:** a cone-shaped crucible with a lid, on a small stand directly above the pouring cup, with its tap hole at the bottom. Its charge is the powder.
     - **The pour:** the lit charge glows white-orange in the crucible, with a few sparks. A bright stream of liquid iron runs from the tap hole into the cup and fills the gap inside the mold. On the press into `pour`, the stream and the fill grow over the stage's tween. Reduced motion shows the end state.
     - **The trim:** the mold is gone. The weld shows as a short band, still a dull red, joining the two rails flush along the head, with the excess trimmed off.
   - Every label sits on the panel with a leader, never on a drawn part (review 02's rule). Every drawn part that carries meaning is 60 px or more. Glows and sparks are decoration only; they never cover a label or the badge. The drawing reads in both themes, and its parts keep 3 : 1 against the panel or have an outline that does.
   - Slide 18's weld frames (`railWeld` after the thermite scene) show the new drawing.
   - Frames: before and after of slide 3 frames 0 to 4 and slide 18's weld frames, in both themes.
2. **Slide 7: show the magnesium atoms on the burning magnesium frames** (the teacher's question; the orchestrator's answer is yes).
   - The card "Burning magnesium is synthesis too: 2Mg + O₂ → 2MgO." appears next to the HCl picture today. The picture should match the card. On that frame the canvas cuts to the `mgo` scene at `start`:
     - two Mg atoms and one O₂ molecule;
     - the 6.1 reading's caption "Two magnesium atoms and one O₂ molecule.".
   - The next press (a new frame) regroups to `form`: two MgO formula units, Mg²⁺ and O²⁻ 211 pm apart. Its caption is "Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO." with `SOLID_CAP`.
     - The regroup runs through `break` and `move` with 0.3 s rests (6.1's way). The `move` caption is electron transfer only, so the deck does not stop there.
     - This is the teacher's 6.1 order: separate atoms first, then MgO on the click.
   - The `form` picture stays on the next card, "In air, Mg also makes some Mg₃N₂. Two elements, one compound.". The rule card and the check then follow as now.
   - The scene:
     - Copy 6.1's `mgo` code and data into `sims-62` (never import), with the 6.1 reading as its source in a comment.
     - Use Mg `#86b81e` (5.4's), the scene rules of plan section 4 (12 px and 60 px, 85% of every disc, motion of 1.0 s or more at 400 px/s or less, curved paths) and a tally that never changes.
     - Add the ion caption "Atom colors show the element, not the charge." at `form`, and charge badges beside their own ions, by item 3's rule (each formula unit's badges on top, level).
     - Draw it at the largest scale that fits the drawing area beside the side column at every key, with every sphere 60 px or more. Report the scale.
   - The burning magnesium badge, "Teacher demonstration only: do not stare at the light.", is shown once per frame, where it is now.
   - Add the frame to the notes ("Show the atoms of the card's reaction; the press regroups them."), to `budget.json` (keep period 1 at 47 min or less; 45.5 now) and to the registry `mentions` if any "slide N" text changes.
   - `chem.js` checks the new scene as it checks the others: the atom map, the tally, the badges and the motion.
3. **Slides 9 and 10: each ionic compound reads as one unit.** The rule below replaces judgment call 10 on these two slides.
   - At every key where a compound is shown, its ions sit side by side on one row:
     - slide 9: K⁺ with Br⁻ in KBr, and K⁺ with Cl⁻ in KCl;
     - slide 10: Ag⁺ with NO₃⁻, Na⁺ with Cl⁻, Ag⁺ with Cl⁻ in AgCl, and Na⁺ with NO₃⁻.
   - Each ion's charge badge sits on top of its own ion and touches it. The badges of one unit stand at the same height, within 2 px. Top-align the unit's ions if that is what it takes for both badges to touch their ions at one height.
   - The ions of a dissolved unit stay 12 px or more apart, closer to each other than to any other particle. AgCl (solid) keeps its ions together at 277 pm, as now.
   - Units stay 60 px or more from every other particle at `start` and `form`. For this rule a unit counts as one particle, and Cl₂, Br₂ and NO₃⁻ each count as one.
   - The reading's atom maps, captions and badge switches stay (Br⁻ at keys 1 and 2, Cl⁻ at keys 3 and 4). Move whole particles only, with the motion rules.
   - `chem.js` asserts, for every key of `halogen` and `silver`:
     - the unit pairs as listed;
     - the badges level (2 px) and on top;
     - the gap inside a unit smaller than every gap to another particle;
     - the 60 px between units at `start` and `form`.
   - Slide 18 (thermite) keeps its badges as confirmed (calls 8 and 9). Do not change it.
   - Frames: before and after of slide 9 and slide 10 at `start` and `form`, in both themes.
4. **Every equation students see: one line, or broken only after its arrow.**
   - Today an HTML equation can break between its terms. Examples:
     - slide 9's card "…hydrogen: Zn + / 2HCl → ZnCl₂ + H₂.";
     - slide 19's you-do row "Na + / H₂O → NaOH + H₂.".
   - In every HTML text that shows an equation (cards, rule cards, checks, options, feedback, answers, you-do rows, prompts, samples, tables), wrap it so that it renders on one line, or breaks only right after its arrow.
     - Do this with markup in `gen_slides.py` (for example, each side in a no-wrap span), not by shortening the text.
     - An equation that starts mid-sentence may move to its own line.
   - The canvas equation painter already breaks only after the arrow. Confirm that it does on every frame.
   - Add a `zoomchecks.js` or `chem.js` assertion that runs on every frame in both themes and at the default size: every equation's left side and right side each render on one line, and the equation breaks at most once, right after its arrow.
   - Frames: before and after of slide 9's zinc card and slide 19's you-do rows.
5. **Slide 11: methane looks like methane.**
   - Turn the whole CH₄ molecule (a rigid turn; the reading's bond lengths and angles stay) so that no H sits over the face of the C:
     - all four H read as clearly attached around the C, in a recognizable tetrahedral view;
     - each H shows 85% or more of its disc and its whole symbol at every key (this ends call 6's exception, the 78% and 80% at `start`).
   - Keep the atom map, the captions and the motion rules, and re-tune the paths if the turn changes them.
   - Use the same orientation wherever CH₄ is drawn whole in the deck.
   - `chem.js` asserts the 85% for all four H at every key, with no exception left for methane.
   - Frames: before and after of slide 11 at `start`, in both themes.
6. **Item numbers carry a dot: "1. A fuel and O₂…"** on slide 12 and every later slide.
   - The five ladder rows of slide 12, and the ladder wherever it appears again, read "1." to "5.". So do slide 15's "fixed order" rows, and any other numbered list item on slides 12 to 26 (and earlier, if one exists, for consistency).
   - Objective numbers (6.2.1), "Question 1" and "Checkpoint 1" stay as they are.
   - The chem or zoom checks that read the ladder rows are updated to the new text.

## Verify
- `python3 tools/slides-kit/build.py 6 2`: give the md5, size, frame count and stage count.
- The bench: `gen_scratch.py` covers the new and changed stages (`railWeld` ×4, `mgo` on slide 7, `halogen`, `silver`, `methane`). Give the `scratch-check.js` count (02: 755).
- Run `suite.py 6 2 --theme both --matrix --out <scratch>`:
  - every audit passes in both themes;
  - the zoom matrix has 0 fails per theme;
  - layout overlap is 0 in both themes, with no baseline;
  - xcheck gives 103 of 103;
  - timing holds both periods at 47 min or less.
- `build.py --all`: the eight reference md5s, unchanged:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
  - 5.5 `4c00c2f2362c353084281678d3145498`
  - 6.1 `be282a45170bddce53d8933fc9af9d36`
- A frame-text diff against 02's deck (`git show HEAD:unit6/slides-6-2.html`).
  - The only text changes allowed: item 2's new frame and its notes, item 4's markup (no word changes), and item 6's dots.
  - List every changed line.
- Searches on the new deck, both 0:
  - `grep -c "…" unit6/slides-6-2.html`;
  - the mole and mass search of brief 02.
- **Artifacts under `workshop/artifacts/02a/`:**
  - the before and after frames of items 1 to 6, at 1600 × 900, in `frames/`;
  - the contact and zoom sheets in both themes, in `sheets/`;
  - the suite's `==` line and every audit's line, in `suite-run.txt`;
  - the matrix summary;
  - progress notes in `progress.md`.

  JPEG only, each 800 KB or less.
- **Handoff:** update `tools/slides-kit/docs/handoff-6-2.md` wherever item 1 to 6 changes a fact:
  - the frames and stages;
  - the period minutes;
  - the `mgo` scene and its scale;
  - the unit badge rule on slides 9 and 10 (call 10 replaced);
  - methane's turn (call 6 ended);
  - the equation-break rule and its assertion;
  - the item dots;
  - the new weld drawing.

  Change the README only if a line there is now wrong.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/6-2/**`;
  - `unit6/slides-6-2.html`;
  - `tools/slides-kit/docs/handoff-6-2.md`;
  - `tools/slides-kit/registry.json` (the 6.2 entry, only if `mentions` or the check config needs it; say why);
  - `tools/slides-kit/README.md` (only if a line is now wrong);
  - `workshop/reports/02a-deck-6-2-teacher.md` (new);
  - `workshop/artifacts/02a/**` (new).
- **No shared changes:** no shared part, audit, `build.py` or `suite.py` change. If one seems needed, stop and report instead.
- **Blueprint:** no change (slide numbers stay; xcheck 103 of 103).
- **Git:** make no git state changes (no add, commit, stash, checkout or reset). The orchestrator commits, also WIP snapshots if the session must stop.
- **Rejected deck:** never read `unit6/old-slides/slides-6-2.html`.
- **Gates and text:** never loosen a gate, skip a failing audit or truncate text to fit.
- **The reading's data and words only.**
  - Scene data, captions and labels come from the readings: 6.2's, and 6.1's for `mgo`.
  - The weld drawing adds shapes, not words or numbers.
  - No mole, molar mass, mass, gram or "Unit 5" anywhere.
- **`unit6/index.html`** stays as it is.
- **Scratch work** goes in `/tmp/claude-0/s/320438639231/scratchpad/impl02a`. Leave no stray processes.

## Report
Write `workshop/reports/02a-deck-6-2-teacher.md` with `templates/report.md`:
- each item 1 to 6, done or not, with its frames and numbers;
- the verification above;
- the repo state (`git status --short`);
- deviations with reasons;
- open questions.

Stop and report.
