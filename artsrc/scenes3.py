"""Book art, version 3 (Dec 2026): hand-painted, never geometric (see organic.py and STYLE.md).
Old versions stay in scenes.py (v1, stripes) and scenes2.py (v2 patchwork pilot).

Usage:  MW_FONTS=/path/to/fonts MW_OUT=/path/to/out timeout 170 python3 scenes3.py ch1
"""
import os, sys, math, random
import numpy as np
from wc import gf as gaussian_filter  # sigma in logical px (MW_SCALE aware)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import wc
from wc import Painting
from patch import disc, stipple, dab, arch_mark, cypress, wobbly
from organic import *

W, H = 1600, 800
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art')) + '/'
MK = wc.MARKER
RB = wc.ROBOTO + 'Roboto-Bold.ttf'
RI = wc.ROBOTO + 'Roboto-Italic.ttf'
INK = '#1d2433'
BROWN = '#3a2418'
PAL = ['#d6457a', '#5fa85a', '#3a4fb0', '#f08a24', '#f4c430', '#3fb0a8', '#8a5cb0', '#ef8aa0',
       '#8a5a3a', '#e24a2e', '#a8d468', '#4f8fd0']


def pick(rnd, avoid):
    c = rnd.choice(PAL)
    while c in avoid:
        c = rnd.choice(PAL)
    return c


def atom(p, x, y, el, r=20, seed=0):
    """An M6 atom chip, painted: a lumpy colored ring with the letter (pink H, red O, blue N, green C)."""
    cols = {'H': '#ef8aa0', 'O': '#e24a2e', 'N': '#3a5fc0', 'C': '#3fb08a'}
    outer = p.poly_mask(lumpy(x, y, r, seed))
    inner = p.poly_mask(lumpy(x, y, r * 0.56, seed + 1))
    p.lift(outer, 0.95)
    p.wash(outer * (1 - inner), cols[el], 0.9, wobble=1.0, edge=0.9, rough=0.25, pool=0.5)
    p.text((x, y + 1), el, int(r * 0.78), RB, INK, 0.9)


def rain(p, n, region, seed=0, color='#e8eeff', alpha=0.45):
    rnd = random.Random(seed)
    x0, y0, x1, y1 = region
    for _ in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1); L = rnd.uniform(14, 34)
        p.ink([(x, y), (x - L * 0.22, y + L)], rnd.uniform(0.7, 1.3), color, alpha * rnd.uniform(0.6, 1.1), 0.25)


def town(p, x0, x1, base, top_mid, top_edge, seed=0, res_out=None):
    """A patchwork town cut by hand: columns of stacked walls, taller in the middle, crowned by domes, roofs, cypresses."""
    rnd = random.Random(seed)
    x, prev = x0, []
    crowns = []
    while x < x1:
        w = rnd.choice([rnd.uniform(34, 56), rnd.uniform(52, 82), rnd.uniform(52, 82), rnd.uniform(80, 108)])
        u = min(1.0, max(0.0, (x + w / 2 - x0) / (x1 - x0)))
        ht = base - (top_edge + (top_mid - top_edge) * math.sin(math.pi * u) ** 0.8) + rnd.uniform(-30, 30)
        y, k, col = base + rnd.uniform(-3, 3), 0, []
        while y > base - ht:
            h = rnd.choice([rnd.uniform(28, 46), rnd.uniform(42, 66), rnd.uniform(60, 90)])
            if y - h < base - ht - 10:
                h = max(26, y - (base - ht))
            c = pick(rnd, set(col[-1:]) | ({prev[k]} if k < len(prev) else set()))
            hblock(p, x, y - h, x + w, y, c, rnd=rnd)
            r = rnd.random()
            wx, wy = x + w * rnd.uniform(0.3, 0.7), y - h * rnd.uniform(0.4, 0.6)
            if r < 0.35:
                dab(p, wx, wy, rnd.uniform(3.5, 6.5))
            elif r < 0.55:
                arch_mark(p, wx, wy, rnd.uniform(4, 6))
            elif r < 0.65:
                for i in range(2):
                    dab(p, x + w * (0.3 + 0.4 * i) + rnd.uniform(-3, 3), wy + rnd.uniform(-3, 3), 3.6)
            col.append(c); y -= h * rnd.uniform(0.97, 1.0); k += 1
        crowns.append((x, w, y, col[-1]))
        prev = col
        x += w + rnd.choice([-1, 0, 0, 1, 3])
    for x, w, y, c in crowns:
        r, cc = rnd.random(), pick(rnd, {c})
        if r < 0.33:
            hdome(p, x + w / 2, y + 3, w / 2 * rnd.uniform(0.9, 1.02), w * rnd.uniform(0.42, 0.66), cc, rnd=rnd)
        elif r < 0.7:
            hcone(p, x + w / 2, y + 3, w * rnd.uniform(0.92, 1.08), w * rnd.uniform(0.7, 1.15), cc, rnd=rnd)
        elif r < 0.85:
            cypress(p, x + w / 2 + rnd.uniform(-6, 6), y + 3, rnd.uniform(50, 85), rnd.choice(['#2f5a3a', '#1f4a5a', '#3a2a4a']), rnd=rnd)


