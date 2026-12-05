"""Backgrounds for the Modular Worlds story episodes (1920x1080, patchwork style v2).
Figures stand in the lower part; keep the band y 380..900 readable and leave y > 915 calm (caption bar).
Night scenes are painted in day colors first, then glazed with a deep blue wash, keeping lights as paper (real watercolor)."""
import os, sys, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wc import Painting, MARKER
from patch import *
from scenes2 import PAL, pick
from scipy.ndimage import gaussian_filter

W, H = 1920, 1080
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art')) + '/ep/'


def glow(p, cx, cy, r, color='#ffd27a', amount=0.9):
    m = gaussian_filter(p.ellipse_mask(cx, cy, r, r), r * 0.45)
    p.light(m / (m.max() + 1e-6), color, amount)


def night_glaze(p, keep, strength=0.55, color='#1c2a6a'):
    """one deep wash over everything, lights kept"""
    k = gaussian_filter(np.clip(keep, 0, 1), 6)
    p.glaze(1 - np.clip(k * 1.4, 0, 1), color, strength)


def lantern_pair(p, x, y, cols, seed=0):
    for dx, c in zip((-16, 16), cols):
        p.ink([(x + dx, y - 26), (x + dx, y - 12)], 1.2, '#2a1a10', 0.8, 0.2)
        disc(p, x + dx, y, 13, c, 0.95, seed=seed + dx)


def town_row(p, x0, x1, base, top_mid, top_edge, seed=0, scale=1.0):
    from scenes2 import town
    town(p, x0, x1, base, top_mid, top_edge, seed=seed)


def night_sky(p, y1, c1, c2, c3, reserve=None, seed=0):
    """deep saturated night (no grey glaze): one wet-in-wet wash, a darker soft top, a few blooms"""
    rnd = random.Random(seed)
    m = p.rect_mask(-20, -20, W + 20, y1)
    p.wash(m, c1, 0.75, wobble=6, edge=0.15, rough=0.6, var=0.7, mix=c2, pool=0.1, gran=0.3, reserve=reserve, halo=3, bloom=3)
    top = p.poly_mask([(-20, -20), (W + 20, -20)] + [(x, y1 * 0.45 + 40 * math.sin(x / 260 + seed)) for x in np.linspace(W + 20, -20, 16)])
    p.wash(gaussian_filter(top, 40), c3, 0.45, wobble=0, edge=0, rough=0.5, var=0.8, reserve=reserve, halo=3)


def painted_mask(p, thr=0.3):
    paper = p.c[0:4, 0:4].reshape(-1, 3).mean(0) if False else np.array([0.984, 0.969, 0.937])
    d = np.clip((paper - p.c).sum(axis=2), 0, None)
    return np.clip(gaussian_filter((d > thr).astype(np.float32), 1.0), 0, 1)


def sparse_stars(p, n, region, avoid=None, seed=0):
    rnd = random.Random(seed); x0, y0, x1, y1 = region
    for _ in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if avoid and math.hypot(x - avoid[0], y - avoid[1]) < avoid[2]: continue
        p.lift(p.ellipse_mask(x, y, rnd.uniform(1.6, 3.4), rnd.uniform(1.6, 3.4)), 0.8)


