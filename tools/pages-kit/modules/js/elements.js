/* ===== Unit 3 shared element data and models. Every Unit 3 lesson loads this file (meta.json "uses": ["common"]).
   One data set per property, never mixed:
     mass  CIAAW abridged standard atomic weights (u); H shown as 1.008 to match Unit 2; null = no standard atomic weight
     ie    NIST ASD first ionization energies, eV x 96.485 rounded once to whole kJ/mol; Z 1 to 88
     r     Cordero et al. (2008) covalent radii (pm), 31 selected main-group elements; noble gases omitted; C is the sp3 value
     en    Pauling scale (no unit); noble gases omitted in this teaching set; Fr has no value in the Pauling column
     PHYS  PubChem periodic-table CSV; temperatures K - 273.15, rounded once to 0.1 degC with halves away from zero
           PubChem's predicted values for elements never collected in bulk are removed: At melting point and density,
           Fr melting point, Fm to Lr melting points. They are estimates, not measurements.
   A missing value stays missing: graphs leave a gap and tables say so. Nothing is ever drawn as zero.
   Models here: U2.ptExplorer (clickable table), U2.trendPlot (property against atomic number), U2.groupPlot (one family, with a
   hidden member to predict). Mount with U2.<name>(el, opts); options may also come from the element's data- attributes. ===== */
