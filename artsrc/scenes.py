import os, sys, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wc import Painting, jag, ROBOTO, MARKER

W, H = 1600, 800
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art')) + '/'


def palm(p, x, y, h, lean=0.0, seed=0, colors=('#1d6fa5', '#2f8f6f', '#0c5f73')):
    random.seed(seed)
    top = (x + lean * h, y - h)
    trunk = [(x + lean * h * t * t, y - h * t) for t in np.linspace(0, 1, 12)]
    p.wash(p.stroke_mask(trunk, 16, 8), '#3a2a2a', 0.85, wobble=1.5, edge=0.4, rough=0.25)
    for k in range(9):
        a = -math.pi / 2 + (k - 4) * 0.42 + random.uniform(-0.15, 0.15)
        L = h * random.uniform(0.35, 0.55)
        pts = []
        for t in np.linspace(0, 1, 10):
            ang = a + 0.9 * t * t * (1 if math.cos(a) > 0 else -1)
            pts.append((top[0] + math.cos(ang) * L * t, top[1] + math.sin(ang) * L * t * 0.8 + 18 * t * t))
        p.wash(p.stroke_mask(pts, 14, 3), random.choice(colors), 0.85, wobble=1.2, edge=0.6, rough=0.3)


def stars(p, n, region, seed=3):
    random.seed(seed)
    x0, y0, x1, y1 = region
    for _ in range(n):
        x, y = random.uniform(x0, x1), random.uniform(y0, y1)
        r = random.uniform(1.5, 4.5)
        p.lift(p.ellipse_mask(x, y, r, r), 0.95)
    for _ in range(n // 6):
        x, y = random.uniform(x0, x1), random.uniform(y0, y1); s = random.uniform(5, 9)
        p.ink([(x - s, y), (x + s, y)], 1.2, '#ffffff', 0.9, 0.3); p.ink([(x, y - s), (x, y + s)], 1.2, '#ffffff', 0.9, 0.3)


def sky_bands(p, y0, y1, colors, reserve=None, n=9, gap=6, strength=0.8, seed=0):
    """A sky made of real-looking horizontal brushstrokes: tapered rounded ends, wavy edges,
    pigment pooling along the bottom edge, white paper between and inside strokes."""
    rnd = random.Random(seed)
    rows = int(n * 1.6)
    ys = np.linspace(y0 - 6, y1 + 4, rows + 1)
    for i in range(rows):
        yc = (ys[i] + ys[i + 1]) / 2; thick = (ys[i + 1] - ys[i]) * rnd.uniform(0.8, 1.25) - rnd.uniform(0, gap)
        x = rnd.uniform(-120, 60)
        while x < W + 40:
            L = rnd.uniform(0.35, 1.0) * W
            col = rnd.choice(colors); mixc = rnd.choice(colors)
            k = 26; pts = []
            ph = rnd.uniform(0, 6.3); amp = rnd.uniform(2, 7); tilt = rnd.uniform(-10, 10)
            top, bot = [], []
            for j in range(k + 1):
                u = j / k; xx = x + L * u
                taper = min(1, u / 0.06, (1 - u) / 0.1) ** 0.6
                wv = math.sin(u * 9 + ph) * amp + math.sin(u * 23 + ph * 2) * amp * 0.4 + tilt * (u - 0.5)
                th = thick * (0.75 + 0.25 * math.sin(u * 5 + ph)) * max(0.05, taper)
                top.append((xx, yc + wv - th / 2)); bot.append((xx, yc + wv + th / 2 + rnd.uniform(-1.5, 1.5)))
            m = p.poly_mask(top + bot[::-1])
            p.wash(m, col, strength * rnd.uniform(0.65, 1.05), wobble=2.2, edge=0.55, rough=0.5, streak=(240, 14), var=0.6,
                   reserve=reserve, halo=5, mix=mixc if rnd.random() < 0.5 else None, pool=0.9, tooth=0.45, gran=0.35)
            x += L + rnd.uniform(-60, 40)


def fill_strokes(p, region, colors, y0, y1, thick=40, overlap=0.25, strength=0.7, seed=0, angle=0.0, reserve=None, bloom=0, amp=4):
    """Fill a region with overlapping brushstrokes (visible strokes, darker overlaps), clipped to the region."""
    rnd = random.Random(seed)
    y = y0 - thick * 0.3
    while y < y1 + thick * 0.3:
        th = thick * rnd.uniform(0.8, 1.3)
        x = rnd.uniform(-200, 0)
        while x < W + 60:
            L = rnd.uniform(0.3, 0.8) * W; ph = rnd.uniform(0, 6.3)
            top, bot = [], []
            for j in range(21):
                u = j / 20; xx = x + L * u
                taper = min(1, u / 0.05, (1 - u) / 0.08) ** 0.5
                yy = y + math.sin(u * 7 + ph) * amp + angle * (xx - W / 2)
                hh = th * max(0.1, taper) * (0.8 + 0.2 * math.sin(u * 4 + ph))
                top.append((xx, yy - hh / 2)); bot.append((xx, yy + hh / 2))
            m = p.poly_mask(top + bot[::-1]) * region
            if m.max() > 0:
                p.wash(m, rnd.choice(colors), strength * rnd.uniform(0.6, 1.0), wobble=2, edge=0.5, rough=0.45, var=0.5,
                       streak=(200, 20), mix=rnd.choice(colors) if rnd.random() < 0.4 else None, reserve=reserve, halo=4,
                       pool=0.7, tooth=0.4, gran=0.45, bloom=bloom if rnd.random() < 0.3 else 0)
            x += L - rnd.uniform(0, 80)
        y += th * (1 - overlap)


TILT = 13   # px: the bead alone pulls the left pan down (the puzzle, unsolved)
PILE = [(628, 'O', 4), (676, 'N', -6), (720, 'O', 8), (790, 'N', -2), (836, 'O', 6), (880, 'N', -5)]   # spare weights waiting on the sand


def balance_reserve(p):
    r = p.stroke_mask([(560, 700), (560, 325)], 24) + p.stroke_mask([(900, 700), (900, 325)], 24) + p.stroke_mask([(530, 328), (930, 328)], 24)
    r += p.stroke_mask([(608, 385 + TILT), (852, 385 - TILT)], 16)
    for cx, dy in ((620, TILT), (840, -TILT)):
        r += p.poly_mask([(cx - 66, 518 + dy), (cx + 66, 518 + dy), (cx + 48, 549 + dy), (cx - 48, 549 + dy)])
    r += p.ellipse_mask(620, 509 + TILT, 12, 12)
    for x, _, dy in PILE:
        r += p.rect_mask(x - 19, 708 + dy, x + 19, 750 + dy)
    return np.clip(r, 0, 1)


def ch3():
    p = Painting(W, H, seed=33)
    moon = p.ellipse_mask(300, 150, 54, 54)
    bal = balance_reserve(p)
    palms = p.stroke_mask([(120, 640), (80, 340)], 30) + p.stroke_mask([(230, 650), (255, 430)], 26)
    arch = [(1210, 615), (1210, 500), (1240, 450), (1300, 435), (1360, 450), (1390, 500), (1390, 615)]
    archm = p.poly_mask(arch)
    cliffm = p.poly_mask([(980, 800), (1010, 520), (1080, 400), (1150, 300), (1260, 232), (1370, 192), (1480, 212), (1610, 172), (1610, 800)])
    res = np.clip(moon + bal + archm + cliffm, 0, 1)
    # sky in streaky bands
    sky_bands(p, 0, 476, ['#24308f', '#3b2f8f', '#1f3fa0', '#5a3d9a', '#2a3a96', '#1b2a7a'], reserve=res, n=8, gap=2, strength=0.85, seed=2)
    stars(p, 120, (20, 20, 980, 380))
    p.wash(moon, '#f3df8a', 0.45, wobble=2, edge=0.7)
    p.ink([(300 + 54 * math.cos(t), 150 + 54 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 40)], 1.6, '#3a3420', 0.6)
    # sea
    sea = p.poly_mask([(-10, 478), (1010, 470), (1030, 605), (-10, 612)])
    fill_strokes(p, sea, ['#1f5fb8', '#2b6fc8', '#1a4fa0', '#2b8fc0'], 470, 612, thick=26, overlap=0.15, strength=0.8, seed=4, reserve=res)
    glints(p, [504, 516, 530, 540, 558, 578, 598], 300, (30, 120), 0.6, seed=5)  # moon path
    # cliff
    cliff = [(980, 800), (1010, 520), (1080, 400), (1150, 300), (1260, 232), (1370, 192), (1480, 212), (1610, 172), (1610, 800)]
    p.wash(p.poly_mask(cliff), '#6a5a84', 0.55, wobble=4, edge=0.8, seed=5, reserve=archm, mix='#4a5a7a', bloom=2)
    fill_strokes(p, p.poly_mask(cliff), ['#5b4a74', '#3a3048', '#4a3f62'], 180, 800, thick=70, overlap=0.1, strength=0.45, seed=6, angle=-0.35, reserve=archm, amp=10)
    for k in range(6):
        x = 1050 + k * 90
        p.ink([(x, 330 + k * 8 - 40), (x + 30, 420), (x + 10, 520)], 1.3, '#2a2236', 0.5, 2)
    # forge mouth
    p.wash(archm, '#ffcf5a', 0.6, wobble=1.5, edge=0.9)
    inner = p.poly_mask([(1232, 615), (1232, 515), (1262, 472), (1300, 462), (1338, 472), (1368, 515), (1368, 615)])
    p.wash(inner, '#ff7a1a', 0.6, wobble=4, edge=1.0, var=0.7)
    p.wash(p.poly_mask([(1250, 615), (1270, 560), (1300, 520), (1330, 560), (1350, 615)]), '#c8301a', 0.5, wobble=4, edge=1.0)
    p.lift(p.ellipse_mask(1300, 585, 34, 22), 0.55); p.wash(p.ellipse_mask(1300, 585, 34, 22), '#ffe9a0', 0.4, wobble=3)
    glow = np.clip(gaussian(archm, 45) * 2.2 - archm, 0, 1)
    p.lift(glow, 0.55); p.wash(glow, '#ffb04a', 0.5, wobble=0, edge=0, tooth=0, pool=0)
    p.ink(arch, 2.6, '#1d1010', 0.85)
    for x in (1250, 1300, 1350):
        p.ink([(x, 615), (x + 6, 600)], 1.2, '#3a1a10', 0.6)
    random.seed(9)
    for _ in range(70):
        a = random.uniform(-2.5, -0.6); r = random.uniform(40, 240)
        x, y = 1300 + math.cos(a) * r, 440 + math.sin(a) * r * 1.05; s = random.uniform(2, 4.5)
        mk = p.ellipse_mask(x, y, s, s); p.lift(mk, 1.0); p.wash(mk, random.choice(['#ffb000', '#ff7a1a', '#ffd84a']), 0.85, wobble=0.6, edge=0.3, rough=0.1)
    # beach
    beach = p.poly_mask([(-10, 605), (1040, 596), (1610, 640), (1610, 810), (-10, 810)])
    p.wash(beach, '#3a3440', 0.55, wobble=3, seed=7, reserve=np.clip(bal + cliffm, 0, 1), mix='#2a2a38', gran=0.6, bloom=2)
    fill_strokes(p, beach, ['#3a3440', '#2a2630', '#4a4050', '#24202a'], 600, 810, thick=60, overlap=0.5, strength=0.4, seed=7, reserve=np.clip(bal + cliffm, 0, 1), amp=9)
    p.splatter(160, '#15131a', (0, 620, 1000, 800), 1, 3, 0.5)
    sp = gaussian(p.poly_mask([(1150, 615), (1450, 615), (1610, 800), (1000, 800)]), 30)
    p.lift(sp, 0.35); p.wash(sp, '#f0a050', 0.35, wobble=0, edge=0, tooth=0, pool=0)
    # the balance, painted on reserved paper
    wood = '#9a6230'
    for x in (560, 900):
        p.wash(p.stroke_mask([(x, 690), (x, 330)], 15, 12), wood, 0.85, wobble=1.5, edge=0.6)
        p.ink([(x - 8, 690), (x - 6, 332)], 1.8, '#2a1a10', 0.85); p.ink([(x + 8, 690), (x + 6, 332)], 1.8, '#2a1a10', 0.85)
    p.wash(p.stroke_mask([(540, 328), (920, 328)], 16), wood, 0.85, wobble=1.5, edge=0.6)
    p.ink([(538, 320), (922, 320)], 1.9, '#2a1a10', 0.85); p.ink([(538, 337), (922, 337)], 1.6, '#2a1a10', 0.7)
    p.ink([(730, 338), (730, 380)], 2.2, '#4a4a4a', 0.9, 0.3)
    p.wash(p.stroke_mask([(612, 385 + TILT), (848, 385 - TILT)], 10), '#d9a54a', 0.9, wobble=1, edge=0.6)
    p.ink([(612, 380 + TILT), (848, 380 - TILT)], 1.4, '#3a2510', 0.8)
    p.wash(p.ellipse_mask(730, 385, 12, 12), '#e2b23a', 0.9, wobble=1); p.ink([(730 + 12 * math.cos(t), 385 + 12 * math.sin(t)) for t in np.linspace(0, 6.3, 20)], 1.3, '#3a2510', 0.8)
    for cx, dy in ((620, TILT), (840, -TILT)):
        for dx in (-44, 0, 44):
            p.ink([(cx, 390 + dy), (cx + dx * 1.2, 520 + dy)], 1.3, '#5a5040', 0.85, 0.5)
        pan = [(cx - 64, 520 + dy), (cx + 64, 520 + dy), (cx + 46, 547 + dy), (cx - 46, 547 + dy)]
        p.wash(p.poly_mask(pan), '#d48a2a', 0.9, wobble=1.2, edge=0.8)
        p.ink(pan, 2.0, '#3a2510', 0.85, closed=True)
    # the iron bead, alone on the left pan
    p.wash(p.ellipse_mask(620, 509 + TILT, 11, 11), '#f2c230', 0.95, wobble=1, edge=0.8)
    p.ink([(620 + 11 * math.cos(t), 509 + TILT + 11 * math.sin(t)) for t in np.linspace(0, 6.3, 20)], 1.2, '#5a3a10', 0.8)
    # spare weights on the sand: which ones go where is the reader's puzzle
    for x, el, dy in PILE:
        r = [(x - 17, 710 + dy), (x + 17, 710 + dy), (x + 17, 748 + dy), (x - 17, 748 + dy)]
        col, ink, txt = ('#e8452a', '#5a1a10', '#fff6e8') if el == 'O' else ('#2a6fd0', '#0f2a5a', '#f0f6ff')
        p.wash(p.poly_mask(r), col, 0.88, wobble=1.2, edge=0.8); p.ink(r, 1.4, ink, 0.8, closed=True)
        p.text((x, 729 + dy), el, 22, ROBOTO + 'Roboto-Bold.ttf', txt, 0.95)
    palm(p, 120, 640, 300, -0.15, seed=4); palm(p, 232, 650, 220, 0.12, seed=7)
    p.border(16)
    return p.save(OUT + 'ch3.jpg')


def gaussian(m, s):
    from wc import gf
    return gf(m, s)




# ---------------- shared props ----------------
RB = ROBOTO + 'Roboto-Bold.ttf'


def quad(p, pts, color, strength=0.85, outline=True, ink='#1d2433', lw=1.8, wobble=1.2, edge=0.7):
    p.wash(p.poly_mask(pts), color, strength, wobble=wobble, edge=edge, rough=0.3)
    if outline:
        p.ink(pts, lw, ink, 0.8, closed=True)


def house(p, x, y, w, h, color, roof='#c8401a', seed=0):
    random.seed(seed)
    body = [(x, y), (x + w, y), (x + w, y - h), (x, y - h)]
    quad(p, body, color, 0.8)
    rf = [(x - 6, y - h), (x + w + 6, y - h), (x + w / 2, y - h - h * 0.45)]
    quad(p, rf, roof, 0.85)
    for k in range(2):
        wx = x + w * (0.22 + 0.4 * k)
        win = [(wx, y - h * 0.62), (wx + w * 0.18, y - h * 0.62), (wx + w * 0.18, y - h * 0.38), (wx, y - h * 0.38)]
        quad(p, win, '#2b4fa8', 0.7, lw=1.2)
    d = [(x + w * 0.42, y), (x + w * 0.58, y), (x + w * 0.58, y - h * 0.3), (x + w * 0.42, y - h * 0.3)]
    quad(p, d, '#5a3a24', 0.8, lw=1.2)


def rings(p, items, size=44):
    """Molecule badges in the style of the M6 atom cards: coloured rings with a letter."""
    cols = {'H': '#f0b9b0', 'O': '#e8452a', 'N': '#2a5fc0', 'C': '#3fb08a'}
    for (x, y, el) in items:
        p.wash(p.ellipse_mask(x, y, size, size), cols[el], 0.85, wobble=2, edge=0.9)
        p.lift(p.ellipse_mask(x, y, size * 0.55, size * 0.55), 0.95)
        p.ink([(x + size * math.cos(t), y + size * math.sin(t)) for t in np.linspace(0, 6.3, 36)], 1.4, '#2a2a3a', 0.6)
        p.text((x, y + 1), el, int(size * 0.7), RB, '#1d2433', 0.9)


def boat(p, x, y, L, hull='#7a3b1a', sail='#f6f1e7', flag=None, seed=0):
    h = [(x - L / 2, y - L * 0.12), (x + L / 2, y - L * 0.12), (x + L * 0.38, y + L * 0.06), (x - L * 0.4, y + L * 0.06)]
    quad(p, h, hull, 0.9)
    p.ink([(x, y - L * 0.12), (x, y - L * 0.9)], 2.2, '#2a1a10', 0.9)
    sl = [(x + 4, y - L * 0.85), (x + 4, y - L * 0.18), (x + L * 0.38, y - L * 0.2)]
    p.wash(p.poly_mask(sl), sail, 0.25, wobble=1.5, edge=0.9); p.ink(sl, 1.4, '#2a2a3a', 0.7, closed=True)
    if flag:
        f = [(x, y - L * 0.9), (x - L * 0.2, y - L * 0.84), (x, y - L * 0.78)]
        quad(p, f, flag, 0.95, lw=1.0)


def reeds(p, x0, x1, y, n, color='#5a7a2a', h=40, seed=0):
    random.seed(seed)
    for _ in range(n):
        x = random.uniform(x0, x1); hh = h * random.uniform(0.6, 1.3); lean = random.uniform(-8, 8)
        p.ink([(x, y), (x + lean * 0.5, y - hh * 0.5), (x + lean, y - hh)], random.uniform(1.0, 2.0), color, 0.75, 0.6)


def papel_picado(p, x0, y0, x1, y1, n=12, seed=0):
    random.seed(seed)
    cols = ['#e63946', '#ffbe0b', '#3a86ff', '#8338ec', '#06d6a0', '#ff006e', '#fb5607']
    pts = [(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 30 * math.sin(t * math.pi)) for t in np.linspace(0, 1, 30)]
    p.ink(pts, 1.4, '#3a3a3a', 0.8, 0.3)
    for k in range(n):
        t = (k + 0.5) / n; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t + 30 * math.sin(t * math.pi)
        w = (x1 - x0) / n * 0.8
        fl = [(x - w / 2, y), (x + w / 2, y), (x + w / 2, y + w * 0.9), (x + w / 4, y + w * 1.05), (x, y + w * 0.9), (x - w / 4, y + w * 1.05), (x - w / 2, y + w * 0.9)]
        p.wash(p.poly_mask(fl), cols[k % len(cols)], 0.8, wobble=1, edge=0.8)
        p.lift(p.ellipse_mask(x, y + w * 0.45, w * 0.14, w * 0.14), 0.95)


# ---------------- Chapter 0: the Entrance Exam ----------------
def ch0():
    p = Painting(W, H, seed=10)
    VP = (1300, 360)
    wall_top = lambda x: 110 + (VP[1] - 110 - 40) * (x / VP[0])
    wall_bot = lambda x: 660 + (VP[1] + 90 - 660) * (x / VP[0])
    wallm = p.poly_mask([(0, wall_top(0)), (1260, wall_top(1260)), (1260, wall_bot(1260)), (0, wall_bot(0))])
    floorm = p.poly_mask([(560, 800), (1610, 800), (1610, 520), (1080, 500)])
    sky_bands(p, 0, 470, ['#f2a541', '#e9875f', '#c26aa0', '#8e5aa8', '#f4c06a'], reserve=np.clip(wallm, 0, 1), n=9, gap=10, strength=0.7, seed=3)
    # distant sea and hills
    p.wash(p.poly_mask(jag(1150, 1610, 430, 10, 8) + [(1610, 505), (1150, 505)]), '#7a6aa8', 0.55, wobble=3, reserve=wallm)
    p.wash(p.poly_mask([(1150, 470), (1610, 462), (1610, 515), (1150, 515)]), '#3a6fc0', 0.7, wobble=3, streak=(300, 10), reserve=wallm)
    # the wall of doors
    p.wash(wallm, '#e7b97a', 0.6, wobble=3, edge=0.7)
    p.wash(p.poly_mask([(0, wall_top(0)), (1260, wall_top(1260)), (1260, wall_top(1260) + 14), (0, wall_top(0) + 40)]), '#c4573a', 0.8, wobble=2)
    p.wash(p.poly_mask([(0, wall_bot(0) - 40), (1260, wall_bot(1260) - 8), (1260, wall_bot(1260)), (0, wall_bot(0))]), '#9a6a4a', 0.5, wobble=2)
    p.ink([(0, wall_top(0)), (1260, wall_top(1260))], 2.2); p.ink([(0, wall_bot(0)), (1260, wall_bot(1260))], 2.0)
    cols = ['#0c8f8f', '#e8452a', '#f2b134', '#2a5fc0', '#8338ec', '#2f8f4f']
    xs = [0]
    while xs[-1] < 1230:
        x = xs[-1]; step = 150 * (1 - x / 1450) ** 1.25 + 8
        xs.append(x + step)
    for i in range(len(xs) - 1):
        a, b = xs[i] + (xs[i + 1] - xs[i]) * 0.18, xs[i + 1] - (xs[i + 1] - xs[i]) * 0.18
        if b > 1250: break
        ta, tb = wall_top(a), wall_top(b); ba, bb = wall_bot(a), wall_bot(b)
        ha, hb = (ba - ta), (bb - tb)
        ya, yb = ba - ha * 0.55, bb - hb * 0.55
        arc = [((a + b) / 2 + (b - a) / 2 * math.cos(t), (ya + yb) / 2 - (b - a) * 0.45 * math.sin(t)) for t in np.linspace(0, math.pi, 12)]
        d = [(a, ba), (b, bb)] + arc + [(a, ba)]
        n = i + 1
        opened = n in (1, 4, 9)
        quad(p, d, '#140f18' if opened else cols[i % len(cols)], 0.85 if not opened else 0.97, lw=max(1.0, 2.0 * (1 - a / 1400)))
        if opened:
            p.light(gaussian(p.poly_mask(d), 6) * 0.5, '#ffb03a', 0.5)
            leaf = [(a, ba), (a + (b - a) * 0.3, ba + 4), (a + (b - a) * 0.3, ya - (b - a) * 0.2), (a, ya)]
            quad(p, leaf, cols[i % len(cols)], 0.9, lw=1.2)
        sz = max(10, int(38 * (1 - a / 1350)))
        topy = (ya + yb) / 2 - (b - a) * 0.45
        p.text(((a + b) / 2, topy - sz * 0.75), str(n), sz, MARKER, '#1d2433', 0.85)
    p.text((1268, wall_bot(1268) - 50), '… 100', 18, MARKER, '#1d2433', 0.7, anchor='lm')
    # broken floor: 8x8 checkerboard in perspective, two opposite corners missing
    def fp(u, v):  # u across, v depth (0 near, 1 far)
        xl = 560 + (1080 - 560) * v; xr = 1610 + (1610 - 1610) * v; y = 800 + (505 - 800) * v
        return (xl + (xr - xl) * u, y)
    for i in range(8):
        for j in range(8):
            if (i, j) in ((0, 0), (7, 7)):
                continue
            v0, v1 = (j / 8) ** 0.85, ((j + 1) / 8) ** 0.85
            q = [fp(i / 8, v0), fp((i + 1) / 8, v0), fp((i + 1) / 8, v1), fp(i / 8, v1)]
            quad(p, q, '#f4ead2' if (i + j) % 2 else '#c4573a', 0.75, lw=1.0, ink='#5a3a2a', wobble=0.8)
    for (i, j) in ((0, 0), (7, 7)):
        v0, v1 = (j / 8) ** 0.85, ((j + 1) / 8) ** 0.85
        q = [fp(i / 8, v0), fp((i + 1) / 8, v0), fp((i + 1) / 8, v1), fp(i / 8, v1)]
        quad(p, q, '#2a2028', 0.85, lw=1.6)
        cx, cy = np.mean([a for a, _ in q]), np.mean([b for _, b in q])
        for k in range(4):
            ang = random.uniform(0, 6.3); p.ink([(cx, cy), (cx + math.cos(ang) * 40, cy + math.sin(ang) * 14)], 1.0, '#2a2028', 0.6)
    # plaza ground left of floor
    p.wash(p.poly_mask([(0, wall_bot(0) - 2), (1260, wall_bot(1260)), (1080, 500), (560, 800), (0, 800)]), '#d9b07a', 0.55, wobble=3, reserve=floorm)
    p.text((470, 205), 'HALL OF A HUNDRED DOORS', 46, MARKER, '#5a2a1a', 0.85, angle=-8.5)
    papel_picado(p, 640, 60, 1580, 120, n=11, seed=2)
    palm(p, 1520, 505, 190, 0.1, seed=12)
    p.border(16)
    return p.save(OUT + 'ch0.jpg')




def rain(p, n, region, seed=0, color='#cfe0ff'):
    random.seed(seed)
    x0, y0, x1, y1 = region
    for _ in range(n):
        x, y = random.uniform(x0, x1), random.uniform(y0, y1); L = random.uniform(18, 40)
        p.ink([(x, y), (x - L * 0.25, y + L)], random.uniform(0.8, 1.5), color, 0.55, 0.1)


# ---------------- Chapter 1: Mojadito, home port ----------------
def ch1():
    p = Painting(W, H, seed=11)
    lh = p.poly_mask([(1330, 470), (1390, 470), (1378, 230), (1342, 230)])
    shipm = p.poly_mask([(560, 600), (900, 600), (880, 640), (580, 640)]) + p.poly_mask([(700, 600), (705, 300), (830, 590)])
    sign = p.rect_mask(90, 520, 470, 640)
    res = np.clip(lh + shipm + sign, 0, 1)
    sky_bands(p, 0, 420, ['#6d7fb3', '#8a86b8', '#5a6fa8', '#9aa6c8', '#7a6aa8'], reserve=res, n=9, gap=8, strength=0.65, seed=5)
    # hills with houses
    random.seed(4)
    cols = ['#f2b134', '#e8452a', '#f4ead2', '#4fb3c8', '#e17aa8', '#f28c28', '#8fc95a']
    spots = [(60, 470), (150, 455), (250, 470), (345, 440), (440, 462), (520, 430), (610, 455), (700, 425), (790, 450), (880, 420), (960, 445), (1050, 430), (130, 400), (300, 385), (480, 380), (660, 370), (850, 365), (1010, 380)]
    hs = [(x, y, random.uniform(55, 80), random.uniform(40, 60)) for x, y in spots]
    hres = sum(p.poly_mask([(x - 8, y + 2), (x + w + 8, y + 2), (x + w + 8, y - h), (x + w / 2, y - h - h * 0.5), (x - 8, y - h)]) for x, y, w, h in hs)
    hres = np.clip(hres, 0, 1)
    hill = jag(-10, 1250, 300, 45, 6) + [(1250, 520), (-10, 520)]
    p.wash(p.poly_mask(hill), '#3f8f6f', 0.65, wobble=5, edge=0.8, reserve=np.clip(res + hres, 0, 1), halo=3)
    p.wash(p.poly_mask(jag(880, 1610, 360, 30, 5) + [(1610, 520), (880, 520)]), '#2f7a5f', 0.6, wobble=5, reserve=np.clip(res + hres, 0, 1), halo=3)
    for k, (x, y, w, h) in enumerate(hs):
        house(p, x, y, w, h, cols[k % len(cols)], random.choice(['#c8401a', '#7a3b1a', '#2b4fa8']), seed=k)
    # lighthouse
    quad(p, [(1330, 470), (1390, 470), (1378, 230), (1342, 230)], '#f6f1e7', 0.2)
    for yb in (290, 350, 410):
        quad(p, [(1336 - (yb - 230) * 0.04, yb), (1384 + (yb - 230) * 0.04, yb), (1386 + (yb - 230) * 0.04, yb + 25), (1334 - (yb - 230) * 0.04, yb + 25)], '#e8452a', 0.85, lw=1.0)
    quad(p, [(1335, 230), (1385, 230), (1380, 200), (1340, 200)], '#2a2a3a', 0.8)
    p.light(p.ellipse_mask(1360, 214, 14, 10), '#ffd25a', 1.0)
    p.lift(gaussian(p.poly_mask([(1360, 214), (1020, 120), (1030, 250)]), 10), 0.5); p.wash(gaussian(p.poly_mask([(1360, 214), (1020, 120), (1030, 250)]), 10), '#ffe9a0', 0.35, wobble=0, edge=0)
    # sea
    sea = p.poly_mask([(-10, 520), (1610, 515), (1610, 810), (-10, 810)])
    p.wash(sea, '#2b6fb8', 0.75, wobble=3, streak=(420, 14), var=0.6, reserve=np.clip(shipm + sign, 0, 1))
    p.wash(p.poly_mask([(-10, 640), (1610, 630), (1610, 810), (-10, 810)]), '#1f4f9a', 0.45, wobble=4, streak=(420, 12), reserve=sign)
    random.seed(8)
    for _ in range(40):
        x, y = random.uniform(0, 1600), random.uniform(560, 790); r = random.uniform(6, 16)
        p.ink([(x + r * math.cos(t), y + 0.35 * r * math.sin(t)) for t in np.linspace(0, 6.3, 16)], 1.0, '#d8e8ff', 0.6, 0.3)
    # pier and ship
    for x in range(520, 1000, 60):
        p.wash(p.stroke_mask([(x, 610), (x, 700)], 10), '#5a3a24', 0.85, wobble=1)
    quad(p, [(500, 600), (1000, 600), (1000, 615), (500, 615)], '#9a6230', 0.9)
    boat(p, 730, 600, 300, hull='#7a3b1a', sail='#f6f1e7', flag='#0c5f73')
    for k, x in enumerate((540, 575, 960)):
        fl = [(x - 9, 600), (x + 9, 600), (x + 9, 585), (x + 4, 578), (x + 4, 568), (x - 4, 568), (x - 4, 578), (x - 9, 585)]
        quad(p, fl, '#c87533', 0.9, lw=1.0)
    # harbor sign with a water molecule
    quad(p, [(90, 520), (470, 520), (470, 640), (90, 640)], '#9a6230', 0.75)
    p.wash(p.stroke_mask([(150, 640), (150, 760)], 12), '#5a3a24', 0.9, wobble=1); p.wash(p.stroke_mask([(410, 640), (410, 760)], 12), '#5a3a24', 0.9, wobble=1)
    p.text((280, 560), 'MOJADITO', 54, MARKER, '#fff6e0', 0.95)
    rings(p, [(235, 612, 'H'), (280, 600, 'O'), (325, 612, 'H')], size=20)
    rain(p, 260, (0, 0, 1600, 800), seed=3)
    palm(p, 1180, 520, 230, -0.1, seed=21); palm(p, 1500, 540, 260, 0.12, seed=22)
    p.border(16)
    return p.save(OUT + 'ch1.jpg')


# ---------------- Chapter 2: Ammonia Bay ----------------

def glints(p, rows, cx, spread, amount=0.5, seed=0):
    """Hand-painted water sparkle: short, wavy, broken lifts (no ruler lines)."""
    rng = random.Random(seed)
    m = np.zeros(p.shape, np.float32)
    for i, y in enumerate(rows):
        sp = spread[0] + (spread[1] - spread[0]) * i / max(1, len(rows) - 1)
        for _ in range(rng.randint(2, 4)):
            x0 = cx + rng.uniform(-sp, sp); L = rng.uniform(25, 90); yy = y + rng.uniform(-4, 4)
            pts = [(x0 + L * t, yy + 2.2 * math.sin(t * 6.3 + rng.uniform(0, 6)) + rng.uniform(-0.6, 0.6))
                   for t in np.linspace(0, 1, 7)]
            m = np.maximum(m, p.stroke_mask(pts, rng.uniform(2.5, 4), 0.8))
    p.lift(__import__("wc").gf(m, 0.9) * m.clip(0, 1) ** 0.5, amount)

def ch2():
    p = Painting(W, H, seed=12)
    c1 = [(-10, 300), (90, 262), (180, 250), (300, 214), (420, 236), (470, 246), (560, 268), (680, 330), (760, 430), (760, 470), (-10, 470)]
    c2 = [(840, 470), (900, 390), (990, 320), (1090, 296), (1200, 270), (1320, 288), (1400, 286), (1500, 262), (1610, 280), (1610, 470)]
    cl = np.clip(p.poly_mask(c1) + p.poly_mask(c2), 0, 1)
    sky_bands(p, 0, 440, ['#d9e8a0', '#bfe3c8', '#f2e6a0', '#a8d8c8', '#e8eab0'], n=8, gap=10, strength=0.55, seed=7, reserve=cl)
    p.wash(p.poly_mask(c1), '#d4a86a', 0.7, wobble=4, edge=0.9)
    p.wash(p.poly_mask(c2), '#c4945a', 0.7, wobble=4, edge=0.9)
    random.seed(2)
    for k in range(9):
        y = 330 + k * 15; p.ink(jag(10, 740, y, 3, 8), 1.0, '#8a6a3a', 0.45, 1); p.ink(jag(880, 1590, y + 20, 3, 8), 1.0, '#7a5a2a', 0.45, 1)
    p.wash(p.poly_mask(jag(-10, 760, 420, 10, 6) + [(760, 470), (-10, 470)]), '#a07a4a', 0.45, wobble=3)
    random.seed(3)
    for (x, y) in ((180, 252), (470, 248), (1090, 298), (1400, 288)):
        p.wash(p.ellipse_mask(x, y + 4, 18, 7), '#4a3a2a', 0.85, wobble=1)
        for k in range(7):
            m = p.ellipse_mask(x + random.uniform(-14, 14) + k * 8, y - 18 - k * 30, 22 + k * 10, 16 + k * 6)
            p.lift(gaussian(m, 7), 0.6)
    walk = p.poly_mask([(260, 810), (560, 810), (1180, 470), (1110, 470)])
    bay = p.poly_mask([(-10, 470), (1610, 465), (1610, 810), (-10, 810)])
    p.wash(bay, '#3fb0a8', 0.7, wobble=3, streak=(400, 12), var=0.6, reserve=walk)
    p.wash(p.poly_mask([(-10, 620), (1610, 610), (1610, 810), (-10, 810)]), '#1f8f9a', 0.4, wobble=4, streak=(400, 12), reserve=walk)
    glints(p, list(range(495, 800, 26)), 1050, (380, 450), 0.55, seed=5)
    quad(p, [(260, 810), (560, 810), (1180, 470), (1110, 470)], '#b07a46', 0.75, lw=1.6)
    for k in range(1, 16):
        t = k / 16; xl = 260 + (1110 - 260) * t; xr = 560 + (1180 - 560) * t; y = 810 + (470 - 810) * t
        p.ink([(xl, y), (xr, y)], 1.0, '#5a3a24', 0.5)
    nums = list(range(13, 26))
    for idx, n in enumerate(nums):
        t = idx / (len(nums) - 1); sc = 1 - 0.62 * t
        x = 250 + (1100 - 250) * t - 10 * (1 - t); y = 808 + (472 - 808) * t
        h = 150 * sc; w = 12 * sc + 2
        p.wash(p.stroke_mask([(x, y), (x, y - h)], w), '#6a4228', 0.9, wobble=0.8)
        pl = [(x - 18 * sc - 6, y - h * 0.5 - 13 * sc - 4), (x + 18 * sc + 6, y - h * 0.5 - 13 * sc - 4), (x + 18 * sc + 6, y - h * 0.5 + 13 * sc + 4), (x - 18 * sc - 6, y - h * 0.5 + 13 * sc + 4)]
        p.lift(p.poly_mask(pl), 0.9); p.ink(pl, 1.0, '#3a2a1a', 0.7, closed=True)
        p.text((x, y - h * 0.5), str(n), max(13, int(30 * sc)), RB, '#1d2433', 0.95)
        water, amm = (n - 13) % 4 == 0, (n - 13) % 6 == 0
        r = 15 * sc + 3
        if water and amm:
            p.light(gaussian(p.ellipse_mask(x, y - h - r, r * 2.8, r * 2.6), 7), '#ffd25a', 0.95)
        if water:
            p.wash(p.ellipse_mask(x - (r if amm else 0), y - h - r, r, r), '#2a6fd0', 0.92, wobble=1, edge=0.8)
            p.ink([(x - (r if amm else 0) + r * math.cos(q), y - h - r + r * math.sin(q)) for q in np.linspace(0, 6.3, 18)], 1.0, '#0f2a5a', 0.7)
        if amm:
            p.wash(p.ellipse_mask(x + (r if water else 0), y - h - r, r, r), '#2fb04f', 0.92, wobble=1, edge=0.8)
            p.ink([(x + (r if water else 0) + r * math.cos(q), y - h - r + r * math.sin(q)) for q in np.linspace(0, 6.3, 18)], 1.0, '#0f3a1a', 0.7)
    rings(p, [(1330, 660, 'N'), (1265, 712, 'H'), (1395, 712, 'H'), (1330, 594, 'H')], size=28)
    p.text((1330, 755), 'AMMONIA BAY', 40, MARKER, '#1d2433', 0.85)
    p.border(16)
    return p.save(OUT + 'ch2.jpg')


# ---------------- Chapter 4: Diophantine Delta ----------------
def ch4():
    p = Painting(W, H, seed=14)
    sun = p.ellipse_mask(1150, 170, 60, 60)
    signm = p.rect_mask(70, 470, 560, 640)
    sky_bands(p, 0, 400, ['#f6d3b0', '#f2e6c8', '#c8dcef', '#e8c8c8', '#d8e4f0'], reserve=np.clip(sun, 0, 1), n=8, gap=12, strength=0.5, seed=9)
    p.wash(sun, '#f6d35a', 0.5, wobble=2, edge=0.8)
    # water, then reed islands that leave winding channels
    p.wash(p.poly_mask([(-10, 380), (1610, 376), (1610, 810), (-10, 810)]), '#8fb4d0', 0.6, wobble=3, streak=(420, 10), reserve=signm)
    p.wash(p.poly_mask([(-10, 560), (1610, 556), (1610, 810), (-10, 810)]), '#5f8fb8', 0.35, wobble=3, streak=(420, 10), reserve=signm)
    random.seed(6)
    rows = [(400, 0.3), (450, 0.5), (520, 0.75), (620, 1.05), (740, 1.4)]
    for j, (yc, sc) in enumerate(rows):
        x = random.uniform(-200, 50)
        while x < 1650:
            w = random.uniform(380, 900) * sc; hh = random.uniform(14, 30) * sc * 1.6
            pts = [(x + w / 2 + w / 2 * math.cos(t) * (1 + 0.15 * math.sin(3 * t + j)), yc + hh * math.sin(t) * (0.6 if math.sin(t) < 0 else 1)) for t in np.linspace(0, 2 * math.pi, 24)]
            p.wash(p.poly_mask(pts), random.choice(['#7a9a3a', '#6f8f3a', '#8aa848']), 0.75, wobble=2.5, edge=0.8, reserve=signm)
            p.wash(p.poly_mask([(px, py) for px, py in pts if py >= yc]), '#4a6a2a', 0.35, wobble=2)
            reeds(p, x + w * 0.1, x + w * 0.9, yc, int(w / 12), '#3f5f22', 30 * sc + 6, seed=j * 10 + int(x))
            x += w + random.uniform(120, 420) * sc
    # fog
    for yy in (400, 470, 560):
        p.lift(gaussian(p.rect_mask(0, yy, 1600, yy + 30), 14), 0.45)
    # ferries with black flags
    boat(p, 820, 470, 110, hull='#5a3a24', flag='#14181b')
    boat(p, 1180, 430, 70, hull='#5a3a24', flag='#14181b')
    boat(p, 1360, 600, 170, hull='#7a3b1a', flag='#14181b')
    # dock and toll sign
    for x in (110, 520):
        p.lift(p.stroke_mask([(x, 640), (x, 800)], 18), 1.0); p.wash(p.stroke_mask([(x, 640), (x, 800)], 16), '#5a3a24', 0.9, wobble=1)
    p.lift(p.rect_mask(66, 466, 564, 644), 1.0)
    quad(p, [(70, 470), (560, 470), (560, 640), (70, 640)], '#f4ead2', 0.5)
    p.text((315, 510), 'FIVES AND SEVENS ONLY', 34, MARKER, '#1d2433', 0.9)
    p.text((315, 560), 'NO CHANGE', 48, MARKER, '#c8401a', 0.95)
    for (x, n) in ((200, '5'), (430, '7')):
        p.wash(p.ellipse_mask(x, 605, 22, 22), '#e0b154', 0.9, wobble=1, edge=0.9)
        p.ink([(x + 22 * math.cos(t), 605 + 22 * math.sin(t)) for t in np.linspace(0, 6.3, 24)], 1.4, '#6a4a10', 0.8)
        p.text((x, 606), n, 24, RB, '#5a3a10', 0.95)
    quad(p, [(-10, 690), (640, 680), (640, 710), (-10, 720)], '#9a6230', 0.85)
    p.border(16)
    return p.save(OUT + 'ch4.jpg')



# ---------------- The archipelago map ----------------
NAMES = ['The Entrance Exam', 'Mojadito', 'Ammonia Bay', "Euclid's Forge", 'Diophantine Delta', 'Prime Peaks', 'Clockwork Harbor', 'The Calendar Isles', "Fermat's Lighthouse", 'Secret Tides', 'Return to Earth']


def blob(cx, cy, r, seed, n=40, sq=0.75):
    rnd = random.Random(seed); ph = [rnd.uniform(0, 6.3) for _ in range(4)]
    pts = []
    for t in np.linspace(0, 2 * math.pi, n, endpoint=False):
        rr = r * (1 + 0.16 * math.sin(2 * t + ph[0]) + 0.1 * math.sin(3 * t + ph[1]) + 0.06 * math.sin(5 * t + ph[2]))
        pts.append((cx + rr * math.cos(t), cy + rr * math.sin(t) * sq))
    return pts


def archipelago(unlocked=5):
    MW_, MH_ = 1600, 1200
    global W, H
    W0, H0 = W, H; W, H = MW_, MH_
    p = Painting(MW_, MH_, seed=40)
    pts = [(210, 890), (450, 690), (290, 450), (580, 300), (800, 560), (1030, 330), (1270, 240), (1430, 470), (1190, 660), (960, 880), (1320, 960)]
    R = [88, 105, 88, 92, 100, 88, 82, 90, 80, 85, 95]
    isl = [blob(x, y, R[i], seed=i * 7 + 1) for i, (x, y) in enumerate(pts)]
    allm = np.clip(sum(p.poly_mask(b) for b in isl), 0, 1)
    sky_bands(p, 0, MH_, ['#3f8fc0', '#2b6fb8', '#4fa8c8', '#2f7fb0', '#5ab0c8'], reserve=allm, n=16, gap=8, strength=0.6, seed=12)
    random.seed(13)
    for _ in range(70):
        x, y = random.uniform(30, MW_ - 60), random.uniform(160, MH_ - 40)
        if allm[int(min(MH_ - 1, y)), int(min(MW_ - 1, x))] > 0: continue
        p.ink([(x, y), (x + 8, y - 5), (x + 16, y), (x + 24, y - 5)], 1.2, '#e8f4fb', 0.75, 0.3)
    # route
    for i in range(10):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]
        mx, my = (x0 + x1) / 2, (y0 + y1) / 2 - 40
        for t in np.linspace(0.12, 0.88, 9):
            x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1; y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1
            m = p.ellipse_mask(x, y, 5, 5)
            if i < unlocked - 1: p.wash(m, '#fff6e0', 0.0); p.lift(m, 0.95)
            else: p.lift(m, 0.5)
    cols = ['#e7b97a', '#5aa86a', '#d4b06a', '#5b4a74', '#8aa848', '#a8b4d8', '#4fb3a8', '#e8c98a', '#7f93b8', '#e0a878', '#9ac48a']
    for i, b in enumerate(isl):
        m = p.poly_mask(b); x, y = pts[i]
        if i < unlocked:
            p.wash(m, cols[i], 0.75, wobble=4, edge=0.9)
            p.wash(p.poly_mask(blob(x, y + 10, R[i] * 0.95, seed=i * 7 + 1)), '#000000', 0.0)
            p.ink(b + [b[0]], 1.8, '#3a2a1a', 0.7, closed=False)
            p.wash(np.clip(p.poly_mask(blob(x, y, R[i] * 1.15, seed=i * 7 + 1)) - m, 0, 1), '#e8f4fb', 0.0)
        else:
            p.wash(m, '#a89cc0', 0.5, wobble=5, edge=0.7)
            p.ink(b + [b[0]], 1.2, '#5b5470', 0.4)
    # landmarks on unlocked islands
    x, y = pts[0]
    for k in range(6):
        quad(p, [(x - 60 + k * 20, y + 10), (x - 46 + k * 20, y + 10), (x - 46 + k * 20, y - 18), (x - 60 + k * 20, y - 18)], ['#0c8f8f', '#e8452a', '#f2b134', '#2a5fc0', '#8338ec', '#2f8f4f'][k], 0.9, lw=1.0)
    x, y = pts[1]
    for k, (dx, dy) in enumerate([(-50, 0), (-15, -18), (20, 2), (50, -14)]):
        house(p, x + dx - 14, y + dy + 10, 28, 22, ['#f2b134', '#e8452a', '#4fb3c8', '#e17aa8'][k], '#c8401a', seed=k)
    rain(p, 30, (x - 90, y - 90, x + 90, y + 40), seed=2)
    x, y = pts[2]
    for k, dx in enumerate((-30, 25)):
        for j in range(4):
            p.lift(gaussian(p.ellipse_mask(x + dx + j * 4, y - 20 - j * 16, 12 + j * 5, 9 + j * 3), 4), 0.7)
    rings(p, [(x + 40, y + 30, 'N')], size=16)
    x, y = pts[3]
    p.wash(p.poly_mask([(x - 30, y + 30), (x - 30, y), (x, y - 20), (x + 30, y), (x + 30, y + 30)]), '#ff8a2a', 0.9, wobble=1.5, edge=0.9)
    random.seed(4)
    for _ in range(20):
        a = random.uniform(-2.6, -0.5); r = random.uniform(20, 70); mk = p.ellipse_mask(x + math.cos(a) * r, y - 10 + math.sin(a) * r, 2.5, 2.5); p.lift(mk, 1); p.wash(mk, '#ffb000', 0.9, wobble=0.5)
    x, y = pts[4]
    for k in range(3):
        p.wash(p.stroke_mask([(x - 90, y - 30 + k * 28), (x - 20, y - 20 + k * 30), (x + 40, y - 34 + k * 30), (x + 95, y - 22 + k * 28)], 7, 5), '#6fa8d8', 0.85, wobble=1)
    # landmarks for Chapters 5-8 (only drawn once those islands are unlocked)
    if unlocked > 5:   # Prime Peaks: three small peaks, a pennant on the tallest
        x, y = pts[5]
        for dx, h, c in ((-38, 52, '#6a76a8'), (0, 74, '#5a5f98'), (38, 48, '#7a86b4')):
            quad(p, [(x + dx - 30, y + 26), (x + dx + 30, y + 26), (x + dx, y + 26 - h)], c, 0.85, lw=1.2)
        p.ink([(x, y - 48), (x, y - 70)], 1.6, '#3a2a2a', 0.9, 0.3)
        quad(p, [(x, y - 70), (x + 22, y - 64), (x, y - 58)], '#e8452a', 0.95, lw=0.8)
    if unlocked > 6:   # Clockwork Harbor: a clock tower with a round face
        x, y = pts[6]
        quad(p, [(x - 16, y + 30), (x + 16, y + 30), (x + 14, y - 30), (x - 14, y - 30)], '#c8a87a', 0.85, lw=1.2)
        quad(p, [(x - 18, y - 30), (x + 18, y - 30), (x, y - 58)], '#3a4fb0', 0.9, lw=1.0)
        p.lift(p.ellipse_mask(x, y - 10, 13, 13), 1.0)
        p.ink([(x + 13 * math.cos(t), y - 10 + 13 * math.sin(t)) for t in np.linspace(0, 6.3, 24)], 1.2, '#2a2a3a', 0.8)
        p.ink([(x, y - 10), (x, y - 20)], 1.6, '#2a2a3a', 0.9, 0.2); p.ink([(x, y - 10), (x + 7, y - 6)], 1.6, '#c8401a', 0.9, 0.2)
    if unlocked > 7:   # Calendar Isles: two dials side by side (260 and 365)
        x, y = pts[7]
        for dx in (-22, 22):
            p.lift(p.ellipse_mask(x + dx, y - 8, 19, 19), 1.0)
            p.wash(p.ellipse_mask(x + dx, y - 8, 19, 19), '#f6ecd0', 0.6, wobble=1, edge=0.9)
            p.ink([(x + dx + 19 * math.cos(t), y - 8 + 19 * math.sin(t)) for t in np.linspace(0, 6.3, 28)], 1.4, '#3a2a1a', 0.85)
            p.ink([(x + dx, y - 8), (x + dx + (8 if dx < 0 else -6), y - 20)], 1.5, '#c8401a', 0.9, 0.2)
    if unlocked > 8:   # Fermat's Lighthouse: a little red-and-white tower
        x, y = pts[8]
        for k in range(4):
            quad(p, [(x - 13 + k, y + 30 - k * 16), (x + 13 - k, y + 30 - k * 16), (x + 12 - k, y + 14 - k * 16), (x - 12 + k, y + 14 - k * 16)],
                 '#e8452a' if k % 2 == 0 else '#f6f1e7', 0.85 if k % 2 == 0 else 0.25, lw=1.0)
        quad(p, [(x - 11, y - 34), (x + 11, y - 34), (x, y - 50)], '#2a2a3a', 0.85, lw=1.0)
        p.light(gaussian(p.ellipse_mask(x, y - 38, 9, 9), 3), '#ffd25a', 0.9)
    if unlocked > 9:   # Secret Tides: a notice board on two stilts with paper locks, a tide jelly in the bay
        x, y = pts[9]; y += 10
        for dx in (-22, 22):
            p.ink([(x + dx, y + 30), (x + dx + 1, y - 4)], 2.2, '#5a3a22', 0.9, 0.4)
        quad(p, [(x - 34, y - 2), (x + 34, y), (x + 33, y - 40), (x - 33, y - 42)], '#a8784a', 0.85, lw=1.2)
        for k, (dx, dy) in enumerate([(-20, -30), (0, -32), (20, -30), (-10, -14), (12, -13)]):
            p.lift(p.poly_mask([(x + dx - 7, y + dy + 6), (x + dx + 7, y + dy + 6), (x + dx + 7, y + dy - 5), (x + dx - 7, y + dy - 5)]), 0.9)
            quad(p, [(x + dx - 7, y + dy + 6), (x + dx + 7, y + dy + 6), (x + dx + 7, y + dy - 5), (x + dx - 7, y + dy - 5)], '#f6f1e7', 0.25, lw=0.7)
            p.wash(p.ellipse_mask(x + dx + 4, y + dy, 1.6, 1.6), '#c8401a', 0.9, wobble=0.3)
        jx, jy = x + 74, y + 40
        p.wash(p.poly_mask([(jx - 16, jy), (jx - 13, jy - 12), (jx, jy - 18), (jx + 13, jy - 12), (jx + 16, jy)]), '#e17aa8', 0.7, wobble=1.2, edge=0.9)
        for k in range(4):
            p.ink([(jx - 10 + k * 7, jy), (jx - 11 + k * 7, jy + 9), (jx - 9 + k * 7, jy + 18)], 1.0, '#a8407a', 0.7, 0.4)
        p.light(gaussian(p.ellipse_mask(jx, jy - 8, 4, 4), 2), '#fff3a0', 0.9)
    if unlocked > 10:  # Return to Earth: the round Vault, its circle door glowing at 8 points, a rain cloud above
        x, y = pts[10]; y += 6
        dome = [(x - 40 + 80 * t, y + 22 - 52 * math.sin(math.pi * t) ** 0.8) for t in np.linspace(0, 1, 30)]
        quad(p, dome + [(x + 40, y + 26), (x - 40, y + 26)], '#9a94b0', 0.85, lw=1.3)
        door = [(x + 17 * math.cos(t), y + 2 + 17 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 50)]
        p.wash(p.poly_mask(door), '#e8c98a', 0.7, wobble=0.6)
        p.ink(door, 1.6, '#4a3418', 0.85, closed=True)
        for a2, b2 in ((2, 45), (45, 2)):
            for sx_ in (1, -1):
                for sy_ in (1, -1):
                    ang = math.atan2(sy_ * b2, sx_ * a2)
                    p.light(gaussian(p.ellipse_mask(x + 17 * math.cos(ang), y + 2 + 17 * math.sin(ang), 2.6, 2.6), 1.2), '#ffd25a', 0.95)
        cx2, cy2 = x + 78, y - 52
        for dx, dy, r in ((-16, 4, 15), (0, -6, 19), (18, 3, 14)):
            p.wash(p.ellipse_mask(cx2 + dx, cy2 + dy, r, r * 0.8), '#8f9aab', 0.95, wobble=1.0)
        for k in range(5):
            p.ink([(cx2 - 18 + k * 9, cy2 + 16), (cx2 - 21 + k * 9, cy2 + 30)], 1.2, '#5a7aa0', 0.75, 0.3)
    # fog over the locked lands
    for i in range(unlocked, 11):
        x, y = pts[i]
        p.lift(gaussian(p.ellipse_mask(x, y, R[i] * 1.5, R[i] * 1.0), 30), 0.28)
    # labels
    for i, (x, y) in enumerate(pts):
        ly = y + R[i] * 0.75 + 34
        fs = 32 if i < unlocked else 28
        p.lift(gaussian(p.rect_mask(x - len(NAMES[i]) * fs * 0.29, ly - fs * 0.62, x + len(NAMES[i]) * fs * 0.29, ly + fs * 0.62), 6), 0.85)
        p.text((x, ly), NAMES[i], fs, RB, '#1d2433' if i < unlocked else '#5b6168', 0.95 if i < unlocked else 0.7)
        cy = y - R[i] * 0.75 - 4
        p.lift(p.ellipse_mask(x, cy, 26, 26), 1.0)
        p.wash(p.ellipse_mask(x, cy, 26, 26), '#9a6b12' if i < unlocked else '#9a96a8', 0.9 if i < unlocked else 0.5, wobble=1.2, edge=0.8)
        p.text((x, cy + 1), str(i), 30, RB, '#ffffff', 0.95)
    # ship heading to the next land
    if unlocked > 10:   # the voyage is over: the ship is moored beside the last island
        sx, sy = pts[10][0] - 150, pts[10][1] + 30
    else:
        sx, sy = (pts[unlocked - 1][0] + pts[unlocked][0]) / 2, (pts[unlocked - 1][1] + pts[unlocked][1]) / 2 - (60 if unlocked < 10 else -15)   # keep the mast off the Ch 8 label
    boat(p, sx, sy, 110, hull='#7a3b1a', flag='#c8401a')
    # title and compass
    p.lift(gaussian(p.rect_mask(40, 40, 760, 122), 10), 0.92)
    p.text((60, 80), 'The Modular Archipelago', 64, MARKER, '#1d2433', 0.92, anchor='lm')
    cx, cy = MW_ - 130, 150
    for a, L, c in ((0, 80, '#c8401a'), (math.pi, 80, '#f6f1e7'), (math.pi / 2, 60, '#f6f1e7'), (-math.pi / 2, 60, '#f6f1e7')):
        tip = (cx + math.sin(a) * L, cy - math.cos(a) * L)
        side1 = (cx + math.cos(a) * 14, cy + math.sin(a) * 14); side2 = (cx - math.cos(a) * 14, cy - math.sin(a) * 14)
        quad(p, [tip, side1, side2], c, 0.85, lw=1.4)
    p.lift(gaussian(p.ellipse_mask(cx, cy - 98, 22, 22), 4), 0.9)
    p.text((cx, cy - 98), 'N', 30, MARKER, '#1d2433', 0.95)
    p.border(18)
    out = p.save(OUT + 'map.jpg')
    W, H = W0, H0
    return out



