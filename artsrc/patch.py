"""Patchwork-town helpers (style study v2, Dec 2026).

Rules learned from studying Roberto Forero's watercolors (study reference only, nothing copied):
- Buildings are a quilt of flat washes that touch edge to edge; almost no outline.
  Edges come from color meeting color, a hairline of paper, or a darker seam where washes met.
- Few shapes: blocks, domes, cones/triangle roofs, flame cypresses, round trees on a stick.
- Windows are single dark dabs or a tiny arch mark.
- Frontal, stacked composition; ground and sea as horizontal strips.
- Skies are soft wet-in-wet bands with blooms; a sun or moon is one crisp, flat disc on top.
- Stipple dots for fields and flowers.
"""
import math, random
import numpy as np
from wc import gf as gaussian_filter  # sigma in logical px (MW_SCALE aware)


def block(p, x0, y0, x1, y1, color, strength=0.75, rnd=random, gap=None):
    """One flat patch with slightly hand-cut edges; a hairline of paper may show at the seams."""
    g = rnd.choice([-1, -1, 0, 0, 0, 1, 2]) if gap is None else gap
    j = lambda: rnd.uniform(-2.5, 2.5)
    pts = [(x0 + g + j(), y0 + g + j()), (x1 - g + j(), y0 + g + j()), (x1 - g + j(), y1 - g + j()), (x0 + g + j(), y1 - g + j())]
    p.wash(p.poly_mask(pts), color, strength * rnd.uniform(0.85, 1.1), wobble=1.2, edge=0.45, rough=0.25,
           var=0.55, pool=0.45, gran=0.3, tooth=0.25)


def dome(p, cx, base, rx, ry, color, strength=0.8, rnd=random):
    pts = [(cx + rx * math.cos(t), base - ry * math.sin(t)) for t in np.linspace(0, math.pi, 28)]
    pts = [(x + rnd.uniform(-1, 1), y + rnd.uniform(-1, 1)) for x, y in pts]
    p.wash(p.poly_mask(pts), color, strength, wobble=1.2, edge=0.9, rough=0.25, var=0.45, pool=0.7)


def cone(p, cx, base, w, h, color, strength=0.8, rnd=random):
    pts = [(cx - w / 2 + rnd.uniform(-2, 2), base), (cx + w / 2 + rnd.uniform(-2, 2), base), (cx + rnd.uniform(-2, 2), base - h)]
    p.wash(p.poly_mask(pts), color, strength, wobble=1.2, edge=0.9, rough=0.25, var=0.45, pool=0.7)


def dab(p, cx, cy, r, color='#3a2418', strength=0.95):
    p.wash(p.ellipse_mask(cx, cy, r * 0.8, r), color, strength, wobble=0.8, edge=0.6, rough=0.15, var=0.2)


def arch_mark(p, cx, cy, s, color='#3a2418'):
    p.ink([(cx - s, cy + s), (cx - s, cy - s * 0.4), (cx, cy - s), (cx + s, cy - s * 0.4), (cx + s, cy + s)], 1.6, color, 0.85, 0.3)


def cypress(p, x, base, h, color='#2f5a3a', rnd=random):
    w = h * 0.32
    pts = [(x - w / 2, base)] + [(x - w / 2 * math.cos(t) ** 0.7 * (1 if t < 1.5 else 1), base - h * math.sin(t) ** 1.3) for t in np.linspace(0.05, math.pi / 2, 12)]
    pts = [(x - w / 2 * (1 - u) ** 0.6, base - h * u) for u in np.linspace(0, 1, 14)] + \
          [(x + w / 2 * (1 - u) ** 0.6, base - h * u) for u in np.linspace(1, 0, 14)]
    p.wash(p.poly_mask(pts), color, 0.85 * rnd.uniform(0.85, 1.1), wobble=1.5, edge=0.9, rough=0.3, var=0.5, pool=0.8)


def round_tree(p, x, base, h, color='#2f6a3a', trunk='#3a2418'):
    p.ink([(x, base), (x, base - h * 0.65)], 2.4, trunk, 0.9, 0.3)
    p.wash(p.ellipse_mask(x, base - h * 0.75, h * 0.2, h * 0.22), color, 0.85, wobble=1.5, edge=0.9, rough=0.3, var=0.5)


def soft_sky(p, y0, y1, colors, reserve=None, seed=0, strength=0.42, blooms=3):
    """Wet-in-wet sky: wide soft bands that bleed into each other, with a few blooms.
    No hard stripes; paper glows through."""
    rnd = random.Random(seed)
    W = p.W
    n = len(colors)
    hs = np.linspace(y0 - 30, y1 + 20, n + 1)
    for i, col in enumerate(colors):
        a, b = hs[i] - rnd.uniform(10, 30), hs[i + 1] + rnd.uniform(10, 30)
        top = [(x, a + 14 * math.sin(x / 210 + i) + rnd.uniform(-4, 4)) for x in np.linspace(-20, W + 20, 18)]
        bot = [(x, b + 14 * math.sin(x / 170 + 2 * i) + rnd.uniform(-4, 4)) for x in np.linspace(W + 20, -20, 18)]
        mixc = colors[(i + 1) % n]
        p.wash(p.poly_mask(top + bot), col, strength * rnd.uniform(0.85, 1.15), wobble=14, edge=0.25, rough=0.7,
               streak=(500, 60), var=0.75, mix=mixc, pool=0.2, gran=0.2, tooth=0.3,
               reserve=reserve, halo=4, bloom=blooms if i % 2 == 0 else 0)


