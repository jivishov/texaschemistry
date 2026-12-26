# Teacher note 1: blueprint section l112 against unit11/lesson-11-2.html (2026-12-26, main 233f5ea)

Script `l112-check.py` (reads `window.LIVE` of the page, line 3267, and the `l112` section of the blueprint): it prints a line only
where the two differ. Output `l112-check.txt`: no difference.
- Objectives 11.2.1 to 11.2.4: text and TEKS equal `LIVE.obj` (the page's "In this chapter you will" list words them slightly
  differently, e.g. "what each one is"; the blueprint follows `LIVE.obj`, as `l111` does).
- Vocabulary: 14 rows, term, Spanish and meaning equal `LIVE.gloss`, in the order of `LIVE.vocab`.
- Statements: the five equal `LIVE.ag` with their Agree or Disagree.
- Checks: the twelve stems, correct answers and objectives equal `LIVE.items` (u112-r12 belongs to 11.2.2 on the page, so it is
  listed after r5, as the blueprint has it).

Read by hand against the page:
- Driving question: equal.
- Evidence and model: every claim is in §11.2.1 to §11.2.4 (the plates; alpha +2 and about 4 u; beta −1 made in the nucleus;
  gamma no mass and no charge; paper or skin, thin metal or plastic, inches of lead only reduce; radon; ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He;
  ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e; technetium-99m; 14 steps, 8 alpha and 6 beta).
- Misconceptions: rows 1, 3 and 6 are `ag` 1, 4 and 5 with their feedback; row 2 is §11.2.1 and u112-r3; row 4 is §11.2.1's
  "no ordinary thickness stops every last gamma ray" and case r-3 "Through a metal door"; row 5 is u112-r12's wrong option.
- Surfaces: the ten sections of the rail; 20 `data-simple` paragraphs; `we1` to `we12` in four sets (r3 alpha, balanced; r4 alpha
  emitters at home; r5 beta; r8 counting); the Honors box "Positrons and electron capture"; the four models
  (`fieldBend` Off/On and Alpha/Beta/Gamma/All three; `rayShield` No shield, Paper, Thin aluminum, Lead a few inches;
  `decayEq` ten core parents (twelve with Honors) and alpha, beta, gamma; `decaySeries` the 14 steps on the chart);
  the three mission tabs and their twelve case titles and objectives; 12 bank items, all reading.
- Lesson map row 11.2 and the four 11.2 matrix rows (missions 4, 1, 3, 4): equal.

Result: no change to the blueprint.

# Teacher note 2: a plain error found in the page

Thorium-234's half-life: the page prints "24.2 days (IAEA)" (mission case c-1, and the series data `SERIES` that the model
"Uranium-238 to lead-206" shows). The evaluated value is 24.10 days: KAERI's nuclide table (ENSDF) 24.10 d; ChemLin 24.107(24) d;
Wikipedia's isotope table (NUBASE2020) 24.11 d. The other thirteen steps of `SERIES` agree with current evaluations to the digits
printed. Fixed to "24.1 days" in its own commit (lesson-11-2.html, both places; the identical `SERIES` constant in lesson-11-1,
11-3 and 11-4, which carry the model code without drawing the series). Staging source unchanged.
