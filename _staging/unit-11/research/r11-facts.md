# Unit 11 research ledger: every number and claim the pages use

Checked December 15, 2026. Each row gives the value as the pages print it, the source, what the source says, and a
verdict. **USE** means the pages may print it as written. **COMPUTED** means the course computed it from sourced inputs,
and the page says so. **HEDGE** means the pages must keep the stated qualifier. **DO NOT USE** means the claim failed
the check. Sources are keyed as in `src/common.js` (`SRC`).

## 1. Standards

| Item | Source | Verdict |
|---|---|---|
| C.14 knowledge statement: "The student understands the basic processes of nuclear chemistry." | 19 TAC §112.43(c)(14), adopted 2020, effective April 28, 2021 (Cornell LII copy of the TAC) | USE, exact wording |
| C.14(A) "describe the characteristics of alpha, beta, and gamma radioactive decay processes in terms of balanced nuclear equations;" | same | USE |
| C.14(B) "compare fission and fusion reactions; and" | same | USE |
| C.14(C) "give examples of applications of nuclear phenomena such as nuclear stability, radiation therapy, diagnostic imaging, solar cells, and nuclear power." | same | USE |
| "Half-life" does not appear anywhere in §112.43. | same, searched | The course map promises half-life. It is taught as a characteristic of decay processes (C.14(A)) and as the property that fits an isotope to imaging or therapy (C.14(C)). Flagged for the teacher in the README. |
| "Solar cells" is listed as a nuclear application. A solar cell is not a nuclear device: it turns sunlight into electricity; the light's energy comes from fusion in the Sun's core. | NASA Sun facts; physics of photovoltaics | HEDGE: the pages say the cell is not nuclear, and teach the chain fusion → sunlight → cell. |
| Positron emission and electron capture are not named in C.14(A) (the 2021 wording dropped "beta minus and beta plus" from the draft). | TAC text above | Honors box only in 11.2; the band-of-stability lesson names them as what proton-rich nuclei do. |

## 2. Nuclide data (IAEA LiveChart of Nuclides, file extracted 2023-10-18; ENSDF half-lives, AME2020 masses)

Raw file: `https://www-nds.iaea.org/relnsd/v1/data?fields=ground_states&nuclides=all` (3,386 ground states, Z up to 118).
Metastable states from `fields=levels`. `tools/gen-nuclides.py` writes `src/nuclides.js` from the same file.

| Nuclide | Half-life (IAEA) | Main mode | Pages print | Verdict |
|---|---|---|---|---|
| H-3 | 12.32 y | β− | 12.3 years | USE |
| C-14 | 5,700 ± 30 y | β− | **5,730 years** (OpenStax 21.3, the textbook value) | USE 5,730 with the note that the 2020 evaluation gives 5,700 ± 30; the two differ by 0.5%. Every calculation uses 5,730. |
| N-13 | 9.965 min | β+/EC | 10.0 minutes | USE (Honors) |
| F-18 | 109.77 min | β+/EC | 110 minutes | USE (OpenStax Table 21.2 also 110 min) |
| Na-24 | 14.956 h | β− | 15.0 hours | USE |
| P-32 | 14.268 d | β− | 14.3 days | USE |
| K-40 | 1.248 × 10⁹ y | β− 89.28%, EC+β+ 10.72% | 1.25 billion years | USE |
| Co-60 | 1,925.28 d = 5.271 y | β− (then γ) | 5.27 years | USE |
| Sr-90 | 28.91 y | β− | 28.9 years | USE |
| Mo-99 | 65.924 h | β− | 66 hours | USE (WNA also "66 hours") |
| Tc-99m | 6.0072 h (level 142.68 keV; IT 99.9963%); emits a 140.5 keV gamma ray | IT (γ) | **6.01 hours**, "about 6 hours" | USE. OpenStax Table 21.2 prints 8.01 hours, which disagrees with ENSDF and WNA ("six hours"): DO NOT USE the OpenStax row. |
| I-125 | 59.407 d | EC | 59.4 days | USE |
| I-131 | 8.0252 d | β− | 8.02 days | USE |
| Cs-137 | 30.08 y | β− | 30.1 years | USE |
| Lu-177 | 6.6443 d | β− | 6.64 days | USE (WNA rounds to 6.7) |
| Ir-192 | 73.829 d | β− 95.24% | 73.8 days | USE |
| Ra-223 | 11.43 d | α | 11.4 days | USE |
| Ra-226 | 1,600 y | α | 1,600 years | USE |
| Rn-222 | 3.8235 d | α | 3.82 days | USE |
| Po-210 | 138.376 d | α | 138 days | USE |
| U-235 | 7.04 × 10⁸ y | α | 704 million years | USE |
| U-238 | 4.468 × 10⁹ y | α | 4.47 billion years | USE (OpenStax "4.5 billion") |
| Pu-239 | 24,110 y | α | 24,100 years | USE |
| Am-241 | 432.6 y | α | 433 years | USE |
| Bi-209 | 2.01 × 10¹⁹ y | α | "about 2 × 10¹⁹ years, so slow it was long counted as stable" | USE |
| Pa-234m | 1.159 min (level 76.5 keV), β− 99.84% | β− | 1.16 minutes | USE |