def ep0_plaza():
    p = Painting(W, H, seed=40)
    moon = p.poly_mask(wobbly(1640, 140, 50, 3))
    hall = p.rect_mask(660, 90, 1260, 570)
    from scenes2 import town
    town(p, 10, 640, 560, 290, 420, seed=11)
    town(p, 1280, 1910, 560, 300, 430, seed=12)
    # Harbor Hall: patchwork too, bigger blocks, a dome, two lit windows, tall doors with light
    rnd = random.Random(5)
    cols = ['#d6457a', '#3a4fb0', '#f08a24', '#5fa85a', '#8a5cb0', '#3fb0a8', '#e24a2e']
    xs = [680, 800, 900, 1020, 1120, 1240]
    for i in range(len(xs) - 1):
        y = 560
        for h in (90, 110, 120):
            block(p, xs[i], y - h, xs[i + 1], y, rnd.choice(cols), 0.8, rnd=rnd); y -= h
    dome(p, 960, 232, 210, 140, '#3fb0a8')
    cone(p, 960, 96, 56, 70, '#f4c430')
    block(p, 640, 540, 1280, 566, '#8a5a3a', 0.85, gap=0)
    for x in (745, 1175):
        block(p, x - 30, 360, x + 30, 440, '#f6d860', 0.95, gap=0)
    doors = p.poly_mask([(895, 560), (1025, 560), (1025, 410), (960, 372), (895, 410)])
    p.wash(doors, '#f4c430', 0.85, wobble=1.2, edge=0.8, rough=0.2, mix='#f08a24')
    p.wash(p.rect_mask(955, 390, 965, 560), '#5a2a1a', 0.9, wobble=0.8)
    built = painted_mask(p)
    night_sky(p, 600, '#4a3aa0', '#2a3a9a', '#24206a', reserve=np.clip(moon + built, 0, 1), seed=1)
    sparse_stars(p, 50, (0, 10, 1920, 300), (1640, 140, 80), seed=2)
    disc(p, 1640, 140, 52, '#f6d860', 0.95, seed=3, deep='#f08a24')
    p.text((960, 300), 'HARBOR HALL', 38, MARKER, '#fff6e0', 0.95)
    # plaza: warm strips, light stipple
    strip(p, 562, 1090, '#b0705a', 0.5, mix='#7a5cb0', seed=5)
    stipple(p, (0, 600, 1920, 1080), ['#5a2a4a', '#f4c430'], n=260, rmin=2, rmax=4, seed=7, strength=0.6)
    # lantern strings, two by two
    rnd = random.Random(8)
    for (xa, xb, ya, sag) in [(0, 640, 250, 80), (1280, 1920, 250, 80), (40, 900, 470, 60), (1020, 1880, 470, 60)]:
        pts = [(xa + (xb - xa) * u, ya + sag * math.sin(math.pi * u)) for u in np.linspace(0, 1, 30)]
        p.ink(pts, 1.4, '#2a1a10', 0.85, 0.3)
        for u in np.linspace(0.12, 0.88, 5):
            x = xa + (xb - xa) * u; y = ya + sag * math.sin(math.pi * u) + 30
            lantern_pair(p, x, y, rnd.choice([('#f4c430', '#f08a24'), ('#e24a2e', '#f4c430'), ('#ef8aa0', '#f6d860')]), seed=int(x))
            glow(p, x, y, 40, '#ffc46a', 0.22)
    p.border(14)
    return p.save(OUT + 'ep0_plaza.jpg', quality=92)


def ep1_office():
    p = Painting(W, H, seed=50)
    rnd = random.Random(51)
    warm = ['#c0745a', '#f08a24', '#d6a040', '#a8744a', '#e24a2e', '#c08a54', '#8a5a3a', '#3fb0a8', '#d6457a']
    x = -10
    while x < W:
        w = rnd.uniform(80, 150); y = -10; prev = None
        while y < 640:
            h = rnd.uniform(120, 230)
            c = rnd.choice([c for c in warm if c != prev])
            block(p, x, y, x + w, min(640, y + h), c, 0.72, rnd=rnd); prev = c; y += h
        x += w + rnd.choice([0, 1, 2])
    # window: deep blue night, rain lines, thin painted frame
    block(p, 190, 120, 630, 460, '#24306a', 0.9, gap=0)
    p.wash(p.rect_mask(190, 120, 630, 300), '#3a4fb0', 0.4, wobble=4, edge=0.1, mix='#24306a', bloom=1)
    for k in range(50):
        xx = rnd.uniform(205, 615); yy = rnd.uniform(130, 430); L = rnd.uniform(18, 40)
        p.ink([(xx, yy), (xx - 4, yy + L)], 1.3, '#cfe0ff', 0.7, 0.1)
    for xx in (190, 410, 630):
        p.wash(p.stroke_mask([(xx, 118), (xx, 462)], 9), '#5a3a24', 0.9, wobble=1)
    for yy in (120, 290, 460):
        p.wash(p.stroke_mask([(186, yy), (634, yy)], 9), '#5a3a24', 0.9, wobble=1)
    # chart of the archipelago: islands as little patchwork blobs on cream
    block(p, 1180, 110, 1700, 420, '#f6ecd0', 0.5, gap=0)
    for (cx, cy, n) in [(1280, 220, 5), (1430, 300, 7), (1560, 200, 4), (1620, 330, 3), (1330, 350, 3)]:
        for k in range(n):
            bx = cx + rnd.uniform(-30, 30); by = cy + rnd.uniform(-20, 20)
            block(p, bx - 14, by - 10, bx + 14, by + 10, rnd.choice(PAL), 0.8, rnd=rnd)
    p.ink([(1290, 230), (1420, 300), (1550, 210), (1610, 330)], 1.6, '#e24a2e', 0.8, 0.8)
    p.text((1440, 395), 'THE ARCHIPELAGO', 28, MARKER, '#5a3a24', 0.9)
    # floor
    strip(p, 640, 1090, '#8a5a3a', 0.65, mix='#a8744a', seed=3)
    for k in range(7):
        y = 680 + k * 60
        p.ink([(0, y), (1920, y + rnd.uniform(-4, 4))], 1.2, '#5a3a24', 0.4, 0.6)
    # table with the lamp, right side
    block(p, 1380, 600, 1880, 646, '#5a3a24', 0.9, gap=0)
    for xx in (1420, 1840):
        p.wash(p.stroke_mask([(xx, 646), (xx, 860)], 16), '#3a2418', 0.9, wobble=1)
    block(p, 1584, 470, 1616, 600, '#3a4fb0', 0.9, gap=0)
    block(p, 1550, 590, 1650, 602, '#3a4fb0', 0.9, gap=0)
    dome(p, 1600, 472, 76, 62, '#f4c430')
    glow(p, 1600, 470, 240, '#ffd27a', 0.4)
    p.border(14)
    return p.save(OUT + 'ep1_office.jpg', quality=92)


