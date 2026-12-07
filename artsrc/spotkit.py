"""Helpers for the spot illustrations (see spots.py). Spot illustrations inside the chapters (Dec 2026): about 40 small hand-painted watercolors that
break up the text. Style v3 (organic.py). Each picture shows one idea of its section, and the math in
it is exact (counts, labels, which marks are lit). Lettering is numbers only, so one image serves
the English and Spanish text. No crew or characters (until the college-age cast exists).

Usage:  MW_FONTS=/path/to/fonts python3 spots.py c0_pairs c1_book ...
        python3 spots.py ch0       (every picture of Chapter 0)
        python3 spots.py all
Writes art/spots/<name>.jpg (1200 x 600). Set MW_OUT to write elsewhere.
"""
import os, sys, math, random
import numpy as np
from scipy.ndimage import gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import wc
from wc import Painting
from patch import wobbly
from organic import *

W, H = 1200, 600
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art', 'spots')) + '/'
RB = wc.ROBOTO + 'Roboto-Bold.ttf'
MK = wc.MARKER
INK = '#1d2433'
BROWN = '#3a2418'
WOOD = '#a8703a'
COPPER = '#c8743a'
PAPER = '#fbf7ef'
GOLD = '#f4c430'
TEAL = '#3fb0a8'
CORAL = '#e8674a'
VIOLET = '#8a5cb0'
# chip colors of the M6 kit: pink H, red O, blue N, green C
CHIP = {'H': '#ef7fae', 'O': '#e0412a', 'N': '#3a6fd0', 'C': '#4f9a4a'}
WEIGHT = {'O': 5, 'N': 7}


# ---------------------------------------------------------------- helpers
def ring_pts(cx, cy, r, n=40, sq=0.0, seed=0):
    q = wobbly(cx, cy, r, seed, 0.0, n)
    return [(x, cy + (y - cy) * (1 - sq)) for x, y in q]


def outline(p, pts, w=1.6, alpha=0.75, seed=0, closed=True):
    q = bend(pts, 1.2, step=10, seed=seed, closed=closed)
    p.ink(q + ([q[0]] if closed else []), w, INK, alpha, 0.5)


def save(p, name):
    p.border(12)
    os.makedirs(OUT, exist_ok=True)
    p.save(OUT + name + '.jpg', quality=86)


def sky(p, colors, y1=H, seed=0, strength=0.45, lights=4):
    wet_sky(p, 0, y1, colors, seed=seed, strength=strength, lights=lights)


def ground(p, y, color, mix=None, seed=0, strength=0.7, amp=4, backrun=0.5):
    pts = [(-30, y + random.Random(seed).uniform(-6, 6)), (W * 0.35, y - 5), (W * 0.7, y + 6), (W + 30, y)]
    return wet_band(p, pts, H + 30, color, strength, mix=mix, seed=seed, amp=amp, backrun=backrun)


def blob(p, cx, cy, r, color, strength=0.9, seed=0, sq=0.05, lift=True, line=True, w=1.5, deep=None):
    """A hand-painted round thing (chip, coin, lamp, stone) on lifted paper."""
    pts = ring_pts(cx, cy, r, max(18, int(r)), sq, seed)
    m = p.poly_mask(bend(pts, max(0.6, r * 0.04), seed=seed))
    if lift:
        p.lift(m, 0.92)
    p.wash(m, color, strength, wobble=0.9, edge=0.85, rough=0.3, var=0.55, pool=0.75, mix=deep)
    if line:
        outline(p, pts, w, 0.7, seed=seed)
    return m