# ---------------- Chapter 5: Prime Peaks ----------------
def ridge(x0, x1, base, peaks, seed=0, rough=10):
    """Mountain silhouette: peaks = [(x, top_y)], returns polygon down to base."""
    rnd = random.Random(seed); pts = [(x0, base)]
    xs = sorted(set(np.linspace(x0, x1, 90).tolist() + [px for px, _ in peaks]))
    for x in xs:
        y = base
        for (px, py) in peaks:
            w = (base - py) * 0.62
            y = min(y, py + abs(x - px) * (base - py) / w + (0 if x == px else rnd.uniform(-rough, rough) * 0.5))
        pts.append((x, y))
    pts.append((x1, base)); return pts


def ch5():
    p = Painting(W, H, seed=55)
    sun = p.ellipse_mask(1112, 66, 40, 40)
    signm = p.rect_mask(120, 520, 560, 690)
    sky_bands(p, 0, 430, ['#f3d6b8', '#f6e8cc', '#d6e2f2', '#ecd2d8', '#cfdcf0'], reserve=np.clip(sun + signm, 0, 1), n=8, gap=12, strength=0.5, seed=15)
    p.wash(sun, '#f6d35a', 0.5, wobble=2, edge=0.8)
    # back range (pale), middle range with the six prime peaks, front hills
    back = ridge(-20, 1620, 470, [(80, 250), (330, 210), (600, 260), (900, 200), (1180, 240), (1480, 215)], seed=2, rough=14)
    fill_strokes(p, p.poly_mask(back), ['#b9c4de', '#c8c2dc', '#aab8d4'], 190, 470, thick=34, strength=0.5, seed=21, angle=-0.05, reserve=signm)
    PK = [(170, 150, '2'), (430, 120, '3'), (700, 95, '5'), (980, 135, '7'), (1250, 110, '11'), (1500, 160, '13')]
    mid = ridge(-20, 1620, 560, [(x, y) for x, y, _ in PK], seed=5, rough=12)
    midm = p.poly_mask(mid)
    snow = np.zeros_like(midm)
    for x, y, _ in PK:
        s = [(x - 34, y + 34), (x - 16, y + 26), (x - 2, y + 38), (x + 14, y + 25), (x + 34, y + 33)]
        snow += p.poly_mask([(x, y - 2)] + s)
    snow = np.clip(snow, 0, 1) * midm
    p.wash(midm, '#9aa6c8', 0.35, wobble=3, edge=0.7, reserve=np.clip(snow + signm, 0, 1), mix='#b8a8c8', pool=0.8)
    fill_strokes(p, midm, ['#7f8fb4', '#8d7fa8', '#7486a8', '#9aa0bc'], 90, 560, thick=46, strength=0.45, seed=31, angle=0.0, reserve=np.clip(snow + signm, 0, 1), bloom=0.3)
    p.wash(snow, '#c4d0e8', 0.45, wobble=1.5, edge=0.9)
    # shadow side of each peak
    for x, y, _ in PK:
        p.wash(p.poly_mask([(x, y + 4), (x + 230, 560), (x + 30, 560)]) * midm * (1 - snow), '#4a5482', 0.2, wobble=2.5, edge=0.4, pool=0.3)
    # pennants on the summits, each with its prime
    for x, y, n in PK:
        p.ink([(x, y + 14), (x, y - 46)], 2.2, '#3a2a2a', 0.9, 0.5)
        flag = [(x, y - 46), (x + 52, y - 36), (x, y - 24)]
        p.lift(p.poly_mask(flag), 1.0)
        p.wash(p.poly_mask(flag), '#c8401a' if n in ('2', '7', '13') else '#e0b154', 0.9, wobble=1, edge=0.8)
        p.text((x + 18, y - 36), n, 17 if len(n) > 1 else 19, RB, '#ffffff' if n in ('2', '7', '13') else '#1d2433', 0.97)
    # front hills and terraces (the sieve fields)
    front = [(-20, 560)] + [(x, 600 + 40 * math.sin(x / 260) + 20 * math.sin(x / 90)) for x in np.linspace(-20, 1620, 60)] + [(1620, 820), (-20, 820)]
    fm = p.poly_mask(front)
    fill_strokes(p, fm, ['#7a9a3a', '#8aa848', '#6f8f3a', '#9aa84a'], 560, 800, thick=30, strength=0.7, seed=41, angle=-0.02, reserve=signm)
    rnd = random.Random(8)
    for k in range(7):  # terrace lines
        y = 640 + k * 24
        p.ink([(x, y + 6 * math.sin(x / 70 + k)) for x in np.linspace(700 + k * 20, 1560, 30)], 1.4, '#4a6a2a', 0.55, 1.0)
    # a grid of sieve plots on the terraces: some crossed out, some left with a stone
    for i in range(10):
        for j in range(3):
            n = 1 + i + 10 * j
            cx, cy = 840 + i * 68 + j * 14, 650 + j * 46
            if n == 1 or any(n % q == 0 and n != q for q in (2, 3, 5)):
                p.ink([(cx - 12, cy - 8), (cx + 12, cy + 8)], 2.2, '#5a3a24', 0.8, 0.8)
                p.ink([(cx - 12, cy + 8), (cx + 12, cy - 8)], 2.2, '#5a3a24', 0.8, 0.8)
            else:
                p.lift(p.ellipse_mask(cx, cy, 17, 12), 1.0)
                p.wash(p.ellipse_mask(cx, cy, 15, 10), '#cfc6b4', 0.9, wobble=1, edge=0.9)
                p.ink([(cx + 15 * math.cos(t), cy + 10 * math.sin(t)) for t in np.linspace(0, 6.3, 18)], 1.3, '#3a3a3a', 0.75)
    # winding path up to the ring
    path = [(380, 820), (430, 720), (520, 650), (640, 600), (720, 562)]
    p.lift(p.stroke_mask(path, 60, 10), 0.85)
    p.wash(p.stroke_mask(path, 52, 8), '#d9b98a', 0.6, wobble=2, edge=0.7)
    # signpost
    for x in (150, 530):
        p.lift(p.stroke_mask([(x, 680), (x, 800)], 16), 1.0); p.wash(p.stroke_mask([(x, 680), (x, 800)], 14), '#5a3a24', 0.9, wobble=1)
    p.lift(p.rect_mask(116, 516, 564, 694), 1.0)
    quad(p, [(120, 520), (560, 520), (560, 690), (120, 690)], '#f4ead2', 0.5)
    p.text((340, 565), 'PRIME PEAKS', 46, MARKER, '#1d2433', 0.92)
    p.text((340, 625), 'HILBERT MARKET  1, 5, 9, 13, ...', 25, MARKER, '#c8401a', 0.95)
    p.text((340, 664), 'every stone unbreakable', 20, ROBOTO + 'Roboto-Italic.ttf', '#5a3a24', 0.9)
    p.border(16)
    return p.save(OUT + 'ch5.jpg')


