# Lesson 8.1 "Water as a solvent" (TEKS C.11(A)): fact-check of numbers

Checked 2026-12-15.

**Method note (read first).** Direct page fetching (WebFetch) was blocked in this session: cccbdb.nist.gov, webbook.nist.gov and en.wikipedia.org all failed with "host not allowed". The environment allows no extra hosts, so no other site would load either. As a result:
- Every "quote" below is the text the search engine pulled from the named page. I could not open the page myself.
- Two values were also computed locally from data packages installed from PyPI:
  - the IAPWS dielectric formulation (`iapws` 1.5.5), checked against the release's own test values;
  - a copy of Shannon's 1976 radius table (`mendeleev` 1.4.0).

Before publishing, a human should open the URLs marked (*) and confirm the table rows. To let a later session do this, add these hosts to the environment's allowed list: cccbdb.nist.gov, webbook.nist.gov, nvlpubs.nist.gov, iapws.org, pubs.acs.org, tshaonline.org, diverdi.colostate.edu.

---

## 1. Geometry of an isolated H2O molecule
- **Verdict:** CONFIRMED (95.8 pm, 104.5°).
- **Value:** gas phase, equilibrium (r_e) structure.
  - O–H = 0.958 Å = **95.8 pm**
  - H–O–H = 104.4776° ≈ **104.5°**
- **Source A: NIST CCCBDB** (Computational Chemistry Comparison and Benchmark DataBase), NIST, experimental geometry listing for H2O.
  - Search extract: the page lists the O–H bond length as "0.958 Å" (r_e) and the H–O–H angle as "104.4776°" (equilibrium). Both are cited to "1979Hoy/Bun" (Hoy & Bunker, 1979).
  - URL (*): https://cccbdb.nist.gov/expgeom2x.asp?casno=7732185 and https://cccbdb.nist.gov/exp2x.asp?casno=7732185
- **Source B (peer-reviewed): Császár, A. G.; Czakó, G.; Furtenbacher, T.; Tennyson, J.; Szalay, V.; Shirin, S. V.; Zobov, N. F.; Polyansky, O. L.** "On equilibrium structures of the water molecule." *J. Chem. Phys.* 2005, 122, 214305, doi:10.1063/1.1924506.
  - Quote: "The underlying mass-dependent equilibrium structure of H2 16O is r_e^ad(OH) = 0.957 854 Å and θ_e^ad(HOH) = 104.500°."
  - The abstract also gives the Born–Oppenheimer values: about 0.95782 Å and 104.48°.
  - URL: https://www.ucl.ac.uk/mathematical-physical-sciences/sites/mathematical_physical_sciences/files/355.pdf
- **Older value, still widely cited:** 0.9572 Å and 104.52°.
  - Quote: "the bond angle (H–O–H) of 104.52 ± 0.05° and the bond (O–H) length of 0.9572 ± 0.0003 Å" (EOLSS sample chapter; London South Bank University (LSBU) water site).
  - Use 95.8 pm / 104.5° (CCCBDB). Both sets round to the same numbers for students.

## 2. Gas-phase dipole moment of H2O
- **Verdict:** CONFIRMED with a clarification. 1.8546 D and 1.857 D are both real values, but they are different quantities. **Suggested text for students: 1.85 D.**
- **1.8546 D**: Clough, S. A.; Beers, Y.; Klein, G. P.; Rothman, L. S. "Dipole moment of water from Stark measurements of H2O, HDO, and D2O." *J. Chem. Phys.* 1973, 59, 2254–2259, doi:10.1063/1.1680328.
  - Abstract extract: "|μ_b(HOH)| = 1.8546 ± 0.0006 D". This is the effective moment of the ground vibrational state.
  - The same paper gives an equilibrium moment of "1.8473 ± 0.0010 D".
  - CRC's 1.8546 D comes from this paper.
  - URL: https://pubs.aip.org/aip/jcp/article-abstract/59/5/2254/698793/
