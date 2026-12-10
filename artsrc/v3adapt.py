"""Repaint the v1 scenes (scenes.py, creatures.py) in the v3 hand-painted style without touching their math.

How: the v1 scene functions run unchanged, but the drawing primitives underneath them are swapped
for hand-painted ones (organic.py):
- every straight-sided polygon, rectangle and ellipse mask is cut by hand (bent, lumpy; deterministic,
  so a reserve and the shape painted later still match),
- striped skies (sky_bands) become wet-in-wet skies,
- stroke-filled regions (fill_strokes) become wet bands with back-run edges,
- quad outlines become broken pen contours, rectangle labels become torn lifted banners.
Scenes with their own v3 version (ch1, ch5, creature5) live in scenes3.py.

Usage:  MW_FONTS=... MW_OUT=... timeout 200 python3 v3adapt.py ch0 | map | creature3 | ...
"""
import os, sys, math, random, zlib
import numpy as np
from wc import gf as gaussian_filter  # sigma in logical px (MW_SCALE aware)
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import wc
from wc import Painting
from organic import bend, wet_sky, banner, blotches, contour
from patch import wobbly

_poly, _ell = Painting.poly_mask, Painting.ellipse_mask


def _seed(*v):
    return zlib.crc32(np.round(np.asarray(v, dtype=np.float64), 0).tobytes()) & 0xffff


def poly_mask(self, pts, blur=0):
    pts = [tuple(map(float, q)) for q in pts]
    if 3 <= len(pts) <= 12:
        xs, ys = [q[0] for q in pts], [q[1] for q in pts]
        diag = math.hypot(max(xs) - min(xs), max(ys) - min(ys))
        amp = float(np.clip(diag * 0.012, 0.5, 3.2))
        pts = bend(pts, amp, step=max(4, min(12, diag / 10)), seed=_seed(pts))
    return _poly(self, pts, blur)


def ellipse_mask(self, cx, cy, rx, ry):
    if max(rx, ry) < 7:
        return _ell(self, cx, cy, rx, ry)
    rnd = random.Random(_seed(cx, cy, rx, ry))
    ph = [rnd.uniform(0, 6.3) for _ in range(3)]
    a = [0.03, 0.018, 0.008]
    pts = []
    for t in np.linspace(0, 2 * math.pi, 56, endpoint=False):
        k = 1 + sum(ai * math.sin((j + 2) * t + pj) for j, (ai, pj) in enumerate(zip(a, ph)))
        pts.append((cx + rx * k * math.cos(t), cy + ry * k * math.sin(t)))
    return _poly(self, pts)


def rect_mask(self, x0, y0, x1, y1):
    if x1 - x0 >= self.W - 2 and y1 - y0 >= self.H - 2:
        return np.ones(self.shape, np.float32)
    return poly_mask(self, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)])


Painting.poly_mask, Painting.ellipse_mask, Painting.rect_mask = poly_mask, ellipse_mask, rect_mask

_lift = Painting.lift


def lift(self, mask, amount=0.7):
    """Lifts in the v1 scenes are often a few pixels bigger than the shape painted on them, which left a white rim.
    Shrink big hard-edged lifts by about 3 px; small ones (stars, glints) and soft glows stay as they are."""
    m = np.asarray(mask, np.float32)
    m = self.up(m)
    if m.sum() > 1500 * self.S ** 2 and (m > 0.98).mean() > 0.6 * (m > 0.02).mean():
        m = np.clip((gaussian_filter(m, 2.5) - 0.82) * 6, 0, 1) * m
    return _lift(self, m, amount)


Painting.lift = lift

import scenes, creatures  # noqa: E402  (after the patch, so module-level masks are hand-cut too)


def _lum(c):
    v = wc.hexc(c)
    return 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]


def sky_v3(p, y0, y1, colors, reserve=None, n=9, gap=6, strength=0.8, seed=0):
    dark = np.mean([_lum(c) for c in colors]) < 0.45
    if dark:   # night: one deep graded wash first, so the sky is dark everywhere, then wet-in-wet on top
        yy = p.grid()[0]
        win = np.clip((y1 + 24 - yy) / 24.0, 0, 1)
        p.wash(win, colors[0], strength * 0.85, wobble=14, edge=0.1, rough=0.8, var=0.6, mix=colors[1 % len(colors)],
               pool=0, gran=0.3, tooth=0.25, reserve=reserve, halo=4)
    wet_sky(p, y0, y1, list(colors[:4]) if len(colors) > 1 else [colors[0], colors[0]], reserve=reserve, seed=seed,
            strength=strength * (0.6 if dark else 0.75), lights=0 if dark else 3)