# ---------------- Chapter 6: Clockwork Harbor ----------------
def gear(cx, cy, r, teeth, depth=0.18, rot=0.0):
    """Gear outline polygon with square-ish teeth."""
    pts = []
    for k in range(teeth):
        a0 = rot + 2 * math.pi * k / teeth; da = 2 * math.pi / teeth
        for f, rr in ((0.0, r), (0.12, r * (1 + depth)), (0.45, r * (1 + depth)), (0.57, r)):
            a = a0 + f * da; pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts


def clockface(p, x, y, R, marks, hand=0.0, seed=0):
    face = p.ellipse_mask(x, y, R, R)
    p.lift(face, 1.0)
    p.wash(face, '#f6ecd0', 0.55, wobble=1.2, edge=0.9)
    p.ink([(x + R * math.cos(t), y + R * math.sin(t)) for t in np.linspace(0, 6.3, 40)], 2.0, '#3a2a1a', 0.85)
    for k in range(marks):
        a = -math.pi / 2 + 2 * math.pi * k / marks
        p.ink([(x + R * 0.72 * math.cos(a), y + R * 0.72 * math.sin(a)), (x + R * 0.92 * math.cos(a), y + R * 0.92 * math.sin(a))], 2.0 if k else 3.2, '#1d2433', 0.9, 0.2)
    a = -math.pi / 2 + hand
    p.ink([(x, y), (x + R * 0.6 * math.cos(a), y + R * 0.6 * math.sin(a))], 2.4, '#c8401a', 0.95, 0.2)