(function(){
const U2=window.U2=window.U2||{};
const {el,btn,css,F,FK,shell,fit,loop,seg,ro,grp,sayBox,TAU,ptr}=U2;
const DATA=[{"z": 1, "s": "H", "mass": "1.008", "ie": 1312, "r": 31, "en": "2.20", "name": "Hydrogen"}, {"z": 2, "s": "He", "mass": "4.0026", "ie": 2372, "r": null, "en": null, "name": "Helium"}, {"z": 3, "s": "Li", "mass": "6.94", "ie": 520, "r": 128, "en": "0.98", "name": "Lithium"}, {"z": 4, "s": "Be", "mass": "9.0122", "ie": 900, "r": 96, "en": "1.57", "name": "Beryllium"}, {"z": 5, "s": "B", "mass": "10.81", "ie": 801, "r": 84, "en": "2.04", "name": "Boron"}, {"z": 6, "s": "C", "mass": "12.011", "ie": 1086, "r": 76, "en": "2.55", "name": "Carbon"}, {"z": 7, "s": "N", "mass": "14.007", "ie": 1402, "r": 71, "en": "3.04", "name": "Nitrogen"}, {"z": 8, "s": "O", "mass": "15.999", "ie": 1314, "r": 66, "en": "3.44", "name": "Oxygen"}, {"z": 9, "s": "F", "mass": "18.998", "ie": 1681, "r": 57, "en": "3.98", "name": "Fluorine"}, {"z": 10, "s": "Ne", "mass": "20.180", "ie": 2081, "r": null, "en": null, "name": "Neon"}, {"z": 11, "s": "Na", "mass": "22.990", "ie": 496, "r": 166, "en": "0.93", "name": "Sodium"}, {"z": 12, "s": "Mg", "mass": "24.305", "ie": 738, "r": 141, "en": "1.31", "name": "Magnesium"}, {"z": 13, "s": "Al", "mass": "26.982", "ie": 578, "r": 121, "en": "1.61", "name": "Aluminum"}, {"z": 14, "s": "Si", "mass": "28.085", "ie": 787, "r": 111, "en": "1.90", "name": "Silicon"}, {"z": 15, "s": "P", "mass": "30.974", "ie": 1012, "r": 107, "en": "2.19", "name": "Phosphorus"}, {"z": 16, "s": "S", "mass": "32.06", "ie": 1000, "r": 105, "en": "2.58", "name": "Sulfur"}, {"z": 17, "s": "Cl", "mass": "35.45", "ie": 1251, "r": 102, "en": "3.16", "name": "Chlorine"}, {"z": 18, "s": "Ar", "mass": "39.95", "ie": 1521, "r": null, "en": null, "name": "Argon"}, {"z": 19, "s": "K", "mass": "39.098", "ie": 419, "r": 203, "en": "0.82", "name": "Potassium"}, {"z": 20, "s": "Ca", "mass": "40.078", "ie": 590, "r": 176, "en": "1.00", "name": "Calcium"}, {"z": 21, "s": "Sc", "mass": "44.956", "ie": 633, "r": null, "en": "1.36", "name": "Scandium"}, {"z": 22, "s": "Ti", "mass": "47.867", "ie": 659, "r": null, "en": "1.54", "name": "Titanium"}, {"z": 23, "s": "V", "mass": "50.942", "ie": 651, "r": null, "en": "1.63", "name": "Vanadium"}, {"z": 24, "s": "Cr", "mass": "51.996", "ie": 653, "r": null, "en": "1.66", "name": "Chromium"}, {"z": 25, "s": "Mn", "mass": "54.938", "ie": 717, "r": null, "en": "1.55", "name": "Manganese"}, {"z": 26, "s": "Fe", "mass": "55.845", "ie": 762, "r": null, "en": "1.83", "name": "Iron"}, {"z": 27, "s": "Co", "mass": "58.933", "ie": 760, "r": null, "en": "1.88", "name": "Cobalt"}, {"z": 28, "s": "Ni", "mass": "58.693", "ie": 737, "r": null, "en": "1.91", "name": "Nickel"}, {"z": 29, "s": "Cu", "mass": "63.546", "ie": 745, "r": null, "en": "1.90", "name": "Copper"}, {"z": 30, "s": "Zn", "mass": "65.38", "ie": 906, "r": null, "en": "1.65", "name": "Zinc"}, {"z": 31, "s": "Ga", "mass": "69.723", "ie": 579, "r": 122, "en": "1.81", "name": "Gallium"}, {"z": 32, "s": "Ge", "mass": "72.630", "ie": 762, "r": 120, "en": "2.01", "name": "Germanium"}, {"z": 33, "s": "As", "mass": "74.922", "ie": 944, "r": 119, "en": "2.18", "name": "Arsenic"}, {"z": 34, "s": "Se", "mass": "78.971", "ie": 941, "r": 120, "en": "2.55", "name": "Selenium"}, {"z": 35, "s": "Br", "mass": "79.904", "ie": 1140, "r": 120, "en": "2.96", "name": "Bromine"}, {"z": 36, "s": "Kr", "mass": "83.798", "ie": 1351, "r": null, "en": null, "name": "Krypton"}, {"z": 37, "s": "Rb", "mass": "85.468", "ie": 403, "r": 220, "en": "0.82", "name": "Rubidium"}, {"z": 38, "s": "Sr", "mass": "87.62", "ie": 549, "r": 195, "en": "0.95", "name": "Strontium"}, {"z": 39, "s": "Y", "mass": "88.906", "ie": 600, "r": null, "en": "1.22", "name": "Yttrium"}, {"z": 40, "s": "Zr", "mass": "91.222", "ie": 640, "r": null, "en": "1.33", "name": "Zirconium"}, {"z": 41, "s": "Nb", "mass": "92.906", "ie": 652, "r": null, "en": "1.6", "name": "Niobium"}, {"z": 42, "s": "Mo", "mass": "95.95", "ie": 684, "r": null, "en": "2.16", "name": "Molybdenum"}, {"z": 43, "s": "Tc", "mass": null, "ie": 687, "r": null, "en": "1.9", "name": "Technetium"}, {"z": 44, "s": "Ru", "mass": "101.07", "ie": 710, "r": null, "en": "2.2", "name": "Ruthenium"}, {"z": 45, "s": "Rh", "mass": "102.91", "ie": 720, "r": null, "en": "2.28", "name": "Rhodium"}, {"z": 46, "s": "Pd", "mass": "106.42", "ie": 804, "r": null, "en": "2.20", "name": "Palladium"}, {"z": 47, "s": "Ag", "mass": "107.87", "ie": 731, "r": null, "en": "1.93", "name": "Silver"}, {"z": 48, "s": "Cd", "mass": "112.41", "ie": 868, "r": null, "en": "1.69", "name": "Cadmium"}, {"z": 49, "s": "In", "mass": "114.82", "ie": 558, "r": 142, "en": "1.78", "name": "Indium"}, {"z": 50, "s": "Sn", "mass": "118.71", "ie": 709, "r": 139, "en": "1.96", "name": "Tin"}, {"z": 51, "s": "Sb", "mass": "121.76", "ie": 831, "r": 139, "en": "2.05", "name": "Antimony"}, {"z": 52, "s": "Te", "mass": "127.60", "ie": 869, "r": 138, "en": "2.1", "name": "Tellurium"}, {"z": 53, "s": "I", "mass": "126.90", "ie": 1008, "r": 139, "en": "2.66", "name": "Iodine"}, {"z": 54, "s": "Xe", "mass": "131.29", "ie": 1170, "r": null, "en": null, "name": "Xenon"}, {"z": 55, "s": "Cs", "mass": "132.91", "ie": 376, "r": 244, "en": "0.79", "name": "Cesium"}, {"z": 56, "s": "Ba", "mass": "137.33", "ie": 503, "r": 215, "en": "0.89", "name": "Barium"}, {"z": 57, "s": "La", "mass": "138.91", "ie": 538, "r": null, "en": "1.10", "name": "Lanthanum"}, {"z": 58, "s": "Ce", "mass": "140.12", "ie": 534, "r": null, "en": "1.12", "name": "Cerium"}, {"z": 59, "s": "Pr", "mass": "140.91", "ie": 528, "r": null, "en": "1.13", "name": "Praseodymium"}, {"z": 60, "s": "Nd", "mass": "144.24", "ie": 533, "r": null, "en": "1.14", "name": "Neodymium"}, {"z": 61, "s": "Pm", "mass": null, "ie": 539, "r": null, "en": "1.10", "name": "Promethium"}, {"z": 62, "s": "Sm", "mass": "150.36", "ie": 545, "r": null, "en": "1.17", "name": "Samarium"}, {"z": 63, "s": "Eu", "mass": "151.96", "ie": 547, "r": null, "en": "1.1", "name": "Europium"}, {"z": 64, "s": "Gd", "mass": "157.25", "ie": 593, "r": null, "en": "1.20", "name": "Gadolinium"}, {"z": 65, "s": "Tb", "mass": "158.93", "ie": 566, "r": null, "en": "1.1", "name": "Terbium"}, {"z": 66, "s": "Dy", "mass": "162.50", "ie": 573, "r": null, "en": "1.22", "name": "Dysprosium"}, {"z": 67, "s": "Ho", "mass": "164.93", "ie": 581, "r": null, "en": "1.23", "name": "Holmium"}, {"z": 68, "s": "Er", "mass": "167.26", "ie": 589, "r": null, "en": "1.24", "name": "Erbium"}, {"z": 69, "s": "Tm", "mass": "168.93", "ie": 597, "r": null, "en": "1.25", "name": "Thulium"}, {"z": 70, "s": "Yb", "mass": "173.05", "ie": 603, "r": null, "en": "1.1", "name": "Ytterbium"}, {"z": 71, "s": "Lu", "mass": "174.97", "ie": 524, "r": null, "en": "1.27", "name": "Lutetium"}, {"z": 72, "s": "Hf", "mass": "178.49", "ie": 659, "r": null, "en": "1.3", "name": "Hafnium"}, {"z": 73, "s": "Ta", "mass": "180.95", "ie": 728, "r": null, "en": "1.5", "name": "Tantalum"}, {"z": 74, "s": "W", "mass": "183.84", "ie": 759, "r": null, "en": "2.36", "name": "Tungsten"}, {"z": 75, "s": "Re", "mass": "186.21", "ie": 756, "r": null, "en": "1.9", "name": "Rhenium"}, {"z": 76, "s": "Os", "mass": "190.23", "ie": 814, "r": null, "en": "2.2", "name": "Osmium"}, {"z": 77, "s": "Ir", "mass": "192.22", "ie": 865, "r": null, "en": "2.20", "name": "Iridium"}, {"z": 78, "s": "Pt", "mass": "195.08", "ie": 864, "r": null, "en": "2.28", "name": "Platinum"}, {"z": 79, "s": "Au", "mass": "196.97", "ie": 890, "r": null, "en": "2.54", "name": "Gold"}, {"z": 80, "s": "Hg", "mass": "200.59", "ie": 1007, "r": null, "en": "2.00", "name": "Mercury"}, {"z": 81, "s": "Tl", "mass": "204.38", "ie": 589, "r": null, "en": "1.62", "name": "Thallium"}, {"z": 82, "s": "Pb", "mass": "207.2", "ie": 716, "r": null, "en": "2.33", "name": "Lead"}, {"z": 83, "s": "Bi", "mass": "208.98", "ie": 703, "r": null, "en": "2.02", "name": "Bismuth"}, {"z": 84, "s": "Po", "mass": null, "ie": 812, "r": null, "en": "2.0", "name": "Polonium"}, {"z": 85, "s": "At", "mass": null, "ie": 899, "r": null, "en": "2.2", "name": "Astatine"}, {"z": 86, "s": "Rn", "mass": null, "ie": 1037, "r": null, "en": null, "name": "Radon"}, {"z": 87, "s": "Fr", "mass": null, "ie": 393, "r": null, "en": null, "name": "Francium"}, {"z": 88, "s": "Ra", "mass": null, "ie": 509, "r": null, "en": "0.9", "name": "Radium"}, {"z": 89, "s": "Ac", "mass": null, "ie": null, "r": null, "en": "1.1", "name": "Actinium"}, {"z": 90, "s": "Th", "mass": "232.04", "ie": null, "r": null, "en": "1.3", "name": "Thorium"}, {"z": 91, "s": "Pa", "mass": "231.04", "ie": null, "r": null, "en": "1.5", "name": "Protactinium"}, {"z": 92, "s": "U", "mass": "238.03", "ie": null, "r": null, "en": "1.38", "name": "Uranium"}, {"z": 93, "s": "Np", "mass": null, "ie": null, "r": null, "en": "1.36", "name": "Neptunium"}, {"z": 94, "s": "Pu", "mass": null, "ie": null, "r": null, "en": "1.28", "name": "Plutonium"}, {"z": 95, "s": "Am", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Americium"}, {"z": 96, "s": "Cm", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Curium"}, {"z": 97, "s": "Bk", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Berkelium"}, {"z": 98, "s": "Cf", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Californium"}, {"z": 99, "s": "Es", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Einsteinium"}, {"z": 100, "s": "Fm", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Fermium"}, {"z": 101, "s": "Md", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Mendelevium"}, {"z": 102, "s": "No", "mass": null, "ie": null, "r": null, "en": "1.3", "name": "Nobelium"}, {"z": 103, "s": "Lr", "mass": null, "ie": null, "r": null, "en": null, "name": "Lawrencium"}, {"z": 104, "s": "Rf", "mass": null, "ie": null, "r": null, "en": null, "name": "Rutherfordium"}, {"z": 105, "s": "Db", "mass": null, "ie": null, "r": null, "en": null, "name": "Dubnium"}, {"z": 106, "s": "Sg", "mass": null, "ie": null, "r": null, "en": null, "name": "Seaborgium"}, {"z": 107, "s": "Bh", "mass": null, "ie": null, "r": null, "en": null, "name": "Bohrium"}, {"z": 108, "s": "Hs", "mass": null, "ie": null, "r": null, "en": null, "name": "Hassium"}, {"z": 109, "s": "Mt", "mass": null, "ie": null, "r": null, "en": null, "name": "Meitnerium"}, {"z": 110, "s": "Ds", "mass": null, "ie": null, "r": null, "en": null, "name": "Darmstadtium"}, {"z": 111, "s": "Rg", "mass": null, "ie": null, "r": null, "en": null, "name": "Roentgenium"}, {"z": 112, "s": "Cn", "mass": null, "ie": null, "r": null, "en": null, "name": "Copernicium"}, {"z": 113, "s": "Nh", "mass": null, "ie": null, "r": null, "en": null, "name": "Nihonium"}, {"z": 114, "s": "Fl", "mass": null, "ie": null, "r": null, "en": null, "name": "Flerovium"}, {"z": 115, "s": "Mc", "mass": null, "ie": null, "r": null, "en": null, "name": "Moscovium"}, {"z": 116, "s": "Lv", "mass": null, "ie": null, "r": null, "en": null, "name": "Livermorium"}, {"z": 117, "s": "Ts", "mass": null, "ie": null, "r": null, "en": null, "name": "Tennessine"}, {"z": 118, "s": "Og", "mass": null, "ie": null, "r": null, "en": null, "name": "Oganesson"}];
const PHYS={"H": {"MeltingPoint": -259.3, "BoilingPoint": -252.9, "Density": 8.988e-05}, "He": {"MeltingPoint": -272.2, "BoilingPoint": -268.9, "Density": 0.0001785}, "Li": {"MeltingPoint": 180.5, "BoilingPoint": 1341.9, "Density": 0.534}, "Be": {"MeltingPoint": 1286.9, "BoilingPoint": 2470.9, "Density": 1.85}, "B": {"MeltingPoint": 2074.9, "BoilingPoint": 3999.9, "Density": 2.37}, "C": {"MeltingPoint": 3549.9, "BoilingPoint": 3824.9, "Density": 2.267}, "N": {"MeltingPoint": -210.0, "BoilingPoint": -195.8, "Density": 0.0012506}, "O": {"MeltingPoint": -218.8, "BoilingPoint": -183.0, "Density": 0.001429}, "F": {"MeltingPoint": -219.6, "BoilingPoint": -188.1, "Density": 0.001696}, "Ne": {"MeltingPoint": -248.6, "BoilingPoint": -246.1, "Density": 0.0008999}, "Na": {"MeltingPoint": 97.8, "BoilingPoint": 882.9, "Density": 0.97}, "Mg": {"MeltingPoint": 649.9, "BoilingPoint": 1089.9, "Density": 1.74}, "Al": {"MeltingPoint": 660.3, "BoilingPoint": 2518.9, "Density": 2.7}, "Si": {"MeltingPoint": 1413.9, "BoilingPoint": 3264.9, "Density": 2.3296}, "P": {"MeltingPoint": 44.2, "BoilingPoint": 280.5, "Density": 1.82}, "S": {"MeltingPoint": 115.2, "BoilingPoint": 444.6, "Density": 2.067}, "Cl": {"MeltingPoint": -101.5, "BoilingPoint": -34.0, "Density": 0.003214}, "Ar": {"MeltingPoint": -189.4, "BoilingPoint": -185.9, "Density": 0.0017837}, "K": {"MeltingPoint": 63.4, "BoilingPoint": 758.9, "Density": 0.89}, "Ca": {"MeltingPoint": 841.9, "BoilingPoint": 1483.9, "Density": 1.54}, "Sc": {"MeltingPoint": 1540.9, "BoilingPoint": 2835.9, "Density": 2.99}, "Ti": {"MeltingPoint": 1667.9, "BoilingPoint": 3286.9, "Density": 4.5}, "V": {"MeltingPoint": 1909.9, "BoilingPoint": 3406.9, "Density": 6.0}, "Cr": {"MeltingPoint": 1906.9, "BoilingPoint": 2670.9, "Density": 7.15}, "Mn": {"MeltingPoint": 1245.9, "BoilingPoint": 2060.9, "Density": 7.3}, "Fe": {"MeltingPoint": 1537.9, "BoilingPoint": 2860.9, "Density": 7.874}, "Co": {"MeltingPoint": 1494.9, "BoilingPoint": 2926.9, "Density": 8.86}, "Ni": {"MeltingPoint": 1454.9, "BoilingPoint": 2912.9, "Density": 8.912}, "Cu": {"MeltingPoint": 1084.6, "BoilingPoint": 2561.9, "Density": 8.933}, "Zn": {"MeltingPoint": 419.5, "BoilingPoint": 906.9, "Density": 7.134}, "Ga": {"MeltingPoint": 29.8, "BoilingPoint": 2203.9, "Density": 5.91}, "Ge": {"MeltingPoint": 938.3, "BoilingPoint": 2832.9, "Density": 5.323}, "As": {"MeltingPoint": 816.9, "BoilingPoint": 613.9, "Density": 5.776}, "Se": {"MeltingPoint": 220.5, "BoilingPoint": 684.9, "Density": 4.809}, "Br": {"MeltingPoint": -7.2, "BoilingPoint": 58.8, "Density": 3.11}, "Kr": {"MeltingPoint": -157.4, "BoilingPoint": -153.2, "Density": 0.003733}, "Rb": {"MeltingPoint": 39.3, "BoilingPoint": 687.9, "Density": 1.53}, "Sr": {"MeltingPoint": 776.9, "BoilingPoint": 1381.9, "Density": 2.64}, "Y": {"MeltingPoint": 1521.9, "BoilingPoint": 3344.9, "Density": 4.47}, "Zr": {"MeltingPoint": 1854.9, "BoilingPoint": 4408.9, "Density": 6.52}, "Nb": {"MeltingPoint": 2476.9, "BoilingPoint": 4743.9, "Density": 8.57}, "Mo": {"MeltingPoint": 2622.9, "BoilingPoint": 4638.9, "Density": 10.2}, "Tc": {"MeltingPoint": 2156.9, "BoilingPoint": 4264.9, "Density": 11.0}, "Ru": {"MeltingPoint": 2333.9, "BoilingPoint": 4149.9, "Density": 12.1}, "Rh": {"MeltingPoint": 1963.9, "BoilingPoint": 3694.9, "Density": 12.4}, "Pd": {"MeltingPoint": 1554.9, "BoilingPoint": 2962.9, "Density": 12.0}, "Ag": {"MeltingPoint": 961.8, "BoilingPoint": 2161.9, "Density": 10.501}, "Cd": {"MeltingPoint": 321.1, "BoilingPoint": 766.9, "Density": 8.69}, "In": {"MeltingPoint": 156.6, "BoilingPoint": 2071.9, "Density": 7.31}, "Sn": {"MeltingPoint": 231.9, "BoilingPoint": 2601.9, "Density": 7.287}, "Sb": {"MeltingPoint": 630.6, "BoilingPoint": 1586.9, "Density": 6.685}, "Te": {"MeltingPoint": 449.5, "BoilingPoint": 987.9, "Density": 6.232}, "I": {"MeltingPoint": 113.7, "BoilingPoint": 184.4, "Density": 4.93}, "Xe": {"MeltingPoint": -111.8, "BoilingPoint": -108.1, "Density": 0.005887}, "Cs": {"MeltingPoint": 28.4, "BoilingPoint": 670.9, "Density": 1.93}, "Ba": {"MeltingPoint": 726.9, "BoilingPoint": 1896.9, "Density": 3.62}, "La": {"MeltingPoint": 917.9, "BoilingPoint": 3463.9, "Density": 6.15}, "Ce": {"MeltingPoint": 797.9, "BoilingPoint": 3423.9, "Density": 6.77}, "Pr": {"MeltingPoint": 930.9, "BoilingPoint": 3519.9, "Density": 6.77}, "Nd": {"MeltingPoint": 1020.9, "BoilingPoint": 3073.9, "Density": 7.01}, "Pm": {"MeltingPoint": 1041.9, "BoilingPoint": 2999.9, "Density": 7.26}, "Sm": {"MeltingPoint": 1073.9, "BoilingPoint": 1793.9, "Density": 7.52}, "Eu": {"MeltingPoint": 821.9, "BoilingPoint": 1528.9, "Density": 5.24}, "Gd": {"MeltingPoint": 1312.9, "BoilingPoint": 3272.9, "Density": 7.9}, "Tb": {"MeltingPoint": 1355.9, "BoilingPoint": 3229.9, "Density": 8.23}, "Dy": {"MeltingPoint": 1411.9, "BoilingPoint": 2566.9, "Density": 8.55}, "Ho": {"MeltingPoint": 1473.9, "BoilingPoint": 2699.9, "Density": 8.8}, "Er": {"MeltingPoint": 1528.9, "BoilingPoint": 2867.9, "Density": 9.07}, "Tm": {"MeltingPoint": 1544.9, "BoilingPoint": 1949.9, "Density": 9.32}, "Yb": {"MeltingPoint": 818.9, "BoilingPoint": 1195.9, "Density": 6.9}, "Lu": {"MeltingPoint": 1662.9, "BoilingPoint": 3401.9, "Density": 9.84}, "Hf": {"MeltingPoint": 2232.9, "BoilingPoint": 4602.9, "Density": 13.3}, "Ta": {"MeltingPoint": 3016.9, "BoilingPoint": 5457.9, "Density": 16.4}, "W": {"MeltingPoint": 3421.9, "BoilingPoint": 5554.9, "Density": 19.3}, "Re": {"MeltingPoint": 3185.9, "BoilingPoint": 5595.9, "Density": 20.8}, "Os": {"MeltingPoint": 3032.9, "BoilingPoint": 5011.9, "Density": 22.57}, "Ir": {"MeltingPoint": 2445.9, "BoilingPoint": 4427.9, "Density": 22.42}, "Pt": {"MeltingPoint": 1768.4, "BoilingPoint": 3824.9, "Density": 21.46}, "Au": {"MeltingPoint": 1064.2, "BoilingPoint": 2855.9, "Density": 19.282}, "Hg": {"MeltingPoint": -38.8, "BoilingPoint": 356.7, "Density": 13.5336}, "Tl": {"MeltingPoint": 303.9, "BoilingPoint": 1472.9, "Density": 11.8}, "Pb": {"MeltingPoint": 327.5, "BoilingPoint": 1748.9, "Density": 11.342}, "Bi": {"MeltingPoint": 271.4, "BoilingPoint": 1563.9, "Density": 9.807}, "Po": {"MeltingPoint": 253.9, "BoilingPoint": 961.9, "Density": 9.32}, "At": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Rn": {"MeltingPoint": -71.2, "BoilingPoint": -61.7, "Density": 0.00973}, "Fr": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Ra": {"MeltingPoint": 699.9, "BoilingPoint": 1139.9, "Density": 5.0}, "Ac": {"MeltingPoint": 1050.9, "BoilingPoint": 3197.9, "Density": 10.07}, "Th": {"MeltingPoint": 1749.9, "BoilingPoint": 4787.9, "Density": 11.72}, "Pa": {"MeltingPoint": 1571.9, "BoilingPoint": null, "Density": 15.37}, "U": {"MeltingPoint": 1134.9, "BoilingPoint": 4130.9, "Density": 18.95}, "Np": {"MeltingPoint": 643.9, "BoilingPoint": 3901.9, "Density": 20.25}, "Pu": {"MeltingPoint": 639.9, "BoilingPoint": 3227.9, "Density": 19.84}, "Am": {"MeltingPoint": 1175.9, "BoilingPoint": 2010.9, "Density": 13.69}, "Cm": {"MeltingPoint": 1344.9, "BoilingPoint": 3126.9, "Density": 13.51}, "Bk": {"MeltingPoint": 1049.9, "BoilingPoint": null, "Density": 14.0}, "Cf": {"MeltingPoint": 899.9, "BoilingPoint": null, "Density": null}, "Es": {"MeltingPoint": 859.9, "BoilingPoint": null, "Density": null}, "Fm": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Md": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "No": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Lr": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Rf": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Db": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Sg": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Bh": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Hs": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Mt": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Ds": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Rg": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Cn": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Nh": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Fl": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Mc": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Lv": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Ts": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}, "Og": {"MeltingPoint": null, "BoilingPoint": null, "Density": null}};

/* ---------- properties: name, unit, source line, slider step ---------- */
const META={
 mass:{name:'Average atomic mass',unit:'u',src:'CIAAW standard atomic weights',step:.1},
 ie:{name:'First ionization energy',unit:'kJ/mol',src:'NIST, rounded to whole kJ/mol',step:5},
 r:{name:'Atomic radius (covalent)',unit:'pm',src:'covalent radii, Cordero et al. 2008',step:1},
 en:{name:'Electronegativity',unit:'',src:'Pauling scale, no unit',step:.01},
 mp:{name:'Melting point',unit:'°C',src:'PubChem',step:1,phys:'MeltingPoint'},
 bp:{name:'Boiling point',unit:'°C',src:'PubChem',step:1,phys:'BoilingPoint'},
 d:{name:'Density',unit:'g/cm³',src:'PubChem',step:.01,phys:'Density'}};
const E=z=>DATA[z-1];
/* the displayed string keeps the source's digits (22.990 stays 22.990); num() is for drawing and arithmetic */
function txt(z,p){const m=META[p];if(m.phys){const v=(PHYS[E(z).s]||{})[m.phys];return v==null?null:String(v)}const v=E(z)[p];return v==null?null:String(v)}
function num(z,p){const t=txt(z,p);return t==null?null:+t}
const fmtv=(z,p)=>{const t=txt(z,p);if(t==null)return'no value in this data set';const u=META[p].unit;return t.replace('-','−')+(u?' '+u:'')};

/* ---------- table geometry, RSC layout: La and Ac sit in group 3; Ce to Lu and Th to Lr form the two detached f rows ---------- */
function pos(z){if(z===1)return{p:1,g:1};if(z===2)return{p:1,g:18};
  if(z<=10)return{p:2,g:z<=4?z-2:z+8};if(z<=18)return{p:3,g:z<=12?z-10:z};
  if(z<=36)return{p:4,g:z-18};if(z<=54)return{p:5,g:z-36};
  if(z<=57)return{p:6,g:z-54};if(z<=71)return{p:6,g:null,f:z-57};if(z<=86)return{p:6,g:z-68};
  if(z<=89)return{p:7,g:z-86};if(z<=103)return{p:7,g:null,f:z-89};return{p:7,g:z-100}}
const period=z=>pos(z).p,group=z=>pos(z).g;
function block(z){const{g}=pos(z);if(g===null)return'f';if(z===2||g<=2)return's';return g>=13?'p':'d'}
const METALLOIDS=[5,14,32,33,51,52],NONMETALS=[1,2,6,7,8,9,10,15,16,17,18,34,35,36,53,54,86];
function region(z){if(z===85||z>=104)return'unknown';return METALLOIDS.includes(z)?'metalloid':NONMETALS.includes(z)?'nonmetal':'metal'}
function family(z){const{g}=pos(z);if(z===1)return'hydrogen';if(g===null)return'inner';
  return g===1?'alkali':g===2?'alkaline':g===17?'halogen':g===18?'noble':g<=12?'transition':'other'}
const FAMNAME={alkali:'Alkali metals',alkaline:'Alkaline earth metals',transition:'Transition metals',inner:'Lanthanides and actinides',halogen:'Halogens',noble:'Noble gases',other:'Other main-group elements',hydrogen:'Hydrogen'};
const FAM1={alkali:'alkali metal',alkaline:'alkaline earth metal',transition:'transition metal',inner:'lanthanide or actinide',halogen:'halogen',noble:'noble gas',other:'main-group element',hydrogen:'nonmetal, not an alkali metal'};
const REGNAME={metal:'Metals',metalloid:'Metalloids',nonmetal:'Nonmetals',unknown:'Too little data'};
/* valence electrons for main-group elements (Unit 2's rule); null for d and f blocks */
function valence(z){const{g}=pos(z);if(z===2)return 2;if(g===null||(g>=3&&g<=12))return null;return g<=2?g:g-10}
U2.E3={DATA,PHYS,META,E,txt,num,fmtv,pos,period,group,block,region,family,valence,FAMNAME,FAM1,REGNAME};
/* mission-page helpers: choice buttons whose icon is a small periodic-table outline with one group or one period lit, and a data table */
const pkOut=lit=>{let s='<svg class="pki" viewBox="0 0 40 24" aria-hidden="true">';
  for(let c=1;c<=18;c++){const top=c===1||c===18?1:c===2||c>=13?2:4;for(let r=top;r<=7;r++)s+=`<rect x="${(1+(c-1)*2.12).toFixed(2)}" y="${((r-1)*3.3+.6).toFixed(2)}" width="1.8" height="2.9" rx=".3" fill="${lit(c,r)?'var(--warm)':'var(--line)'}"/>`}
  return s+'</svg>'};
U2.M3={G:(g,lab)=>[String(g),lab||'Group '+g,pkOut(c=>c===g)],P:p=>['p'+p,'Period '+p,pkOut((c,r)=>r===p)],
 /* the factors of the atom model: nuclear charge, energy level, mass */
 IC:{charge:'<svg class="pki" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="none" stroke="var(--line)" stroke-width="2"/><circle cx="20" cy="20" r="8" fill="var(--warm)"/><path d="M16 20h8M20 16v8" stroke="#fff" stroke-width="2.4"/><path d="M8 9l5 5M32 9l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 level:'<svg class="pki" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="5" fill="var(--warm)"/><circle cx="20" cy="20" r="10.5" fill="none" stroke="var(--line)" stroke-width="2"/><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="37" cy="20" r="2.6" fill="currentColor"/></svg>',
 mass:'<svg class="pki" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 34 L14 15 H26 L30 34 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="20" y="30" text-anchor="middle" font-size="11" fill="currentColor" style="font-family:var(--mono)">m</text></svg>'},
 TBL:(head,rows)=>`<table class="dt"><thead><tr>${head.map(h=>`<th${DATA.some(d=>d.s===String(h).replace(/ \(.*\)$/,''))?' class="chem"':''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
/* a custom mission tab made of numbered sets (3.2 Rank it, 3.3 Mystery halogen): the dots, the solved list saved under one store
   key, and the Next / Finish button. show(i,ok,solve) draws set i; it calls solve() once the set is answered correctly. */
 sets(api,{key,count,dots,next,show,noun='Set'}){const solved=new Set(api.store.get(key,[]));let cur=0;
  const nextOpen=()=>{for(let k=1;k<count;k++){const j=(cur+k)%count;if(!solved.has(j))return j}return -1};
  const paint=()=>{dots.innerHTML='';for(let i=0;i<count;i++){const b=document.createElement('button');b.type='button';b.textContent=i+1;b.className=(i===cur?'cur ':'')+(solved.has(i)?'done':'');
    b.setAttribute('aria-label',`${noun} ${i+1}${solved.has(i)?', solved':''}`);b.onclick=()=>go(i);dots.append(b)}
   next.textContent=nextOpen()>=0?'Next '+noun.toLowerCase():'Finish'};
  function go(i){cur=i;paint();show(i,solved.has(i),()=>{solved.add(i);api.store.set(key,[...solved]);api.done(solved.size);paint()})}
  next.onclick=()=>{const n=nextOpen();if(n>=0)go(n);else api.next()};
  go(Math.max(0,[...Array(count).keys()].findIndex(i=>!solved.has(i))));api.done(solved.size)}};

/* ---------- styles, prepended so each surface's own CSS can override ---------- */
const STY=`
.ptx{--c-s:#4c78c8;--c-p:#3fae6e;--c-d:#e0a030;--c-f:#a070dc;--c-metal:#4c78c8;--c-metalloid:#b49b2c;--c-nonmetal:#e8743b;--c-unknown:#9a96a6;
 --c-alkali:#e05d5d;--c-alkaline:#e0a030;--c-transition:#4c78c8;--c-inner:#7f8fa8;--c-halogen:#3fae6e;--c-noble:#a070dc;--c-other:#b6ae9c;--c-hydrogen:#b6ae9c}
.ptx .ptgrid{display:grid;grid-template-columns:1.3em repeat(18,minmax(0,1fr));gap:2px;font-size:13px;line-height:1}
.ptx .ptg,.ptx .ptp{font-family:var(--mono);font-size:.62em;color:var(--muted);display:flex;align-items:flex-end;justify-content:center;padding-bottom:2px}
.ptx .ptp{align-items:center;padding:0}
.ptx .pc{position:relative;aspect-ratio:1/1;min-width:0;border:1px solid color-mix(in srgb,var(--cc,var(--line)) 70%,var(--line));border-radius:4px;padding:0;margin:0;
 background:color-mix(in srgb,var(--cc,var(--paper)) var(--ck,30%),var(--paper));color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.08em;cursor:pointer;font:inherit}
.ptx .pc b{font-family:var(--display);font-weight:700;font-size:1em}
.ptx .pc small{font-family:var(--mono);font-size:.56em;opacity:.8}
.ptx .pc.dk{color:#fff}
.ptx .pc.nov{background:var(--sunk);border-style:dashed;color:var(--muted)}
.ptx .pc.unk{border-style:dashed}
.ptx .pc[aria-pressed="true"]{outline:3px solid var(--ink);outline-offset:1px;z-index:1}
.ptx .pc.hl{box-shadow:0 0 0 3px var(--warm);z-index:1}
.ptx .pc.ok{box-shadow:0 0 0 3px var(--ok);z-index:1}
.ptx .pc.no{box-shadow:0 0 0 3px var(--bad);z-index:1}
.ptx .pc.dim{opacity:.35}
.ptx .ph{grid-column:4/5;font-family:var(--mono);font-size:.5em;color:var(--muted);display:flex;align-items:center;justify-content:center;border:1px dashed var(--line);border-radius:4px}
.ptx .fgap{height:.45em}
.ptx .ptleg{display:flex;flex-wrap:wrap;gap:.25em .8em;font-size:.82em;margin:0;align-items:center}
.ptx .ptleg span{display:inline-flex;align-items:center;gap:.3em}
/* table hunt: the feedback says where the clicked element sits, so the info line is not repeated; the legend keeps the height of
   the two-line Blocks legend and the feedback keeps two lines from the start, so nothing moves or runs off a reading page */
.ptx.hunt .ptinfo{display:none}
.ptx.hunt .ptleg{min-height:3.2em;align-content:flex-start}
.ptx.hunt .ptask{min-height:1.8em} /* the closing line holds a compact Start again button */
.ptx.hunt .ptask .btn{min-height:1.6em;padding:.1em .75em}
/* while a reading lays out its pages: the hunt's feedback needs two lines, not the kit's general 6.4em, and the full info box
   needs up to 6.4em (oganesson at 1280 px), so the page keeps room for whichever element is picked */
body.measuring .page .sim.ptx.hunt .say{min-height:calc(2*1.4em + .7em)}
body.measuring .page .ptx.full .ptinfo{min-height:6.5em}
.ptx.hunt .say[hidden]{display:block!important;visibility:hidden}
.ptx.hunt .say{min-height:calc(2*1.4em + .7em)}
.ptx .ptleg i{width:1em;height:1em;border-radius:3px;display:inline-block;border:1px solid var(--line)}
.ptx .ptleg .grad{width:7em;height:.8em;border-radius:3px;background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 8%,var(--paper)),var(--accent))}
.ptx .ptinfo{margin:0;font-size:.9em;background:var(--sunk);border-radius:10px;padding:.4em .7em;min-height:2.6em}
.ptx .ptinfo:empty{display:none}
.ptx .ptinfo .vals{display:block;font-family:var(--mono);font-size:.86em;color:var(--muted);margin-top:.15em}
.ptx .ptask{display:flex;align-items:center;gap:.6em;flex-wrap:wrap;margin:0;font-weight:700}
.tplot .cv,.gplot .cv{cursor:crosshair}
.tplot .ctl select,.gplot .ctl select{font:inherit;font-size:.9em}
.sim .est{display:flex;align-items:center;gap:.5em;flex-wrap:wrap}
.sim .est input[type=range]{flex:1 1 10em;min-width:8em;accent-color:var(--warm)}
.sim .est output{font-family:var(--mono);font-weight:700;width:7em;flex:none;white-space:nowrap}
.sim .est .lab{white-space:nowrap}
.slide .sim .est{flex-wrap:nowrap}
/* a trend plot with several properties stacks one source note per property in one cell: the note keeps the height of the longest */
.tplot .simnote{display:grid}.tplot .simnote>span{grid-area:1/1}
.sim .est .lab{font-family:var(--body);font-size:.68em;letter-spacing:.03em;text-transform:uppercase;color:var(--muted);font-weight:700}
.rdots{display:flex;flex-wrap:wrap;gap:.35em}
.rdots button{min-width:2.4em;padding:.3em .5em;border:1.5px solid var(--line);border-radius:999px;background:var(--paper);font:inherit;font-family:var(--mono);cursor:pointer;color:inherit}
.rdots button.done{border-color:var(--ok);background:var(--ok-soft)}
.rdots button.cur{outline:2px solid var(--warm);outline-offset:1px}
`;
if(!document.getElementById('u3common')){const s=document.createElement('style');s.id='u3common';s.textContent=STY;document.head.prepend(s)}

const opt=(root,opts)=>Object.assign({},root.dataset,opts);
const list=v=>Array.isArray(v)?v:v==null||v===''?[]:String(v).split(',').map(s=>s.trim()).filter(Boolean);

/* ---------- 1. Periodic table explorer ----------
   opts: modes "block,region,family,mass,ie,r,en" (first is the start unless mode= is given), z (selected), hl (Z list to ring),
   frows ("no" hides the f rows), info ("short" for slides), tasks ([{q, ok:z=>bool, why, no}] turns it into a locate quiz), onPick(z) */
const MODES={block:'Blocks',region:'Metals',family:'Families',mass:'Mass',ie:'Ionization energy',r:'Radius',en:'Electronegativity',plain:'Plain'};
U2.ptExplorer=function(root,opts={}){const o=opt(root,opts);root.classList.add('sim','ptx');
  const modes=list(o.modes).length?list(o.modes):['block','region','family'];let mode=modes.includes(o.mode)?o.mode:modes[0];
  let z=+o.z||0;const frows=o.frows!=='no',short=o.info==='short',hl=list(o.hl).map(Number),tasks=o.tasks||null;let ti=0,tdone=[];if(tasks)root.classList.add('hunt');else if(!short)root.classList.add('full');
  if(modes.length>1){const ctl=el('div','ctl');ctl.append(grp('Color by',seg(modes.map(m=>MODES[m]),i=>{mode=modes[i];paint()},modes.indexOf(mode))));root.append(ctl)}
  const g=el('div','ptgrid');g.setAttribute('role','group');g.setAttribute('aria-label','Periodic table');
  for(let k=1;k<=18;k++){const n=el('span','ptg',String(k));n.style.gridColumn=k+1;n.style.gridRow=1;n.setAttribute('aria-hidden','true');g.append(n)}
  for(let p=1;p<=7;p++){const n=el('span','ptp',String(p));n.style.gridColumn=1;n.style.gridRow=p+1;n.setAttribute('aria-hidden','true');g.append(n)}
  const cells={};
  for(let k=1;k<=118;k++){const P=pos(k);if(P.g===null&&!frows)continue;const e=E(k);
    const b=btn(`<small>${k}</small><b>${e.s}</b>`,'pc');b.setAttribute('aria-pressed','false');
    if(P.g===null){b.style.gridColumn=P.f+4;b.style.gridRow=P.p===6?10:11}else{b.style.gridColumn=P.g+1;b.style.gridRow=P.p+1}
    b.onclick=()=>pick(k);cells[k]=b;g.append(b)}
  if(frows){const gap=el('div','fgap');gap.style.gridColumn='1/-1';gap.style.gridRow=9;g.append(gap);
    [[10,'58–71'],[11,'90–103']].forEach(([r,t])=>{const h=el('span','ph',t);h.style.gridRow=r;h.setAttribute('aria-hidden','true');g.append(h)})}
  const ask=el('p','ptask');const leg=el('p','ptleg');const info=el('p','ptinfo');info.setAttribute('role','status');const msg=sayBox();
  if(tasks)root.append(ask);root.append(g,leg,info);if(tasks)root.append(msg);
  function color(k){const b=cells[k];if(!b)return;b.classList.remove('nov','unk','dk');b.style.removeProperty('--cc');b.style.removeProperty('--ck');let lab='';
    if(mode==='plain'){}
    else if(mode==='block'){b.style.setProperty('--cc',`var(--c-${block(k)})`);lab=block(k)+' block'}
    else if(mode==='region'){const r=region(k);b.style.setProperty('--cc',`var(--c-${r})`);if(r==='unknown')b.classList.add('unk');lab=REGNAME[r].toLowerCase().replace(/s$/,'')}
    else if(mode==='family'){const f=family(k);b.style.setProperty('--cc',`var(--c-${f})`);if(k>=104)b.classList.add('unk');lab=FAM1[f]}
    else{const v=num(k,mode);if(v==null){b.classList.add('nov');lab='no value in this data set'}
      else{const t=(v-rng.lo)/(rng.hi-rng.lo||1);b.style.setProperty('--cc','var(--accent)');b.style.setProperty('--ck',Math.round(8+80*t)+'%');if(t>.55)b.classList.add('dk');lab=fmtv(k,mode)}}
    b.setAttribute('aria-label',`${E(k).name}, ${E(k).s}, atomic number ${k}${lab?', '+lab:''}`)}
  let rng={lo:0,hi:1};
  function paint(){if(META[mode]){const vs=DATA.map(e=>num(e.z,mode)).filter(v=>v!=null);rng={lo:Math.min(...vs),hi:Math.max(...vs)}}
    for(const k in cells){color(+k);cells[k].classList.toggle('hl',hl.includes(+k))}
    if(mode==='block')leg.innerHTML=['s','p','d','f'].map(b=>`<span><i style="background:var(--c-${b})"></i>${b} block</span>`).join('')+'<span class="mono">He is an s-block element placed in group 18</span>';
    else if(mode==='region')leg.innerHTML=['metal','metalloid','nonmetal','unknown'].map(r=>`<span><i style="background:var(--c-${r})"></i>${REGNAME[r]}</span>`).join('');
    else if(mode==='family')leg.innerHTML=['alkali','alkaline','transition','halogen','noble','inner','other'].map(f=>`<span><i style="background:var(--c-${f})"></i>${FAMNAME[f]}</span>`).join('');
    else if(META[mode]){const m=META[mode],d=mode==='en'?2:0,f=v=>v.toFixed(d);leg.innerHTML=`<span><b>${m.name}</b>${m.unit?' ('+m.unit+')':''}</span><span>${f(rng.lo)} <i class="grad" aria-hidden="true"></i> ${f(rng.hi)}</span><span><i style="background:var(--sunk);border-style:dashed"></i>no value in this data set</span><span class="mono">${m.src}</span>`}
    else leg.innerHTML='';
    show()}
  function show(){if(!z){info.innerHTML=tasks?'':'Click any element to read its data.';return}const e=E(z),P=pos(z),f=family(z),v=valence(z);
    const where=`period ${P.p} · ${P.g?'group '+P.g:'detached row'} · ${block(z)} block`;
    const kind=z>=104?'placed by its expected electron arrangement; few properties measured':z===85?'halogen; too little has been collected to classify it as metal or nonmetal':f==='hydrogen'?'nonmetal, not an alkali metal':`${region(z)}${f!=='other'?', '+FAM1[f]:''}`;
    if(short){info.innerHTML=`<b>${e.name}</b> (${e.s}), Z = ${z} · ${where} · ${kind}`+(META[mode]?` · <b>${fmtv(z,mode)}</b>`:'');return}
    info.innerHTML=`<b>${e.name}</b> (${e.s}), Z = ${z} · ${where} · ${kind}${v!=null?` · ${v} valence electron${v===1?'':'s'}`:''}<span class="vals">${vals(z)}</span>`}
  /* measured values first; the missing ones are named once instead of repeating "no value" four times */
  function vals(z){const ps=[['mass','mass'],['ie','ionization energy'],['r','radius'],['en','electronegativity']],
    has=ps.filter(([k])=>num(z,k)!=null).map(([k,n])=>`${n} ${fmtv(z,k)}`),miss=ps.filter(([k])=>num(z,k)==null).map(([,n])=>n);
    if(miss.length)has.push('no value in this data set for '+(miss.length>1?miss.slice(0,-1).join(', ')+' or '+miss[miss.length-1]:miss[0]));
    return has.join(' · ')}
  function pick(k){z=k;for(const c in cells)cells[c].setAttribute('aria-pressed',String(+c===k));show();
    if(tasks&&ti<tasks.length){const t=tasks[ti],ok=t.ok(k);cells[k].classList.add(ok?'ok':'no');setTimeout(()=>cells[k]&&cells[k].classList.remove('no'),900);
      if(ok){tdone.push(k);msg.show('✓ '+t.why(k),'ok');ti++;setTimeout(task,0)}else msg.show(t.no?t.no(k):`Not ${E(k).name}. Read the question again.`,'no')}
    if(o.onPick)o.onPick(k)}
  function task(){if(!tasks)return;if(ti>=tasks.length){ask.innerHTML=`All ${tasks.length} found. <button class="btn ghost" type="button">Start again</button>`;ask.querySelector('button').onclick=()=>{ti=0;tdone.forEach(k=>cells[k].classList.remove('ok'));tdone=[];msg.hidden=true;task()};return}
    ask.innerHTML=`<span class="mono">${ti+1} of ${tasks.length}</span> ${tasks[ti].q}`}
  paint();task();if(z)pick(z);
  return{pick,set mode(m){mode=m;paint()},cells}};

/* ---------- shared canvas helpers ---------- */
function niceMax(v){if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v))),m=v/p;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
/* axis top: a round number just above the data, so the plot uses its height */
function niceTop(v){if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v))),m=v/p;return[1,1.5,2,2.5,3,4,5,6,8,10].find(q=>m<=q+1e-9)*p}
function ticks(lo,hi,n=5){const st=niceMax((hi-lo)/n),a=Math.ceil(lo/st)*st,t=[];for(let v=a;v<=hi+st*1e-6;v+=st)t.push(+v.toFixed(6));return t}
const tickTxt=v=>String(v).replace('-','−');
/* chart kit, shared with the lesson models (U2.C3):
   halo   text with a paper-colored outline, legible over lines and bands
   place  label placement: each label tries positions around its point, nearest first, and keeps clear of the plot edge,
          the labels already placed and every other point. items {x,y,r,t,font,h,pri}; sets item.at {cx,cy,far}
   tag    a filled value tag kept inside the canvas
   hatch  diagonal hatching, used for "no value in this data set" (never drawn as zero) */
