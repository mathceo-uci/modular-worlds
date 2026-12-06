"""Hand-painted helpers (style v3, Dec 2026): nothing ruler-straight, nothing compass-round.

Builds on wc.py and patch.py and follows STYLE.md (both study passes). What v3 adds:
- bend(): every outline is densified and pushed in and out by a slow, uneven wobble, so no edge is straight.
- wet_sky(): wet-in-wet blotches and soft blooms instead of horizontal stripes.
- wet_band(): ground, fields and sea as wet bands whose top edge wanders, with a ragged
  "cauliflower" back-run line inside (second study pass, rule 3).
- hblock / hcone / hdome: patchwork shapes cut by hand (bowed sides, a slight lean, uneven corners).
- brush(): a tapered painted stroke (masts, poles, trunks) instead of a ruler line.
- negative(): light shapes left as the first wash, the darker wash painted around them (rule 1).
- banner(): a torn, softly lifted paper area for lettering, never a rectangle.
- dry_lift(): broken dry-brush sparkle lifted out of water.
"""
import math, random
import numpy as np
from scipy.ndimage import gaussian_filter


def _wob(n, amp, rnd, k=(1.3, 3.1, 6.7)):
    ph = [rnd.uniform(0, 6.3) for _ in k]
    a = [amp, amp * 0.55, amp * 0.25]
    return lambda u: sum(ai * math.sin(ki * u * 2 * math.pi + pi) for ai, ki, pi in zip(a, k, ph))


def bend(pts, amp=3.0, step=10, seed=0, closed=True):
    """Densify a polyline/polygon and push each point along its normal by a slow, uneven wobble."""
    rnd = random.Random(seed)
    P = list(pts) + ([pts[0]] if closed else [])
    out = []
    L = sum(math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) for i in range(len(P) - 1)) or 1
    w = _wob(1, amp, rnd)
    s = 0.0
    for i in range(len(P) - 1):
        (x0, y0), (x1, y1) = P[i], P[i + 1]
        d = math.hypot(x1 - x0, y1 - y0)
        k = max(1, int(d / step))
        nx, ny = (-(y1 - y0) / (d or 1), (x1 - x0) / (d or 1))
        for j in range(k):
            t = j / k
            u = (s + d * t) / L
            o = w(u) + rnd.uniform(-amp, amp) * 0.15
            out.append((x0 + (x1 - x0) * t + nx * o, y0 + (y1 - y0) * t + ny * o))
        s += d
    if not closed:
        out.append(P[-1])
    return out


def hshape(p, pts, color, strength=0.8, amp=3.0, seed=0, **kw):
    m = p.poly_mask(bend(pts, amp, seed=seed))
    opts = dict(wobble=1.4, edge=0.6, rough=0.35, var=0.55, pool=0.6, gran=0.3, tooth=0.3)
    opts.update(kw)
    p.wash(m, color, strength, **opts)
    return m


def hquad(x0, y0, x1, y1, rnd, lean=None, j=4.0):
    lean = rnd.uniform(-4, 4) if lean is None else lean
    J = lambda: rnd.uniform(-j, j)
    return [(x0 + J() + lean, y0 + J()), (x1 + J() + lean, y0 + J()), (x1 + J(), y1 + J() * 0.4), (x0 + J(), y1 + J() * 0.4)]


def hblock(p, x0, y0, x1, y1, color, strength=0.75, rnd=random, seed=None, **kw):
    """A patchwork wall cut by hand: bowed sides, a slight lean, uneven corners."""
    pts = hquad(x0, y0, x1, y1, rnd)
    return hshape(p, pts, color, strength * rnd.uniform(0.85, 1.1), amp=rnd.uniform(1.5, 3.0),
                  seed=rnd.randint(0, 10 ** 6) if seed is None else seed, **kw)


def hcone(p, cx, base, w, h, color, strength=0.8, rnd=random):
    """A roof or spire with slightly bulging sides and a tip that is never quite centered."""
    tip = (cx + rnd.uniform(-0.08, 0.08) * w, base - h)
    bul = rnd.uniform(0.04, 0.12) * w
    L = [(cx - w / 2 + (tip[0] - cx + w / 2) * t - bul * math.sin(math.pi * t), base - h * t) for t in np.linspace(0, 1, 9)]
    R = [(cx + w / 2 + (tip[0] - cx - w / 2) * t + bul * math.sin(math.pi * t), base - h * t) for t in np.linspace(1, 0, 9)]
    return hshape(p, L + R[1:], color, strength, amp=1.5, seed=rnd.randint(0, 10 ** 6), edge=0.85, pool=0.7)