def palm(p, x, y, h, lean=0.0, seed=0, fronds=('#2f8f4f', '#1d6f5a', '#5fa85a')):
    """Outlined tropics palm: the trunk is reserved paper with short dark rings across it (study rule 4)."""
    rnd = random.Random(seed)
    trunk = [(x + lean * h * t * t, y - h * t) for t in np.linspace(0, 1, 14)]
    p.wash(p.stroke_mask(trunk, 15, 8), '#c8a46a', 0.28, wobble=1.0, edge=0.9, rough=0.3)
    for t in np.linspace(0.05, 0.92, 13):
        cx, cy = x + lean * h * t * t, y - h * t
        wd = 15 - 7 * t
        p.ink([(cx - wd / 2, cy + rnd.uniform(-1, 1)), (cx, cy + 2.5), (cx + wd / 2, cy + rnd.uniform(-1, 1))],
              rnd.uniform(1.4, 2.2), BROWN, 0.8, 0.3)
    top = trunk[-1]
    for k in range(8):
        a = -math.pi / 2 + (k - 3.5) * 0.48 + rnd.uniform(-0.15, 0.15)
        L = h * rnd.uniform(0.38, 0.55)
        side = 1 if math.cos(a) > 0 else -1
        pts = [(top[0] + math.cos(a + 0.9 * t * t * side) * L * t, top[1] + math.sin(a + 0.9 * t * t * side) * L * t * 0.8 + 20 * t * t)
               for t in np.linspace(0, 1, 10)]
        col = rnd.choice(fronds)
        brush(p, pts, 15, 3, col, 0.85, amp=1.2, seed=seed * 10 + k, edge=0.9)
        # darker brush outline on one side of the frond (outlined tropics)
        p.ink(pts[1:], 1.1, '#173a2a', 0.55, 0.5)


def flask(p, x, y, s=1.0, seed=0):
    """A copper flask (never plastic): round belly, short neck, one lifted highlight."""
    belly = p.poly_mask(lumpy(x, y - 11 * s, 11 * s, seed))
    neck = p.poly_mask(bend([(x - 4 * s, y - 20 * s), (x + 4 * s, y - 20 * s), (x + 4 * s, y - 33 * s), (x - 4 * s, y - 33 * s)], 0.8, 4, seed))
    m = np.clip(belly + neck, 0, 1)
    p.lift(m * gaussian_filter(m, 1.2), 0.95)
    p.wash(m, '#c87533', 0.9, wobble=0.8, edge=0.9, rough=0.25, mix='#9a4a1a', pool=0.8)
    p.lift(gaussian_filter(p.ellipse_mask(x - 4 * s, y - 15 * s, 2.6 * s, 4 * s), 1.2), 0.75)


