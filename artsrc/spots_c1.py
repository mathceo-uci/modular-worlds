"""Chapter 1 spots: the Infinite Book of Water (Mojadito)."""
from spotkit import *


def water(p, cx, cy, h, r=32, seed=0):
    """H–O–H with weights h, 5, h."""
    a, b, c = (cx - 2.3 * r, cy + 0.9 * r), (cx, cy), (cx + 2.3 * r, cy + 0.9 * r)
    bond(p, a, b, seed)
    bond(p, b, c, seed + 1)
    chip(p, *a, 'H', r * 0.85, seed=seed + 2, weight=h)
    chip(p, *b, 'O', r, seed=seed + 3, weight=5)
    chip(p, *c, 'H', r * 0.85, seed=seed + 4, weight=h)


@spot
def c1_molecules():
    """The Book of Water fills: H–O–H with h = 2, 4, 6 weighs 9, 13, 17."""
    p = Painting(W, H, seed=201)
    sky(p, ['#a8c8e0', '#7fa8c8', '#c8d8e8'], seed=201, strength=0.5)
    rain(p, 90, seed=201)
    sea(p, 470, seed=202)
    for i, h in enumerate((2, 4, 6)):
        cx = 230 + i * 370
        water(p, cx, 215, h, 46, seed=10 * i)
        plank(p, cx - 70, 340, cx + 70, 400, 2 * h + 5, 44, seed=20 + i, posts=520)
    for x in (415, 785):
        txt(p, x, 235, '→', 56, BROWN)
    save(p, 'c1_molecules')


@spot
def c1_vault():
    """The Prophecy Vault: seven sealed scrolls V1 to V7 on stone shelves behind a round vault door."""
    p = Painting(W, H, seed=211)
    p.wash(p.rect_mask(0, 0, W, H), '#8a8a9a', 0.4, wobble=20, edge=0.1, rough=0.9, var=0.8, gran=0.5)
    rnd = random.Random(211)
    for k in range(40):  # stone blocks of the wall
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        rect(p, x, y, x + rnd.uniform(60, 130), y + rnd.uniform(30, 50), rnd.choice(['#9a9aa8', '#8a8a98', '#a8a090']), 0.25,
             seed=k, line=False, lift=False)
    # open round door, left
    door = ring_pts(250, 300, 190, 60, 0.02, 3)
    dm = p.poly_mask(bend(door, 2, seed=3))
    p.lift(dm, 0.9)
    p.wash(dm, '#c89a3a', 0.8, wobble=2, edge=0.9, pool=0.7, mix='#8a6a2a', gran=0.5)
    outline(p, door, 2.2, seed=4)
    for k in range(8):
        a = 2 * math.pi * k / 8
        blob(p, 250 + 150 * math.cos(a), 300 + 150 * math.sin(a), 12, '#6a4a1a', 0.9, seed=k + 5, w=1)
    blob(p, 250, 300, 60, '#8a6a2a', 0.8, seed=15)
    for k in range(6):
        a = math.pi * k / 3
        brush(p, [(250, 300), (250 + 95 * math.cos(a), 300 + 95 * math.sin(a))], 10, 8, '#6a4a1a', 0.9, seed=k + 20)
    # shelves with scrolls
    for row in range(2):
        y = 260 + row * 200
        brush(p, [(500, y), (1160, y + 3)], 16, 16, '#6a4a2a', 0.9, seed=30 + row)
    labels = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7']
    for i, lab in enumerate(labels):
        row, col = (0, i) if i < 4 else (1, i - 4)
        x = 590 + col * 160 + (60 if row else 0)
        y = 260 + row * 200
        rect(p, x - 55, y - 58, x + 55, y - 12, '#f2e2b8', 0.6, seed=40 + i, mix='#d9b27a')
        blob(p, x - 55, y - 35, 23, '#e8d2a0', 0.7, seed=50 + i, sq=0.0)
        blob(p, x + 18, y - 35, 19, '#c0392b', 0.95, seed=60 + i, deep='#8a1a1a', w=1.1)
        txt(p, x - 16, y - 35, lab, 22, BROWN)
    save(p, 'c1_vault')


@spot
def c1_division():
    """The division algorithm: 23 copper flasks packed 4 to a crate: 5 full crates and 3 left over."""
    p = Painting(W, H, seed=221)
    sky(p, ['#bfe1f0', '#a8c8e0', '#f7d58a'], seed=221, strength=0.4)
    rain(p, 50, seed=222, region=(0, 0, W, 300))
    ground(p, 430, '#8a5a3a', mix='#c8944a', seed=223)
    for c in range(5):
        x0 = 60 + c * 190
        crate(p, x0, 330, x0 + 170, 440, seed=c)
        for k in range(4):
            flask(p, x0 + 26 + k * 39, 380, 17, seed=c * 10 + k, neck=14)
    for k in range(3):
        flask(p, 1020 + k * 50, 440, 22, seed=100 + k, neck=18)
    plank(p, 330, 100, 870, 190, '23 = 5 · 4 + 3', 52, seed=30)
    save(p, 'c1_division')