const C3={
 halo(x,t,px,py,col){x.save();x.lineJoin='round';x.lineWidth=4;x.strokeStyle=col||css('--paper');x.strokeText(t,px,py);x.restore();x.fillText(t,px,py)},
 place(x,items,box,dots){const done=[],hit=(a,b)=>a.l<b.r&&b.l<a.r&&a.t<b.b&&b.t<a.b;
  const near=(d,R)=>{const qx=Math.max(R.l,Math.min(d.x,R.r)),qy=Math.max(R.t,Math.min(d.y,R.b));return Math.hypot(d.x-qx,d.y-qy)<d.r+1.5};
  const C=[[0,-1,1],[0,1,1],[1,-1,1],[-1,-1,1],[1,1,1],[-1,1,1],[1,0,1],[-1,0,1],[0,-1,2.6],[0,1,2.6],[1,-1,2.6],[-1,-1,2.6],[1,1,2.6],[-1,1,2.6],[0,-1,4.2],[0,1,4.2]];
  items.slice().sort((a,b)=>b.pri-a.pri).forEach(it=>{x.font=it.font;const tw=x.measureText(it.t).width+4,th=it.h;let best=null,bs=1e9;
   for(const[dx,dy,f]of C){const d=(it.r+2)*f+(f>1?4:0),dg=dx&&dy?.62:1,cx=it.x+dx*(d*dg+tw/2),cy=it.y+dy*(d*dg+th/2),R={l:cx-tw/2,r:cx+tw/2,t:cy-th/2,b:cy+th/2};
    let s=f>1?3*f:0;if(R.l<box.l||R.r>box.r||R.t<box.t||R.b>box.b)s+=1000;
    for(const q of done)if(hit(R,q))s+=100;
    for(const p of dots)if((p.x!==it.x||p.y!==it.y)&&near(p,R))s+=8;
    if(s<bs){bs=s;best={cx,cy,far:f>1}}if(s===0)break}
   x.font=it.font;const w2=(x.measureText(it.t).width+4)/2;done.push({l:best.cx-w2,r:best.cx+w2,t:best.cy-th/2,b:best.cy+th/2});it.at=best});
  return items},
 tag(x,t,px,py,w,h,o){const pad=o.pad||5;x.font=o.font;const tw=x.measureText(t).width+pad*2,th=parseFloat(o.font.split(' ')[1])*1.5,ax=o.ax||'center',ay=o.ay||'bottom';
  let l=ax==='center'?px-tw/2:ax==='left'?px:px-tw,tp=ay==='bottom'?py-th:ay==='top'?py:py-th/2;l=Math.max(1,Math.min(w-tw-1,l));tp=Math.max(1,Math.min(h-th-1,tp));
  x.fillStyle=o.bg;x.beginPath();if(x.roundRect)x.roundRect(l,tp,tw,th,4);else x.rect(l,tp,tw,th);x.fill();
  x.fillStyle=o.fg;x.textAlign='center';x.textBaseline='middle';x.fillText(t,l+tw/2,tp+th/2+.5);return{l,t:tp,w:tw,h:th}},
 hatch(x,l,t,w,h,col){x.save();x.beginPath();x.rect(l,t,w,h);x.clip();x.strokeStyle=col;x.lineWidth=1;for(let s=-h;s<w;s+=7){x.beginPath();x.moveTo(l+s,t+h);x.lineTo(l+s+h,t);x.stroke()}x.restore()}};
