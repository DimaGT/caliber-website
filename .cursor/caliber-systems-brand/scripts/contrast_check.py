"""Quick WCAG contrast check on the actual text/bg pairs in our artifacts."""

def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def rel_lum(rgb):
    def chan(c):
        c = c / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (chan(x) for x in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(fg_hex, bg_hex, fg_alpha=1.0):
    """Composite fg over bg if alpha < 1, then compute WCAG contrast."""
    fg = hex_to_rgb(fg_hex)
    bg = hex_to_rgb(bg_hex)
    if fg_alpha < 1.0:
        # alpha-composite fg over bg
        fg = tuple(int(fg[i] * fg_alpha + bg[i] * (1 - fg_alpha)) for i in range(3))
    L1, L2 = rel_lum(fg), rel_lum(bg)
    if L1 < L2:
        L1, L2 = L2, L1
    return (L1 + 0.05) / (L2 + 0.05)

INK = '#0A0B0D'
PAPER = '#F4F6F8'
EMBER = '#FF3B00'

print(f"{'PAIR':<55} {'RATIO':>6}  {'WCAG':<6}")
print('-' * 75)

pairs = [
    # body text on body bg
    ('paper text @ 100% on ink',     PAPER, INK, 1.0),
    ('paper text @ 86% on ink',      PAPER, INK, 0.86),
    ('paper text @ 72% on ink',      PAPER, INK, 0.72),
    ('paper text @ 66% on ink',      PAPER, INK, 0.66),
    ('paper text @ 55% on ink',      PAPER, INK, 0.55),
    ('paper text @ 50% on ink',      PAPER, INK, 0.50),
    ('ink text @ 100% on paper',     INK, PAPER, 1.0),
    ('ink text @ 78% on paper',      INK, PAPER, 0.78),
    ('ink text @ 66% on paper',      INK, PAPER, 0.66),
    ('ink text @ 55% on paper',      INK, PAPER, 0.55),
    ('ink text @ 50% on paper',      INK, PAPER, 0.50),
    ('ember on ink',                 EMBER, INK, 1.0),
    ('ember on paper',               EMBER, PAPER, 1.0),
    ('paper on ember',               PAPER, EMBER, 1.0),
    ('ink on ember',                 INK, EMBER, 1.0),
]

for name, fg, bg, a in pairs:
    r = contrast(fg, bg, a)
    label = 'AAA' if r >= 7 else ('AA' if r >= 4.5 else ('AA-lg' if r >= 3 else 'FAIL'))
    print(f"{name:<55} {r:>6.2f}  {label:<6}")