def fill_v3(p, region, colors, y0, y1, thick=40, overlap=0.25, strength=0.7, seed=0, angle=0.0, reserve=None, bloom=0, amp=4):
    rnd = random.Random(seed)
    n = len(colors)
    p.wash(region, colors[0], strength * 0.8, wobble=2.5, edge=0.7, rough=0.55, var=0.75, mix=colors[1 % n], pool=0.5,
           gran=0.4, tooth=0.3, reserve=reserve, halo=3, streak=(380, 60), bloom=1 if bloom else 0)
    # two wet bands inside the region, wandering top edges and soft back-run lines (stepped fields, swells)
    for k in range(2):
        yt = y0 + (y1 - y0) * (0.3 + 0.32 * k)
        top = [(x, yt + angle * (x - p.W / 2) + 8 * math.sin(x / rnd.uniform(110, 220) + k)) for x in np.linspace(-40, p.W + 40, 18)]
        band = _poly(p, bend(top, 4 + amp * 0.5, step=12, seed=seed + k, closed=False) + [(p.W + 40, y1 + 60), (-40, y1 + 60)])
        p.wash(band * region, colors[(k + 2) % n], strength * 0.32, wobble=2.5, edge=0.6, rough=0.6, var=0.6, pool=0.4,
               gran=0.4, reserve=reserve, halo=3)
    inner = region * blotches(p, rnd.uniform(260, 420), rnd.uniform(70, 120), rnd.uniform(0.56, 0.66), seed + 77)
    if reserve is not None:
        inner = inner * (1 - np.clip(gaussian_filter(reserve, 3) * 3, 0, 1))
    p.wash(inner, colors[-1], strength * 0.12, wobble=1.6, edge=0.4, rough=0.9, var=0.5, pool=0.1, gran=0.4)


def quad_v3(p, pts, color, strength=0.85, outline=True, ink='#1d2433', lw=1.8, wobble=1.2, edge=0.7):
    m = p.poly_mask(pts)
    p.wash(m, color, strength, wobble=wobble, edge=max(edge, 0.75), rough=0.35, var=0.5, pool=0.6, gran=0.3)
    if outline:
        xs, ys = [q[0] for q in pts], [q[1] for q in pts]
        diag = math.hypot(max(xs) - min(xs), max(ys) - min(ys))
        q = bend(list(pts), float(np.clip(diag * 0.012, 0.5, 3.2)), step=max(4, min(12, diag / 10)), seed=_seed(pts))
        contour(p, q, lw * 0.85, ink, 0.7, seed=_seed(pts) + 1)


def label_v3(p, title, sub, y=740):
    banner(p, 320, y - 46, 880, y + 44, seed=int(y))
    p.text((600, y - 10), title, 40, creatures.MK, creatures.INK, 0.92)
    p.text((600, y + 24), sub, 22, creatures.RI, '#5a3a24', 0.9)


for mod in (scenes, creatures):
    for name, fn in (('sky_bands', sky_v3), ('fill_strokes', fill_v3), ('quad', quad_v3)):
        if hasattr(mod, name):
            setattr(mod, name, fn)
creatures.label = label_v3

_bal = scenes.balance_reserve


def balance_reserve_v3(p):
    """Ch 3: the v1 reserve for the balance is wider than the posts and beam painted on it (a white rim). Shrink it ~6 px."""
    from scipy.ndimage import binary_erosion
    r = _bal(p)
    return gaussian_filter(binary_erosion(np.asarray(r) > 0.5, iterations=6 * wc.SCALE).astype(np.float32), 1.0)


scenes.balance_reserve = balance_reserve_v3

JOBS = {'ch0': (scenes, 'ch0', 1600), 'ch2': (scenes, 'ch2', 1600), 'ch3': (scenes, 'ch3', 1600), 'ch4': (scenes, 'ch4', 1600),
        'ch6': (scenes, 'ch6', 1600), 'ch7': (scenes, 'ch7', 1600), 'ch8': (scenes, 'ch8', 1600), 'ch9': (scenes, 'ch9', 1600), 'map': (scenes, 'archipelago', 1600)}
for k in (0, 1, 2, 3, 4, 6, 7, 8, 9):
    JOBS['creature%d' % k] = (creatures, 'c%d' % k, 1200)

if __name__ == '__main__':
    out = os.environ.get('MW_OUT')
    for job in sys.argv[1:]:
        mod, fn, w = JOBS[job]
        if out:
            mod.OUT = out.rstrip('/') + '/'
        if mod is scenes:
            scenes.W, scenes.H = 1600, 800
        else:
            scenes.W, scenes.H = 1200, 800
        getattr(mod, fn)(**({'unlocked': 10} if job == 'map' else {}))
        print('done', job)
