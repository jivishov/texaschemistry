# Unit 11 · Nuclear Chemistry (TEKS C.14 A-C): staged material

Phase 1 staging only. Nothing here is wired into the site: the pages kit builds only `tools/pages-kit/src/unitN`, so
`_staging/` is never built. This branch (`staging/unit-11`) is not deployed and has no PR to main. Delete this whole
folder in the Phase 2 PR that builds Unit 11 (the repo has `.nojekyll`, so `_staging/` would be served if it ever reached
main).

Status: all four lessons written, built and checked in a scratch copy of the Unit 8 kit, and reviewed twice. 2026-12-15.
Emil's decisions of 2026-12-16 are applied (see "Decisions" below).

## What exists

| Path | What it is |
|---|---|
| `research/r11-facts.md` | Ledger of every number and claim, with its source and a verdict (USE, COMPUTED, HEDGE, DO NOT USE). Sections 10 and 11 record what was added in the build and in review. |
| `blueprint.md` | Unit plan: standard, lesson map, Honors material, data conventions, case file plan, Phase 2 build steps. |
| `src/unit.json` | Unit data in the kit's format: lessons `11.1` to `11.4`, provisional case file. |
| `src/common.js` | `U2.U11`: half-lives, uranium-238 series, the three radiations, isotopes in medicine, masses and energies, the Sun, ERCOT shares, Texas plants, colors, drawing helpers, nuclide notation. |
| `src/nuclides.js` | `U2.NUCDATA`: chart of nuclides, small-nucleus data and binding energies, generated from the IAEA file of October 2023 by `tools/gen-nuclides.py`. |
| `src/glossary-1.js` to `glossary-4.js` | Glossary per lesson, English and Spanish. |
| `src/lessons/11N/` | One folder per lesson, named as in Unit 8 (`81`, `82`, ...): `111` is Lesson 11.1. Per lesson: `reading.html`, `items.js` (20 items), `missions.js` (3 tabs, 12 cases), `sims.js`, `setup.js`, `lesson.json`, stub `reading.css` and `missions-extra.css`. |
| `modules/nuc.js` | New kit module `U2.nuc`: nuclide arithmetic, decay, half-life, mass-energy, and slip feedback (`SLIP`) for worked examples and missions. |
| `tests/unit11.test.js` | 10 tests: items and decide questions have one key, picks have feedback, every mission number recomputed from its givens, every wrong path and slip checked against its tolerance, series and energy data. |
| `tools/gen-nuclides.py` | Generator for `nuclides.js`. |
| `tools/qa/*.patch` | Changes to the kit's `qa/items.js`, `qa/sims.js` and `qa/slips.js` that Unit 11 needs (below). |
| `tools/unitbuild.py.patch` | The one-line kit change that names `111` as `reading-11-1.html` (the same change Unit 10 uses). |

Simulations: 11.1 chemNuc, nucBuild, forceTug, nucChart; 11.2 fieldBend, rayShield, decayEq, decaySeries; 11.3
decayDice, halfCurve, medPick; 11.4 chain, energyKg, bindCurve, ercotMix. All are 2D canvas, no outside files.

## How it was checked

In a scratch copy of the Unit 8 kit (from branch `claude/cool-dijkstra-7gok8j`, 2026-12-15), with `src/` copied to
`src/unit11/`, `nuc.js` added and registered, `tools/unitbuild.py.patch` applied, and `kit.py build 11`:
- `qa.js` on all 8 pages: ok (items, worked examples, sims, tabs, cases).
- Slip check on all 8 pages: every slip value shows its message; every answer is accepted.
- Item check: no key is longer than the other options by more than 1.3 times; pick answers spread over the button positions.
- `node --test tests/unit11.test.js`: 10 of 10 pass.
- `kit.py check`: 74 of 74 published pages rebuilt byte-identical (the scratch changes touch no published page).
- Screenshots of every simulation in light and dark, at 1400 px and 390 px.
- No em dash anywhere in this folder.

## Review status

Two independent fidelity reviews: one for scientific accuracy and arithmetic (every number recomputed, data checked
against the live IAEA API, OpenStax, WNA, NRC, EPA, NCI, NASA, ERCOT), one for TEKS alignment, grade fit, item quality and
simpler-language fidelity. Disputed claims were checked against sources and all findings were applied except those
listed under open issues. The main corrections:
- Decay series: alpha decays raise N/Z, so alone they would leave a nucleus above the band (too many neutrons). The first
  draft said the reverse in 11.2 and in a mission key.
