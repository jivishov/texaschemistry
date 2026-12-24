#!/bin/bash
# the README's xcheck dry runs (5.1, 5.4, 5.5, 6.1 to 6.6, 7.1, 2.1) to $1; the 3.1 dry run to $2
cd /home/user/texaschemistry/tools/slides-kit
OUTF=$1; : > $OUTF
run() { echo "=== $1" >> $OUTF; XCHECK="$2" node audits/xcheck.js --dry >> $OUTF 2>&1; echo "exit $?" >> $OUTF; }
run 5.1 '[{"lesson": "5.1", "blueprint": "../../unit5/blueprint.html", "section": "l51", "next": "l52", "form": "unit5", "teks_rows": {"C.8(A)": ["5.1.1", "5.1.2"], "C.8(B)": ["5.1.3", "5.1.4"]}, "objectives": ["5.1.1", "5.1.2", "5.1.3", "5.1.4"]}]'
run 5.4 '[{"lesson": "5.4", "blueprint": "../../unit5/blueprint.html", "section": "l54", "next": "l55", "form": "unit5", "teks_rows": {"C.8(C)": ["5.4.1", "5.4.2", "5.4.3"]}, "objectives": ["5.4.1", "5.4.2", "5.4.3"]}]'
run 5.5 '[{"lesson": "5.5", "blueprint": "../../unit5/blueprint.html", "section": "l55", "next": "case", "form": "unit5", "teks_rows": {"C.8(D)": ["5.5.1", "5.5.2", "5.5.3"]}, "objectives": ["5.5.1", "5.5.2", "5.5.3"]}]'
run 6.1 '[{"lesson": "6.1", "blueprint": "../../unit6/blueprint.html", "section": "l61", "next": "l62", "form": "unit6", "teks_rows": {"C.9(A)": ["6.1.1", "6.1.2", "6.1.3", "6.1.4"]}, "objectives": ["6.1.1", "6.1.2", "6.1.3", "6.1.4"]}]'
run 6.2 '[{"lesson": "6.2", "blueprint": "../../unit6/blueprint.html", "section": "l62", "next": "l63", "form": "unit6", "teks_rows": {"C.9(A)": ["6.2.1", "6.2.2", "6.2.3"]}, "objectives": ["6.2.1", "6.2.2", "6.2.3"]}]'
run 6.3 '[{"lesson": "6.3", "blueprint": "../../unit6/blueprint.html", "section": "l63", "next": "l64", "form": "unit6", "teks_rows": {"C.9(B)": ["6.3.1", "6.3.2", "6.3.3"]}, "objectives": ["6.3.1", "6.3.2", "6.3.3"]}]'
run 6.4 '[{"lesson": "6.4", "blueprint": "../../unit6/blueprint.html", "section": "l64", "next": "l65", "form": "unit6", "teks_rows": {"C.9(C)": ["6.4.1", "6.4.2", "6.4.3"]}, "objectives": ["6.4.1", "6.4.2", "6.4.3"]}]'
run 6.5 '[{"lesson": "6.5", "blueprint": "../../unit6/blueprint.html", "section": "l65", "next": "l66", "form": "unit6", "teks_rows": {"C.9(D)": ["6.5.1", "6.5.2"], "C.9(C)": ["6.5.3"]}, "objectives": ["6.5.1", "6.5.2", "6.5.3"]}]'
run 6.6 '[{"lesson": "6.6", "blueprint": "../../unit6/blueprint.html", "section": "l66", "next": "case", "form": "unit6", "teks_rows": {"C.9(C)": ["6.6.1", "6.6.2", "6.6.3"]}, "objectives": ["6.6.1", "6.6.2", "6.6.3"]}]'
run 7.1 '[{"lesson": "7.1", "blueprint": "../../unit7/blueprint.html", "section": "l71", "next": "l72", "form": "unit6", "teks_rows": {"C.10(A)": ["7.1.1", "7.1.2", "7.1.3"]}, "objectives": ["7.1.1", "7.1.2", "7.1.3"]}]'
run 2.1 '[{"lesson": "2.1", "blueprint": "../../unit2/blueprint.html", "section": "l21", "next": "l25", "form": "unit2", "teks_rows": {"C.6(A)": ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6"]}, "objectives": ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6"]}]'
OUTF=$2; : > $OUTF
run 3.1 '[{"lesson": "3.1", "blueprint": "../../unit3/blueprint.html", "section": "l31", "next": "l32", "form": "unit5", "teks_rows": {"C.5(A)": ["3.1.1", "3.1.2", "3.1.3", "3.1.4"], "C.5(C)": ["3.1.5"]}, "objectives": ["3.1.1", "3.1.2", "3.1.3", "3.1.4", "3.1.5"]}]'