def ch6():
    p = Painting(W, H, seed=66)
    SEA = 455
    gate_m = p.poly_mask([(1110, 800), (1110, 420), (1150, 360), (1260, 320), (1370, 360), (1410, 420), (1410, 800)])
    signm = p.rect_mask(90, 560, 560, 720)
    sky_bands(p, 0, SEA, ['#f2b98a', '#e9a6a0', '#c9a3c8', '#f5d2a0', '#b8aad6'], reserve=np.clip(gate_m + signm, 0, 1), n=9, gap=10, strength=0.55, seed=61)
    sun = p.ellipse_mask(820, SEA - 8, 70, 70) * (p.grid()[0] < SEA)
    p.wash(sun, '#f6b14a', 0.55, wobble=2, edge=0.8)
    # sea
    sea = p.rect_mask(0, SEA, W, H)
    fill_strokes(p, sea, ['#0c5f73', '#1d7f8f', '#2f8f9a', '#145a6e'], SEA, H, thick=26, strength=0.6, seed=62, angle=0.0, reserve=np.clip(gate_m + signm, 0, 1), amp=3)
    rnd = random.Random(7)
    for _ in range(55):
        x, y = rnd.uniform(20, 1080), rnd.uniform(SEA + 20, 790)
        p.ink([(x, y), (x + 10, y - 4), (x + 20, y), (x + 30, y - 4)], 1.1, '#e8f4fb', 0.6, 0.3)
    # six islands with clock towers: 4, 7, 9, 10, 11, 12 marks
    ISL = [(110, 4, 40), (290, 7, 52), (470, 9, 46), (640, 10, 58), (850, 11, 50), (1010, 12, 62)]
    for i, (x, marks, R) in enumerate(ISL):
        top = SEA - 6 - (i % 2) * 14
        isl = blob(x, top + 18, R * 1.9, seed=60 + i, sq=0.32)
        m = p.poly_mask(isl) * (p.grid()[0] < SEA + 30)
        p.wash(m, ['#6f8f3a', '#8aa848', '#7a9a3a'][i % 3], 0.8, wobble=3, edge=0.8, mix='#c9a46a')
        th = R * 2.6; tw = R * 0.9
        body = [(x - tw / 2, top + 6), (x + tw / 2, top + 6), (x + tw * 0.42, top - th), (x - tw * 0.42, top - th)]
        quad(p, body, ['#d8b48a', '#c99a7a', '#d6c2a0'][i % 3], 0.8, lw=1.4)
        roof = [(x - tw * 0.55, top - th), (x + tw * 0.55, top - th), (x, top - th - R * 0.9)]
        quad(p, roof, ['#c8401a', '#2b6fb8', '#8338ec'][i % 3], 0.85, lw=1.2)
        clockface(p, x, top - th * 0.62, R * 0.42 + 4, marks, hand=2 * math.pi * (i + 1) / marks, seed=i)
        p.light(p.ellipse_mask(x, top - th * 0.18, 5, 7), '#ffcf6a', 0.8)
        for k in range(3):
            p.ink([(x - R * 1.4 + k * 8, top + 30 + k * 6), (x + R * 1.4 - k * 8, top + 30 + k * 6)], 1.0, '#e8f4fb', 0.5, 0.6)
    # gears half-sunk in the shallows
    for (gx, gy, gr, n, col) in ((690, 600, 72, 12, '#b8862a'), (840, 655, 46, 9, '#9a6b12'), (985, 575, 54, 10, '#c89a3a')):
        g = p.poly_mask(gear(gx, gy, gr, n, rot=0.2)) * (p.grid()[0] < gy + 8)
        hole = p.ellipse_mask(gx, gy, gr * 0.28, gr * 0.28)
        p.lift(np.clip(g - hole, 0, 1), 0.9)
        p.wash(np.clip(g - hole, 0, 1), col, 0.85, wobble=1.5, edge=0.9, gran=0.4)
        p.ink([(gx - gr * 1.3, gy + 8), (gx + gr * 1.3, gy + 8)], 1.6, '#e8f4fb', 0.75, 1.0)
        for k in range(4):
            a = 0.2 + k * math.pi / 4
            p.ink([(gx - gr * 0.25 * math.cos(a), gy - gr * 0.25 * math.sin(a)), (gx - gr * 0.85 * math.cos(a), gy - gr * 0.85 * math.sin(a))], 2.2, '#5a3a14', 0.6, 0.3)
    # the stone gate with a dial lock
    p.lift(gate_m, 1.0)
    p.wash(gate_m, '#a8a092', 0.6, wobble=2, edge=0.9, gran=0.5, mix='#8a8478')
    fill_strokes(p, gate_m, ['#9a9284', '#b0a898', '#8c8476'], 330, 800, thick=36, strength=0.3, seed=63)
    for y in range(430, 800, 52):
        p.ink([(1112, y), (1408, y)], 1.2, '#5a5448', 0.45, 0.8)
    p.ink([(1110, 800), (1110, 420), (1150, 360), (1260, 320), (1370, 360), (1410, 420), (1410, 800)], 2.2, '#3a352c', 0.8)
    dx, dy, dr = 1260, 500, 92
    dial = p.ellipse_mask(dx, dy, dr, dr)
    p.wash(dial, '#c89a3a', 0.75, wobble=1.5, edge=0.9, gran=0.4)
    p.lift(p.ellipse_mask(dx, dy, dr * 0.78, dr * 0.78), 0.9)
    p.wash(p.ellipse_mask(dx, dy, dr * 0.78, dr * 0.78), '#f2e4c0', 0.5, wobble=1, edge=0.9)
    for k in range(7):
        a = -math.pi / 2 + 2 * math.pi * k / 7
        px, py = dx + dr * 0.6 * math.cos(a), dy + dr * 0.6 * math.sin(a)
        p.text((px, py), str(k), 22, RB, '#1d2433', 0.92)
    p.ink([(dx, dy), (dx + dr * 0.38 * math.cos(-math.pi / 2 + 2 * math.pi * 6 / 7), dy + dr * 0.38 * math.sin(-math.pi / 2 + 2 * math.pi * 6 / 7))], 3.2, '#c8401a', 0.95, 0.2)
    p.ink([(dx + dr * math.cos(t), dy + dr * math.sin(t)) for t in np.linspace(0, 6.3, 50)], 2.4, '#3a2a1a', 0.85)
    # carved congruence: 3x  ≡  4 (mod 7), the three bars drawn by hand
    ty = 660
    p.lift(p.rect_mask(1136, ty - 34, 1404, ty + 34), 0.55)
    p.text((1188, ty), '3x', 40, RB, '#2a2620', 0.92)
    for k in (-9, 0, 9):
        p.ink([(1222, ty + k), (1250, ty + k)], 3.0, '#2a2620', 0.92, 0.2)
    p.text((1264, ty + 2), '4 (mod 7)', 30, RB, '#2a2620', 0.92, anchor='lm')
    # jetty and sign
    jet = [(0, 735), (600, 705), (600, 735), (0, 770)]
    quad(p, jet, '#7a5232', 0.85, lw=1.6)
    for x in (60, 200, 340, 480):
        p.wash(p.stroke_mask([(x, 740), (x, 800)], 14), '#5a3a24', 0.9, wobble=1)
    for x in (130, 520):
        p.lift(p.stroke_mask([(x, 700), (x, 740)], 16), 1.0); p.wash(p.stroke_mask([(x, 700), (x, 740)], 14), '#5a3a24', 0.9, wobble=1)
    p.lift(signm, 1.0)
    quad(p, [(94, 564), (556, 564), (556, 706), (94, 706)], '#f4ead2', 0.5)
    p.text((325, 610), 'CLOCKWORK HARBOR', 37, MARKER, '#1d2433', 0.92)
    p.text((325, 668), 'every number comes back around', 22, ROBOTO + 'Roboto-Italic.ttf', '#5a3a24', 0.9)
    p.border(16)
    return p.save(OUT + 'ch6.jpg')