def ep3_beach():
    p = Painting(W, H, seed=60)
    rnd = random.Random(61)
    moon = p.poly_mask(wobbly(330, 140, 42, 5))
    cliff = [(1200, 1090), (1260, 640), (1330, 440), (1430, 270), (1570, 170), (1760, 130), (1930, 110), (1930, 1090)]
    cm = p.poly_mask(cliff)
    night_sky(p, 560, '#2a3a9a', '#4a3aa0', '#1a1f5a', reserve=np.clip(moon + cm, 0, 1), seed=4)
    sparse_stars(p, 60, (0, 10, 1250, 420), (330, 140, 70), seed=5)
    disc(p, 330, 140, 44, '#f3efd8', 0.6, seed=5, deep='#d6c890')
    # sea
    strip(p, 470, 556, '#2a4fa0', 0.72, mix='#3a4fb0', seed=3, x1=1300)
    strip(p, 558, 640, '#24306a', 0.78, mix='#2a4fa0', seed=4, x1=1300)
    for _ in range(26):
        x, y = rnd.uniform(0, 1250), rnd.uniform(490, 630)
        p.ink([(x, y), (x + rnd.uniform(16, 36), y)], 1.2, '#b8c8f0', 0.7, 0.2)
    # cliff: stacked rock blocks, dark but saturated, edge to edge
    p.wash(cm, '#3a2448', 0.7, wobble=2, edge=0.6, rough=0.4, var=0.5, mix='#2a2a4a')
    rock = ['#4a2a5a', '#5a2a3a', '#2a2a5a', '#3a1f4a', '#6a3a4a', '#2f3a6a', '#4a3a6a']
    y = 1090
    while y > 100:
        h = rnd.uniform(70, 150); x = 1180 + rnd.uniform(-40, 0)
        while x < 1930:
            w = rnd.uniform(110, 260); j = lambda a: rnd.uniform(-a, a)
            q = [(x + j(10), y - h + j(18)), (x + w + j(10), y - h + j(18)), (x + w + j(14), y + j(6)), (x + j(14), y + j(6))]
            mk = p.poly_mask(q) * cm
            if mk.max() > 0:
                p.wash(mk, rnd.choice(rock), 0.5 * rnd.uniform(0.8, 1.1), wobble=1.4, edge=0.5, rough=0.3, var=0.6, pool=0.5)
            x += w + rnd.choice([-6, 0, 2])
        y -= h * rnd.uniform(0.85, 1.0)
    # forge mouth: an arch of fire with the anvil inside
    arch = p.poly_mask([(1500, 660), (1730, 660), (1730, 520)] + [(1615 + 115 * math.cos(t), 520 - 100 * math.sin(t)) for t in np.linspace(0, math.pi, 20)] + [(1500, 520)])
    p.lift(arch, 1.0)
    p.wash(arch, '#f4c430', 0.75, wobble=1.2, edge=0.8, rough=0.2, mix='#f08a24', var=0.6)
    p.wash(arch * gaussian_filter(p.rect_mask(1500, 560, 1730, 670), 30), '#e24a2e', 0.5, wobble=0, edge=0)
    block(p, 1575, 600, 1660, 630, '#2a1a20', 0.95, gap=0)
    block(p, 1600, 630, 1635, 660, '#2a1a20', 0.95, gap=0)
    # black sand beach, foreground
    strip(p, 638, 760, '#3a3050', 0.8, mix='#2a2a3a', seed=8, x1=1260)
    strip(p, 756, 1090, '#2a2436', 0.82, mix='#3a2a4a', seed=9, x1=1260)
    stipple(p, (0, 660, 1240, 1080), ['#8a7aa0', '#f08a24'], n=300, rmin=1.5, rmax=3.2, seed=7, strength=0.55)
    bowl_boat(p, 240, 720, 240, '#c0745a', flag='#3fb0a8', rnd=rnd)
    glow(p, 1615, 590, 380, '#ff9a3a', 0.45)
    p.border(14)
    return p.save(OUT + 'ep3_beach.jpg', quality=92)


if __name__ == '__main__':
    import os, time
    os.makedirs(OUT, exist_ok=True)
    for f in sys.argv[1:] or ['ep0_plaza', 'ep1_office', 'ep3_beach']:
        t = time.time(); globals()[f](); print(f, round(time.time() - t, 1))