U-238 series (IAEA modes and half-lives, each checked): U-238 α 4.468 × 10⁹ y → Th-234 β− 24.10 d → Pa-234m β− 1.159 min →
U-234 α 2.455 × 10⁵ y → Th-230 α 7.54 × 10⁴ y → Ra-226 α 1,600 y → Rn-222 α 3.8235 d → Po-218 α 3.097 min (99.98%) →
Pb-214 β− 27.06 min → Bi-214 β− 19.71 min (99.979%) → Po-214 α 163.46 µs → Pb-210 β− 22.20 y → Bi-210 β− 5.012 d →
Po-210 α 138.376 d → Pb-206 stable. **8 alpha and 6 beta-minus steps, 14 in all** (OpenStax 21.3 agrees). The minor
branches (Po-218 β−, Bi-214 α) are left out and the model says so.

Stability statistics (computed from the IAEA file):
- 244 nuclides carry the label STABLE. Other tables count about 250, because a few nuclides that have never been seen to
  decay are listed by the IAEA with a lower limit on their half-life. **Pages say "about 250".** HEDGE.
- Of the 244: 140 even Z and even N, 52 even Z odd N, 48 odd Z even N, **4 odd-odd (H-2, Li-6, B-10, N-14)**. OpenStax
  Table 21.1 counts 157/53/50/5 from a longer list. Pages say "more than half are even-even; only four light ones are
  odd-odd". USE.
- Heaviest stable nuclide with N = Z: Ca-40. Light stable nuclei have N about equal to Z (OpenStax: N-14 has 7 and 7).
- N/Z of stable nuclides: C-12 1.00; Fe-56 1.15 (30/26); Sn-120 1.40; Pb-208 1.54 (126/82). OpenStax gives Fe-56 1.15 and
  Pb-207 1.52. USE.
- No stable nuclide above lead (Z = 82) in the IAEA list; OpenStax says "all isotopes of elements with atomic numbers
  greater than 83 are unstable" (it counts Bi-209 as stable). Pages: "No element beyond lead has a stable isotope;
  bismuth-209 decays, but so slowly that it was counted as stable until 2003." The 2003 date: de Marcillac et al.,
  Nature 422, 876 (2003). USE.
- Technetium (Z = 43) and promethium (Z = 61) have no stable isotope (IAEA: no STABLE entry). USE.
- Binding energy per nucleon (AME2020 via IAEA): Ni-62 8.7946 MeV (largest), Fe-56 8.7904, He-4 7.0739, H-2 1.1123,
  H-3 2.8273, U-235 7.5909, U-238 7.5701, Ba-141 8.3261, Kr-92 8.5127. OpenStax 21.1 gives Fe-56 8.820 MeV in its example,
  which disagrees with AME2020: DO NOT USE the OpenStax value. Pages: "the curve peaks near mass number 56 to 62, at
  iron and nickel". USE.

## 3. The nucleus and its forces (OpenStax 2e 21.1)

- "Over distances less than 10⁻¹⁵ meters and within the nucleus, the strong nuclear force is much stronger" than the
  repulsion between protons; outside the nucleus it is essentially nonexistent. USE, with "about".
- Nucleus radius about 10⁻¹⁵ m against an atom's about 10⁻¹⁰ m. USE (Unit 2 already says the nucleus is tiny).
- Magic numbers 2, 8, 20, 28, 50, 82, 126 "make complete shells in the nucleus". Honors only.
- Mass defect, binding energy, E = mc² as OpenStax defines them. 1 u = 931.494 MeV/c² (CODATA 2018: 931.49410242 MeV).
  1 MeV = 1.602177 × 10⁻¹³ J. c = 299,792,458 m/s (exact). USE.