def sailboat(p, x, y, L, hull='#8a3b1a', flag='#3fb0a8', seed=0):
    rnd = random.Random(seed)
    hp = [(x - L / 2 + L * u, y - L * 0.1 + L * 0.16 * math.sin(math.pi * u) ** 1.4) for u in np.linspace(0, 1, 16)]
    hp = [(x - L / 2 - 6, y - L * 0.12)] + hp + [(x + L / 2 + 8, y - L * 0.13)]
    sail = [(x + 7, y - L * 0.9), (x + 7, y - L * 0.17), (x + L * 0.4, y - L * 0.19)]
    # lift the paint under hull and sail first, so they sit clean on top of busy washes
    _m = np.clip(p.poly_mask(bend(hp, 1.5, seed=seed)) + p.poly_mask(bend(sail, 2.0, seed=seed + 2)), 0, 1)
    p.lift(_m * gaussian_filter(_m, 1.2), 0.93)
    hshape(p, hp, hull, 0.88, amp=1.5, seed=seed, edge=0.9, mix='#5a2a10')
    p.ink([(x - L / 2 + 4, y - L * 0.07), (x + L / 2 - 2, y - L * 0.075)], 1.2, '#f4c430', 0.75, 0.6)
    brush(p, [(x, y - L * 0.11), (x + 2, y - L * 0.55), (x + 3, y - L * 0.95)], 5, 3, BROWN, 0.92, amp=0.8, seed=seed + 1)
    sm = p.poly_mask(bend(sail, 2.0, seed=seed + 2))
    # white sail = paper; grey on ONE side only, where it curves away from the light
    shade = sm * np.clip(gaussian_filter(p.poly_mask([(x + 7, y - L * 0.9), (x + 7, y - L * 0.17), (x + L * 0.14, y - L * 0.2)]), 6), 0, 1)
    p.wash(shade, '#8a96b8', 0.32, wobble=2, edge=0.3, rough=0.4)
    contour(p, bend(sail, 2.0, seed=seed + 2), 1.1, '#2a2a3a', 0.6, seed=seed)
    f = [(x + 3, y - L * 0.95), (x - L * 0.2, y - L * 0.9 + rnd.uniform(-3, 3)), (x + 3, y - L * 0.83)]
    hshape(p, f, flag, 0.9, amp=1.2, seed=seed + 3, edge=0.9)
    return p.poly_mask(hp)


