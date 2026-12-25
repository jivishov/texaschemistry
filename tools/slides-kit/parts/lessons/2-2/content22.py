# The few blocks that both generators of Lesson 2.2 need, so the scratch bench proves each animation in the deck's own rooms: slide 10's
# one-row check that stands in a band under the notation (plan section 5; its options drawn as symbols, plan call 5). gen_slides.py and
# gen_scratch.py import this file (never another lesson's). nb_text, nb_html, optli and checkrow are copied from parts/lessons/2-1/content21.py.
import html as H, re

# a quantity never breaks across lines on screen (2.1's nb_text): a number and its unit joined with a non-breaking space, an operation
# "19 − 9 = 10" kept on one line
def nb_text(t):
    t = re.sub(r'(\d\.?) (g|nm|s|%)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(\d) : (\d)', r'\1&nbsp;:&nbsp;\2', t)
    return t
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
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out

def checkrow(p, q, opts, ans, right, fb):
    # 4.2's check row (2.1's), in a wide slide's band: the stem in one paragraph after its tag, the options in one row, the answer line
    # (or a mouse feedback line) under them
    return (f'<div class="checkrow" id="{p}-check" data-label="check"><p class="q" id="{p}-q"><span class="tag">Check:</span> {q}</p>'
            f'<ol class="opts" id="{p}-opts" data-lay="row">{optli(p, opts, right, fb)}</ol>'
            f'<div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div></div>')

# an isotope symbol in HTML: the mass number over the atomic number, both left of the symbol (the reading's notation); the label a
# screen reader says
def iso(a, z, sym):
    return (f'<span class="iso" role="img" aria-label="mass number {a}, atomic number {z}, {sym}"><span class="az"><span>{a}</span>'
            f'<span>{z}</span></span><span class="sy">{sym}</span></span>')

# slide 10 (2.2.4, b-r8; the options drawn as symbols, plan call 5): one row in the band under the notation
CK10 = dict(q="Chlorine's atomic number is 17. Which symbol shows chlorine-37?",
            opts=[iso(17, 37, 'Cl'), iso(37, 20, 'Cl'), iso(37, 17, 'Cl')], right='C',
            ans='C. The mass number, 37, goes on top. The atomic number, 17, goes below.',
            fb=['The numbers are swapped. The larger number, the mass number, goes on top.',
                '20 is the number of neutrons. The bottom number is the protons, 17.',
                'Right. The mass number, 37, goes on top. The atomic number, 17, goes below.'])
CHECKS = {'ck10': ('s10', CK10)}
