# FINAL: Unit 6, Lesson 6.4 deck (Mole ratios and mass relationships)

Workshop on branch `claude/pensive-rubin-gllpcq`. Base `main` `ddb112b`; `main` `559865f` (deck 6.3) was merged in at `0d82084`. Run per `workshop/ORCHESTRATOR.md`, in-session lean mode. Every step ran in this session.

Status: **merged into `main` on the teacher's word of 2026-12-17** ("Merge into main and switch on the slides link."), merge commit `f4308d6`, with the 6.4 Slides link on the Unit 6 page. No pull request (the teacher asked for the merge). `main` had not moved since `559865f`, so the merge had no conflicts; the merged tree equals the branch tree.

## What is on the branch

- **The deck, `unit6/slides-6-4.html`.**
  - 26 slides, 175 frames, 64 animation stages in five animations.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers B, C, A, C, B, A, C, A, B, C, A.
  - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24.
  - Period 1 is slides 1 to 13 (45.75 min); period 2 is slides 14 to 26 (44.25 min).
  - Moles, molar masses, dimensional analysis and "as in Unit 5" are used as the reading uses them (your answer "Unit 5 comes first").
  - Built by `python3 tools/slides-kit/build.py 6 4`, never hand-edited.
  - **md5 `6304c51deec914c3d57f4e020f518264` (357,618 bytes, 3,223 lines)**, reproduced by the orchestrator's own rebuild.
  - Deck history: step 01 `76e5abd3…`, 01a `d75599b6…`, 01b `6304c51d…`. Steps 02 and 02a did not change it.