# ---------------------------------------------------------------- Chapter 1: Mojadito, home port
def ch1():
    p = Painting(W, H, seed=111)
    rnd = random.Random(1)
    sunm = p.poly_mask(wobbly(1225, 112, 44, 31))
    sign_pts = hquad(86, 532, 474, 652, rnd, lean=0)
    signm = p.poly_mask(bend(sign_pts, 3, seed=2))
    lhm = p.poly_mask([(1354, 534), (1426, 534), (1416, 250), (1424, 232), (1390, 186), (1356, 232), (1364, 250)])
    rec = Recorder(p)
    town(rec, 70, 1180, 528, 205, 400, seed=7)
    townm = gaussian_filter(rec.acc, 1.0)
    sky_res = np.clip(sunm + lhm + townm, 0, 1)
    wet_sky(p, 0, 470, ['#b7a6d8', '#f2b6c4', '#a6c2e8', '#c9b6e0'], reserve=sky_res, seed=21, strength=0.48)
    disc(p, 1225, 112, 46, '#f4c430', 0.95, seed=31, deep='#f08a24')
    # far hills behind the town: wet bands with a soft back-run line
    wet_band(p, [(x, 330 + 30 * math.sin(x / 230) + 14 * math.sin(x / 71)) for x in np.linspace(-30, 1630, 18)], 545,
             '#8fbf6a', 0.5, mix='#5fa85a', reserve=sky_res, seed=4, amp=6, x1=1630, halo=2)
    wet_band(p, [(x, 420 + 20 * math.sin(x / 170 + 1)) for x in np.linspace(1100, 1630, 8)], 545,
             '#3f8f4f', 0.5, mix='#2f6a5a', reserve=np.clip(lhm + townm, 0, 1), seed=5, amp=5, x0=1100, x1=1630, halo=2)
    town(p, 70, 1180, 528, 205, 400, seed=7)
    # lighthouse: stacked red and paper-white drums, slightly wonky, a gold lamp room and a blue cap
    ly, drums = 530, []
    for i in range(5):
        w = 66 - i * 4.5
        drums.append((1390 - w / 2 + rnd.uniform(-2, 2), ly - 50, 1390 + w / 2 + rnd.uniform(-2, 2), ly))
        ly -= 50
    for i, (a, b, c, d) in enumerate(drums):
        if i % 2 == 0:
            hblock(p, a, b, c, d, '#e24a2e', 0.85, rnd=rnd)
        else:
            m = p.poly_mask(bend(hquad(a, b, c, d, rnd, lean=0, j=2), 1.5))
            p.wash(m * gaussian_filter(p.rect_mask(c - 16, b, c + 4, d), 5), '#9aa0b8', 0.3, wobble=1.5, edge=0.3)
    hblock(p, 1366, ly - 32, 1414, ly + 2, '#f4c430', 0.85, rnd=rnd)
    dab(p, 1390, ly - 15, 6.5, BROWN)
    hcone(p, 1390, ly - 30, 64, 52, '#3a4fb0', rnd=rnd)
    for xx, hh in [(1300, 92), (1470, 112), (1545, 84)]:
        cypress(p, xx, 534, hh, '#2f5a3a', rnd=rnd)
    palm(p, 1230, 545, 200, -0.12, seed=21)
    palm(p, 1540, 556, 250, 0.1, seed=22)
    # the sea: three wet bands, the pier deck and the sign kept as paper
    deck = [(500, 646), (1010, 640), (1012, 658), (500, 666)]
    sea_res = np.clip(signm + p.poly_mask(bend(deck, 2, seed=9)), 0, 1)
    wet_band(p, [(x, 534 + rnd.uniform(-2, 2)) for x in np.linspace(-30, 1630, 14)], 625, '#4fb0c8', 0.55,
             mix='#3fb0a8', reserve=sea_res, seed=12, amp=3, backrun=0.4, halo=2)
    wet_band(p, [(x, 605 + 10 * math.sin(x / 140)) for x in np.linspace(-30, 1630, 14)], 705, '#3a78c8', 0.56,
             mix='#4f8fd0', reserve=sea_res, seed=13, amp=4, backrun=0.5, halo=2)
    wet_band(p, [(x, 695 + 12 * math.sin(x / 120 + 2)) for x in np.linspace(-30, 1630, 14)], 820, '#2a4fa8', 0.6,
             mix='#3a4fb0', reserve=sea_res, seed=14, amp=5, backrun=0.5, halo=2)
    # soft, broken reflections (wet-in-wet, not lines)
    refl = np.zeros(p.shape, np.float32)
    for xx in np.linspace(110, 1160, 16):
        refl += p.stroke_mask([(xx + rnd.uniform(-8, 8), 548), (xx + rnd.uniform(-10, 10), 590 + rnd.uniform(0, 30))], rnd.uniform(26, 50), 6)
    p.wash(gaussian_filter(np.clip(refl, 0, 1), 6) * (1 - sea_res), '#c86a8a', 0.11, wobble=6, edge=0.1, rough=0.8, mix='#f4c430')
    p.wash(gaussian_filter(p.stroke_mask([(1390, 545), (1386, 610), (1392, 660)], 40, 8), 6), '#e24a2e', 0.2, wobble=3, edge=0.1, rough=0.8)
    dry_lift(p, (480, 570, 1600, 790), n=55, seed=5)
    # pier posts and deck
    for xx in range(522, 1000, 58):
        brush(p, [(xx, 652), (xx + rnd.uniform(-2, 2), 720)], 10, 8, '#5a3a24', 0.9, amp=1, seed=xx)
    hshape(p, deck, '#a8723a', 0.85, amp=2, seed=9, mix='#8a5a2a', edge=0.9)
    # the crew's sailboat moored at the pier: lift the paint first so the hull and sail stay clean
    bx, by, L = 760, 664, 300
    sailboat(p, bx, by, L, seed=8)
    for k, xx in enumerate((540, 575, 975)):
        flask(p, xx, 646, 0.95, seed=k)
    # harbor sign with a water molecule
    hshape(p, sign_pts, '#9a6230', 0.78, amp=3, seed=2, mix='#7a4a20', edge=0.9)
    brush(p, [(150, 650), (152, 790)], 13, 11, BROWN, 0.9, seed=1)
    brush(p, [(410, 650), (408, 790)], 13, 11, BROWN, 0.9, seed=2)
    rain(p, 150, (0, 0, 1600, 800), seed=3)
    # lettering and chips last, so no rain streak crosses them (labels always on top)
    p.text((280, 574), 'MOJADITO', 56, MK, '#fff6e0', 0.95, angle=1.2)
    atom(p, 234, 622, 'H', 19, seed=1); atom(p, 280, 612, 'O', 21, seed=2); atom(p, 326, 622, 'H', 19, seed=3)
    p.border(16)
    return p.save(OUT + 'ch1.jpg')