def tickdial(p, x, y, R, marks, major=None, face='#f6ecd0', rim='#3a2a1a', hand=None):
    """A dial with exactly `marks` ticks (every `major`-th tick longer)."""
    p.lift(p.ellipse_mask(x, y, R, R), 1.0)
    p.wash(p.ellipse_mask(x, y, R, R), face, 0.55, wobble=1.2, edge=0.9)
    p.ink([(x + R * math.cos(t), y + R * math.sin(t)) for t in np.linspace(0, 6.3, 60)], 2.2, rim, 0.85)
    thin = marks > 40
    for k in range(marks):
        a = -math.pi / 2 + 2 * math.pi * k / marks
        big = (major and k % major == 0) or k == 0
        r0 = R * (0.74 if big else 0.84)
        p.ink([(x + r0 * math.cos(a), y + r0 * math.sin(a)), (x + R * 0.94 * math.cos(a), y + R * 0.94 * math.sin(a))],
              (1.6 if big else 0.8) if thin else (2.0 if k else 3.0), '#1d2433', 0.85, 0.1)
    if hand is not None:
        a = -math.pi / 2 + hand
        p.ink([(x, y), (x + R * 0.6 * math.cos(a), y + R * 0.6 * math.sin(a))], 3.0, '#c8401a', 0.95, 0.2)
        p.wash(p.ellipse_mask(x, y, 5, 5), '#3a2a1a', 0.9, wobble=0.5)