FALLBACK = os.environ.get('MW_SYMBOLS', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
SYMBOLS = set('→≡≢∣√')


def txt(p, x, y, s, size=30, color=INK, font=None, alpha=0.92, angle=0):
    """Centered lettering. Characters missing from the Roboto subsets (→ ≡ ∣ √) fall back to DejaVu Sans Bold."""
    s = str(s)
    font = font or RB
    if angle or not (set(s) & SYMBOLS):
        p.text((x, y), s, size, font, color, alpha, 'mm', angle)
        return
    from PIL import ImageFont
    runs = []
    for ch in s:
        f = FALLBACK if ch in SYMBOLS else font
        if runs and runs[-1][0] == f:
            runs[-1][1] += ch
        else:
            runs.append([f, ch])
    widths = [ImageFont.truetype(f, size).getlength(t) for f, t in runs]
    xx = x - sum(widths) / 2
    for (f, t), w in zip(runs, widths):
        p.text((xx, y), t, size, f, color, alpha, 'lm')
        xx += w


def chip(p, x, y, kind, r=34, seed=0, weight=None):
    """An atom chip of the M6 kit: letter in the middle, its weight small underneath."""
    blob(p, x, y, r, CHIP[kind], 0.92, seed=seed)
    txt(p, x, y - (r * 0.18 if weight is not None else 0), kind, int(r * (0.8 if weight is not None else 0.95)), PAPER)
    if weight is not None:
        txt(p, x, y + r * 0.58, weight, int(r * 0.5), PAPER)


def bond(p, a, b, seed=0):
    brush(p, [a, b], 7, 7, '#6a5a4a', 0.75, amp=0.8, seed=seed)


def rect(p, x0, y0, x1, y1, color, strength=0.8, seed=0, line=True, lift=True, w=1.5, amp=2.0, **kw):
    pts = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    m = p.poly_mask(bend(pts, amp, seed=seed))
    if lift:
        p.lift(m, 0.9)
    opts = dict(wobble=1.2, edge=0.8, rough=0.35, var=0.55, pool=0.6)
    opts.update(kw)
    p.wash(m, color, strength, **opts)
    if line:
        outline(p, pts, w, 0.7, seed=seed)
    return m


def crate(p, x0, y0, x1, y1, color=WOOD, seed=0, slats=True):
    rect(p, x0, y0, x1, y1, color, 0.8, seed=seed, mix='#8a5a3a')
    if slats:
        for k in (1, 2):
            yy = y0 + (y1 - y0) * k / 3
            p.ink(bend([(x0 + 3, yy), (x1 - 3, yy + 1)], 0.6, closed=False, seed=seed + k), 1.0, BROWN, 0.45, 0.3)


def sign(p, x0, y0, x1, y1, s, size=40, seed=0, color=INK, font=None, post=True):
    """A torn paper banner with lettering (numbers / formulas only)."""
    banner(p, x0, y0, x1, y1, seed=seed, amount=0.9)
    txt(p, (x0 + x1) / 2, (y0 + y1) / 2 + 2, s, size, color, font)


def plank(p, x0, y0, x1, y1, s=None, size=34, color='#d9b27a', seed=0, tcolor=INK, posts=None):
    """A painted wooden board, optionally with lettering and posts down to y=posts."""
    if posts:
        for x in (x0 + 18, x1 - 18):
            brush(p, [(x, y1 - 4), (x + 1, posts)], 9, 8, BROWN, 0.9, seed=seed + int(x))
    rect(p, x0, y0, x1, y1, color, 0.75, seed=seed, mix='#c8944a')
    if s is not None:
        txt(p, (x0 + x1) / 2, (y0 + y1) / 2 + 1, s, size, tcolor)


def lantern(p, x, y, lit=True, color=GOLD, r=20, seed=0, string=True):
    if string:
        p.ink(bend([(x, y - r - 22), (x, y - r)], 0.5, closed=False, seed=seed), 1.3, INK, 0.7, 0.3)
    if lit:
        p.lift(gaussian_filter(p.ellipse_mask(x, y, r * 2.6, r * 2.6), r * 0.8), 0.6)
        p.light(gaussian_filter(p.ellipse_mask(x, y, r * 2.2, r * 2.2), r * 0.9) * 0.8, '#ffe08a', 0.55)
    body = [(x - r * 0.75, y - r), (x + r * 0.75, y - r), (x + r, y), (x + r * 0.75, y + r), (x - r * 0.75, y + r), (x - r, y)]
    m = p.poly_mask(bend(body, 1.2, seed=seed))
    p.lift(m, 0.92)
    p.wash(m, color if lit else '#6a6f80', 0.85 if lit else 0.6, wobble=1, edge=0.85, pool=0.7, mix='#f08a24' if lit else None)
    outline(p, body, 1.4, seed=seed)


def clock_pts(cx, cy, R, m, k, sq=0.0):
    a = 2 * math.pi * k / m
    return (cx + R * math.sin(a), cy - R * math.cos(a) * (1 - sq))


def clock_face(p, cx, cy, R, m, color='#f2e2b8', rim=WOOD, seed=0, numbers=True, lit=(), litcol=GOLD,
               size=None, mark_r=None, ring=0.8, marks=True):
    """A painted clock face with m marks 0..m-1 (0 at the top). Marks in lit are gold.
    Drawing hops, hands or ribbons on the face? Pass marks=False, paint the lines (ending them at
    the badge edge with to_edge), then call clock_marks(p, pos, ...) so the numbers sit on top."""
    face = ring_pts(cx, cy, R, 60, 0.02, seed)
    fm = p.poly_mask(bend(face, 2.0, seed=seed))
    p.lift(fm, 0.92)
    p.wash(fm, rim, 0.75, wobble=1.5, edge=0.9, pool=0.6, mix='#8a5a3a')
    inner = p.poly_mask(ring_pts(cx, cy, R * 0.9, 50, 0.02, seed + 1))
    p.lift(inner, 0.95)
    p.wash(inner, color, 0.45, wobble=2, edge=0.6, pool=0.4)
    outline(p, face, 1.8, seed=seed)
    pos = [clock_pts(cx, cy, R * ring, m, k) for k in range(m)]
    if marks:
        clock_marks(p, pos, lit, litcol, seed=seed, size=size, mark_r=mark_r or max(9, min(26, R * 2.4 / m)), numbers=numbers)
    return pos


def clock_marks(p, pos, lit=(), litcol=GOLD, seed=0, size=None, mark_r=20, numbers=True):
    """The numbered badges of a clock face. Paint them LAST, after any line that touches them."""
    for k, (x, y) in enumerate(pos):
        on = k in lit
        blob(p, x, y, mark_r, litcol if on else '#5a5f72', 0.9 if on else 0.55, seed=seed + 10 + k, w=1.1)
        if numbers:
            txt(p, x, y + 1, k, size or int(mark_r * 1.05), INK if on else PAPER)


def to_edge(a, b, ra, rb=None, gap=3):
    """The segment a -> b shortened so it starts and ends just outside badges of radius ra (at a) and rb (at b)."""
    rb = ra if rb is None else rb
    L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
    ux, uy = (b[0] - a[0]) / L, (b[1] - a[1]) / L
    return (a[0] + ux * (ra + gap), a[1] + uy * (ra + gap)), (b[0] - ux * (rb + gap), b[1] - uy * (rb + gap))


def boat(p, cx, y, w, hull='#d6457a', sail=PAPER, mast=True, seed=0, sail_text=None, tsize=30):
    hp = [(cx - w / 2, y - w * 0.12), (cx + w / 2, y - w * 0.14), (cx + w * 0.36, y + w * 0.06), (cx - w * 0.36, y + w * 0.06)]
    m = p.poly_mask(bend(hp, 2, seed=seed))
    p.lift(m, 0.9)
    p.wash(m, hull, 0.85, wobble=1.2, edge=0.85, pool=0.7)
    outline(p, hp, 1.6, seed=seed)
    if mast:
        top = y - w * 1.05
        brush(p, [(cx, y - w * 0.12), (cx + 2, top)], 5, 3, BROWN, 0.9, seed=seed + 1)
        sp = [(cx + 6, top + 8), (cx + 6, y - w * 0.2), (cx + w * 0.42, y - w * 0.22)]
        sm = p.poly_mask(bend(sp, 2, seed=seed + 2))
        p.lift(sm, 0.95)
        p.wash(sm, sail, 0.3, wobble=2, edge=0.6)
        outline(p, sp, 1.4, seed=seed + 3)
        if sail_text:
            txt(p, cx + w * 0.17, y - w * 0.42, sail_text, tsize)


def sea(p, y, seed=0, color=TEAL, mix='#2f8f9a', sparkle=True, strength=0.7):
    m = wet_band(p, [(-30, y), (W * 0.4, y - 4), (W * 0.8, y + 5), (W + 30, y)], H + 30, color, strength, mix=mix, seed=seed, amp=3)
    if sparkle:
        dry_lift(p, (20, y + 20, W - 20, H - 20), n=30, seed=seed + 1)
    return m


def hills(p, y, colors, seed=0):
    rnd = random.Random(seed)
    for i, c in enumerate(colors):
        yy = y + i * 40
        pts = [(-30, yy + rnd.uniform(-30, 30))] + [(x, yy + rnd.uniform(-45, 25)) for x in range(150, W, 260)] + [(W + 30, yy + rnd.uniform(-30, 30))]
        wet_band(p, pts, H + 30, c, 0.55 + 0.1 * i, seed=seed + i, amp=8, backrun=0.4)


def flask(p, cx, base, r, color=COPPER, glass=False, glow=None, seed=0, neck=None):
    cy = base - r
    nh = neck or r * 0.9
    body = ring_pts(cx, cy, r, 40, 0.04, seed=seed)
    nk = [(cx - r * 0.24, cy - r * 0.8), (cx - r * 0.22, cy - r - nh), (cx + r * 0.22, cy - r - nh), (cx + r * 0.24, cy - r * 0.8)]
    m = np.clip(p.poly_mask(bend(body, 1.6, seed=seed)) + p.poly_mask(bend(nk, 1.2, seed=seed + 9)), 0, 1)
    if glow:
        p.lift(gaussian_filter(p.ellipse_mask(cx, cy, r * 1.9, r * 1.9), r * 0.5), 0.5)
        p.light(gaussian_filter(p.ellipse_mask(cx, cy, r * 1.7, r * 1.7), r * 0.6) * 0.7, glow, 0.5)
    p.lift(m, 0.92)
    if glass:
        p.wash(m, '#d8eef2', 0.25, wobble=2, edge=0.6)
        if glow:
            p.wash(p.poly_mask(ring_pts(cx, cy + r * 0.15, r * 0.78, 30, 0.1, seed + 3)), glow, 0.65, wobble=2, edge=0.7, pool=0.5)
    else:
        p.wash(m, color, 0.85, wobble=1.2, edge=0.9, rough=0.3, var=0.6, pool=0.8, mix='#e09a5a')
        p.wash(p.poly_mask(ring_pts(cx + r * 0.15, cy + r * 0.2, r * 0.68, 30, 0.1, seed + 20)), '#7a3a1a', 0.3, wobble=5, edge=0.2)
    p.lift(gaussian_filter(p.ellipse_mask(cx - r * 0.38, cy - r * 0.35, r * 0.16, r * 0.28), 3) * m, 0.7)
    outline(p, body, 1.5, seed=seed)
    outline(p, nk, 1.3, seed=seed + 5, closed=False)


def stone(p, cx, cy, r, color='#9a9aa8', label=None, seed=0, size=None, tcolor=INK):
    pts = ring_pts(cx, cy, r, 30, 0.25, seed)
    m = p.poly_mask(bend(pts, r * 0.06, seed=seed))
    p.lift(m, 0.9)
    p.wash(m, color, 0.75, wobble=1.5, edge=0.85, pool=0.8, gran=0.5)
    outline(p, pts, 1.4, seed=seed)
    if label is not None:
        txt(p, cx, cy + 1, label, size or int(r * 0.8), tcolor)
    return m


def coin(p, x, y, val, r=22, seed=0):
    col = GOLD if val == 5 else '#9fc8d8'
    blob(p, x, y, r, col, 0.9, seed=seed, deep='#d89a2a' if val == 5 else '#6a9ab0', w=1.2)
    txt(p, x, y + 1, val, int(r * 0.95), BROWN if val == 5 else INK)


def coin_stack(p, x, ybase, n, val, rx=26, seed=0):
    """n coins seen from the side, stacked; the top one shows its value."""
    col = GOLD if val == 5 else '#9fc8d8'
    deep = '#c8901a' if val == 5 else '#5a8aa0'
    for k in range(n):
        y = ybase - k * 11
        pts = [(x - rx, y - 5), (x + rx, y - 5), (x + rx, y + 5), (x - rx, y + 5)]
        m = p.poly_mask(bend(pts, 0.8, seed=seed + k))
        p.lift(m, 0.9)
        p.wash(m, col, 0.85, wobble=0.8, edge=0.9, pool=0.6, mix=deep)
        p.ink(bend([(x - rx, y + 5), (x + rx, y + 5)], 0.5, closed=False, seed=seed + k), 1.0, BROWN, 0.6, 0.3)
    top = ybase - n * 11 + 2
    blob(p, x, top, rx, col, 0.9, seed=seed + 99, sq=0.62, deep=deep, w=1.1)
    txt(p, x, top + 1, val, 17, BROWN if val == 5 else INK)


def table(p, x0, x1, y, color='#8a5a3a', seed=0, legs=60):
    brush(p, [(x0, y), (x1, y + 2)], 14, 14, color, 0.85, seed=seed)
    for x in (x0 + 25, x1 - 25):
        brush(p, [(x, y + 6), (x + 2, y + legs)], 9, 8, BROWN, 0.85, seed=seed + int(x))


def star(p, x, y, r, color=GOLD, seed=0):
    pts = [(x + (r if j % 2 == 0 else r * 0.45) * math.sin(math.pi * j / 5), y - (r if j % 2 == 0 else r * 0.45) * math.cos(math.pi * j / 5)) for j in range(10)]
    hshape(p, pts, color, 0.85, amp=0.6, seed=seed)


def rain(p, n=60, seed=0, region=(0, 0, W, H)):
    rnd = random.Random(seed)
    x0, y0, x1, y1 = region
    for _ in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        L = rnd.uniform(14, 30)
        p.ink([(x, y), (x - 4, y + L)], 1.2, '#4a6a9a', 0.35, 0.2)


REG = {}


def spot(fn):
    REG[fn.__name__] = fn
    return fn


def power(p, x, y, base, exp, rest='', size=34, color=INK):
    """Lettering like 3^16 ≡ 1 with a real raised exponent, centered on x."""
    from PIL import ImageFont
    fb = ImageFont.truetype(RB, size)
    fe = ImageFont.truetype(RB, int(size * 0.6))
    rf = FALLBACK if set(rest) & SYMBOLS else RB
    fr = ImageFont.truetype(rf, size)
    wb, we, wr = fb.getlength(str(base)), fe.getlength(str(exp)), fr.getlength(str(rest))
    x0 = x - (wb + we + 4 + wr) / 2
    p.text((x0, y), str(base), size, RB, color, 0.92, 'lm')
    p.text((x0 + wb + 1, y - size * 0.32), str(exp), int(size * 0.6), RB, color, 0.92, 'lm')
    if rest:
        txt(p, x0 + wb + we + 4 + wr / 2, y, rest, size, color)