# ---------------------------------------------------------------- Chapter 5: Prime Peaks
def ridgeline(x0, x1, base, px, h, seed=0, n=30, rough=0.04):
    """An organic mountain outline: uneven shoulders, knobs, a slightly off-center summit at (px, base-h)."""
    rnd = random.Random(seed)
    lw, rw = px - x0, x1 - px
    pts = []
    for i in range(n + 1):
        u = i / n
        x = x0 + (x1 - x0) * u
        d = (px - x) / lw if x <= px else (x - px) / rw
        prof = (1 - d) ** rnd.choice([0.85, 1.0, 1.15]) if i else 0.0
        knob = sum(a * math.sin(f * u * math.pi + ph) for a, f, ph in ((0.06, 3.1, seed), (0.03, 6.3, seed * 2.1), (0.012, 11.7, seed * 0.7)))
        y = base - h * max(0.0, prof + knob * (1 - d) + rnd.uniform(-rough, rough) * 0.25 * (1 - d))
        pts.append((x, min(base, y)))
    pts[0], pts[-1] = (x0, base), (x1, base)
    k = min(range(len(pts)), key=lambda i: pts[i][1])
    pts[k] = (px, base - h)                      # the summit is exact, so the pennant pole touches it
    return pts


def peak(p, x0, x1, base, px, h, body, mix, shade, seed=0, reserve=None):
    rnd = random.Random(seed)
    top = ridgeline(x0, x1, base, px, h, seed)
    m = p.poly_mask(top + [(x1, base + 8), (x0, base + 8)])
    sy = base - h
    # snow cap reserved first: ragged lower edge that drips down the gullies
    cap = [q for q in top if q[1] < sy + h * 0.22]
    drips = [(x, y + h * (rnd.uniform(0.1, 0.2) if i % 2 else rnd.uniform(0.04, 0.09))) for i, (x, y) in enumerate(cap[::-1][::2])]
    snow = p.poly_mask(cap + drips, blur=1.2) * m if len(cap) > 2 else m * 0
    res = np.clip(snow + (reserve if reserve is not None else 0), 0, 1)
    p.wash(m, body, 0.45, wobble=2.5, edge=0.6, rough=0.6, var=0.75, mix=mix, pool=0.5, gran=0.45, reserve=res, halo=1.5, bloom=1)
    # shadow flank: the right side from the summit down a wandering valley line, soft inside, one hard dried edge
    right = [q for q in top if q[0] >= px]
    valley = [(px + (x1 - px) * t * rnd.uniform(0.18, 0.3), sy + (base - sy) * t) for t in np.linspace(1, 0.02, 8)]
    sh = p.poly_mask(bend(right + valley, 2, step=16, seed=seed), blur=1.5) * m * (1 - snow * 0.9)
    if reserve is not None:
        sh = sh * (1 - reserve)
    p.wash(sh, shade, 0.24, wobble=3, edge=0.55, rough=0.6, gran=0.55, pool=0.2)
    p.wash(snow, '#b8c8e8', 0.18, wobble=1.5, edge=0.35, rough=0.5)
    return top


