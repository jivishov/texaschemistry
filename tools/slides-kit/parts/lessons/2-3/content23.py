# Lesson 2.3's content module for gen_slides.py (plan section 2: the deck computes every product, sum, average, plain mean, count and
# check option value in code; nothing derived is typed by hand). The isotope data are the lesson sheet's "Data the deck may use" (the
# reading's ISO23 and JAR, as sims.html holds them), typed once with the reading's digits as strings; every derived number is worked here.
# nb_text, nb_html and optli are copied from parts/lessons/2-2/content22.py (2.1's); eqline from parts/lessons/8-6/gen_slides.py. Lessons
# never import each other; facts.js recomputes all of this independently from the reading itself.
import html as H, re

# a quantity never breaks across lines on screen (2.1's nb_text): a number and its unit joined with a non-breaking space (2.3 adds "u"),
# an operation "0.7576 + 0.2424" kept together. Fix round 01a adds three: a number and the short noun after it ("76 chlorine-35",
# "100 chlorine", "9 two-point"); a sentence's last short number (six characters or fewer) and the word before it ("add up to 1.",
# "about 1 u."); every isotope name ("magnesium-26") in a no-wrap span, so it never breaks at its hyphen.
NOUN = r'(?:[a-z]+-\d+|atoms?|protons?|neutrons?|electrons?|baskets?|points?|masses|times|copper|chlorine|boron|magnesium|two-point|three-point|atomic|finger|isotopes?|ions?)'
# the sentence's last short number: joined to the word before it; when that word is a short function word ("to", "of", "by"), the word
# before that joins too, twice at most ("add up to 1.", "a mass of 35.45 u?", "dividing by 100.")
TAILNUM = re.compile(r"(?<=[A-Za-z'’]) (\d[\d,]*(?:\.\d+)?)(%?(?:&nbsp;[^\s<]+?)?[.?!])(?=\s|$)")
FUNC = {'to', 'of', 'by', 'at', 'is', 'as', 'in', 'on', 'up', 'be', 'a', 'an', 'the'}
def tail_join(t):
    pos = set()
    for m in TAILNUM.finditer(t):
        if len(m.group(1)) > 6:
            continue
        sp = m.start()
        pos.add(sp)
        for _ in range(2):
            ws = t.rfind(' ', 0, sp) + 1
            if ws == 0 or t[ws:sp].lower() not in FUNC:
                break
            pw = t[t.rfind(' ', 0, ws - 1) + 1:ws - 1]
            if not re.fullmatch(r"[A-Za-z'’]{2,}", pw):
                break
            sp = ws - 1
            pos.add(sp)
    return ''.join('&nbsp;' if i in pos else c for i, c in enumerate(t))
def nb_text(t):
    t = re.sub(r'(\d\.?) (g|nm|s|%|u)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(\d) : (\d)', r'\1&nbsp;:&nbsp;\2', t)
    t = re.sub(r'(?<![\w.,-])(\d[\d.,]*) (' + NOUN + r')(?![\w-])', r'\1&nbsp;\2', t)
    t = tail_join(t)
    t = re.sub(r"(?<![\w-])([A-Za-z]+-\d+(?:'s|’s|&#x27;s)?)(?![\w-])", r'<span class="isn">\1</span>', t)
    return t
# a feedback line (data-fb, shown on a click): the same joins as characters, since the attribute is escaped
def nb_fb(t):
    return nb_text(t).replace('&nbsp;', '\u00a0')
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            out.append(part)
        else:
            out.append(part if skip else nb_text(part))
    return ''.join(out)

def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(nb_fb(f), quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out

# an equation line (8.6's eqline()): it breaks only right after an "=", each side a no-wrap span
def eqline(s):
    parts = s.split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))

# ---------- the data (lesson sheet, "Data the deck may use"; the reading's ISO23): mass number, isotopic mass, percent, as printed ----------
ISO = {
    'Cl': ('chlorine', [(35, '34.968853', '75.76'), (37, '36.965903', '24.24')]),
    'Mg': ('magnesium', [(24, '23.985042', '78.99'), (25, '24.985837', '10.00'), (26, '25.982593', '11.01')]),
    'B': ('boron', [(10, '10.012937', '19.9'), (11, '11.009305', '80.1')]),
    'Cu': ('copper', [(63, '62.929598', '69.15'), (65, '64.927790', '30.85')]),
    'Br': ('bromine', [(79, '78.9183376', '50.69'), (81, '80.9162897', '49.31')]),
}
JAR = {'Cl': [76, 24]}          # the reading's JAR: 76 chlorine-35 and 24 chlorine-37 of 100 atoms
GAME = [(2, 9), (3, 3)]         # the hook: 9 two-point and 3 three-point baskets
N_IONS = 10000                  # slide 7's detector count (the deck's own number, plan call 10)

def name(s, i): return f'{ISO[s][0]}-{ISO[s][1][i][0]}'
def Name(s, i): n = name(s, i); return n[0].upper() + n[1:]
def mass(s, i): return float(ISO[s][1][i][1])
def pct(s, i): return float(ISO[s][1][i][2])
def frac_str(p):
    # "75.76" -> "0.7576", "10.00" -> "0.1000", "19.9" -> "0.199": the percent's own digits, divided by 100
    a, b = (p.split('.') + [''])[:2]
    d = (a.rjust(2, '0') + b)
    s = '0.' + d
    assert abs(float(s) - float(p) / 100) < 1e-12, (p, s)
    return s