def ch7():
    """The Calendar Isles: a stepped tower with a 260-dial and a 365-dial; shore towers with 4- and 6-dials."""
    p = Painting(W, H, seed=77)
    SEA = 560
    yy = p.grid()[0]
    tower = p.poly_mask([(560, SEA + 10), (600, 470), (640, 470), (660, 380), (700, 380), (720, 290), (760, 290), (775, 205),
                         (1025, 205), (1040, 290), (1080, 290), (1100, 380), (1140, 380), (1160, 470), (1200, 470), (1240, SEA + 10)])
    signm = p.rect_mask(1180, 640, 1560, 760)
    small = np.clip(p.rect_mask(140, 300, 250, SEA) + p.rect_mask(330, 340, 440, SEA), 0, 1)
    res = np.clip(tower + signm + small, 0, 1)
    sky_bands(p, 0, SEA - 40, ['#f0b3c4', '#c9a3d8', '#f5c9a0', '#b9c8ec', '#e9a6c0'], reserve=res, n=9, gap=10, strength=0.5, seed=71)
    sun = p.ellipse_mask(900, 120, 58, 58)
    p.lift(sun, 1.0); p.wash(sun, '#f2c014', 0.85, wobble=1.0, edge=0.95)
    # patchwork town along the shore (behind the tower)
    rnd = random.Random(72)
    cols = ['#e8452a', '#f2a33a', '#2b6fb8', '#3fb08a', '#c8401a', '#8338ec', '#f2c014', '#e86aa0']
    x = 0
    while x < W:
        w = rnd.uniform(60, 120); h = rnd.uniform(70, 150)
        if not (520 < x + w / 2 < 1280) and not (120 < x + w / 2 < 460):
            blk = [(x, SEA + 10), (x + w, SEA + 10), (x + w, SEA - h), (x, SEA - h)]
            p.wash(p.poly_mask(blk), rnd.choice(cols), 0.75, wobble=2, edge=0.8, reserve=res)
            if rnd.random() < 0.5:
                p.wash(p.ellipse_mask(x + w / 2, SEA - h, w / 2, w / 3) * (yy < SEA - h), rnd.choice(cols), 0.8, wobble=1.5, edge=0.8, reserve=res)
            for _ in range(rnd.randint(1, 2)):
                wx, wy = x + rnd.uniform(0.2, 0.8) * w, SEA - rnd.uniform(0.3, 0.8) * h
                p.wash(p.ellipse_mask(wx, wy, 5, 8), '#2a2a3a', 0.8, wobble=0.5)
        x += w + rnd.uniform(-4, 6)
    # sea and boats
    sea = p.rect_mask(0, SEA + 10, W, H)
    fill_strokes(p, sea, ['#1d7fb0', '#2b6fb8', '#1d9ab0', '#3a86c8'], SEA + 10, H, thick=24, strength=0.6, seed=73, reserve=signm, amp=3)
    for (bx, by, L, fl) in ((160, 690, 90, '#e8452a'), (420, 720, 110, '#f2c014'), (900, 700, 80, '#3fb08a')):
        boat(p, bx, by, L, hull=['#c8401a', '#2b6fb8', '#8338ec'][int(bx) % 3], flag=fl, seed=int(bx))
    for _ in range(40):
        x, y = rnd.uniform(20, 1150), rnd.uniform(SEA + 30, 790)
        p.ink([(x, y), (x + 10, y - 4), (x + 20, y)], 1.1, '#e8f4fb', 0.6, 0.3)
    # the stepped stone tower
    p.lift(tower, 1.0)
    fill_strokes(p, tower, ['#d6b48a', '#c9a07a', '#e0c49a'], 205, SEA + 10, thick=30, strength=0.55, seed=74)
    for y0 in (290, 380, 470):
        p.ink([(560 + (SEA - y0) * 0.0, y0), (1240, y0)], 1.4, '#6a4a2a', 0.5, 1.0)
    p.ink([(560, SEA + 10), (600, 470), (640, 470), (660, 380), (700, 380), (720, 290), (760, 290), (775, 205),
           (1025, 205), (1040, 290), (1080, 290), (1100, 380), (1140, 380), (1160, 470), (1200, 470), (1240, SEA + 10)], 2.2, '#3a2a1a', 0.8)
    stair = p.poly_mask([(870, SEA + 10), (930, SEA + 10), (915, 300), (885, 300)])
    p.wash(stair, '#a8785a', 0.6, wobble=1.5)
    for y in range(310, SEA, 18):
        p.ink([(884 - (y - 300) * 0.06, y), (916 + (y - 300) * 0.06, y)], 1.0, '#5a3a24', 0.6, 0.3)
    # two dials, 260 and 365 marks, joined by gear teeth
    tickdial(p, 790, 300, 92, 260, major=20, hand=2 * math.pi * 40 / 260)
    tickdial(p, 1010, 300, 104, 365, major=20, hand=2 * math.pi * 40 / 365)
    for k in range(9):
        gx = 870 + k * 7.5 + 4
        p.wash(p.rect_mask(gx, 288, gx + 4, 312), '#b8862a', 0.9, wobble=0.5)
    for (lx, lab) in ((790, '260'), (1010, '365')):
        p.lift(p.rect_mask(lx - 40, 418, lx + 40, 456), 0.8)
        p.text((lx, 437), lab, 30, RB, '#1d2433', 0.92)
    # two small shore towers: dials of 4 and 6 marks
    for (tx, tw, ttop, marks, roof) in ((140, 110, 300, 4, '#2b6fb8'), (330, 110, 340, 6, '#c8401a')):
        quad(p, [(tx, SEA + 10), (tx + tw, SEA + 10), (tx + tw, ttop), (tx, ttop)], '#e0c49a', 0.75, lw=1.4)
        quad(p, [(tx - 8, ttop), (tx + tw + 8, ttop), (tx + tw / 2, ttop - 60)], roof, 0.85, lw=1.2)
        clockface(p, tx + tw / 2, ttop + 60, 38, marks, hand=2 * math.pi / marks)
        p.text((tx + tw / 2, ttop + 120), str(marks), 26, RB, '#1d2433', 0.9)
    # jetty and sign
    quad(p, [(1150, 770), (1600, 740), (1600, 770), (1150, 800)], '#7a5232', 0.85, lw=1.6)
    p.lift(signm, 1.0)
    quad(p, [(1184, 644), (1556, 644), (1556, 756), (1184, 756)], '#f4ead2', 0.5)
    p.text((1370, 684), 'CALENDAR ISLES', 40, MARKER, '#1d2433', 0.92)
    p.text((1370, 732), 'two clocks, one day', 22, ROBOTO + 'Roboto-Italic.ttf', '#5a3a24', 0.9)
    p.border(16)
    return p.save(OUT + 'ch7.jpg')