def ch5():
    p = Painting(W, H, seed=505)
    rnd = random.Random(5)
    sunm = p.poly_mask(wobbly(1120, 72, 40, 7))
    sign_box = (110, 540, 570, 710)
    sign_pts = hquad(*sign_box, rnd, lean=0)
    signm = p.poly_mask(bend(sign_pts, 3, seed=4))
    PK = [(165, 232, '2'), (430, 176, '3'), (700, 140, '5'), (965, 198, '7'), (1230, 158, '11'), (1485, 222, '13')]
    fl_tip = {x: rnd.uniform(-3, 3) for x, _, _ in PK}
    flag_pts = {x: [(x + 1, y - 60), (x + 54, y - 48 + fl_tip[x]), (x + 1, y - 34)] for x, y, _ in PK}
    flags = [gaussian_filter(p.poly_mask(bend(flag_pts[x], 1.4, seed=x + 1)), 1.5) for x, y, _ in PK]
    sky_res = np.clip(sunm + sum(flags), 0, 1)
    wet_sky(p, 0, 470, ['#f6cfa8', '#f2b6c4', '#cfdcf2', '#f6e2b0', '#d8c4e6'], reserve=sky_res, seed=55, strength=0.42)
    disc(p, 1120, 72, 40, '#f4c430', 0.95, seed=7, deep='#f08a24')
    # pale violet back range, soft and wet
    wet_band(p, [(x, 330 + 34 * math.sin(x / 150 + 1) + 22 * math.sin(x / 61)) for x in np.linspace(-30, 1630, 24)], 640,
             '#b9b2dc', 0.42, mix='#c8b8e0', reserve=np.clip(sky_res + signm, 0, 1), seed=52, amp=8, backrun=0.4)
    # the six prime peaks, alternating cool and violet blues
    cols = [('#7f8fc4', '#9a86c0', '#3e4c84'), ('#8a82bc', '#7f9ac8', '#4a3f7c'), ('#7a92c8', '#8e86c0', '#3a4a80')]
    spans = [(-120, 420), (190, 700), (440, 980), (720, 1230), (980, 1500), (1260, 1720)]
    for i, ((x, y, n), (a, b)) in enumerate(zip(PK, spans)):
        body, mix, sh = cols[i % 3]
        peak(p, a, b, 600, x, 600 - y, body, mix, sh, seed=60 + 7 * i, reserve=signm)
    # valley mist: lift the feet of the mountains while the paint is still damp
    yy = p.grid()[0]
    mist = np.exp(-((yy - 490) / 60.0) ** 2) * (0.6 + 0.4 * blotches(p, 300, 60, 0.3, 71))
    p.lift(mist * (1 - signm), 0.5)
    # pennants on the summits: the pole is planted on the summit; each flag carries its prime
    for (x, y, n), fm in zip(PK, flags):
        brush(p, [(x, y + 6), (x + 1, y - 30), (x, y - 60)], 4.5, 3, '#3a2a2a', 0.92, amp=0.6, seed=x)
        col = '#e24a2e' if n in ('2', '7', '13') else '#f4c430'
        hshape(p, flag_pts[x], col, 0.92, amp=1.4, seed=x + 1, edge=0.9)
        p.text((x + 19, y - 48), n, 17 if len(n) > 1 else 19, RB, '#ffffff' if col == '#e24a2e' else INK, 0.97)
    # terraced fields stepping down from violet-green to saturated greens, each wet band with a back-run edge
    greens = [('#a8c47a', '#8fbf6a'), ('#8fbf5a', '#6fae4a'), ('#6fae4a', '#a8d468'), ('#5f9f3a', '#7fb84a'), ('#4f8f3a', '#6a9f3a')]
    bands = [560, 606, 650, 696, 742]
    for k, (yb, (c, mx)) in enumerate(zip(bands, greens)):
        top = [(x, yb + 10 * math.sin(x / (180 + 30 * k) + k) + 6 * math.sin(x / 57 + k)) for x in np.linspace(-30, 1630, 22)]
        wet_band(p, top, 830, c, 0.5, mix=mx, reserve=signm, seed=80 + k, amp=4, backrun=0.8)
    # winding path up to the peaks
    path = [(400, 830), (450, 735), (540, 668), (650, 618), (735, 584)]
    p.lift(p.stroke_mask(bend(path, 6, seed=3, closed=False), 48, 8, blur=1), 0.8)
    brush(p, path, 50, 8, '#d9b98a', 0.55, amp=6, seed=3, edge=0.8)
    # sieve plots 1..30 on the terraces: crosses on 1 and on multiples of 2, 3, 5 (other than themselves),
    # a round stone on each prime (no composite <= 30 escapes 2, 3, 5, since 7*7 = 49 > 30)
    primes = [n for n in range(2, 31) if all(n % q for q in range(2, n))]
    for j in range(3):
        for i in range(10):
            n = 1 + i + 10 * j
            cx, cy = 828 + i * 70 + j * 16 + rnd.uniform(-3, 3), 640 + j * 50 + rnd.uniform(-3, 3)
            if n in primes:
                st = p.poly_mask(lumpy(cx, cy, 15, seed=n, sq=0.3))
                p.lift(st * gaussian_filter(st, 1.2), 0.95)
                p.wash(st, '#c8c0b0', 0.8, wobble=1.0, edge=0.9, mix='#a09888', pool=0.9, gran=0.6)
                contour(p, lumpy(cx, cy, 15, seed=n, sq=0.3), 1.2, '#3a3a3a', 0.7, seed=n)
                p.text((cx, cy + 1), str(n), 14, RB, INK, 0.92)
            else:
                brush(p, [(cx - 11, cy - 8), (cx + 11, cy + 8)], 4, 2, '#5a3a24', 0.75, amp=0.8, seed=n)
                brush(p, [(cx - 11, cy + 8), (cx + 11, cy - 8)], 4, 2, '#5a3a24', 0.75, amp=0.8, seed=n + 50)
    stipple(p, (40, 760, 760, 790), ['#f4c430', '#d6457a', '#ffffff'], n=120, rmin=2, rmax=4, seed=9)
    # signpost
    for x in (160, 520):
        brush(p, [(x, 700), (x + rnd.uniform(-2, 2), 800)], 15, 13, BROWN, 0.9, seed=x)
    p.lift(signm * gaussian_filter(signm, 1.2), 0.95)
    hshape(p, sign_pts, '#f4ead2', 0.42, amp=3, seed=4, mix='#e8d4a8', edge=0.9)
    p.text((340, 585), 'PRIME PEAKS', 46, MK, INK, 0.92)
    p.text((340, 640), 'HILBERT MARKET  1, 5, 9, 13, ...', 25, MK, '#c8401a', 0.95)
    p.text((340, 680), 'every stone unbreakable', 20, RI, '#5a3a24', 0.9)
    p.border(16)
    return p.save(OUT + 'ch5.jpg')