- **The lesson parts, `tools/slides-kit/parts/lessons/6-4/`.**
  - `sims.html`, with five animations:
    - `snacks`: the hook, no chemistry;
    - `gallon`: the mass scale with EPA's dashed bar;
    - `rxnScenes`: 6.2's methane scene plus `methane/count`;
    - `molView`: the octane view, the deck's only live stage;
    - `stoichMap`: the conversion map in 5.3's colors, with setup line and wrong paths.
  - The deck generator `gen_slides.py` (its output is `slides.html`) and `budget.json`.
  - `chem.js` (286 checks, light and dark), with `facts.js`, an independent recomputation from `unit6/reading-6-4.html`.
  - `zoomchecks.js` and `css.css` (`css-64`).
  - The bench: `gen_scratch.py` (65 scratch slides, 80 frames) and `scratch-check.js` (645 assertions, including the reading's own `U2.chem.mmText` and `U2.rxn.massToMass`).
- **`unit6/blueprint.html`:** the 6.4 numbers only, in seven lines.
  - Section `l64`:
    - the Slides cells 6 to 9; 10 to 12, 15; 16 to 18;
    - the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.".
  - The C.9(C) mass-relationships matrix cell: "Deck 6.4, slides 6 to 12, 15 to 18".
  - The two unit-wide sentences, now naming "26 in Lesson 6.4", "slide 4 in deck 6.4" and "slide 24 in deck 6.4".
  - md5 `1aaeaa3aacb9f3ca3a828aeb13f78a5c`, LF.
  - The objectives' wording is unchanged. The 6.5 and 6.6 cards keep their old lines until their decks are rebuilt.
- **`unit6/old-slides/slides-6-4.html`:** the rejected deck, byte for byte (`ee60ae00…`, 933,798 bytes), never read. The README's active-deck line names 6.1 to 6.4.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 6.4 entry, built.
  - The README: 6.4 wherever 6.3 is listed, and the 6.4 cross-check dry run.
  - `docs/handoff-6-4.md`, for decks 6.5 and 6.6. It covers:
    - deck facts and timers;
    - the animations and the methane scene;
    - the conversion map and its colors;
    - the gallon scale and EPA's bar;
    - the octane view;
    - safety;
    - contrast in both themes;
    - moles and Unit 5;
    - letters and readability;
    - limitations and calls 1 to 23;
    - the blueprint form.
- **`unit6/index.html`:** the 6.4 row's Slides link is switched on (`slides-6-4.html`), in the same form as 6.1 to 6.3, beside Reading and Missions (one line, CRLF kept).
- **Unchanged throughout.**
  - The ten reference decks are byte-identical:
    - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
    - 4.2 `c3fa219a806963f9a66c3baf643153f4`
    - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
    - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
    - 5.3 `44876806ce72dfde1cc9639f00d621d2`
    - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
    - 5.5 `4c00c2f2362c353084281678d3145498`
    - 6.1 `be282a45170bddce53d8933fc9af9d36`
    - 6.2 `d6bab391e43f70dd5f4ff86cb0fa5896`
    - 6.3 `5a2509cce625d89cd171bbe7ccbf23be`
  - No shared part, audit, `build.py` or `suite.py` changed.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-4.md`, `plan/6-4.md` (revisions 2 and 2a).
  - Briefs 01, 01a, 01b, 02 and 02a, with their reports and reviews, and `log.md`.
  - The step artifacts (`artifacts/01` to `/02`, 34 MB). Removed at the merge; they stay in the branch history at `52041a2`. No brief images.

## Suite summary

**The final deck, both themes, with the zoom matrix** (step 02): `suite.py 6 4 --theme both --matrix` gives **23 of 23 PASS** (3,243.6 s).

| Audit | Result |
|---|---|
| walk | 175 states per theme |
| back | 175 forward and 175 back per theme |
| fonts, keys, readability, print, render3d, extras | pass; keys 48 checks; print 26 slides, 18 pages |
| chem | 286 checks, light in the suite, dark by the direct run (`chem.js dark`) |
| timing | 45.75 and 44.25 min |
| supgap | 170 pairs |
| zoom | 1,196 states per theme |
| click | 11 checks, 3 Predict-now questions, 56 assertions |
| layout | **0 intersections in both themes, no baseline**; 0 clipped or ellipsized text |
| xcheck | **123 of 123** |
| contact and zoom sheets | made in both themes |

- **The zoom matrix:** 12 of 12 viewport and scale combinations per theme, 4,188 zoomed states each, **0 fails**.
- **Contrast** (`artifacts/02/contrast.txt`, in the branch history):
  - Every text reads 4.5 : 1 or more in both themes, and every mark and outline 3 : 1 or more.
  - The lowest canvas text reads 5.12 light and 5.23 dark.
  - The `--bad` strikes read 6.05 and 7.66; the ring 6.18 and 8.38 or more.
  - Named exceptions:
    - CPK carbon in the dark (2.00 to 2.24);
    - tinted fills carried by their outlines;
    - options dimmed to 0.4 by the shared style.
- **The orchestrator's own checks** (reviews 01 to 02a):
  - every deck rebuilt at each review;
  - xcheck re-run on the real blueprint (123 of 123);
  - the light audits re-run on the 01a deck (8 of 8);
  - every chemistry number recomputed by hand against the reading;
  - full frames read in both themes;
  - the handoff read in full against the plan and the deck. This found the EPA-percentage sentence fixed in 02a.

## Judgment calls for the teacher (all confirmed)

- Plan calls 1 to 20: "confirm" (revision 2; revision 2a corrected the setup-line colors to 5.3's).
- Calls 21 to 23 and slide 19's step 5 "Check the unit left.": confirmed.
- Step 02's three calls:
  - the unit-wide sentences name 6.4 like 6.1 to 6.3;
  - the 6.5 and 6.6 deck lines stay;
  - the matrix cell is the union of the objective cells, so slides 13 and 19 are not listed.

## The teacher's words during the workshop

- "Unit 5 comes first", on how the deck handles moles.
- "Critically review the plan for fidelity and refine where needed", and that 6.3 is live on `main`. This produced plan revision 2 and the merge of `main`.
- "confirm".
- "send me the deck when the review is done".
- "use "Check the unit left." and confirm calls 21 to 23".
- "start step 02".

## Left for later (not in this branch)

None of these blocks this deck.
- **Kit-round items, for you to order:**
  - `suite.py` passes no theme to the lesson `chem` audits, so a `--theme both` run checks chemistry light only. 6.3's and 6.4's `chem.js` read the theme; the fix is a shared `suite.py` change.
  - The dark-theme CPK carbon edge (6.1 to 6.4). A fix changes the shared sphere renderer.
  - The layout audit's motion-on pass samples live stages only. On 6.4 that is slide 11's octane; the other transitions are covered on the bench.
  - 6.2's and 6.3's FINAL kit items still stand.
- **Content outside this workshop:** the blueprint cards of 6.5 and 6.6 still carry the old deck line; each changes with its own deck.

## Merge (done)

1. **Merge prep** `1125984` on the branch: the 6.4 Slides link switched on; `workshop/artifacts/` removed; `build.py --all` re-run, all eleven md5s as above.
2. **Merge** `f4308d6`: the branch merged into `main` with `--no-ff` and pushed, on the teacher's word.