- Mission picks had no feedback text; the kit would have shown "✓ undefined". All 48 now have it, and the test checks it.
- Half-life objectives are labelled "Supports C.14(C)", not C.14(A); nuclear-vs-chemical and nuclide notation "Supports C.14(A)".
- Iron is "near" the peak of binding energy (nickel-62 is highest); fusion fuel and temperatures now separate the Sun
  (hydrogen-1, 15 million °C) from experiments on Earth (hydrogen-2 and hydrogen-3, 150 million °C or more); technetium
  "made, not mined"; iodine-125 seeds described by their own radiation; ambiguous reactor pick rewritten; a start-up
  case relabelled as a thought experiment.
- Dated claims carry "as of 2026": Texas has two nuclear plants with four reactors; no power plant runs on fusion.
- Carbon-14 printed as 5,730 years everywhere; Th-234, Th-230 and N-13 half-lives updated to the live IAEA values.
- Spanish: "energía de enlace nuclear", "vida media (semivida)". Nuclide symbols now have screen-reader labels.

## Decisions (Emil, 2026-12-16)

- Honors material goes in boxes, as in Unit 8. The two Honors spreads became boxes: "Positrons and electron capture" on
  the 11.2 Gamma emission spread, and "Mass into energy" (with the Sun's mass loss) on the 11.4 "Why both release
  energy" spread. Their worked examples became worked text inside the box; their items (u112-r9, u114-r8) moved to the
  same section; the second, Honors-mode decayEq was dropped (its `data-honors` option is still in sims.js, unused).
- Comanche Peak and the South Texas Project may be named: they are public facilities. Operators are still never named.
- Lesson folders follow Unit 8: `111` to `114` (Unit 8 uses `81` to `86`, Unit 10 `101` to `105`). Unit 8's builder
  names pages only from two-digit codes, so `111` would build `reading-111.html`; the one-line change in
  `tools/unitbuild.py.patch`, `lesson = f'{code[:-1]}-{code[-1]}' if code.isdigit() else code.replace('.', '-')`, gives
  `reading-11-1.html` and leaves every published page unchanged (kit check 74 of 74). Each page's lesson code
  (`window.U2LESSON`) is now `111` and so on.
- Acetate as NaC₂H₃O₂, water at 18.02 g/mol, "Gulf of America (formerly Gulf of Mexico)": none of the three appears in
  Unit 11; apply them if Phase 2 adds any.
- The case file stays an outline until Phase 2.

## Open issues for Phase 2 or the teacher

1. Kit changes Unit 11 needs: register `'nuc': ('js', 'js/nuc.js', None, '/* ===== Nuclear arithmetic'),` in `kit.py`
   MODULES after `soln`; apply `tools/unitbuild.py.patch` (shared with Unit 10) and `tools/qa/*.patch` (slips read `U2.nuc.SLIP`, the item stub knows `U2.nuc`, the sim
   check skips seg buttons hidden by a mode switch). Units 1 to 7 are untouched by these.
2. Lesson folders: see Decisions. Check that Unit 8's final kit has not changed the line the unitbuild patch replaces.
3. The case file is not written. `unit.json` holds a provisional one, and each lesson's last tab says "Next: the Unit 11
   case file". Hub and slides are not staged either.
4. (Settled: Honors material is in boxes, as in Unit 8.)
5. (Settled: plant names are allowed.)
6. Time-sensitive: ERCOT shares (fact sheet of December 2026), "as of 2026" on fusion and on Texas plants. Recheck before
   publishing.
7. Recalled, not fetched this session (ledger section 11): Re-187 bare-ion half-life, Texas plants being pressurized
   water reactors, USGS Earth age 4.54 billion years, iodine-125 photon energies. Confirm in Phase 2.
8. `nuclides.js` is from the IAEA file of October 2023. `common.js` overrides C-14 and N-13 for display; regenerate it
   from the live data and re-run the tests.
9. Accepted simplifications: alpha particles "bend only a little because they are heavy" (the bend also depends on their
   speed); X-rays described by the dental X-ray machine. Both are textbook-level and hedged.
10. Everything depends on the Unit 8 kit as it was on its branch. If Unit 8 changes its kit, missions template, glossary
    or conventions before merging, rebuild and re-run every check above.