- **1.857 D**: NIST CCCBDB lists 1.857 D for H2O (microwave measurement), cited to "1991Sho/Ebe".
  - That is Shostak, S. L.; Ebenstein, W. L.; Muenter, J. S. "The dipole moment of water. I. Dipole moments and hyperfine properties of H2O and HDO in the ground and excited vibrational states." *J. Chem. Phys.* 1991, pp. 5875–5882 (volume not verified; 94 expected).
  - Their fit: "μ(v1v2v3) = 1.857 04 + 0.005 08(v1+½) − 0.031 66(v2+½) + 0.022 46(v3+½)". 1.857 is the constant term of that fit. Their ground-state value works out to ≈1.855 D, and CCCBDB lists 1.855 D for the (000) state.
  - URLs: https://cccbdb.nist.gov/exp2x.asp?casno=7732185 (*); https://www.osti.gov/biblio/5595232
- **Note:** All values fall between 1.847 and 1.857 D. "1.85 D (gas)" is safe. Do not imply that 1.857 is the measured ground-state value.

## 3. Relative permittivity (dielectric constant) of liquid water at 25 °C
- **Verdict:** CONFIRMED.
  - 78.41: IAPWS formulation at 25 °C and 0.101325 MPa (value 78.408).
  - 78.30: older measurement by Malmberg & Maryott (1956).
  - **Suggested text for students: "about 78" or 78.4.**
- **IAPWS R8-97** (Release on the Static Dielectric Constant of Ordinary Water Substance, 238 K–873 K, up to 1000 MPa).
  - Formulation paper: Fernández, D. P. et al. "A formulation for the static permittivity of water and steam at temperatures from 238 K to 873 K at pressures up to 1200 MPa, including derivatives and Debye–Hückel coefficients." *J. Phys. Chem. Ref. Data* 1997, 26(4), 1125–1166.
  - **Computed here** with the `iapws` 1.5.5 implementation:
    - The code reproduces the release's check values: ε(999.242866 kg/m³, 298.15 K) = 78.5907250 and ε(26.0569558 kg/m³, 873.15 K) = 1.12620970.
    - At 25.00 °C and 0.101325 MPa: ρ = 997.048 kg/m³, **ε = 78.408**.
    - At 20 °C: ε = 80.22.
  - Release page (*): https://www.iapws.org/relguide/Dielec.html
- **Malmberg, C. G.; Maryott, A. A.** "Dielectric constant of water from 0° to 100 °C." *J. Res. Natl. Bur. Stand.* 1956, 56(1), 1–8 (RP2641), doi:10.6028/jres.056.001.
  - Quote (archive.org full text): "dielectric constant was found to have the value 78.30" at 25 °C, "about 0.3 percent lower than that usually accepted".
  - Accuracy: "better than 0.1 percent", at 5-degree intervals from 0 to 100 °C.
  - URL: https://nvlpubs.nist.gov/nistpubs/jres/56/jresv56n1p1_a1b.pdf (*); text copy: https://archive.org/stream/jresv56n1p1/jresv56n1p1_A1b_djvu.txt
- Not confirmed: the exact figure printed in CRC's permittivity table (thought to be 78.36). The search did not show the table body.

## 4. Average number of hydrogen bonds per molecule
- **Verdict:** CORRECTED for the liquid; CONFIRMED for ice.
  - **The Kumar–Schmidt–Skinner abstract does not say "3.5 by the Luzar–Chandler definition".** It gives **3.2 to 3.4** for the SPC/E water model.
  - Ice: **4**.
- **Kumar, R.; Schmidt, J. R.; Skinner, J. L.** "Hydrogen bonding definitions and dynamics in liquid water." *J. Chem. Phys.* 2007, 126, 204107. PMID 17552754.
  - Abstract quote: "Every hydrogen-bond definition is somewhat arbitrary, but those using one distance and one angle for a water dimer are unnecessarily so."
  - Abstract quote: "The electronic structure-based definition ... is reasonably compatible with one of the distance-angle geometric definitions. Together these two definitions yield an estimate of 3.2 to 3.4 hydrogen bonds per molecule in liquid SPC/E water."
  - Conditions: computer simulation (SPC/E model), ambient temperature.
  - URLs: https://pubmed.ncbi.nlm.nih.gov/17552754/ ; https://pubs.aip.org/aip/jcp/article-abstract/126/20/204107/295677/