def wobbly(cx, cy, r, seed=0, squash=0.06, n=48):
    """A hand-drawn circle: lumpy radius, slightly squashed and tilted."""
    rnd = random.Random(seed)
    ph = [rnd.uniform(0, 6.3) for _ in range(4)]
    amp = [rnd.uniform(0.02, 0.045), rnd.uniform(0.015, 0.03), rnd.uniform(0.008, 0.018), rnd.uniform(0.004, 0.01)]
    tilt = rnd.uniform(0, math.pi); sq = 1 + rnd.uniform(-squash, squash)
    pts = []
    for t in np.linspace(0, 2 * math.pi, n, endpoint=False):
        rr = r * (1 + sum(a * math.sin(k * t + p) for k, (a, p) in enumerate(zip(amp, ph), start=2)))
        x, y = rr * math.cos(t), rr * math.sin(t) * sq
        pts.append((cx + x * math.cos(tilt) - y * math.sin(tilt) + rnd.uniform(-0.8, 0.8),
                    cy + x * math.sin(tilt) + y * math.cos(tilt) + rnd.uniform(-0.8, 0.8)))
    return pts


def disc(p, cx, cy, r, color, strength=1.0, seed=0, deep=None):
    """A painted sun or moon: one flat bold disc, but by hand.
    Lumpy outline, uneven pigment, a darker pool where the wash dried, a paler spot where it was thin."""
    rnd = random.Random(seed)
    m = p.poly_mask(wobbly(cx, cy, r, seed))
    p.wash(m, color, strength * 0.85, wobble=1.4, edge=0.8, rough=0.3, var=0.8, pool=0.9, gran=0.45, tooth=0.4,
           streak=(r * 1.3, r * 0.9), bloom=1 if r > 30 else 0)
    # second, partial pass: deeper pigment pooled on one side
    a = rnd.uniform(0, 2 * math.pi)
    side = gaussian_filter(p.ellipse_mask(cx + math.cos(a) * r * 0.55, cy + math.sin(a) * r * 0.55, r * 0.75, r * 0.6), r * 0.35)
    side = side / (side.max() + 1e-6)
    p.wash(m * side, deep or color, strength * 0.45, wobble=0, edge=0, rough=0.4, var=0.7, pool=0, tooth=0.3)
    # a thin spot where less paint landed
    b = a + math.pi + rnd.uniform(-0.6, 0.6)
    p.lift(gaussian_filter(p.ellipse_mask(cx + math.cos(b) * r * 0.4, cy + math.sin(b) * r * 0.4, r * 0.28, r * 0.2), r * 0.12) * m, 0.25)


def stipple(p, region, colors, n=400, rmin=2, rmax=5, seed=0, strength=0.8):
    """Dotted fields and flowers: many small separate dabs."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = region
    for col in colors:
        m = np.zeros((p.H, p.W), np.float32)
        yy, xx = np.ogrid[0:p.H, 0:p.W]
        from PIL import Image, ImageDraw
        im = Image.new('L', (p.W, p.H), 0); d = ImageDraw.Draw(im)
        for _ in range(n // len(colors)):
            x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1); r = rnd.uniform(rmin, rmax)
            d.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], fill=255)
        p.wash(np.asarray(im, np.float32) / 255, col, strength, wobble=0.6, edge=0.7, rough=0.15, var=0.4)


def strip(p, y0, y1, color, strength=0.7, mix=None, x0=-20, x1=None, seed=0, reserve=None):
    """A horizontal band of ground or sea, gently wavy edges."""
    rnd = random.Random(seed)
    x1 = p.W + 20 if x1 is None else x1
    top = [(x, y0 + rnd.uniform(-3, 3)) for x in np.linspace(x0, x1, 12)]
    bot = [(x, y1 + rnd.uniform(-3, 3)) for x in np.linspace(x1, x0, 12)]
    p.wash(p.poly_mask(top + bot), color, strength, wobble=2, edge=0.3, rough=0.35, streak=(400, 16), var=0.5,
           mix=mix, pool=0.15, reserve=reserve, halo=3)


def bowl_boat(p, cx, y, w, hull, mast=True, flag=None, rnd=random):
    """A little boat as a half bowl with a stick mast, like a toy."""
    pts = [(cx - w / 2 + w / 2 * (1 - math.cos(t)), y + w * 0.28 * math.sin(t)) for t in np.linspace(0, math.pi, 22)]
    p.wash(p.poly_mask(pts), hull, 0.85, wobble=1.2, edge=0.9, rough=0.25, var=0.4, pool=0.6)
    if mast:
        p.ink([(cx, y), (cx + rnd.uniform(-3, 3), y - w * 0.9)], 3.0, '#3a2418', 0.9, 0.4)
        if flag:
            f = [(cx, y - w * 0.9), (cx + w * 0.25, y - w * 0.8), (cx, y - w * 0.7)]
            p.wash(p.poly_mask(f), flag, 0.9, wobble=1, edge=0.8, rough=0.2)