# ---------------------------------------------------------------- Field guide 5: Stone goats (1200 x 800)
def creature5():
    p = Painting(1200, 800, seed=1505)
    rnd = random.Random(15)
    # soft ground: a wet-in-wet bleed for sky, mountains and meadow; the subject goes on crisp afterwards
    wet_sky(p, 0, 430, ['#a8c8ec', '#c8d8f4', '#b9b2dc', '#e6d4ec'], seed=151, strength=0.45, lights=3)
    for i, (a, b, px, hgt, body, sh) in enumerate(((-60, 470, 190, 240, '#8a9ac4', '#4a5a8a'), (240, 820, 545, 310, '#7a8abc', '#3e4c7c'),
                                                   (640, 1110, 900, 255, '#8a96c4', '#4a5a8a'), (930, 1270, 1125, 195, '#9aa6cc', '#5a6a9a'))):
        peak(p, a, b, 450, px, hgt, body, '#a898cc', sh, seed=150 + 7 * i)
    wet_band(p, [(x, 432 + 8 * math.sin(x / 120)) for x in np.linspace(-30, 1230, 16)], 830, '#a8c86a', 0.5, mix='#8fbf5a',
             seed=153, amp=4, backrun=0.7, x1=1230)
    wet_band(p, [(x, 560 + 14 * math.sin(x / 160 + 2)) for x in np.linspace(-30, 1230, 16)], 830, '#7fae4a', 0.42, mix='#6a9f3a',
             seed=154, amp=5, backrun=0.7, x1=1230)
    # negative painting: grass blades stay as the light first wash; the dark green goes around them
    blades = []
    for _ in range(110):
        x, y = rnd.uniform(10, 1190), rnd.uniform(740, 800)
        lean = rnd.uniform(-22, 22); hh = rnd.uniform(30, 70)
        blades.append(p.stroke_mask([(x, y), (x + lean * 0.25, y - hh * 0.5), (x + lean, y - hh)], 4.5, 0.8))
    region = gaussian_filter(p.poly_mask(bend([(-20, 712), (300, 700), (700, 716), (1220, 702), (1220, 820), (-20, 820)], 8, seed=2)), 8)
    negative(p, region, gaussian_filter(np.clip(sum(blades), 0, 1), 0.8), '#4f8a3a', 0.45, mix='#3a7a4a', edge=0.3, wobble=4)
    # crisp subject: the cracked boulder 64, pen contour, one shaded side
    bx, by = 330, 540
    rock = bend([(bx + 152 * math.cos(t), by + 122 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 40, endpoint=False)], 4, seed=5)
    rm = p.poly_mask(rock)
    p.lift(rm * gaussian_filter(rm, 1.2), 0.95)
    p.wash(rm, '#a49c8c', 0.7, wobble=1.0, edge=0.9, rough=0.4, mix='#8a8272', pool=0.9, gran=0.7)
    p.wash(rm * gaussian_filter(p.ellipse_mask(bx + 95, by + 40, 120, 120), 25), '#5a5448', 0.35, wobble=1, edge=0.2, gran=0.6)
    contour(p, rock, 1.8, INK, 0.85, seed=5)
    p.ink(bend([(bx - 20, by - 120), (bx + 10, by - 60), (bx - 15, by - 10), (bx + 25, by + 40), (bx + 5, by + 120)], 3, seed=6, closed=False),
          2.6, INK, 0.9, 0.6)
    pad = p.poly_mask(lumpy(bx - 72, by - 22, 44, seed=8, sq=0.2))
    p.lift(gaussian_filter(pad, 2), 0.85)
    p.text((bx - 72, by - 22), '64', 46, RB, INK, 0.95)
    # six goats walking out of the crack, strict profile, flat washes, thin broken pen contour, dot eyes
    spots = [(610, 470), (742, 498), (870, 466), (650, 616), (802, 636), (952, 604)]
    for k, (x, y) in enumerate(spots):
        body = bend([(x + 44 * math.cos(t), y + 26 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 30, endpoint=False)], 2.2, seed=20 + k)
        head = bend([(x + 46 + 15 * math.cos(t), y - 24 + 12 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 22, endpoint=False)], 1.2, seed=40 + k)
        for dx in (-28, -12, 16, 30):
            brush(p, [(x + dx, y + 18), (x + dx + rnd.uniform(-3, 3), y + 46)], 4.5, 3.5, '#3a3430', 0.9, amp=0.6, seed=k * 10 + dx)
        for shp, col in ((body, '#b8b0a0'), (head, '#a8a090')):
            m = p.poly_mask(shp)
            p.lift(m * gaussian_filter(m, 1.2), 0.95)
            p.wash(m, col, 0.72, wobble=1.0, edge=0.85, rough=0.35, mix='#8a8476', pool=0.8, gran=0.5)
            contour(p, shp, 1.4, INK, 0.8, seed=k + len(shp))
        p.wash(p.poly_mask(body) * gaussian_filter(p.rect_mask(x - 50, y + 6, x + 50, y + 30), 6), '#6a6458', 0.3, wobble=1, edge=0.2)
        brush(p, [(x + 50, y - 34), (x + 44, y - 50), (x + 34, y - 52)], 4, 1.5, '#3a2a1a', 0.9, amp=0.6, seed=k)
        eye(p, x + 52, y - 26, 2.4, ring=False)
        p.text((x - 4, y + 2), '2', 24, RB, INK, 0.95)
    banner(p, 770, 140, 1150, 236, seed=3)
    p.text((960, 172), '64 = 2·2·2·2·2·2', 26, RB, INK, 0.95)
    p.text((960, 210), 'one boulder, one herd', 19, RI, '#5a3a24', 0.95)
    banner(p, 320, 694, 880, 786, seed=4, amount=0.9)
    p.text((600, 728), 'STONE GOATS', 40, MK, INK, 0.92)
    p.text((600, 763), 'a boulder of 64 cracks into six goats of 2', 22, RI, '#5a3a24', 0.9)
    p.border(14)
    return p.save(OUT + 'creature5.jpg')


if __name__ == '__main__':
    for w in sys.argv[1:] or ['ch1']:
        globals()[w]()
        print('done', w)