- **How the number depends on the definition:**
  - Prada-Gracia, D.; Shevchuk, R.; Rao, F. "The quest for self-consistency in hydrogen bond definitions." *J. Chem. Phys.* 2013, 139, 084501 (arXiv:1305.3060). They compare six definitions and report "a generally weak agreement among definitions"; the cutoffs depend on temperature and water model.
  - A reanalysis of the Skinner-group definition gives 3.37 at 300 K (search extract).
  - With the Luzar–Chandler criterion (O···O < 3.5 Å, angle < 30°), ab initio MD gives 3.60 to 3.85 depending on the functional. Source: arXiv:1801.08893, SCAN functional study: "3.85, 3.77, and 3.60 for PBE, PBE+vdW, and SCAN".
  - **Suggested wording for students:** "about 3.4 on average in liquid water near room temperature; the exact figure (about 3.2–3.6) depends on how a hydrogen bond is defined."
- **Ice Ih = 4**
  - Moberg, D. R. et al., "Molecular origin of the vibrational structure of ice Ih" (OSTI 1373299): oxygen atoms on a hexagonal lattice, "each linked to four neighbours at the corners of a regular tetrahedron".
  - arXiv:1307.4611: "each molecule is bound to four others in a roughly tetrahedral arrangement".
  - Bernal–Fowler (1933) ice rules: each molecule donates two H-bonds and accepts two.
  - URLs: https://www.osti.gov/servlets/purl/1373299 ; https://arxiv.org/pdf/1307.4611

## 5. Hydration of Na+ and Cl− (first shell)
- **Verdict:**
  - Na–O: CONFIRMED (about 243 pm, 6 waters).
  - Cl–O: the lead value of 316 pm is UNCONFIRMED as a single value, but it lies inside the measured range of about 310–325 pm.
  - Cl–H: about 220–230 pm, CONFIRMED.
  - Hydration number of Cl−: about 6, CONFIRMED.
- **Na+**
  - **Mähler, J.; Persson, I.** "A study of the hydration of the alkali metal ions in aqueous solution." *Inorg. Chem.* 2012, 51, 425–438, doi:10.1021/ic2018693.
    - Abstract: mean M–O distances for hydrated Na+, K+, Rb+ and Cs+ are "2.43, 2.81, 2.98, and 3.07 Å", corresponding to "six-, seven-, eight- and eight-coordination".
    - Table: Na(OH2)6+, Na–O 2.43(2) Å, from large-angle X-ray scattering (LAXS).
    - So **Na–O = 243 pm, 6 H2O**.
    - URL: https://pubs.acs.org/doi/10.1021/ic2018693 (*); https://pubmed.ncbi.nlm.nih.gov/22168370/
  - Persson's later review (*Liquids* 2022, MDPI) gives a range of 2.34–2.50 Å, mean ≈ 2.42 Å, for six-coordinate hydrated Na+.
  - **Ohtaki & Radnai**, "Structure and dynamics of hydrated ions," *Chem. Rev.* 1993, 93, 1157–1204, doi:10.1021/cr00019a014. A citing paper attributes to this review a mean Na–O distance of "2.40 to 2.50 Å". Not read directly (paywalled).