## 4. Decay processes (OpenStax 2e 21.2 and 21.3; EPA; NRC)

- Notation: alpha ⁴₂He or α, "(high-energy) helium nuclei consisting of two protons and two neutrons"; beta ⁰₋₁e or β,
  "(high-energy) electrons"; positron ⁰₊₁e or β⁺; neutron ¹₀n; gamma γ, "very high-energy electromagnetic radiation".
  Balancing: the sums of mass numbers, and of charges (atomic numbers), are equal on both sides. USE.
- Which nuclei do what (OpenStax 21.3): above the band (large n:p) β−; below the band (low n:p) positron emission or
  electron capture; heavy nuclei (A > 200, Z > 83) mainly α; γ emission when a nucleus drops from an excited state, with
  no change in A or Z. HEDGE: "tend to", "mainly".
- Beta-minus decay turns a neutron into a proton and an electron (plus an antineutrino, Honors only). USE.
- EPA, Radiation basics: alpha particles "lack the energy to penetrate even the outer layer of skin"; beta particles
  "can be stopped by a layer of clothing or by a thin layer of a substance such as aluminum"; gamma rays "can pass
  completely through the human body"; "several inches of a dense material like lead, or even a few feet of concrete may
  be required to stop them". USE.
- NRC, Radiation basics: alpha "can be blocked by a sheet of paper, skin, or even a few inches of air"; alpha emitters are
  "potentially dangerous if they are inhaled or swallowed, but external exposure generally does not pose a danger"; beta
  "can travel a few feet in the air, and can penetrate skin"; "a thin sheet of metal or plastic or a block of wood can
  stop beta particles". USE.