def ch8():
    """Fermat's Lighthouse: a ring of 13 lamps; the beam hops by doubling, 1 2 4 8 3 6 12 11 9 5 10 7."""
    p = Painting(W, H, seed=88)
    SEA = 500
    yy, xx = p.grid()
    LX, LY = 1060, 205          # lantern centre
    RR = 92                    # radius of the ring of 13 lamps
    lh = p.poly_mask([(1010, 640), (1110, 640), (1092, 330), (1028, 330)])
    ringm = p.ellipse_mask(LX, LY, RR + 52, RR + 52)
    signm = p.rect_mask(90, 640, 560, 760)
    beam = p.poly_mask([(LX - 150, LY - 10), (40, 300), (60, 440), (LX - 150, LY + 12)])
    res = np.clip(lh + ringm + signm, 0, 1)
    sky_bands(p, 0, SEA, ['#1d2a6a', '#2a2a7a', '#3a2a80', '#24306e', '#4a2f86'], reserve=res, n=9, gap=8, strength=0.85, seed=81)
    stars(p, 70, (20, 20, 1580, SEA - 60), seed=82)
    moon = p.ellipse_mask(300, 110, 46, 46) * (1 - p.ellipse_mask(322, 98, 42, 42))
    p.lift(moon, 1.0); p.wash(moon, '#f6e27a', 0.8, wobble=0.8, edge=0.95)
    # beam: lift first, then a warm wash
    bm = gaussian(beam * (1 - res), 6)
    p.lift(bm, 1.0); p.wash(bm, '#f7d56a', 0.45, wobble=2, edge=0.6)
    # sea
    sea = p.rect_mask(0, SEA, W, H)
    fill_strokes(p, sea, ['#0c2f5f', '#123a73', '#1d3f80', '#0f2a55'], SEA, H, thick=26, strength=0.75, seed=83, reserve=signm, amp=3)
    rnd = random.Random(84)
    for _ in range(45):
        x, y = rnd.uniform(20, 1580), rnd.uniform(SEA + 20, 790)
        p.ink([(x, y), (x + 10, y - 4), (x + 20, y)], 1.1, '#c8d8f0', 0.5, 0.3)
    # rocky island
    rock = blob(1180, 650, 230, seed=85, sq=0.3)
    rm = p.poly_mask(rock) * (yy > 590) * (1 - lh)
    p.lift(rm, 1.0)
    fill_strokes(p, rm, ['#8a7e96', '#6f6a86', '#9a8ea0', '#7a8a6a'], 560, 800, thick=28, strength=0.55, seed=86)
    # the striped tower
    p.lift(lh, 1.0)
    p.wash(lh, '#f4ead2', 0.4, wobble=1.5)
    for k, y0 in enumerate(range(330, 640, 56)):
        band = lh * (yy >= y0) * (yy < y0 + 32)
        p.wash(band, '#c8401a', 0.85, wobble=1.2, edge=0.8)
    p.ink([(1010, 640), (1028, 330), (1092, 330), (1110, 640)], 2.0, '#1d2433', 0.8)
    for y in (400, 510):
        p.wash(p.rect_mask(1052, y, 1068, y + 26), '#1d2433', 0.8, wobble=0.5)
    quad(p, [(1000, 332), (1120, 332), (1112, 318), (1008, 318)], '#3a2a1a', 0.9, lw=1.2)
    # the ring of 13 lamps (a frontal dial around the lantern)
    p.lift(ringm, 1.0)
    p.wash(ringm, '#2a2f6a', 0.55, wobble=1.0, edge=0.9)
    lan = p.rect_mask(LX - 26, LY - 30, LX + 26, LY + 58)
    p.wash(lan, '#f6c94a', 0.6, wobble=1)
    p.ink([(LX - 26, LY + 58), (LX - 26, LY - 30), (LX + 26, LY - 30), (LX + 26, LY + 58)], 1.8, '#1d2433', 0.85)
    quad(p, [(LX - 36, LY - 30), (LX + 36, LY - 30), (LX, LY - 62)], '#c8401a', 0.9, lw=1.2)
    P = lambda k: (LX + RR * math.sin(2 * math.pi * k / 13), LY - RR * math.cos(2 * math.pi * k / 13))
    order = [1]
    while len(order) < 13:
        order.append(order[-1] * 2 % 13)
    for a, b in zip(order[:-1], order[1:]):
        (x1, y1), (x2, y2) = P(a), P(b)
        n = int(math.hypot(x2 - x1, y2 - y1) / 11)
        for t in np.linspace(0.12, 0.88, max(n, 2)):
            x, y = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
            p.wash(p.ellipse_mask(x, y, 2.2, 2.2), '#f7d56a', 0.9, wobble=0.3)
    p.ink([(LX + (RR + 52) * math.cos(t), LY + (RR + 52) * math.sin(t)) for t in np.linspace(0, 6.3, 80)], 2.0, '#f4ead2', 0.8)
    for k in range(13):
        x, y = P(k)
        m = p.ellipse_mask(x, y, 13, 13)
        if k == 1:
            g = gaussian(p.ellipse_mask(x, y, 30, 30), 8)
            p.lift(g, 0.8); p.wash(g, '#f7d56a', 0.55, wobble=1)
            p.wash(m, '#f2c014', 0.95, wobble=0.5, edge=0.95)
        elif k == 0:
            p.wash(m, '#4a4458', 0.85, wobble=0.5)
        else:
            p.lift(m, 0.9); p.wash(m, '#f4e6b0', 0.55, wobble=0.5)
        p.ink([(x + 13 * math.cos(t), y + 13 * math.sin(t)) for t in np.linspace(0, 6.3, 20)], 1.2, '#1d2433', 0.8)
        lx, ly = LX + (RR + 32) * math.sin(2 * math.pi * k / 13), LY - (RR + 32) * math.cos(2 * math.pi * k / 13)
        p.text((lx, ly), str(k), 20, RB, '#fbf3dc', 0.98)
    # jetty, boat and sign
    jm = p.poly_mask([(640, 720), (1000, 690), (1000, 712), (640, 744)])
    bm2 = p.poly_mask([(700, 690), (840, 690), (830, 600), (760, 590)])
    p.lift(np.clip(jm + bm2, 0, 1), 1.0)
    quad(p, [(640, 720), (1000, 690), (1000, 712), (640, 744)], '#b07a4a', 0.85, lw=1.6)
    boat(p, 770, 700, 110, hull='#f2a33a', sail='#f6f1e7', flag='#e8452a', seed=8)
    p.lift(signm, 1.0)
    quad(p, [(94, 644), (556, 644), (556, 756), (94, 756)], '#f4ead2', 0.5)
    p.text((325, 684), "FERMAT'S LIGHTHOUSE", 36, MARKER, '#1d2433', 0.92)
    p.text((325, 732), 'every lamp comes home', 22, ROBOTO + 'Roboto-Italic.ttf', '#5a3a24', 0.9)
    p.border(16)
    return p.save(OUT + 'ch8.jpg')


def jelly(p, x, y, r, bell='#e98ac8', bead='#7fe0e6', seed=0, rim='#7a3a8a'):
    """A translucent tide jelly: a lumpy domed bell with a scalloped skirt, frilly oral arms, trailing tentacles,
    and a glass bead held under the bell."""
    rnd = random.Random(seed)
    lean = rnd.uniform(-0.12, 0.12)
    for k in range(7):
        x0 = x - r * 0.8 + r * 1.6 * k / 6
        L = r * rnd.uniform(1.2, 1.9); ph = rnd.uniform(0, 6.3)
        pts = [(x0 + r * 0.14 * math.sin(t * 4.5 + ph) + lean * L * t, y + r * 0.12 + t * L) for t in np.linspace(0, 1, 12)]
        p.ink(pts, 1.4, rim, 0.45, 0.7)
    for k in range(3):
        x0 = x - r * 0.25 + r * 0.25 * k; L = r * rnd.uniform(0.8, 1.1); ph = rnd.uniform(0, 6.3)
        pts = [(x0 + r * 0.1 * math.sin(t * 7 + ph) + lean * L * t, y + r * 0.1 + t * L) for t in np.linspace(0, 1, 10)]
        p.wash(p.stroke_mask(pts, r * 0.11, r * 0.04), bell, 0.35, wobble=1.2, edge=0.7)
    top = [(x + r * math.cos(t) * (1 + 0.04 * math.sin(5 * t + seed)), y - r * 0.92 * math.sin(t) ** 0.75 * (1 + 0.05 * math.sin(3 * t + seed)))
           for t in np.linspace(0, math.pi, 30)]
    skirt = [(x + r - 2 * r * u, y + r * 0.09 * abs(math.sin(u * 7 * math.pi)) + r * 0.02) for u in np.linspace(0, 1, 36)]
    pts = top + skirt[1:-1]
    m = p.poly_mask(pts)
    p.lift(m, 0.9)
    p.wash(m, bell, 0.42, wobble=1.6, edge=0.95, mix='#b9a0f0', pool=0.8)
    inner = p.ellipse_mask(x, y - r * 0.32, r * 0.62, r * 0.42) * m
    p.lift(gaussian(inner, r * 0.12), 0.35)
    p.ink(top, 1.5, rim, 0.7, 0.9)
    g = gaussian(p.ellipse_mask(x, y + r * 0.5, r * 0.5, r * 0.5), r * 0.2)
    p.lift(g / max(g.max(), 1e-6), 0.55)
    bm = p.ellipse_mask(x, y + r * 0.5, r * 0.24, r * 0.24)
    p.lift(bm, 1.0)
    p.wash(bm, bead, 0.6, wobble=0.6, edge=0.95, mix='#bff4f0')
    p.lift(p.ellipse_mask(x - r * 0.08, y + r * 0.42, r * 0.07, r * 0.05), 1.0)
    p.ink([(x + r * 0.24 * math.cos(t), y + r * 0.5 + r * 0.24 * math.sin(t)) for t in np.linspace(0, 6.3, 24)], 1.1, '#1d5a6a', 0.7)