- **Cl−**
  - **Powell, D. H.; Enderby, J. E.; Neilson, G. W. et al.**, "The hydration structure around chloride ions in aqueous solution," *Faraday Discussions*, 1988 (volume and pages not verified). Neutron diffraction, first-order difference method, heavy-water electrolyte solutions. A related paper is "The structure of Cl− in aqueous solution: an experimental determination of gClH(r) and gClO(r)" (Powell, Neilson et al.; journal and year not verified).
    - Abstract quote: "the Cl—D nearest neighbour distance, rClD, in the range 2.2 < rClD/Å < 2.3", a nearly linear Cl···D–O arrangement, and "hydration number of ≲6".
    - URL: https://pubs.rsc.org/dc/article/166621 ; https://researchportal.bath.ac.uk/en/publications/the-hydration-structure-around-chloride-ions-in-aqueous-solution/
  - **Cl–O values reported:**
    - 3.10 ± 0.05 Å from neutron diffraction: "Neutron Diffraction Study of Aqueous Ionic Solutions. II. Aqueous Solutions of Sodium Chloride and Potassium Chloride," *Bull. Chem. Soc. Jpn.* 53(7), 1789 (1980; authors not verified). Quote: "average ion-oxygen distances are 2.50±0.10 Å for Na+ ... and 3.10±0.05 Å for Cl−".
    - 3.15 ± 0.10 Å with about 7 H2O, from X-ray absorption. "Solvation structure of the halides from x-ray absorption spectroscopy" (PMC4967075, https://pmc.ncbi.nlm.nih.gov/articles/PMC4967075; expected to be Antalek et al., *J. Chem. Phys.* 2016, but the bibliographic details were not verified). Quote: "chloride solvation included 7 water molecules at 3.15 ± 0.10 Å".
    - About 3.24–3.26 Å with 6 H2O. Persson, I. *Dalton Trans.* 2024, 53, 15517, table entry 3.25 Å, CN 6. The *Bull. Chem. Soc. Jpn.* 2019, 92, 754 study explains why X-ray Cl–O distances come out slightly longer than neutron ones.
  - **Suggested text for students:** Cl–O ≈ 315–325 pm ("about 320 pm"), about 6 waters, each pointing one H at the ion (Cl···H ≈ 220–230 pm).
    - 316 pm is defensible as "about 316 pm" (it sits within ±5 pm of the XAS value of 315 pm), but I found no source that gives exactly 3.16 Å.

## 6. Shannon (1976) effective ionic radii, coordination number (CN) 6
- **Verdict:** CONFIRMED from a machine-readable copy of Shannon's table, with partial web corroboration.
- **Primary source:** Shannon, R. D. "Revised effective ionic radii and systematic studies of interatomic distances in halides and chalcogenides." *Acta Cryst.* 1976, A32, 751–767, doi:10.1107/S0567739476001551.
- **Copy used:** `mendeleev` 1.4.0 (PyPI). Its IonicRadius docstring reads: "Effective ionic radii and crystal radii in pm retrieved from [1] Shannon, R. D. (1976)". I used the "ionic_radius" column, which is the scale where O2− = 140 pm. Shannon's "crystal radius" column differs by 14 pm.

| Ion | CN | Effective ionic radius (pm) | Note from the table copy |
|---|---|---|---|
| Li+ | VI | 76 | |
| Na+ | VI | 102 | |
| K+ | VI | 138 | |
| Mg2+ | VI | 72 | |
| Ca2+ | VI | 100 | |
| Ba2+ | VI | 135 | |
| Ag+ | VI | 115 | flagged "calculated" |
| Pb2+ | VI | 119 | |
| Cu2+ | VI | 73 | Jahn–Teller distorted; CN IV-square-planar is 57 pm |
| F− | VI | 133 | |
| Cl− | VI | 181 | origin "Pauling's (1960) crystal radius" |
| Br− | VI | 196 | origin "Pauling's (1960) crystal radius" |
| I− | VI | 220 | origin "Ahrens (1952) ionic radius" |
| O2− | VI | 140 | |

- **Web corroboration:**
  - Pb2+ CN6 = 1.19 Å (D. Van Horn's Shannon table, UMKC: https://v.web.umkc.edu/vanhornj/shannonradii.htm).
  - Br− 196 pm and I− 220 pm (KnowledgeDoor, Shannon–Prewitt radii).
  - The Imperial College database (http://abulafia.mt.ic.ac.uk/shannon/) cites Acta Cryst. A32, 751–767.
  - The search did not show the Na+, K+, F−, Cl− and Ag+ rows on a web page. Those five rest on the package copy alone.

## 7. Mixing 50.0 mL ethanol + 50.0 mL water at 20 °C
- **Verdict:** CONFIRMED to within about ±0.05 mL. **V ≈ 96.5 mL** (the lead's 96.46 mL is within the uncertainty).
- **Pure-liquid densities (20 °C):**
  - Water: 0.99821 g/mL from IAPWS-95, computed here: ρ(20 °C, 0.101325 MPa) = 998.207 kg/m³. Rounds to 0.9982.
  - Ethanol: 0.7893 g/mL. Fisher Scientific property table: "density value of 0.7893 g/mL at 20ºC". Lange's/Wikipedia gives 0.78945 g/cm³.
- **Masses:**
  - Ethanol 50.0 × 0.7893 = 39.465 g; water 50.0 × 0.9982 = 49.910 g; total 89.375 g.
  - Mass fraction ethanol = **0.44157** (44.16 %).
- **Mixture density rows at 20 °C** (g/cm³, numerically equal to specific gravity 20 °C/4 °C):

| Mass % ethanol | Density at 20 °C | Source |
|---|---|---|
| 30.0 | 0.95382 | Wikipedia "Ethanol (data page)" (column marked "citation needed") |
| 40.0 | 0.93518 | Wikipedia "Ethanol (data page)" |
| 50.0 | 0.91384 | NBS Circular 19 (3rd ed.), Table 3, "Density at 20 °C of mixtures (by weight) of ethyl alcohol and water". Search extract: "the 50 per cent row at 0.91384"; the 4th edition notes the values are "numerically the same as specific gravity at 20° C in terms of water at 4° C" |

  - Circular 19 URLs (*): https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular19e3.pdf ; https://www.govinfo.gov/content/pkg/GOVPUB-C13-c0a7aa8693db3856c99474050cba7a07/pdf/GOVPUB-C13-c0a7aa8693db3856c99474050cba7a07.pdf
  - Wikipedia data page URL: https://en.wikipedia.org/wiki/Ethanol_(data_page)
  - Cross-checks (secondary): Engineering ToolBox gives 935 kg/m³ at 40 wt % and 914 kg/m³ at 50 wt %. ProcessConvert (CRC-based) gives 935.3, 924.7 and 913.6 kg/m³ at 40, 45 and 50 wt %.
- **Interpolation at 44.16 %:**
  - Linear between 40 and 50 %: ρ = 0.93518 + 0.4157 × (0.91384 − 0.93518) = **0.92631 g/mL**, so V = 89.375 / 0.92631 = **96.49 mL**.
  - Quadratic through 30/40/50 %: ρ = 0.92664 g/mL, so V = **96.45 mL**.
  - The two bracket the lead's 96.46 mL.
  - **Volume "lost" ≈ 3.5 mL (3.5 %).**
- **Not confirmed:** the exact CRC "Concentrative properties" rows at 44 or 45 % and the OIML R22 rows. The search did not show them, and the OIML document could not be fetched. Before quoting 96.46 to two decimals, read the 44.0 % and 44.2 % rows in NBS Circular 19, Table 3. For students, "about 96.5 mL" is safe.

## 8. Solubility of NaCl and sucrose (g per 100 g water)
- **NaCl verdict:** CONFIRMED.
  - Source: CRC Handbook of Chemistry and Physics, 91st ed. (W. M. Haynes, ed., CRC Press/Taylor & Francis, 2010), "Aqueous Solubility of Inorganic Compounds at Various Temperatures". Values are mass percent of solute, 100·w2.
  - Extract of the NaCl row (0, 10, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100 °C): "26.28 | 26.32 | 26.41 | 26.45 | 26.52 | 26.67 | 26.84 | 27.03 | 27.25 | 27.50 | 27.78 | 28.05".
  - The column headings (0–100 °C in 10 °C steps plus 25 °C) were confirmed by a separate search extract of the same PDF.
  - URL (*): https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/solubility%20of%20inorganic%20compounds.pdf
  - Converted to g per 100 g water (100w/(100−w)):

| Temperature | Mass % | g per 100 g water |
|---|---|---|
| 0 °C | 26.28 | 35.65 |
| **20 °C** | 26.41 | **35.89 (≈ 35.9)** |
| **25 °C** | 26.45 | **35.96 (≈ 36.0)** |
| 100 °C | 28.05 | 38.99 |

  - Independent check at 25 °C: Hefter, G. "Some highs and lows (and in-betweens) of solubility measurements of solid electrolytes." *Pure Appl. Chem.* 2013, 85, 2077–2087 (IUPAC). Extract: "the unweighted average of these values is 26.450 g NaCl/100 [g] sln., with ... 1 σ = 0.073". That is 35.96 g/100 g water. URL: https://iupac.org/publications/pac/85/11/2077/pdf/index.html
- **Sucrose verdict:** 0, 20 and 100 °C CONFIRMED as the classic table values (secondary reproductions). 25 °C is approximate.
  - Classic table (often traced to Herzfeld; not confirmed):

| Temperature | Mass % | g per 100 g water |
|---|---|---|
| 0 °C | 64.18 | **179.2** |
| 20 °C | 67.09 | **203.9** |
| 100 °C | 82.97 | **487.2** |

  - Extracts:
    - "At 0°C, 64.18 grams of sucrose are dissolved in 35.82 grams of water". Source: B. Lowe, *Experimental Cookery*, reproduced at https://chestofbooks.com/food/science/Experimental-Cookery/The-Solubility-Of-The-Sugars.html. The same table gives 487.2 at 100 °C.
    - "The solubility of sucrose is 2039 g per 1000 g of water at 20 °C" (ResearchGate figure from a peer-reviewed paper: https://www.researchgate.net/figure/Solubility-of-sugar-sucrose-in-grams-of-sucrose-per-100-g-of-water_tbl1_335671474).
  - 25 °C:
    - Jackson & Silsbee (NBS), as reproduced in the Corn Refiners Association *Critical Data Tables*: saturated solution at 25 °C is "68.0 sucrose, 32.0 water" by weight, which is **≈ 212 g/100 g water**. URL: https://corn.org/wp-content/uploads/2018/10/CRITICAL-DATA-TABLEScompress-FinalFinal.pdf
    - A commonly quoted figure is 211.4 g/100 g (low-quality source only).
    - ICUMSA (International Commission for Uniform Methods of Sugar Analysis) values were not retrieved.
    - **Suggested text for students: "about 210 g per 100 g water at 25 °C"; 204 g at 20 °C.**

## 9. Grand Saline, Texas: salt dome and mine
- **Verdict:**
  - Opening date: 1929 is CORRECT as the year the shaft was started. Production began in January 1931.
  - Still operating in 2026: CONFIRMED (news, June 2026).
  - Mine depth: about 700 ft (TSHA); some local accounts say 750 ft.
  - Top of the salt: about 213 ft below ground.
- **Handbook of Texas Online (TSHA), "Salt Industry"**
  - Quotes: the company "absorbed most of the small companies in Grand Saline by 1920 and in 1929 expanded activities by opening a mine to produce rock salt"; "In 1931 the mine began operations at 700 feet below the surface."
  - Also: "in 1834 the Cherokee Indians made the first salt at the site of Grand Saline ... by evaporating water from salt marshes."
  - URL (*): https://www.tshaonline.org/handbook/entries/salt-industry
- **Handbook of Texas Online (TSHA), "Grand Saline, TX"**
  - Quote: "[the company] acquired all the local salt companies in 1920, sank the Kleer Salt Mine into the area's salt dome by 1931."
  - URL (*): https://www.tshaonline.org/handbook/entries/grand-saline-tx
  - Publication and revision dates of both TSHA entries were not retrieved.
- **Bureau of Economic Geology (UT Austin), 1981**
  - Finley, *The Feasibility of Locating a Texas Salt Test Facility*, contract report CR1981-Finley-3.
  - Quotes: "first shaft started May 1, 1929"; "salt is presently being produced at the Kleer Mine, an underground mine".
  - URL: https://www.beg.utexas.edu/files/publications/contract-reports/CR1981-Finley-3.pdf
- **Local history (Van Zandt County, txgenweb)**
  - "in 1929 [the company] decided to open a mine in the salt dome"; mine in operation "January 28, 1931"; shaft "sunk into the salt deposit 750 feet", passing "a subterranean river".
  - URL: https://www.txgenwebcounties.org/vanzandt/tradition.htm
- **Top of the salt**
  - National Research Council, *The Disposal of Radioactive Waste on Land* (1957), NCBI Bookshelf NBK208696: "a shaft to a depth of 700', which enters the salt at 213'".
  - USGS MRDS record 10061159 (Grand Saline Mine): depth-to-top 64.92 m (= 213 ft); depth-to-bottom 6,096 m (= 20,000 ft); method "ROOM AND PILLAR MINING OF SALT (KLEER MINE)".
  - URL: https://mrdata.usgs.gov/mrds/show-mrds.php?dep_id=10061159
- **Current status**
  - Van Zandt News, June 4, 2026, "Morton Salt giving away guided salt mine tour": "[the company] in Grand Saline is offering a once-in-a-lifetime tour of the ... salt mine", in a raffle with the Grand Saline Chamber of Commerce. URL: https://www.vanzandtnews.com/news/morton-salt-giving-away-guided-salt-mine-tour
  - MSHA mine record "Grand Saline Operations", Mine ID 4101776: underground salt mine; the controller listed is K+S Aktiengesellschaft, which may be out of date. URL: https://www.msha.gov/data-reports/statistics/mines/tx/grand-saline-operations
  - Athens Review, August 2025, "Salt secrets of East Texas": salt "taken directly from the mine measures 98.5% pure and, after processing, reaches 99.9% purity". URL: https://www.athensreview.com/news/salt-secrets-of-east-texas/article_f9bdc36e-0a29-4805-8f4c-54b022efb037.html
  - The operating company is Morton Salt. The MSHA controller entry names K+S, Morton's former parent.
- **Facts usable for students:**
  - The salt dome reaches the surface zone at about 213 ft, yet extends down roughly 20,000 ft (about 6 km, nearly 4 miles), according to USGS MRDS.
  - Mining is room-and-pillar, about 700 ft down.
  - Mined rock salt is about 98.5 % NaCl.
  - Public mine tours ended in the 1960s (Dallas Morning News, June 12, 2015).
  - The town's Salt Palace museum is built of salt blocks.
  - The town is the "Salt Capital of Texas" (TSHA entry title).

## 10. Enthalpy of solution (infinite dilution, 25 °C)
- **NaCl verdict:** CONFIRMED. **+3.88 kJ/mol** (slightly endothermic).
  - CRC Handbook of Chemistry and Physics, 91st ed., "Enthalpy of Solution of Electrolytes".
    - Definition: "the enthalpy change when 1 mol of solute in its standard state is dissolved in an infinite amount of water".
    - Row: NaCl 3.88 kJ/mol at 25 °C.
    - URL (*): https://www.purdue.edu/science/archive/docs/science-express/labs/Enthalpy%20of%20Solution_Reference.pdf
  - Clarke, E. C. W.; Glew, D. N., evaluation of the thermodynamic functions of aqueous sodium chloride, *J. Phys. Chem. Ref. Data* 1985, 14, 489 (full title not verified).
    - Standard enthalpy of dissolution at 25 °C = 3858.4 ± 1.4 J/mol (**+3.86 kJ/mol**).
    - URL: https://srd.nist.gov/jpcrdreprint/1.555730.pdf
  - **Suggested text for students: "+3.9 kJ/mol".**
- **Sucrose verdict:** CORRECTED. The lead's +5.4 kJ/mol was not found. Best value: **+5.8 kJ/mol** (crystalline sucrose, 25 °C, dilute).
  - Goldberg, R. N.; Tewari, Y. B.; Ahluwalia, J. C. "Thermodynamics of the hydrolysis of sucrose." *J. Biol. Chem.* 1989, 264(17) (June 15, 1989).
    - Quote: "The enthalpy of solution of sucrose (5.76 kJ mol−1) determined by Jasra and Ahluwalia ... is in good agreement with the earlier measurement (6.1 kJ mol−1) of Higbie and Stegeman."
    - URL: https://www.jbc.org/article/S0021-9258(18)81744-6/pdf ; NIST record: https://www.nist.gov/publications/thermodynamics-hydrolysis-sucrose
  - Supporting: "Use of solution calorimetry to determine the extent of crystallinity of drugs and excipients," *Int. J. Pharm.* (1997; ScienceDirect PII S0378517397048953; authors not verified). Crystalline sucrose "1474.08±37.78 cal/mol" (= +6.17 kJ/mol); amorphous sucrose about −14.9 kJ/mol. Amorphous sucrose dissolves exothermically, so specify the crystalline form.
  - **Suggested text for students: "about +6 kJ/mol" or "+5.8 kJ/mol"; both NaCl and sugar dissolve with a slight cooling effect.**