- EPA: "Ionizing radiation has so much energy it can knock electrons out of atoms". USE.
- Relative masses: alpha 4.0015 u (nucleus; the He atom is 4.0026); electron 1/1,836 of a proton (Unit 2's figure).
  USE "about 4" and "about 1/1,836".
- Gamma rays and X-rays are both high-energy light; X-rays come from electrons (Unit 2 glossary: "emitted when fast
  electrons strike a solid target"), gamma rays from nuclei. USE.
- OpenStax 21.3, Figure 21.6 caption (paraphrased in pages): in an electric field alpha particles are "attracted to the
  negative plate and deflected by a relatively small amount"; beta particles are "attracted to the positive plate and
  deflected a relatively large amount"; gamma rays are "unaffected by the electric field". USE.
- OpenStax 21.3 example equations: alpha Po-210 → Pb-206 + He-4; beta I-131 → Xe-131 + e; gamma from excited Co-60;
  positron O-15 → N-15 + e+; electron capture K-40 + e → Ar-40. Figure 21.9: U-238 reaches stable Pb-206 in "14 separate
  steps"; eight alpha and six beta decays (also from the IAEA steps in common.js SERIES). USE.
- IAEA modes used in 11.2 (decay_1, %): K-40 β− 89.28, EC+β+ 10.72; O-15 EC+β+ 100, 122.24 s; I-125 EC 100, 59.407 d;
  Sr-90 β− 28.91 y → Y-90 β− 64.05 h; Co-60 β− 1925.28 d (5.271 y); Am-241 α 432.6 y → Np-237 (α, 2.144 × 10⁶ y);
  Th-232 α 1.40 × 10¹⁰ y; U-235 α 7.04 × 10⁸ y; Be-7 EC 53.22 d; Na-22 EC+β+ 2.6018 y; P-32 β− 14.268 d; Tc-99 β− 2.111 ×
  10⁵ y. The IAEA file lumps positron emission and electron capture as "EC+B+". USE.
- Decay series ends (standard): Th-232 → Pb-208 (6 α, 4 β−); U-235 → Pb-207 (7 α, 4 β−). COMPUTED from A and Z:
  (232 − 208)/4 = 6 α, 90 − 12 + 4 = 82; (235 − 207)/4 = 7 α, 92 − 14 + 4 = 82. USE.
- EPA, Radionuclide basics: americium-241: "Some smoke detectors contain very small amounts of Am-241"; "Am-241 is
  primarily an alpha emitter, but also emits some gamma rays"; "There is no health risk from americium in smoke
  detectors" as long as "the detector is not tampered with and is used as directed". EPA gives 432.2 years; IAEA 432.6.
  Pages say "about 430 years". USE.
- NCI, Radon and cancer fact sheet: "Radon is a radioactive gas released from the normal decay of the elements uranium,
  thorium, and radium in rocks and soil"; "Radon decays quickly, giving off tiny radioactive particles"; "When inhaled,
  these radioactive particles can damage the cells that line the lung." EPA, Health risk of radon: leading cause of lung
  cancer among people who never smoked, second overall; about 21,000 deaths a year (an EPA estimate). USE with
  "EPA estimates".

## 5. Half-life

- NRC: half-life is "the time it takes one-half of the atoms of a radioisotope to decay by emitting radiation". Unit 3
  glossary wording is used word for word.
- Constancy. HEDGE: no source supports "never changes". The most sensitive known case, Be-7 (decays by electron
  capture), changes by about 0.1 to 0.2% between compounds (Huh, Earth Planet. Sci. Lett. 171, 325, 1999) and by about
  1% at very high pressure (Liu and Huh, Earth Planet. Sci. Lett. 180, 163, 2000). Pages: "Heating, cooling, squeezing or
  bonding the atoms in a compound changes a half-life very little, at most about 1% in the most sensitive case known;
  a chemical reaction's rate can change many times over." USE.
- Radiocarbon: OpenStax 21.3, C-14 half-life 5,730 y; dates "accurate for samples up to about 30,000 years old",
  "reasonable" to about 50,000. Honors box only. USE.

## 6. Medicine (C.14(C): diagnostic imaging, radiation therapy)

- WNA, Radioisotopes in Medicine: "Over 50 million nuclear medicine procedures are performed each year" worldwide; "In
  the USA there are over 20 million nuclear medicine procedures per year"; Tc-99m "accounting for about 80% of all nuclear
  medicine procedures" (Unit 2 used the same 80%); Mo-99 "with a half-life of 66 hours" decays to Tc-99m; the generator is
  recharged after about two weeks; F-18 FDG "with a half-life of just under two hours" is the main PET tracer; I-131
  "is commonly used to treat thyroid cancer"; Lu-177 dotatate treats neuroendocrine tumors; Ra-223 for prostate cancer
  that has spread to bone; Ir-192 implants; I-125 seeds for prostate cancer; Co-60 teletherapy and the gamma knife; "the
  much more versatile linear accelerators are now being used as high-energy X-ray sources". USE.
- NCI, Radiation therapy: "kills cancer cells or slows their growth by damaging their DNA"; two main types, "external beam
  and internal"; brachytherapy "seeds, ribbons, or capsules"; systemic therapy by mouth or vein; radioactive iodine "is
  most often used to treat certain types of thyroid cancer". USE. The page does not say an external beam leaves the
  patient radioactive; with brachytherapy and systemic therapy the body "will give off radiation for a while". USE.
- PET: a positron from F-18 meets an electron and both become two gamma rays that leave in opposite directions (OpenStax
  21.5 describes PET). Honors only. USE.
- An X-ray image or CT scan is not nuclear medicine: X-rays come from electrons in a machine. USE.

## 7. Fission, fusion and energy

- OpenStax 21.4: fission is "the breaking of a large nucleus into smaller pieces"; U-235 + n → Ba-141 + Kr-92 + 3 n;
  critical, subcritical and supercritical mass as quoted; control rods "made of boron, cadmium, hafnium, or other elements
  that are able to absorb neutrons"; a reactor has fuel, moderator, coolant, control rods, shield and containment;
  fusion of D and T to He-4 and a neutron loses 0.0188 u and releases about 1.69 × 10⁹ kJ per mole of helium; "Useful
  fusion reactions require very high temperatures for their initiation, about 15,000,000 K or more"; "the principal
  source of energy in the sun is a net fusion reaction" of hydrogen to helium. USE.
- WNA, Physics of nuclear energy: fission of U-235 "averages about 200 MeV", about 82 TJ per kg of U-235; "an average of
  almost 2.5" neutrons per fission; slow neutrons cause fission most readily, and a moderator slows them; natural uranium
  is 0.7% U-235; fuel enrichment "towards 5%". USE.
- COMPUTED from AME2020 masses: U-235 + n → Ba-141 + Kr-92 + 3 n loses 0.18602 u, 173.3 MeV for this split (the fragments
  then decay further; the average over all splits, including those decays, is about 200 MeV, WNA). D + T → He-4 + n loses
  0.018883 u, 17.59 MeV (OpenStax 0.0188 u). Per mole: fission at 200 MeV gives 1.93 × 10¹⁰ kJ/mol of U-235 (OpenStax
  prints 1.8 × 10¹⁰); D-T fusion 1.70 × 10⁹ kJ per mole of He-4 (OpenStax 1.69 × 10⁹).
- OpenStax 5.3, Table 5.2: methane's enthalpy of combustion −890.8 kJ/mol. COMPUTED: 55.5 kJ/g, 5.55 × 10⁷ J/kg.
- Per kilogram of fuel (COMPUTED): methane 5.55 × 10⁷ J; U-235 fission 8.2 × 10¹³ J (WNA); D-T fuel 3.37 × 10¹⁴ J.
  Fission/methane ≈ 1.5 million. OpenStax: fission of 1 kg of U-235 gives "about 2.5 million times as much energy as is
  produced by burning 1 kilogram of coal". USE both, with their bases.
- NASA, Sun facts: core "about 27 million degrees Fahrenheit (15 million degrees Celsius)"; "hydrogen is fused to form
  helium"; the Sun formed "about 4.6 billion years ago". USE.
- IAU 2015 Resolution B3: nominal solar luminosity 3.828 × 10²⁶ W. COMPUTED: mass turned into energy each second
  L/c² = 4.26 × 10⁹ kg, about 4 million metric tons. HEDGE: neutrinos carry a little more that is not in L.

## 8. Texas power

- EIA, State Nuclear Profiles, Texas (2010 data, the latest profile): two plants, four reactors. Comanche Peak, Units 1
  and 2, Somervell County (near Glen Rose), operator Luminant; South Texas Project, Units 1 and 2, Matagorda County,
  "between Bay City and Palacios", both units Westinghouse four-loop pressurized water reactors. 2010 summer capacity
  4,966 MW. USE the names and places; DO NOT USE 2010 capacity as current.
- ERCOT Fact Sheet, December 2026: ERCOT serves about 90% of Texas load. **2025 energy use**: natural gas 41.1%, wind
  23.6%, solar 13.9%, coal 12.9%, nuclear 8.6%, other −0.1%. **2026 generating capacity** (Summer 2026, December 2025
  CDR): natural gas 37.5%, wind 22.4%, solar 19.7%, storage 8.6%, coal 7.6%, nuclear 2.9%, hydro 0.3%, other 0.1%.
  43,283 MW of utility-scale solar installed as of December 2026. USE, with "ERCOT region" and the year.
- Nuclear: 2.9% of capacity but 8.6% of energy, because the reactors run almost all the time; solar 19.7% of capacity,
  13.9% of energy, because the Sun sets. The ratio is COMPUTED (8.6 ÷ 2.9 ≈ 3.0; 13.9 ÷ 19.7 ≈ 0.71) and mixes a 2025
  energy year with a 2026 capacity snapshot: pages say so. HEDGE.

## 9. Claims checked and rejected

| Claim | Why rejected |
|---|---|
| "Half-life never changes, whatever happens to the atom." | False in principle (Be-7). Use the hedged wording in section 5. |
| "Tc-99m half-life 8.01 hours" (OpenStax Table 21.2) | ENSDF 6.0072 h; WNA "six hours". |
| "Fe-56 has the highest binding energy per nucleon, 8.820 MeV" | AME2020: Ni-62 8.7946 is highest; Fe-56 8.7904. |
| "Solar cells use nuclear reactions." | A solar cell is a semiconductor device; only the Sun is nuclear. |
| "Radiation therapy makes a patient radioactive." | Not for external beam (NCI); only implanted or swallowed sources give off radiation for a while. |
| "Elements above 83 have no stable isotopes, so bismuth is the heaviest stable element." | Bi-209 decays (2003); the heaviest element with a stable isotope is lead. |
| A US average annual dose figure | Not confirmed on an official page this session: not used. |

## 10. Values added while writing the lessons (checked 2026-12-15)

- IAEA LiveChart API, ground states (nds.iaea.org/relnsd/v1/data?fields=ground_states): Q values in keV. Co-60 Qβ− 2822.8058
  (11.1 case k-4: 2.823 MeV per decay, 2.72 × 10⁸ kJ per mole, COMPUTED with CODATA 2018); I-131 Qβ− 970.8477; C-14 Qβ−
  156.4765; U-238 Qα 4269.8581. USE.
- NASA, Sun facts (science.nasa.gov/sun/facts): "about 93 million miles (150 million kilometers) from Earth"; core "about 27
  million degrees Fahrenheit (15 million degrees Celsius)"; photosphere "a relatively cool 10,000 °F (5,500 °C)" (item
  u114-s5). USE. Age: this page says "a 4.5 billion-year-old yellow dwarf star"; the page cited in section 7 says it formed
  "about 4.6 billion years ago". The lessons print "4.6 billion years". HEDGE: both are NASA; a reviewer may prefer "about
  4.5 billion".
- IAU 2015 Resolution B3: nominal solar luminosity 3.828 × 10²⁶ W. Mass turned into energy each second, L ÷ c² = 4.26 × 10⁹
  kg, COMPUTED (11.4 Honors spread). USE.
- Fission of U-235 + n into Ba-141 + Kr-92 + 3n: mass lost 0.18602 u, 173.3 MeV, COMPUTED from AME2020 atomic masses
  (common.js MASS). D + T: 0.018883 u, 17.59 MeV; 3.37 × 10¹⁴ J per kg of fuel, COMPUTED. USE.
- "No power plant runs on fusion yet" (item u114-r12; 11.4 reading). TIME-SENSITIVE: true as of December 2026; recheck
  before publishing.

## 11. Added or changed in the two fidelity reviews (2026-12-15)

- Decay series direction. Each alpha decay removes 2 protons and 2 neutrons, so N/Z rises: OpenStax 21.3, the daughter of
  an alpha decay "has a larger n:p ratio than the parent nuclide". Alpha decays alone would leave the nucleus ABOVE the
  band (too many neutrons); beta decays turn neutrons into protons. The first draft said the reverse (11.2 spread 8 and
  mission c-3): FIXED.
- Live IAEA values (API, December 2026) that differ from the October 2023 file at printed precision: Th-234 24.157 d
  (pages: 24.2 days), Th-230 75,584 y (75,600 years), N-13 9.9584 min (9.96 minutes). `nuclides.js` still holds the 2023
  file; `common.js` (BUILDFIX) overrides C-14 (5,730 years, the ledger rule in section 2) and N-13 for display.
  Regenerate `nuclides.js` in Phase 2.
- Decay rates under pressure and bonding: Liu and Huh 2000, Be-7 "increases by about 1% at 400 kbar"; Ohtsuki et al.,
  PRL 98, 252501 (2007), Be-7 in C60 at 5 K about 1.5% faster than in Be metal (reviewer's reading, not re-fetched);
  Bosch et al., PRL 77, 5190 (1996), fully ionized Re-187 decays with a half-life of about 33 years instead of billions
  (recalled, not fetched). Pages now say "about 1% in the most sensitive cases measured" and "only an atom stripped of
  all its electrons, as can happen inside stars, decays very differently". HEDGE.
- ITER magazine (iter.org/mag/2): plasma temperatures "between 150 and 300 million °C". Pages: "150 million °C or more
  (ITER)" for D-T experiments; the Sun's core stays 15 million °C (NASA). USE.
- Fusion fuel: the Sun fuses hydrogen-1 (proton-proton chain; mission k-4 shows the He-3 + He-3 step); D-T is the fuel of
  experiments on Earth. The comparison table now says so. USE.
- Iron and nickel: the key of u114-r7 now says iron-56 sits NEAR the peak (Ni-62 is highest, section 9). Fe-56 + He-4
  releases energy, so "any change moves iron away from the peak" was false and is gone.
- U-235 absorbing a slow neutron "usually" splits (thermal capture without fission is about 1 in 7; reviewer, not
  re-fetched). HEDGE.
- Real reactors run with each fission leading to only slightly more than 1 new fission while power rises; mission c-1
  (2 per fission) is now labelled a thought experiment.
- Texas reactors are light-water (pressurized water) reactors, which need enriched uranium (WNA, Physics of Nuclear
  Energy). Plant type recalled, not fetched this session: confirm on the NRC plant pages in Phase 2.
- USGS: Earth is about 4.54 billion years old (item u111-s8, "close to Earth's age"; recalled, not fetched).
- Iodine-125 decays by electron capture and gives off low-energy gamma rays and X-rays (IAEA decay mode EC; photon
  energies recalled, not fetched). The 11.3 therapy spread no longer groups it with beta and alpha emitters.