def hdome(p, cx, base, rx, ry, color, strength=0.8, rnd=random):
    sk = rnd.uniform(-0.12, 0.12)
    pts = [(cx + rx * math.cos(t) + sk * rx * math.sin(t) ** 3, base - ry * math.sin(t) ** rnd.uniform(0.8, 1.1))
           for t in np.linspace(0, math.pi, 26)]
    return hshape(p, pts, color, strength, amp=1.8, seed=rnd.randint(0, 10 ** 6), edge=0.85, pool=0.7)


def brush(p, pts, w0, w1, color, strength=0.9, amp=1.5, seed=0, **kw):
    """A tapered painted stroke along a wandering path."""
    q = bend(pts, amp, step=8, seed=seed, closed=False)
    opts = dict(wobble=0.9, edge=0.7, rough=0.3, var=0.4, pool=0.3)
    opts.update(kw)
    p.wash(p.stroke_mask(q, w0, w1), color, strength, **opts)


def blotches(p, sx, sy, thr, seed):
    """A smooth random field thresholded into soft, irregular blotches (values 0..1)."""
    n = p.noise(sx, sy, 3)
    return np.clip((n - thr) * 4.0, 0, 1)


def wet_sky(p, y0, y1, colors, reserve=None, seed=0, strength=0.45, blooms=2, lights=4):
    """Wet-in-wet sky: one graded first wash, then colors dropped in as soft blotches that bleed,
    a few blooms, and a few pockets of paper lifted out. No bands."""
    rnd = random.Random(seed)
    W, H = p.W, p.H
    yy = np.arange(H, dtype=np.float32)[:, None] * np.ones((1, W), np.float32)
    # the sky runs right down to (and a little under) the horizon, so no pale band is left above the ground or sea
    win = np.clip((y1 + 24 - yy) / 24.0, 0, 1) * np.clip((yy - y0 + 40) / 40.0, 0, 1)
    # graded first wash: strongest at the top, fading toward the horizon
    grad = win * np.clip(1.0 - (yy - y0) / max(1, (y1 - y0)) * 0.75, 0.2, 1)
    p.wash(grad, colors[0], strength * 0.75, wobble=18, edge=0.08, rough=0.9, var=0.85, mix=colors[1 % len(colors)],
           pool=0, gran=0.2, tooth=0.35, reserve=reserve, halo=5)
    for i, col in enumerate(colors[1:]):
        b = blotches(p, rnd.uniform(220, 380), rnd.uniform(110, 190), rnd.uniform(0.5, 0.62), seed + i) * win
        p.wash(b, col, strength * rnd.uniform(0.6, 0.95), wobble=rnd.uniform(16, 28), edge=rnd.choice([0.08, 0.12, 0.3]),
               rough=0.9, var=0.8, mix=colors[(i + 2) % len(colors)] if rnd.random() < 0.5 else None, pool=0.15,
               gran=0.25, tooth=0.35, reserve=reserve, halo=5, bloom=blooms if i == 0 else 0)
    # a few soft paper lights (a brush squeezed dry lifts paint out of the damp sky)
    for _ in range(lights):
        cx, cy = rnd.uniform(60, W - 60), rnd.uniform(y0 + 30, y1 - 40)
        m = gaussian_filter(p.ellipse_mask(cx, cy, rnd.uniform(60, 160), rnd.uniform(18, 40)), 14)
        p.lift(m * blotches(p, 60, 40, 0.35, rnd.randint(0, 999)), 0.45)


def wet_band(p, top, y1, color, strength=0.65, mix=None, reserve=None, seed=0, amp=5.0, backrun=0.6,
             x0=-30, x1=None, bloom=0, edge=0.75, halo=3):
    """A wet band of ground/field/sea: wandering top edge, darker pooled rim, and a ragged
    cauliflower back-run line inside where wet met damp."""
    rnd = random.Random(seed)
    x1 = p.W + 30 if x1 is None else x1
    edge_pts = bend(top, amp, step=12, seed=seed, closed=False)
    m = p.poly_mask(edge_pts + [(x1, y1), (x0, y1)])
    p.wash(m, color, strength, wobble=2.5, edge=edge, rough=0.55, var=0.7, mix=mix, pool=0.5, gran=0.35, tooth=0.3,
           reserve=reserve, halo=halo, bloom=bloom, streak=(380, 60))
    if backrun:
        inner = m * blotches(p, rnd.uniform(260, 420), rnd.uniform(70, 120), rnd.uniform(0.55, 0.66), seed + 77)
        if reserve is not None:
            inner = inner * (1 - np.clip(gaussian_filter(reserve, 3) * 3, 0, 1))
        p.wash(inner, mix or color, strength * 0.18 * backrun, wobble=1.6, edge=0.55 * backrun, rough=0.9, var=0.5, pool=0.1,
               gran=0.4, tooth=0.2)
    return m


