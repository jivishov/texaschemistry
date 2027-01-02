# Lesson 2.4's content module for gen_slides.py (plan section 2: the deck computes every frequency, wavelength, photon energy, ratio,
# drop and check option in code; nothing derived is typed by hand). The data are the lesson sheet's "Data the deck may use" (the
# reading's U2.C, U2.H, the table "Light across the spectrum", SPEC and the drop table), typed once; every derived number is worked here
# with the reading's rounding (three significant figures, each step from the rounded value a student carries).
# nb_text, nb_fb, nb_html, optli and eqline are adapted from parts/lessons/2-3/content23.py (2.1's nb_text, 8.6's eqline): a number and
# its unit joined, a power of ten held whole ("4.57 × 10¹⁴ Hz" in one no-wrap span), a drop "n = 3 → 2" and a short formula ("c = λf")
# joined. Lessons never import each other; facts.js recomputes all of this independently from the reading itself.
# Text in this module writes a power of ten as "10^14" or "10^−19" (U+2212): nb_text turns it into 10<sup>14</sup> on the slides and
# uni() into 10¹⁴ in the notes.
import html as H, re

# ---------- the no-break joins ----------
UNITS = r'(?:m/nm|m/s|J·s|MHz|GHz|Hz|nm|cm|J|m|s|%)'
NOUN = r'(?:times|lines?|photons?|drops?|cases|lamps|levels?|tops|packets?|seconds?|waves?)'
SUPC = str.maketrans('0123456789−+', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺')
def uni(t):
    # the notes' form: 10^−19 -> 10⁻¹⁹, E_photon -> E(photon)
    t = re.sub(r'10\^([−+]?\d+)', lambda m: '10' + m.group(1).translate(SUPC), t)
    return t
def p10(t):
    # a power of ten with its mantissa and its unit, one no-wrap span: "4.57 × 10^14 Hz", "10^−9 m/nm"
    def rep(m):
        mant, exp, unit = m.group(1), m.group(2), m.group(3)
        s = (f'{mant}&nbsp;×&nbsp;' if mant else '') + f'10<sup>{exp}</sup>' + (f'&nbsp;{unit}' if unit else '')
        return f'<span class="p10">{s}</span>'
    return re.sub(r'(?:(\d+(?:\.\d+)?) × )?10\^([−+]?\d+)(?: (' + UNITS + r')(?![\w/·]))?', rep, t)
def nb_text(t):
    t = p10(t)
    t = re.sub(r'(\d) (' + UNITS + r')(?![\w/·])', r'\1&nbsp;\2', t)
    t = re.sub(r'(?<![\w])n = (\d+) → (\d+)', r'n&nbsp;=&nbsp;\1&nbsp;→&nbsp;\2', t)
    t = re.sub(r'(?<![\w])n = (\d+)', r'n&nbsp;=&nbsp;\1', t)
    t = re.sub(r'(?<![\w>])([A-Za-zλ]) = ([A-Za-zλ]{1,2}(?: ÷ [A-Za-zλ])?)(?![\w])', lambda m: m.group(1) + '&nbsp;=&nbsp;' + m.group(2).replace(' ', '&nbsp;'), t)
    t = re.sub(r'(\S) ([÷×−=+]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(?<![\w.,-])(\d[\d.,]*) (' + NOUN + r')(?![\w-])', r'\1&nbsp;\2', t)
    t = re.sub(r'\b(slides?) (\d+)', r'\1&nbsp;\2', t)
    return t
def nb_fb(t):
    # a feedback line (data-fb, shown on a click through innerHTML): the same joins as characters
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

# ---------- the data (lesson sheet, "Data the deck may use"; the reading's U2.C, U2.H, its table, SPEC and drop table) ----------
C = 2.998e8                 # U2.C, m/s
H_ = 6.626e-34              # U2.H, J·s
E1 = -2.18e-18              # U2.En: E_n = −2.18 × 10⁻¹⁸ J ÷ n² (Honors: drawing and the drops only, never printed as a level)
NM = {'red': '656.3', 'bg': '486.1', 'bv': '434.0', 'vi': '410.2', 'na': '589.0', 'na2': '589.6', 'tv': '940', 'uv': '254'}
KUT_MHZ = '90.5'            # KUT radio, Austin: 90.5 MHz
MW_GHZ = '2.45'             # the microwave oven: 2.45 GHz
HG = ['404.7', '435.8', '546.1', '577.0', '579.1']   # mercury (SPEC.Hg)
HE_SUN = '587.6'            # helium's 1868 line in sunlight
LI_NM = '670.8'             # lithium's strong line (the reading's text)

# ---------- the arithmetic (three significant figures, the reading's way) ----------
def sig(v, n=3):
    # (mantissa string, exponent) of v to n significant figures: 4.5680e14 -> ('4.57', 14)
    e = int(f'{abs(v):e}'.split('e')[1])
    m = round(abs(v) / 10 ** e + 1e-9, n - 1)   # half up (2.18 × 0.75 = 1.635 -> 1.64, the reading)
    if m >= 10: m /= 10; e += 1
    return (('-' if v < 0 else '') + f'{m:.{n-1}f}', e)
def val(v, n=3):
    m, e = sig(v, n)
    return float(m) * 10 ** e
def P(v, n=3):
    # "4.57 × 10^14" (the slide markup; nb_text and uni turn it into superscripts)
    m, e = sig(v, n)
    return f'{m} × 10^{str(e).replace("-", "−")}'
def nm_m(s):
    # a wavelength in nm to meters with the reading's digits: '656.3' -> ('6.563', −7), '254' -> ('2.54', −7), '940' -> ('9.40', −7)
    v = float(s) * 1e-9
    d = len(s.replace('.', '').lstrip('0'))
    return sig(v, max(d, 3))
def m_str(s):
    m, e = nm_m(s)
    return f'{m} × 10^{str(e).replace("-", "−")}'
def f_of_nm(s):
    m, e = nm_m(s)
    return C / (float(m) * 10 ** e)
def lam_of_f(f): return C / f
def E_of_f(f): return H_ * f
def dE(n, k=2): return E1 / (n * n) - E1 / (k * k)   # the photon energy of the drop n -> k (positive)

# §2.4.2 worked examples (slide 8): hydrogen's red line, the sodium lamp, the microwave oven
F_RED = val(f_of_nm(NM['red']))          # 4.57 × 10^14 Hz
F_NA = val(f_of_nm(NM['na']))            # 5.09 × 10^14 Hz
F_MW = float(MW_GHZ) * 1e9               # 2.45 × 10^9 Hz
L_MW = val(lam_of_f(F_MW))               # 0.122 m
L_MW_SLIP_FC = val(F_MW / C)             # 8.17 m: f ÷ c
L_MW_SLIP_GHZ = val(C / float(MW_GHZ))   # 1.22 × 10^8 m: GHz not changed to Hz
assert P(F_RED) == '4.57 × 10^14' and P(F_NA) == '5.09 × 10^14' and f'{L_MW:.3f}' == '0.122'
assert f'{L_MW_SLIP_FC:.2f}' == '8.17' and P(L_MW_SLIP_GHZ) == '1.22 × 10^8'
assert m_str(NM['red']) == '6.563 × 10^−7' and m_str(NM['na']) == '5.890 × 10^−7' and m_str(NM['uv']) == '2.54 × 10^−7'
L_MW_CM = f'{L_MW * 100:.1f}'            # 12.2 cm
assert L_MW_CM == '12.2'

# §2.4.3 worked examples (slide 10): E = hf from the rounded f; the germicidal lamp; its slips
F_VI = val(f_of_nm(NM['vi']))            # 7.31 × 10^14 Hz
E_RED = val(E_of_f(F_RED))               # 3.03 × 10^−19 J
E_VI = val(E_of_f(F_VI))                 # 4.84 × 10^−19 J
F_UV = val(f_of_nm(NM['uv']))            # 1.18 × 10^15 Hz
E_UV = val(E_of_f(F_UV))                 # 7.82 × 10^−19 J
E_UV_SLIP_NM = val(E_of_f(val(C / float(NM['uv']))))   # 7.82 × 10^−28 J: 254 nm used as meters
assert P(F_VI) == '7.31 × 10^14' and P(E_RED) == '3.03 × 10^−19' and P(E_VI) == '4.84 × 10^−19'
assert P(F_UV) == '1.18 × 10^15' and P(E_UV) == '7.82 × 10^−19' and P(E_UV_SLIP_NM) == '7.82 × 10^−28'
UV_RED = E_UV / E_RED                    # 2.58: "about 2.6 times"
assert f'{UV_RED:.2f}' == '2.58' and f'{UV_RED:.1f}' == '2.6'

# the table "Light across the spectrum" (slide 11): each row's λ, f = c ÷ λ (or λ = c ÷ f) and E = hf, from the rounded f
F_KUT = float(KUT_MHZ) * 1e6
F_TV = val(f_of_nm(NM['tv']))
def row(src, lam, f):
    return (src, lam, P(f), P(val(E_of_f(f))))
TABLE = [row('KUT radio, Austin', f'{val(lam_of_f(F_KUT)):.2f} m', F_KUT), row('Microwave oven', f'{L_MW_CM} cm', F_MW),
         row('TV remote (infrared)', f'{NM["tv"]} nm', F_TV), row('Hydrogen red line', f'{NM["red"]} nm', F_RED),
         row('Hydrogen violet line', f'{NM["vi"]} nm', F_VI), row('Germicidal UV lamp', f'{NM["uv"]} nm', F_UV)]
assert [r[1:] for r in TABLE] == [('3.31 m', '9.05 × 10^7', '6.00 × 10^−26'), ('12.2 cm', '2.45 × 10^9', '1.62 × 10^−24'),
    ('940 nm', '3.19 × 10^14', '2.11 × 10^−19'), ('656.3 nm', '4.57 × 10^14', '3.03 × 10^−19'), ('410.2 nm', '7.31 × 10^14', '4.84 × 10^−19'),
    ('254 nm', '1.18 × 10^15', '7.82 × 10^−19')], TABLE
E_KUT = val(E_of_f(F_KUT))
UV_KUT = E_UV / E_KUT                    # 1.30 × 10^7: "over ten million times"
assert UV_KUT > 1e7 and P(UV_KUT) == '1.30 × 10^7'

# the warm-up (slide 13): KUT's wavelength and its two slips
L_KUT = val(lam_of_f(F_KUT))             # 3.31 m
L_KUT_SLIP_FC = val(F_KUT / C)           # 0.302 m: f ÷ c
L_KUT_SLIP_MHZ = val(C / float(KUT_MHZ)) # 3.31 × 10^6 m: 90.5 Hz
assert f'{L_KUT:.2f}' == '3.31' and f'{L_KUT_SLIP_FC:.3f}' == '0.302' and P(L_KUT_SLIP_MHZ) == '3.31 × 10^6'

# §2.4.5 the drops to n = 2 (slides 16 and 17): photon energies from E_n, then f = E ÷ h and λ = c ÷ f from the rounded values
DROPS = {n: val(dE(n)) for n in (3, 4, 5, 6)}
assert [P(DROPS[n]) for n in (3, 4, 5, 6)] == ['3.03 × 10^−19', '4.09 × 10^−19', '4.58 × 10^−19', '4.84 × 10^−19']
def drop_work(n):
    E = DROPS[n]; f = val(E / H_); lam = val(C / f)
    return E, f, lam, round(lam * 1e9)
W32, W42, W52 = drop_work(3), drop_work(4), drop_work(5)
assert (P(W32[1]), P(W32[2]), W32[3]) == ('4.57 × 10^14', '6.56 × 10^−7', 656)
assert (P(W42[1]), P(W42[2]), W42[3]) == ('6.17 × 10^14', '4.86 × 10^−7', 486)
assert (P(W52[1]), P(W52[2]), W52[3]) == ('6.91 × 10^14', '4.34 × 10^−7', 434)
L52_SLIP_FC = val(W52[1] / C)            # 2.30 × 10^6 m: f ÷ c
assert P(L52_SLIP_FC) == '2.30 × 10^6'
# the Honors box (slide 16's notes): the level energies and the drop 2 -> 1
E2, E4 = val(E1 / 4), val(E1 / 16)
assert (P(E2), P(E4)) == ('-5.45 × 10^−19', '-1.36 × 10^−19')
E21 = val(dE(2, 1)); L21 = C / (dE(2, 1) / H_) * 1e9   # 121.5 nm from c and h; the reading prints "about 122 nm"
assert P(E21) == "1.64 × 10^−18" and f"{L21:.1f}" == "121.5"
# the Honors box (slide 10's notes): E = hc ÷ λ in one step for the red line
E_RED_1STEP = val(H_ * C / (float(NM['red']) * 1e-9))
assert P(E_RED_1STEP) == '3.03 × 10^−19'
# slide 8's sense check: sodium's f is higher than red's because 589.0 nm is shorter
assert F_NA > F_RED and float(NM['na']) < float(NM['red'])