def ch9():
    """Secret Tides: a ring of 33 numbered posts in a dawn bay; tide jellies carry glass beads.
    The Market's notice board on the left shore shows paper locks (3233, 4331, 8633, 8051, 391, 10403)."""
    p = Painting(W, H, seed=99)
    SEA = 372
    yy, xx = p.grid()
    CX, CY, RX, RY = 910, 566, 400, 168
    signm = p.rect_mask(70, 664, 560, 772)
    boardm = p.rect_mask(118, 410, 402, 586)
    sunm = p.ellipse_mask(560, 300, 54, 54)
    res = np.clip(signm + boardm, 0, 1)
    sky_bands(p, 0, SEA, ['#f6b3a0', '#f7c98a', '#e9a6c8', '#b9a6e0', '#f4d58a'], reserve=np.clip(res + sunm, 0, 1), n=9, gap=6, strength=0.7, seed=91)
    p.lift(sunm, 1.0); p.wash(sunm, '#f39a2a', 0.85, wobble=0.8, edge=0.95)
    # far headlands
    hl = [(1180, SEA + 2), (1260, 318), (1340, 300), (1420, 292), (1520, 304), (1600, 296), (1600, SEA + 2)]
    p.wash(p.poly_mask(hl), '#7a6aa0', 0.55, wobble=2, edge=0.7)
    hl2 = [(0, SEA + 2), (0, 312), (90, 296), (190, 306), (300, 330), (380, SEA + 2)]
    p.wash(p.poly_mask(hl2), '#8a6a9a', 0.5, wobble=2, edge=0.7)
    # the bay
    rnd9 = random.Random(93)
    top = [(x, 572 + 0.00042 * x * x + 9 * math.sin(x / 37.0) + rnd9.uniform(-3, 3)) for x in np.linspace(0, 600, 40)]
    shore = top + [(612, 800), (0, 800)]
    shm = p.poly_mask(shore)
    sea = p.rect_mask(0, SEA, W, H) * (1 - shm)
    fill_strokes(p, sea, ['#1fa6a6', '#2bb3b0', '#178f9a', '#3cc0b8', '#1b8aa0'], SEA, H, thick=24, strength=0.7, seed=94, reserve=res, amp=3)
    glints(p, [SEA + 14, SEA + 30, SEA + 50, SEA + 74], 560, (40, 150), amount=0.55, seed=95)
    # left rocky shore with the notice board and the sign
    p.lift(shm * (1 - res), 1.0)
    fill_strokes(p, shm, ['#c89a6a', '#b0805a', '#d4a874', '#9a7a6a'], 560, 800, thick=26, strength=0.6, seed=96, reserve=res)
    # stilts, then the board, then the paper locks (text last)
    for sx in (150, 370):
        p.ink([(sx, 586), (sx - 4, 650)], 5, '#4a3020', 0.9, 0.6)
    quad(p, [(118, 410), (402, 410), (402, 586), (118, 586)], '#b07a4a', 0.85, lw=1.8)
    quad(p, [(108, 398), (412, 398), (402, 412), (118, 412)], '#7a4a2a', 0.9, lw=1.4)
    locks = ['3233', '4331', '8633', '8051', '391', '10403']
    papers = []
    for i, n in enumerate(locks):
        cx = 190 + (i % 2) * 140; cy = 452 + (i // 2) * 46
        pts = [(cx - 58, cy - 18), (cx + 58, cy - 17), (cx + 57, cy + 18), (cx - 57, cy + 17)]
        pm = p.poly_mask(pts); p.lift(pm, 1.0); p.wash(pm, '#f6efd8', 0.35, wobble=1)
        p.ink(pts, 1.1, '#5a3a24', 0.7, closed=True)
        papers.append((cx, cy, n))
    for cx, cy, n in papers:
        p.text((cx - 14, cy + 1), 'n = ' + n, 17, RB, '#1d2433', 0.95)
        p.wash(p.ellipse_mask(cx + 44, cy, 6, 6), '#c8401a', 0.9, wobble=0.3)
    # the ring of 33 posts in perspective (back half first)
    P = lambda k: (CX + RX * math.sin(2 * math.pi * k / 33), CY - RY * math.cos(2 * math.pi * k / 33))
    sc = lambda y: 0.55 + 0.45 * (y - (CY - RY)) / (2 * RY)
    p.ink([(CX + RX * math.cos(t), CY + RY * math.sin(t)) for t in np.linspace(0, 6.3, 90)], 1.6, '#e8fbf6', 0.5, 0.8)
    order = sorted(range(33), key=lambda k: P(k)[1])
    jel = [(CX - 170, CY - 6, 34, '#e98ac8', 1), (CX + 40, CY + 34, 40, '#f08aa8', 2), (CX + 210, CY - 48, 30, '#c79af0', 3)]
    for k in order:
        x, y = P(k); s = sc(y); hgt = 46 * s; w = 7 * s
        pm = p.poly_mask([(x - w, y), (x + w, y), (x + w * 0.9, y - hgt), (x - w * 0.9, y - hgt)])
        p.lift(pm, 1.0); p.wash(pm, '#6a4028', 0.85, wobble=0.6, edge=0.8)
        p.ink([(x - w * 1.6, y + 2), (x + w * 1.6, y + 2)], 1.4 * s + 0.4, '#e8fbf6', 0.6, 0.5)
    for (jx, jy, jr, jc, sd) in jel:
        jelly(p, jx, jy, jr, bell=jc, seed=sd)
    # number badges on the posts, last
    for k in order:
        x, y = P(k); s = sc(y); hgt = 46 * s; br = 12 * s + 3
        bm = p.ellipse_mask(x, y - hgt - br * 0.9, br, br)
        p.lift(bm, 1.0); p.wash(bm, '#fbf3dc', 0.35, wobble=0.4, edge=0.95)
        p.text((x, y - hgt - br * 0.9 + 1), str(k), int(15 * s + 5), RB, '#1d2433', 0.97)
    # jetty and boat on the right
    jm = p.poly_mask([(1330, 728), (1600, 708), (1600, 730), (1330, 752)])
    bm2 = p.poly_mask([(1360, 716), (1500, 716), (1490, 620), (1420, 610)])
    p.lift(np.clip(jm + bm2, 0, 1), 1.0)
    quad(p, [(1330, 728), (1600, 708), (1600, 730), (1330, 752)], '#b07a4a', 0.85, lw=1.6)
    boat(p, 1430, 722, 110, hull='#f2a33a', sail='#f6f1e7', flag='#e8452a', seed=9)
    # the sign
    p.lift(signm, 1.0)
    quad(p, [(74, 668), (556, 668), (556, 768), (74, 768)], '#f4ead2', 0.5)
    p.text((315, 704), 'SECRET TIDES', 38, MARKER, '#1d2433', 0.92)
    p.text((315, 746), 'anyone can lock, one can open', 22, ROBOTO + 'Roboto-Italic.ttf', '#5a3a24', 0.9)
    p.border(16)
    return p.save(OUT + 'ch9.jpg')

def ch10():
    """Return to Earth: inside the Vault. A tiled floor seen at an angle, a brass pin, the door circle of
    radius^2 2029 cut into it, glowing at its 8 lattice points (+-2, +-45) and (+-45, +-2); a plate reads 2029."""
    p = Painting(W, H, seed=1010)
    CX, CY, T, Q = 800, 500, 14.0, 0.43      # floor centre, px per tile across, vertical squash
    RX, RY = 52 * T, 52 * T * Q              # the room's floor edge
    P = lambda x, y: (CX + x * T, CY - y * T * Q)
    yy, xx = p.grid()
    base = lambda x: 175 + 150 * ((x - CX) / 800.0) ** 2      # where the round wall meets the floor
    floor = (yy > base(xx)).astype(np.float32)
    platem = p.rect_mask(1180, 52, 1420, 150)
    rnd = random.Random(1012)
    stones = ['#8f8aa8', '#a49cb8', '#7f7a9c', '#9a94b0', '#8a86a0']
    wall = np.clip(1 - floor, 0, 1)
    # skylight glow at the top centre: lift first, then a cool wash
    sky = gaussian(p.ellipse_mask(CX, -20, 260, 120), 50)
    for row in range(0, 16):
        y = row * 33 - 6 + rnd.uniform(-2, 2)
        x = -rnd.uniform(0, 90)
        while x < W:
            w = rnd.uniform(80, 160)
            bend = lambda xx_: 150 * ((xx_ - CX) / 800.0) ** 2 * max(0.0, y) / 175.0
            if y + bend(x + w / 2) < base(x + w / 2) + 10:
                j = lambda: rnd.uniform(-3, 3)
                q = [(x + 2 + j(), y + 2 + bend(x) + j()), (x + w - 2 + j(), y + 2 + bend(x + w) + j()), (x + w - 2 + j(), y + 31 + bend(x + w) + j()), (x + 2 + j(), y + 31 + bend(x) + j())]
                p.wash(p.poly_mask(q) * wall, rnd.choice(stones), rnd.uniform(0.5, 0.72), wobble=1.2, halo=0, reserve=platem)
            x += w
    p.lift(sky / max(sky.max(), 1e-6) * wall, 0.55)
    p.wash(sky / max(sky.max(), 1e-6) * wall, '#d8e2f0', 0.35, wobble=2, halo=0)
    # floor: warm wet-in-wet washes, a shadow along the wall, a soft pool of skylight in the middle
    p.wash(floor, '#ecd3a0', 0.55, wobble=2, mix='#dcb47a', halo=0, bloom=0.3)
    shade = np.clip(1 - (yy - base(xx)) / 50.0, 0, 1) * floor
    p.wash(shade, '#9c7a52', 0.3, wobble=2, halo=0)
    pool = gaussian(p.ellipse_mask(CX, CY - 40, 300, 120), 70)
    p.lift(pool / max(pool.max(), 1e-6) * floor, 0.35)
    for k in range(-70, 71):
        x = CX + k * T
        if 0 <= x <= W:
            p.ink([(x, base(x)), (x + rnd.uniform(-1, 1), (base(x) + H) / 2), (x, H)], 0.9, '#7a5a32', 0.28, jitter=0.4)
    for k in range(-60, 60):
        y = CY - k * T * Q
        if y <= 175 or y > H:
            continue
        w = 800 * math.sqrt((y - 175) / 150.0)
        p.ink([(max(0, CX - w), y), (CX, y + rnd.uniform(-1, 1)), (min(W, CX + w), y)], 0.9, '#7a5a32', 0.28, jitter=0.4)
    p.ink([(x, base(x)) for x in np.linspace(0, W, 120)], 2.2, '#4a3418', 0.55)
    # the door: a double groove on the circle of radius sqrt(2029)
    R = math.sqrt(2029)
    ring = [P(R * math.cos(t), R * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 400)]
    p.ink(ring, 4.2, '#4a3418', 0.85, closed=True, jitter=0.8)
    ring2 = [P((R - 0.6) * math.cos(t), (R - 0.6) * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 400)]
    p.ink(ring2, 1.4, '#6a4a2a', 0.5, closed=True, jitter=0.6)
    lat = [(x, y) for x in range(-46, 47) for y in range(-46, 47) if x * x + y * y == 2029]
    assert sorted(lat) == sorted([(sx * a, sy * b) for a, b in ((2, 45), (45, 2)) for sx in (1, -1) for sy in (1, -1)])
    for x, y in lat:
        px, py = P(x, y)
        g = gaussian(p.ellipse_mask(px, py, 30, 18), 10)
        p.lift(g / max(g.max(), 1e-6), 0.9)
        p.wash(gaussian(p.ellipse_mask(px, py, 26, 15), 8), '#ffd66a', 0.6, wobble=0.5, halo=0)
        p.wash(p.ellipse_mask(px, py, 8, 6), '#f5a623', 0.95, wobble=0.3, halo=0)
        p.ink([(px + 8 * math.cos(t), py + 6 * math.sin(t)) for t in np.linspace(0, 6.3, 30)], 1.3, '#4a3418', 0.7)
    # the brass pin
    p.wash(p.ellipse_mask(CX, CY, 9, 6), '#b8862b', 0.95, wobble=0.3, halo=0)
    p.ink([(CX + 9 * math.cos(t), CY + 6 * math.sin(t)) for t in np.linspace(0, 6.3, 30)], 1.5, '#1d2433', 0.8)
    # the brass plate, lettering last
    pl = [(1180, 54), (1420, 50), (1422, 150), (1182, 152)]
    p.wash(p.poly_mask(pl), '#d9a441', 0.85, wobble=0.8, halo=0)
    p.ink(pl, 2.0, '#4a3418', 0.85, closed=True)
    p.text((1300, 101), '2029', 64, MARKER, '#2b1d0e', 0.95)
    p.border(16)
    return p.save(OUT + 'ch10.jpg')


if __name__ == '__main__':
    which = sys.argv[1:] or ['ch3']
    for w in which:
        globals()[w]()
        print('done', w)