def negative(p, region, light_shapes, color, strength=0.7, **kw):
    """Negative painting: the light shapes stay as they are; the wash goes AROUND them."""
    keep = np.clip(sum(light_shapes), 0, 1) if isinstance(light_shapes, list) else light_shapes
    opts = dict(wobble=2, edge=0.8, rough=0.5, var=0.6, pool=0.4)
    opts.update(kw)
    p.wash(region * (1 - np.clip(keep, 0, 1)), color, strength, **opts)


def banner(p, x0, y0, x1, y1, seed=0, amount=0.88, tint=None):
    """A torn, softly lifted paper area for lettering (never a hard rectangle)."""
    rnd = random.Random(seed)
    cx, cy, rx, ry = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
    sq = [(cx + rx * np.sign(math.cos(t)) * abs(math.cos(t)) ** 0.35, cy + ry * np.sign(math.sin(t)) * abs(math.sin(t)) ** 0.5)
          for t in np.linspace(0, 2 * math.pi, 48, endpoint=False)]
    pts = bend(sq, 5.0, step=12, seed=seed)
    m = gaussian_filter(p.poly_mask(pts), 3.5)
    p.lift(m, amount)
    if tint:
        p.wash(m, tint, 0.14, wobble=3, edge=0.5, rough=0.6, pool=0.3)
    return m


def dry_lift(p, region, n=40, seed=0, length=(20, 70), amount=0.7):
    """Broken, horizontal dry-brush lights on water."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = region
    acc = np.zeros((p.H, p.W), np.float32)
    for _ in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        L = rnd.uniform(*length)
        acc += p.stroke_mask([(x, y), (x + L * 0.5, y + rnd.uniform(-1.5, 1.5)), (x + L, y + rnd.uniform(-2, 2))], rnd.uniform(2, 4.5), 1)
    acc = np.clip(acc, 0, 1) * (p.paper_tex > np.quantile(p.paper_tex, 0.35))
    p.lift(gaussian_filter(acc, 0.6), amount)


def lumpy(cx, cy, r, seed=0, sq=0.06, n=44):
    """A hand-drawn round: lumpy, slightly squashed and tilted."""
    from patch import wobbly
    return wobbly(cx, cy, r, seed, sq, n)


def eye(p, x, y, r=4, ring=True, color='#1d2433'):
    """Second study pass, rule 7: a dark dot, sometimes with a paler ring around it."""
    if ring:
        p.lift(p.ellipse_mask(x, y, r * 1.9, r * 1.8), 0.9)
        p.ink(lumpy(x, y, r * 1.9, seed=int(x * 7 + y)), 0.9, color, 0.55, 0.2, closed=True)
    p.wash(p.ellipse_mask(x, y, r, r * 1.05), color, 1.0, wobble=0.6, edge=0.5, rough=0.1)


def contour(p, pts, width=1.5, color='#1d2433', alpha=0.8, gaps=True, seed=0):
    """A thin pen contour that wanders and breaks now and then (figures, not buildings)."""
    rnd = random.Random(seed)
    P = list(pts) + [pts[0]]
    if not gaps:
        p.ink(P, width, color, alpha, 0.8)
        return
    i = 0
    while i < len(P) - 1:
        j = min(len(P), i + rnd.randint(8, 20))
        p.ink(P[i:j], width * rnd.uniform(0.8, 1.2), color, alpha * rnd.uniform(0.8, 1.0), 0.8)
        i = j - 1 + (rnd.random() < 0.25)


class Recorder:
    """Stand-in for a Painting that only records where paint would go (union of wash masks).
    Use it to get the silhouette of a busy group (a town) so earlier washes can reserve it."""
    def __init__(self, p):
        self.p, self.W, self.H = p, p.W, p.H
        self.acc = np.zeros((p.H, p.W), np.float32)
        self.poly_mask, self.ellipse_mask, self.rect_mask, self.stroke_mask = p.poly_mask, p.ellipse_mask, p.rect_mask, p.stroke_mask

    def wash(self, mask, *a, **k):
        self.acc = np.maximum(self.acc, (mask > 0.3).astype(np.float32))

    def ink(self, *a, **k):
        pass

    lift = light = glaze = text = ink