def frac(s, i): return float(ISO[s][1][i][2]) / 100
def f2(v): return f'{v:.2f}'
def f4(v): return f'{v:.4f}'
def comma(v, d=2): return f'{v:,.{d}f}'
def r4(v): return round(v + 0.0, 4)
def avg(s): return sum(frac(s, i) * mass(s, i) for i in range(len(ISO[s][1])))
def mean(s): return sum(mass(s, i) for i in range(len(ISO[s][1]))) / len(ISO[s][1])
def products(s): return [r4(frac(s, i) * mass(s, i)) for i in range(len(ISO[s][1]))]
def frac_sum(s): return round(sum(frac(s, i) for i in range(len(ISO[s][1]))), 10)

# the worked lines (slide 9): the fractions' sum, the products, the sum of the rounded products and its two-decimal value
def statement(s):
    return ' '.join(f'{Name(s, i)}: {ISO[s][1][i][1]} u at {ISO[s][1][i][2]}%.' for i in range(len(ISO[s][1])))
# fix round 01a: the same data, one isotope per line (each sentence a block span; the text keeps its spaces)
def statement_lines(s):
    return ' '.join(f'<span class="il">{Name(s, i)}: {ISO[s][1][i][1]} u at {ISO[s][1][i][2]}%.</span>' for i in range(len(ISO[s][1])))
def fr_line(s):
    assert frac_sum(s) == 1, (s, frac_sum(s))
    return ' + '.join(frac_str(ISO[s][1][i][2]) for i in range(len(ISO[s][1]))) + ' = 1'
def prod_line(s, i):
    return f'{frac_str(ISO[s][1][i][2])} × {ISO[s][1][i][1]} u = {f4(products(s)[i])} u'
def prod_list(s):
    P = products(s)
    return ', '.join(f'{f4(v)} u' for v in P[:-1]) + f' and {f4(P[-1])} u'
def sum_value(s): return round(sum(products(s)), 4)
def sum_line(s):
    P = products(s)
    return ' + '.join(f'{f4(v)} u' for v in P) + f' = {f4(sum_value(s))} u, about {f2(sum_value(s))} u'
for s, (sv, a2) in {'Cl': ('35.4529', '35.45'), 'Mg': ('24.3051', '24.31'), 'B': ('10.8111', '10.81')}.items():
    assert f4(sum_value(s)) == sv and f2(sum_value(s)) == a2 and f2(avg(s)) == a2, s
assert [f4(v) for v in products('Cl')] == ['26.4924', '8.9605'] and [f4(v) for v in products('Mg')] == ['18.9458', '2.4986', '2.8607']
assert [f4(v) for v in products('B')] == ['1.9926', '8.8185']
# the most abundant isotope of each worked element (the sense check)
def top(s): return max(range(len(ISO[s][1])), key=lambda i: pct(s, i))

# boron's check (slide 9): the plain mean, the mass numbers' average, the answer, the undivided percents (m-r7's 1,081 u)
B_MEAN = mean('B')
B_MASSNUM = sum(frac('B', i) * ISO['B'][1][i][0] for i in range(2))
B_UNDIV = sum(pct('B', i) * mass('B', i) for i in range(2))
B_OPTS = [f'{f2(B_MEAN)} u', f'{f2(B_MASSNUM)} u', f'{f2(avg("B"))} u', f'{comma(B_UNDIV, 0)} u']
assert B_OPTS == ['10.51 u', '10.80 u', '10.81 u', '1,081 u'], B_OPTS

# chlorine, copper, bromine: averages and plain means (slides 4, 8, 10, 15, 17)
CL_AVG, CL_MEAN = f2(avg('Cl')), f2(mean('Cl'))
CU_AVG, CU_MEAN, CU65 = f2(avg('Cu')), f2(mean('Cu')), f2(mass('Cu', 1))
BR_AVG = f2(avg('Br'))
assert (CL_AVG, CL_MEAN, CU_AVG, CU_MEAN, CU65, BR_AVG) == ('35.45', '35.97', '63.55', '63.93', '64.93', '79.90')
def m2(s, i): return f2(mass(s, i))

# the jar (slide 8): each count × its mass, the total, the average over 100 atoms (the bench draws these lines on the canvas)
JAR_PROD = [JAR['Cl'][i] * mass('Cl', i) for i in range(2)]
JAR_SUM = round(JAR_PROD[0], 2) + round(JAR_PROD[1], 2)
JAR_AVG = (JAR_PROD[0] + JAR_PROD[1]) / 100
assert comma(JAR_PROD[0]) == '2,657.63' and comma(JAR_PROD[1]) == '887.18' and comma(JAR_SUM) == '3,544.81' and f2(JAR_AVG) == '35.45'
# the detector's counts of 10,000 ions (slide 7)
COUNTS = [round(N_IONS * frac('Cl', i)) for i in range(2)]
assert COUNTS == [7576, 2424]
# the hook (slide 2)
G_TOTAL = sum(v * n for v, n in GAME); G_N = sum(n for _, n in GAME); G_AVG = G_TOTAL / G_N; G_HALF = (GAME[0][0] + GAME[1][0]) / 2
assert (G_TOTAL, G_N, G_AVG, G_HALF) == (27, 12, 2.25, 2.5)
# the grade analogy (slide 8's notes, the reading's): 0.70 × 90 + 0.30 × 60 against the plain mean
GRADE = round(0.70 * 90 + 0.30 * 60, 6); GRADE_MEAN = (90 + 60) / 2
assert (GRADE, GRADE_MEAN) == (81, 75)
# the fractions of m-r5 (slide 8's answer line)
CL_FR = fr_line('Cl')
assert CL_FR == '0.7576 + 0.2424 = 1'
