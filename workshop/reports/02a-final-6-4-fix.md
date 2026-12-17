# Report 02a: Handoff 6.4, the EPA percentage

Step: 02a · Lesson: 6.4 · Commit: none by the implementer (an in-session step: the orchestrator commits this work; no git state was changed here).

Base: bd101c0 (`[orchestrator] 02: final step accepted ...; review 02, brief 02a`). `unit6/old-slides/` was not opened. No deck, lesson part, shared part, blueprint, registry or README change.

## Done

**Item 1** (`tools/slides-kit/docs/handoff-6-4.md`, the gallon paragraph, "**The gallon scale**"; review 02 F1).

Old sentence (line 121):

> EPA's 8,887 g is 7.7% above the model, shown as "about 8% lower" (call 8; the 7.7% in slide 18's notes)

New sentence (the brief's wording exactly, now lines 121 to 123, wrapped to the paragraph's width):

> the model's 8.20 kg is 7.7% below EPA's 8,887 g for gasoline ((8.887 − 8.20) ÷ 8.887; EPA is about 8.4% above the model), shown as "The model is about 8% lower" (call 8; the 7.7% in slide 18's notes, and slide 24's "about 8% more" compares EPA with the model)

Checked against the deck (`unit6/slides-6-4.html`) before writing; the quoted words match, so the brief's wording stands unchanged:

- Slide 18, on screen (`s18-p2`): "The model is about 8% lower." Its notes: "(8.887 − 8.20) ÷ 8.887 = 7.7%"; its step note: "The model is about 8% lower: (8.887 − 8.20) ÷ 8.887 = 7.7%".
- Slide 24, the step note of answer 3 (`s24-p3`): "so EPA's 8.887 kg is about 8% more (slide 18)". The words are in the teacher's step note, not on the slide face; they compare EPA with the model, as the new sentence says.
- Arithmetic: (8.887 − 8.20) ÷ 8.887 = 0.0773 (7.7%); 8.887 ÷ 8.20 = 1.0838 (EPA 8.4% above the model, "about 8% more").

**Item 2.** Every "%" and every "about … times" (and, to be thorough, every other "times" claim) in the handoff and in `tools/slides-kit/README.md`, checked for its base against the deck:

| # | File, line | Text | Base, against the deck | Verdict |
|---|---|---|---|---|
| 1 | handoff 61 | `scratch-check.js` stops every stage change "at 20%, 40%, 60%, 75% and 90% of its length" | fractions of the glide's length, base stated ("of its length"); a bench sampling, not a deck figure | correct |
| 2 | handoff 68 | "the 85% visible-disc measure" | 85% of each sphere's disc visible (6.1's `scratch-check.js`: "85% of every sphere's disc"); the deck's notes name "the 85% measure" | correct |
| 3 | handoff 121 to 123 | the new sentence: "7.7% below EPA's 8,887 g", "EPA is about 8.4% above the model", "about 8% lower", "about 8% more" | 7.7% on EPA's figure, 8.4% on the model's; slide 18 and slide 24 as above | fixed (item 1) |
| 4 | handoff 133 | the `x3` bracket, "three lengths of the fuel bar ... 'about 3 times'" | the fuel bar is the base: the deck's `V.times` = EPA ÷ the fuel's 2661 g = 3.34, shown "about 3 times" over EPA's bar | correct |
| 5 | handoff 214 to 215 | "answered A 4 times ... B 3 times ... C 4 times" | counts of answer letters, not ratios; tallies matched in review 02 | correct |
| 6 | handoff 229 | the driving question, "three times its mass of CO₂" | the fuel's own mass is the base, as in the deck's driving question (slides 1, 3 and 24: "How can burning a gallon of fuel make three times its mass of CO<sub>2</sub>?"); 8,887 ÷ 2661 = 3.34, 8202 ÷ 2661 = 3.08 | correct |
| 7 | handoff 238 | "Call 8: 'about 8% lower' on screen, 7.7% in the notes." | slide 18's screen line, whose subject is the model ("The model is about 8% lower"), and its notes' 7.7% of EPA's figure; no wrong base stated, and the gallon paragraph now states it in full | correct |
| 8 | handoff 265 | slide 6's short caption, "zoomed it filled 39%" | a zoom fill fraction (the zoom audit's fill measure), not a comparison of figures | correct |
| — | README | no "%" and no "times" in the file | — | nothing to check; README unchanged |

## Verification

- `git diff --stat tools/slides-kit/docs/handoff-6-4.md`: `1 file changed, 3 insertions(+), 1 deletion(-)`. The one old line 121 becomes lines 121 to 123 (item 1 only; item 2 fixed nothing else). The joined new text equals the brief's sentence character for character (checked by script, U+2212 minus included).
- `md5sum unit6/slides-6-4.html`: `6304c51deec914c3d57f4e020f518264` (357,618 bytes), unchanged.
- `git diff --quiet -- unit*`: no change under any unit folder.
- No suite run: no deck, part or blueprint change.

## Repo state

- Deck 6.4: md5 `6304c51deec914c3d57f4e020f518264`, 357,618 bytes, unchanged. No build was run; the reference decks are untouched (no shared part changed).
- `git status --short` before writing this report: ` M tools/slides-kit/docs/handoff-6-4.md`. With this report: that line plus `?? workshop/reports/02a-final-6-4-fix.md`.

## Deviations

- The new sentence is wrapped over three lines (127, 130 and 30 characters) to keep the paragraph's hard wrap near its width, rather than one 190-character line; the text is the brief's exactly.

## Open questions

- None.