C3.ticks=ticks;C3.tickTxt=tickTxt;
/* a hex color token at an alpha, for gradients and soft fills */
C3.rgba=(c,a)=>{const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return c;const n=parseInt(m[1],16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};U2.C3=C3;
const posTxt=k=>{const P=pos(k);return P.g?`period ${P.p}, group ${P.g}`:`period ${P.p}, f block`};

/* ---------- 2. Trend plot: one property against atomic number ----------
   opts: prop, props (choices), zmax (default 56), hl (start highlight: g1 g2 g17 g18 p2 p3 p4 p5 tm), hls (highlight choices),
   mark (Z list to label), z (start selection), hide (Z drawn as "?" until revealed, with an estimate slider).
   A highlighted family is joined by a dashed line (its trend down the group); a highlighted period or block by a solid one. */
const HL={none:['None',()=>false],g1:['Group 1',z=>group(z)===1&&z>1],g2:['Group 2',z=>group(z)===2],g17:['Group 17',z=>group(z)===17],g18:['Group 18',z=>group(z)===18],
 p2:['Period 2',z=>period(z)===2],p3:['Period 3',z=>period(z)===3],p4:['Period 4',z=>period(z)===4],p5:['Period 5',z=>period(z)===5],
 tm:['Transition metals',z=>{const g=group(z);return g!=null&&g>=3&&g<=12}]};
U2.trendPlot=function(root,opts={}){const o=opt(root,opts);root.classList.add('sim','tplot');
  const slide=!!root.closest('.slide'),SK=slide?1.18:1,f=(px,wt,fam)=>F(px*SK,wt,fam);
  const props=list(o.props).length?list(o.props):[o.prop||'ie'];let prop=o.prop&&props.includes(o.prop)?o.prop:props[0];
  const zmax=+o.zmax||56,mark=list(o.mark).map(Number);let hl=HL[o.hl]?o.hl:'none',sel=+o.z||0,hov=0;
  const hide=+o.hide||0;let est=null,shown=!hide;
  const ctl=el('div','ctl');if(props.length>1)ctl.append(grp('Property',seg(props.map(p=>META[p].name.replace(' (covalent)','')),i=>{prop=props[i];sel=0;upd()},props.indexOf(prop))));
  const hls=list(o.hls).length?list(o.hls):['none','g1','g18','p2','p3'];
  if(hls.length>1){const s=el('select');s.setAttribute('aria-label','Highlight');hls.forEach(k=>s.append(new Option(HL[k][0],k)));s.value=hl;s.onchange=()=>{hl=s.value;L.kick()};ctl.append(grp('Highlight',s))}
  if(ctl.children.length)root.append(ctl);
  const{cv,c}=shell(root,+o.aspect||.5,'Graph');cv.tabIndex=0;cv.setAttribute('aria-label','Graph. Use the left and right arrow keys to step through the elements.');
  const rE=ro('Element','click a point'),rP=ro('Position','–'),rV=ro('Value','–');const rs=el('div','ros');rs.append(rE,rP,rV);root.append(rs);
  let estUI=null;const msg=sayBox();
  if(hide){estUI=el('div','est');const r=el('input');r.type='range';r.setAttribute('aria-label',`Your estimate for ${E(hide).name}`);const out=el('output');const rev=btn('Reveal','btn primary');
    estUI.append(el('span','lab',`Estimate for ${E(hide).s}`),r,out,rev);root.append(estUI,msg);
    r.oninput=()=>{est=+r.value;out.textContent=fmtN(est)+(META[prop].unit?' '+META[prop].unit:'');shown=false;L.kick()};
    rev.onclick=()=>{if(est==null){msg.show('Move the slider to make an estimate first.');return}shown=true;sel=hide;upd();
      const v=num(hide,prop),d=Math.abs(est-v),pc=Math.round(100*d/Math.abs(v));
      msg.show(`Reference value for ${E(hide).name.toLowerCase()}: <b>${fmtv(hide,prop)}</b>. Your estimate was ${fmtN(est)}, off by ${fmtN(d)} (${pc}%). `+(pc<=10?'A close estimate: the trend predicts the value well.':'The trend gives the direction; the exact value needs data.'),pc<=10?'ok':'')};
    estUI.r=r;estUI.out=out}
  const note=el('p','simnote');root.append(note);
  const fmtN=v=>prop==='en'?v.toFixed(2):prop==='mass'?v.toFixed(1):String(Math.round(v));
  let pts=[],geo=null;
  const has=q=>q>=1&&q<=zmax&&num(q,prop)!=null,vis=q=>!(q===hide&&!shown);
  const noteTxt=p=>{const m=META[p];let n=0;for(let k=1;k<=zmax;k++)if(num(k,p)!=null)n++;
    return `${m.name}${m.unit?' ('+m.unit+')':''} for Z = 1 to ${zmax}. Source: ${m.src}.`+(n<zmax?' Hatched columns are elements with no value in this data set, not zeros.':'')};
  props.forEach(p=>note.append(el('span','',noteTxt(p))));
  function upd(){const m=META[prop];pts=[];for(let k=1;k<=zmax;k++){const v=num(k,prop);if(v!=null)pts.push([k,v])}
    if(estUI){const vs=pts.map(p=>p[1]);const hi=niceTop(Math.max(...vs)*1.05);estUI.r.min=0;estUI.r.max=hi;estUI.r.step=m.step;if(est==null)estUI.r.value=hi/2}
    [...note.children].forEach((sp,i)=>{sp.style.visibility=props[i]===prop?'':'hidden'});
    read(sel);L.kick()}
  function read(k){if(!k||!vis(k)){rE.v.textContent=k?`${E(k).s} · Z = ${k}`:'click a point';rP.v.textContent=k?posTxt(k):'–';rV.v.textContent=k?'hidden: estimate it':'–';return}
    rE.v.textContent=`${E(k).name} · Z = ${k}`;rP.v.textContent=posTxt(k);rV.v.textContent=fmtv(k,prop)}
  function draw(){const{x,w,h}=fit(c);const k=FK()*SK,m=META[prop],isH=HL[hl][1],anyH=hl!=='none';
    const ink=css('--ink'),mut=css('--muted'),acc=css('--accent'),warm=css('--warm'),paper=css('--paper'),line=css('--line');
    const L0=62*k,R0=12*k,T0=24*k,B0=44*k,W=w-L0-R0,H=h-T0-B0;
    const vs=pts.map(p=>p[1]),hi=niceTop(Math.max(...vs)*1.05);
    const X=z=>L0+W*(z-.5)/zmax,Y=v=>T0+H*(1-v/hi);geo={X,Y,hi,L0,W,T0,H};
    const step=W/zmax,rN=Math.min(3.3*k,step*.32),rOn=Math.min(4.8*k,step*.45);
    /* period bands, named in a strip above the plot */
    for(let p=1;p<=7;p++){let a=0,b=0;for(let q=1;q<=zmax;q++)if(period(q)===p){if(!a)a=q;b=q}if(!a)continue;
      const xa=X(a-.5),xb=X(b+.5),wd=xb-xa;x.fillStyle=p%2?css('--paper2'):css('--sunk');x.fillRect(xa,T0,wd,H);
      x.fillStyle=mut;x.font=f(11,700,'--mono');x.textAlign='center';x.textBaseline='bottom';
      const t=wd>x.measureText('Period '+p).width+8?'Period '+p:wd>x.measureText('P'+p).width+4?'P'+p:'';if(t)x.fillText(t,(xa+xb)/2,T0-6*k);
      if(p>1){x.strokeStyle=line;x.lineWidth=1;x.beginPath();x.moveTo(xa,T0-18*k);x.lineTo(xa,T0);x.stroke()}}
    /* elements with no value: hatched, never drawn as zero */
    for(let q=1;q<=zmax;q++){if(has(q))continue;let b=q;while(b<zmax&&!has(b+1))b++;const xa=X(q-.5),xb=X(b+.5);C3.hatch(x,xa,T0,xb-xa,H,line);
      if(xb-xa>52*k){x.fillStyle=mut;x.font=f(10.5,600);x.textAlign='center';x.textBaseline='bottom';C3.halo(x,'no value',(xa+xb)/2,T0+H-5*k)}q=b}
    /* grid and axes */
    x.lineWidth=1;x.font=f(11.5,600,'--mono');x.textAlign='right';x.textBaseline='middle';
    ticks(0,hi,5).forEach(v=>{const y=Y(v);x.strokeStyle=line;x.beginPath();x.moveTo(L0,y);x.lineTo(L0+W,y);x.stroke();x.fillStyle=mut;x.fillText(prop==='en'?v.toFixed(1):tickTxt(v),L0-8*k,y)});
    x.strokeStyle=mut;x.lineWidth=1.25;x.beginPath();x.moveTo(L0,T0);x.lineTo(L0,T0+H);x.lineTo(L0+W,T0+H);x.stroke();
    x.lineWidth=1;x.textAlign='center';x.textBaseline='top';x.fillStyle=mut;
    for(let q=1;q<=zmax;q++){const xx=X(q),maj=q%5===0;x.beginPath();x.moveTo(xx,T0+H);x.lineTo(xx,T0+H+(maj?6:3)*k);x.stroke();if(maj)x.fillText(q,xx,T0+H+8*k)}
    x.font=f(12,700);x.fillStyle=ink;x.fillText('Atomic number, Z',L0+W/2,T0+H+25*k);
    x.save();x.translate(15*k,T0+H/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText(m.name.replace(' (covalent)','')+(m.unit?' ('+m.unit+')':' (Pauling scale)'),0,0);x.restore();
    /* the data: neighbors joined only when both have values */
    x.strokeStyle=acc;x.globalAlpha=anyH?.3:.6;x.lineWidth=2*SK;x.lineJoin='round';
    for(let i=1;i<pts.length;i++){const[a,va]=pts[i-1],[b,vb]=pts[i];if(b!==a+1||!vis(a)||!vis(b))continue;x.beginPath();x.moveTo(X(a),Y(va));x.lineTo(X(b),Y(vb));x.stroke()}
    x.globalAlpha=1;
    const hp=pts.filter(([q])=>isH(q)&&vis(q));
    if(hp.length>1){const fam=hl[0]==='g';x.strokeStyle=warm;x.lineWidth=2.6*SK;if(fam)x.setLineDash([7*SK,5*SK]);x.beginPath();
      hp.forEach(([q,v],i)=>{if(i&&(fam||q===hp[i-1][0]+1))x.lineTo(X(q),Y(v));else x.moveTo(X(q),Y(v))});x.stroke();x.setLineDash([])}
    const dots=[];
    pts.forEach(([q,v])=>{if(!vis(q))return;const on=isH(q),r=on?rOn:rN;x.globalAlpha=anyH&&!on?.55:1;x.fillStyle=on?warm:acc;x.beginPath();x.arc(X(q),Y(v),r,0,TAU);x.fill();
      if(on){x.strokeStyle=paper;x.lineWidth=1.5;x.stroke()}x.globalAlpha=1;dots.push({x:X(q),y:Y(v),r})});
    /* labels: the selection first, then marked points, then the highlight */
    const items=[];pts.forEach(([q,v])=>{if(!vis(q))return;const on=isH(q);if(on||mark.includes(q)||q===sel)items.push({q,x:X(q),y:Y(v),r:(on?rOn:rN)+(q===sel?5*k:0),t:E(q).s,font:f(12.5,800,'--display'),h:14*k,pri:q===sel?3:mark.includes(q)?2:1})});
    C3.place(x,items,{l:L0+2,t:T0+2,r:L0+W-2,b:T0+H-2},dots);
    items.forEach(it=>{const a=it.at;if(a.far){x.strokeStyle=mut;x.lineWidth=1;x.beginPath();x.moveTo(it.x,it.y);x.lineTo(a.cx,a.cy);x.stroke()}
      x.font=it.font;x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';C3.halo(x,it.t,a.cx,a.cy)});
    /* the hidden member and the estimate */
    if(hide&&!shown){const xx=X(hide);x.setLineDash([4,4]);x.strokeStyle=warm;x.lineWidth=1.5;x.beginPath();x.moveTo(xx,T0+H);x.lineTo(xx,T0+20*k);x.stroke();x.setLineDash([]);
      x.fillStyle=warm;x.textAlign='center';x.textBaseline='bottom';x.font=f(16,800,'--display');C3.halo(x,'?',xx,T0+H-4);x.font=f(12.5,800,'--display');C3.halo(x,E(hide).s,xx,T0+H-24*k)}
    if(hide&&est!=null){x.strokeStyle=warm;x.lineWidth=2.5;x.beginPath();x.arc(X(hide),Y(est),6*k,0,TAU);x.stroke()}
    /* selection: ring, guides to both axes and a value tag on the y axis */
    if(sel&&vis(sel)&&num(sel,prop)!=null&&sel<=zmax){const sx=X(sel),sy=Y(num(sel,prop));
      x.strokeStyle=ink;x.globalAlpha=.5;x.lineWidth=1;x.setLineDash([3,3]);x.beginPath();x.moveTo(L0,sy);x.lineTo(sx,sy);x.moveTo(sx,sy);x.lineTo(sx,T0+H);x.stroke();x.setLineDash([]);x.globalAlpha=1;
      x.lineWidth=2;x.beginPath();x.arc(sx,sy,rOn+4*k,0,TAU);x.stroke();
      C3.tag(x,fmtN(num(sel,prop)),L0-2,sy,w,h,{font:f(11,700,'--mono'),bg:ink,fg:paper,ax:'right',ay:'middle',pad:4})}
    /* hover: a tooltip with the value, or "no value" over a hatched column */
    if(hov>0&&hov!==sel&&vis(hov)){const hx=X(hov),hy=Y(num(hov,prop));x.strokeStyle=ink;x.lineWidth=1.5;x.beginPath();x.arc(hx,hy,rOn+2,0,TAU);x.stroke();
      C3.tag(x,`${E(hov).s} · ${fmtv(hov,prop)}`,hx,hy-rOn-6,w,h,{font:f(11.5,700),bg:ink,fg:paper})}
    else if(hov<0)C3.tag(x,`${E(-hov).s} · no value in this data set`,X(-hov),T0+H*.5,w,h,{font:f(11.5,700),bg:mut,fg:paper})}
  function near(ev){if(!geo)return 0;const{x:mx,y:my}=ptr(c,ev);let best=0,bd=22*FK();
    pts.forEach(([q,v])=>{if(!vis(q))return;const d=Math.hypot(geo.X(q)-mx,geo.Y(v)-my);if(d<bd){bd=d;best=q}});
    if(!best){const q=Math.round((mx-geo.L0)/geo.W*zmax+.5);if(q>=1&&q<=zmax&&Math.abs(geo.X(q)-mx)<geo.W/zmax/2&&my>geo.T0&&my<geo.T0+geo.H&&num(q,prop)==null)return -q}return best}
  c.addEventListener('pointermove',e=>{const q=near(e);if(q!==hov){hov=q;L.kick()}});
  c.addEventListener('pointerleave',()=>{hov=0;L.kick()});
  c.addEventListener('click',e=>{const q=near(e);if(q>0){sel=q;read(q);L.kick()}else if(q<0){sel=0;rE.v.textContent=`${E(-q).name} · Z = ${-q}`;rP.v.textContent=posTxt(-q);rV.v.textContent='no value in this data set';L.kick()}});
  /* the arrow keys step through the points; stopPropagation keeps them from also turning the slide or the page */
  cv.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();e.stopPropagation();const zs=pts.map(p=>p[0]).filter(vis);let i=zs.indexOf(sel);
    i=e.key==='Home'?0:e.key==='End'?zs.length-1:i<0?0:Math.max(0,Math.min(zs.length-1,i+(e.key==='ArrowRight'?1:-1)));sel=zs[i];read(sel);L.kick()});
  /* every text each readout can show, so the plot keeps one height whichever point is chosen */
  const zs=[...Array(zmax)].map((_,i)=>i+1);
  rE.hold(['click a point',...zs.flatMap(k=>[`${E(k).name} · Z = ${k}`,`${E(k).s} · Z = ${k}`])]);rP.hold(['–',...zs.map(posTxt)]);
  rV.hold(['–','hidden: estimate it','no value in this data set',...props.flatMap(p=>zs.filter(k=>num(k,p)!=null).map(k=>fmtv(k,p)))]);
  const L=loop(c,draw);upd();
  return{set prop(p){prop=p;upd()},select(k){sel=k;read(k);L.kick()}}};

/* ---------- 3. Group plot: one property for the members of a family, as bars; hide one member to predict it ----------
   opts: zs (Z list, top of the group first), prop (any META key, including mp, bp, d), hide (Z), aspect.
   Under each bar: the period when the set is one group, the group when it is one period, otherwise the group. */
U2.groupPlot=function(root,opts={}){const o=opt(root,opts);root.classList.add('sim','gplot');
  const slide=!!root.closest('.slide'),SK=slide?1.12:1,f=(px,wt,fam)=>F(px*SK,wt,fam);
  const zs=list(o.zs).map(Number),prop=o.prop||'mp',m=META[prop],hide=+o.hide||0;let est=null,shown=!hide,hov=-1;
  const{c}=shell(root,+o.aspect||.48,`Bar chart: ${m.name.toLowerCase()} of ${zs.map(k=>E(k).name.toLowerCase()).join(', ')}`);
  const vals=zs.map(k=>num(k,prop));
  let lo=Math.min(0,...vals.filter(v=>v!=null)),hi=Math.max(0,...vals.filter(v=>v!=null));const pad=(hi-lo)*.12||1;lo=lo<0?lo-pad:0;hi=hi>0?hi+pad:0;
  const fmtN=v=>m.step<1?(m.step<.1?v.toFixed(2):v.toFixed(1)):String(Math.round(v)).replace('-','−');
  const oneG=zs.every(q=>group(q)===group(zs[0]));
  const sub=q=>oneG?'period '+period(q):'group '+group(q);
  const msg=sayBox();
  if(hide){const est0=el('div','est');const r=el('input');r.type='range';r.min=lo;r.max=hi;r.step=m.step;r.value=(lo+hi)/2;r.setAttribute('aria-label',`Your estimate for ${E(hide).name}`);
    const out=el('output','',`?${m.unit?' '+m.unit:''}`);const rev=btn('Reveal','btn primary');est0.append(el('span','lab',`Your estimate for <span class="chem">${E(hide).s}</span>`),r,out,rev);root.append(est0,msg);
    r.oninput=()=>{est=+r.value;out.textContent=fmtN(est)+(m.unit?' '+m.unit:'');if(shown)judge();L.kick()};
    rev.onclick=()=>{if(est==null){msg.show('Move the slider to make your estimate first.');return}shown=true;rev.disabled=true;L.kick();judge()};
    const judge=()=>{
      const v=num(hide,prop),i=zs.indexOf(hide),a=vals[i-1],b=vals[i+1],between=a!=null&&b!=null&&(v-a)*(v-b)<=0,eb=a!=null&&b!=null&&(est-a)*(est-b)<=0;
      msg.show(`Reference value for ${E(hide).name.toLowerCase()}: <b>${fmtv(hide,prop)}</b> (${m.src}). Your estimate: ${fmtN(est)}${m.unit?' '+m.unit:''}. `+
        (between?(eb?'Your estimate sits between the neighbors, as the trend suggests. ':'The value sits between its neighbors; an estimate between them would have followed the trend. '):'')+
        'A family trend gives a likely range, not an exact value.',eb||!between?'ok':'')}}
  root.append(el('p','simnote',`${m.name} (${m.unit}). Source: ${m.src}.${hide?' The hidden value is a reference value, not a measurement you made.':''}`));
  let geo=null;
  /* temperatures below 0 °C: 0 °C is not a true zero, so the bars rise from the bottom of the axis (a higher temperature is a
     taller bar) and 0 °C is a dashed reference line. Every other property keeps its bars on zero. */
  const temp=m.unit==='°C'&&lo<0,up=v=>temp||v>=0;
  function draw(){const{x,w,h}=fit(c);const k=FK()*SK,L0=64*k,R0=12*k,T0=26*k,B0=48*k,W=w-L0-R0,H=h-T0-B0,Y=v=>T0+H*(hi-v)/(hi-lo),y0=Y(0),base=temp?T0+H:y0;
    const ink=css('--ink'),mut=css('--muted'),acc=css('--accent'),warm=css('--warm'),paper=css('--paper'),line=css('--line');
    x.lineWidth=1;x.font=f(11.5,600,'--mono');x.textAlign='right';x.textBaseline='middle';
    ticks(lo,hi,5).forEach(v=>{const y=Y(v);x.strokeStyle=line;x.beginPath();x.moveTo(L0,y);x.lineTo(L0+W,y);x.stroke();x.fillStyle=mut;x.fillText(tickTxt(v),L0-8*k,y)});
    x.strokeStyle=mut;x.lineWidth=1.25;x.beginPath();x.moveTo(L0,T0);x.lineTo(L0,T0+H);x.stroke();
    x.strokeStyle=ink;x.globalAlpha=.7;x.lineWidth=1.5;if(temp)x.setLineDash([6,4]);x.beginPath();x.moveTo(L0,y0);x.lineTo(L0+W,y0);x.stroke();x.setLineDash([]);
    if(temp){x.beginPath();x.moveTo(L0,base);x.lineTo(L0+W,base);x.stroke()}x.globalAlpha=1;
    x.save();x.translate(15*k,T0+H/2);x.rotate(-Math.PI/2);x.textAlign='center';x.textBaseline='middle';x.fillStyle=ink;x.font=f(12,700);x.fillText(`${m.name} (${m.unit})`,0,0);x.restore();
    const bw=W/zs.length;geo={L0,bw,T0,H};let youTag=null;x.font=f(11,600,'--mono');
    const tight=Math.max(...zs.map(q=>x.measureText(sub(q)).width))+14*k>bw,subT=q=>tight?String(oneG?period(q):group(q)):sub(q);
    if(tight){x.fillStyle=mut;x.textAlign='right';x.textBaseline='top';x.fillText(oneG?'period':'group',L0-8*k,T0+H+27*k)}
    zs.forEach((q,i)=>{const cx=L0+bw*(i+.5),v=vals[i],wd=Math.min(bw*.58,96*k),rr=Math.min(6*k,wd/4);let clash=false;
      if(i===hov){x.fillStyle=css('--sunk');x.fillRect(cx-bw/2+2,T0,bw-4,H)}
      x.fillStyle=ink;x.font=f(16,800,'--display');x.textAlign='center';x.textBaseline='top';x.fillText(E(q).s,cx,T0+H+7*k);
      x.fillStyle=mut;x.font=f(11,600,'--mono');x.fillText(subT(q),cx,T0+H+27*k);
      if(v==null){x.fillStyle=mut;x.font=f(11.5,600);x.textBaseline='bottom';x.fillText('no value',cx,base-4);return}
      if(q===hide&&!shown){const top=up(v)?T0+2:y0,bot=up(v)?base:T0+H-2;x.fillStyle=css('--warm-soft')||paper;x.globalAlpha=.6;x.fillRect(cx-wd/2,top,wd,bot-top);x.globalAlpha=1;
        x.setLineDash([6,4]);x.strokeStyle=warm;x.lineWidth=2;x.strokeRect(cx-wd/2,top,wd,bot-top);x.setLineDash([]);
        x.fillStyle=warm;x.font=f(28,800,'--display');x.textBaseline='middle';
        /* the question mark keeps clear of the estimate line and its tag: it moves to the middle of the larger part of the box */
        const mid=(top+bot)/2,ye=est!=null?Y(est):NaN,qy=Math.abs(ye-mid)<40*k?(ye-top>bot-ye?(top+ye-22*k)/2:(ye+22*k+bot)/2):mid;x.fillText('?',cx,qy)}
      else{const y=Y(v),t=Math.min(y,base),hh=Math.abs(base-y);x.fillStyle=q===hide?warm:acc;x.globalAlpha=q===hide?.92:.85;x.beginPath();
        if(x.roundRect)x.roundRect(cx-wd/2,t,wd,hh,up(v)?[rr,rr,0,0]:[0,0,rr,rr]);else x.rect(cx-wd/2,t,wd,hh);x.fill();x.globalAlpha=1;
        x.font=f(12.5,700,'--mono');const lh=12.5*k*1.3,o0=up(v)?y-4-lh:y+4,yE=q===hide&&est!=null?Y(est):NaN;clash=yE>o0-6&&yE<o0+lh+6;
        const ly=clash?(up(v)?Math.min(y,yE)-6*k:Math.max(y,yE)+6*k):(up(v)?y-4:y+4);
        x.fillStyle=ink;x.textBaseline=up(v)?'bottom':'top';x.fillText(fmtv(q,prop).replace(' '+m.unit,''),cx,ly)}
      if(q===hide&&est!=null){const y=Y(est);x.strokeStyle=ink;x.lineWidth=2.5;if(shown)x.setLineDash([5,4]);x.beginPath();x.moveTo(cx-wd/2-8*k,y);x.lineTo(cx+wd/2+8*k,y);x.stroke();x.setLineDash([]);
        const ab=clash?!up(v):shown&&v!=null?y<Y(v):y>T0+H/2;youTag=[`you: ${fmtN(est)}`,cx,ab?y-5*k:y+5*k,ab?'bottom':'top']}});
    if(youTag)C3.tag(x,youTag[0],youTag[1],youTag[2],w,h,{font:f(11,700),bg:ink,fg:paper,ay:youTag[3],pad:4});
    if(hov>=0&&!(zs[hov]===hide&&!shown)&&vals[hov]!=null){const q=zs[hov],t=`${E(q).name}: ${fmtv(q,prop)}`,ft=f(11.5,700);x.font=ft;const hw=x.measureText(t).width/2+9*k;
      C3.tag(x,t,Math.max(L0+hw,Math.min(L0+W-hw,L0+bw*(hov+.5))),T0-2*k,w,h,{font:ft,bg:ink,fg:paper,ay:'bottom'})}}
  c.addEventListener('pointermove',e=>{if(!geo)return;const i=Math.floor((ptr(c,e).x-geo.L0)/geo.bw),n=i>=0&&i<zs.length?i:-1;if(n!==hov){hov=n;L.kick()}});
  c.addEventListener('pointerleave',()=>{hov=-1;L.kick()});
  const L=loop(c,draw);
  return{redraw:()=>L.kick()}};
})();