@spot
def c1_weighin():
    """El Gran Pesado's weigh-in: the scale reads 21, real water: H 8, O 5, H 8."""
    p = Painting(W, H, seed=231)
    sky(p, ['#f7c08a', '#f08a6a', '#d6457a'], y1=440, seed=231, strength=0.45)
    ground(p, 480, '#5a3a2a', mix='#8a5a3a', seed=232)
    rnd = random.Random(231)
    for k in range(12):  # papel picado
        x = 40 + k * 100
        hshape(p, [(x, 30), (x + 80, 32), (x + 76, 90), (x + 40, 104), (x + 4, 90)], rnd.choice([CORAL, GOLD, TEAL, VIOLET, '#4f8fd0']), 0.8, amp=1, seed=k)
    p.ink(bend([(0, 30), (W, 32)], 1, closed=False), 2, BROWN, 0.8, 0.3)
    # the scale: a dial on a post, a pan on top
    brush(p, [(600, 470), (600, 330)], 26, 22, '#6a4a2a', 0.9, seed=5)
    dial = ring_pts(600, 380, 95, 50, 0.02, 7)
    dm = p.poly_mask(bend(dial, 2, seed=7))
    p.lift(dm, 0.92)
    p.wash(dm, '#f2e2b8', 0.5, wobble=2, edge=0.8)
    outline(p, dial, 2, seed=8)
    for k in range(10):
        a = math.pi * (0.8 + 1.4 * k / 9)
        x1, y1 = 600 + 80 * math.cos(a), 380 + 80 * math.sin(a)
        x2, y2 = 600 + 66 * math.cos(a), 380 + 66 * math.sin(a)
        p.ink([(x1, y1), (x2, y2)], 2, INK, 0.7, 0.2)
    brush(p, [(600, 380), (640, 318)], 6, 2, '#c0392b', 0.95, seed=9)
    banner(p, 545, 405, 655, 455, seed=10, amount=0.9)
    txt(p, 600, 430, '21', 40)
    pan = [(420, 270), (780, 270), (740, 290), (460, 290)]
    hshape(p, pan, '#c8a040', 0.85, amp=1.5, seed=11)
    outline(p, pan, 1.6, seed=12)
    brush(p, [(600, 290), (600, 300)], 14, 14, '#6a4a2a', 0.9, seed=13)
    water(p, 600, 178, 8, 50, seed=40)
    save(p, 'c1_weighin')


@spot
def c1_codex():
    """A screenfold book in the style of the Maya codices, its pages carrying bar-and-dot numerals 1 to 13."""
    p = Painting(W, H, seed=241)
    sky(p, ['#5fa85a', '#a8d468', '#3f8a5a'], seed=241, strength=0.45)
    pages = 4
    pw, ph, y0 = 230, 360, 120
    x0 = (W - pages * pw) / 2
    for i in range(pages):
        dy = 18 if i % 2 else 0
        pts = [(x0 + i * pw, y0 + dy), (x0 + (i + 1) * pw, y0 + (18 - dy)), (x0 + (i + 1) * pw, y0 + ph + (18 - dy)), (x0 + i * pw, y0 + ph + dy)]
        m = p.poly_mask(bend(pts, 2, seed=i))
        p.lift(m, 0.92)
        p.wash(m, '#f2e2b8', 0.55, wobble=2, edge=0.8, mix='#e8c890', pool=0.5)
        outline(p, pts, 1.8, seed=i)
        rect(p, x0 + i * pw + 14, y0 + 30, x0 + (i + 1) * pw - 14, y0 + 44, '#c0392b', 0.7, seed=i + 10, line=False, lift=False)

    def numeral(cx, base, n, seed):
        bars, dots = divmod(n, 5)
        y = base
        for b in range(bars):
            rect(p, cx - 34, y - 9, cx + 34, y + 1, INK, 0.9, seed=seed + b, line=False, lift=False, amp=1)
            y -= 18
        for d in range(dots):
            blob(p, cx + (d - (dots - 1) / 2) * 18, y - 3, 6, INK, 0.95, seed=seed + 10 + d, lift=False, line=False)

    n = 1
    for i in range(pages):
        per = 4 if i < 1 else 3
        for j in range(per):
            if n > 13:
                break
            cx = x0 + i * pw + pw / 2 + (j % 2 - 0.5) * 90 * (per > 1)
            base = y0 + 120 + (j // 2) * 130 + (9 if i % 2 else 0)
            if per == 3 and j == 2:
                cx = x0 + i * pw + pw / 2
            numeral(cx, base, n, seed=n * 30)
            n += 1
    save(p, 'c1_codex')
