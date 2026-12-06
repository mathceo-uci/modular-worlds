"""Chapter 0 spots: the Entrance Exam."""
from spotkit import *


@spot
def c0_pairs():
    """Dance of Pairs: 7 lanterns pair up with 1 left, 5 lanterns pair up with 1 left, the two leftovers pair: 12, even."""
    p = Painting(W, H, seed=101)
    p.wash(p.rect_mask(0, 0, W, H), '#3a3f7a', 0.55, wobble=20, edge=0.1, rough=0.8, var=0.7)
    sky(p, ['#3a3f7a', '#5a4a9a', '#2a5a8a'], seed=101, strength=0.6, lights=0)
    ground(p, 470, '#8a5a3a', mix='#c8944a', seed=102)
    rnd = random.Random(101)
    for k in range(14):
        star(p, rnd.uniform(40, W - 40), rnd.uniform(30, 160), rnd.uniform(4, 8), '#fff2b0', seed=k)
    # a garland rope across the plaza
    rope = [(20, 170), (300, 215), (600, 228), (900, 215), (1180, 170)]
    p.ink(bend(rope, 2, closed=False, seed=3), 2.2, BROWN, 0.8, 0.5)

    def yat(x):
        for (x0, y0), (x1, y1) in zip(rope, rope[1:]):
            if x0 <= x <= x1:
                return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    teal, coral = '#5fc8c0', '#f08a6a'
    # group A: 7 lanterns = 3 pairs + 1 (left); group B: 5 lanterns = 2 pairs + 1 (right)
    xa = [80, 122, 200, 242, 320, 362]
    xb = [850, 892, 970, 1012]
    for i, x in enumerate(xa):
        lantern(p, x, yat(x) + 48, True, teal, 18, seed=10 + i)
    for i, x in enumerate(xb):
        lantern(p, x, yat(x) + 48, True, coral, 18, seed=30 + i)
    for xs in (xa, xb):
        for j in range(0, len(xs), 2):
            a, b = xs[j], xs[j + 1]
            p.ink(bend([(a + 12, yat(a) + 60), ((a + b) / 2, yat(a) + 72), (b - 12, yat(b) + 60)], 1, closed=False, seed=a), 2.2, GOLD, 0.9, 0.4)
    # the two leftovers meet in the middle and pair up
    la, lb = 545, 655
    lantern(p, la, yat(la) + 48, True, teal, 22, seed=50)
    lantern(p, lb, yat(lb) + 48, True, coral, 22, seed=51)
    p.ink(bend([(la + 16, yat(la) + 64), (600, yat(600) + 84), (lb - 16, yat(lb) + 64)], 1, closed=False, seed=9), 3.0, GOLD, 0.95, 0.4)
    for s in (-1, 1):
        p.ink(bend([(600 + s * 30, 330), (600 + s * 90, 350)], 1, closed=False, seed=s + 7), 2, GOLD, 0.6, 0.4)
    # counts on little boards
    plank(p, 150, 385, 300, 445, '7', 40, seed=60, posts=490)
    plank(p, 860, 385, 1010, 445, '5', 40, seed=61, posts=490)
    plank(p, 520, 395, 680, 455, '12', 40, color=GOLD, seed=62, posts=500)
    save(p, 'c0_pairs')


@spot
def c0_floor():
    """Broken Floor: an 8 x 8 courtyard with the two opposite corners (both dark) smashed, and two-tile rugs."""
    p = Painting(W, H, seed=111)
    sky(p, ['#f7d58a', '#f0a868', '#bfe1f0'], seed=111, strength=0.4)
    ground(p, 90, '#c8a878', mix='#a8885a', seed=112, strength=0.45)
    s, x0, y0 = 58, 330, 66
    dark, light = '#3a4fb0', '#f2e2b8'
    for i in range(8):
        for j in range(8):
            if (i, j) in ((0, 0), (7, 7)):
                continue
            col = dark if (i + j) % 2 == 0 else light
            rect(p, x0 + j * s + 2, y0 + i * s + 2, x0 + (j + 1) * s - 2, y0 + (i + 1) * s - 2, col,
                 0.8 if col == dark else 0.5, seed=i * 8 + j, line=False, amp=1.2)
    outline(p, [(x0, y0), (x0 + 8 * s, y0), (x0 + 8 * s, y0 + 8 * s), (x0, y0 + 8 * s)], 2.2, seed=5)
    # rubble in the two broken corners
    rnd = random.Random(7)
    for (i, j) in ((0, 0), (7, 7)):
        cx, cy = x0 + j * s + s / 2, y0 + i * s + s / 2
        rect(p, cx - s / 2 + 2, cy - s / 2 + 2, cx + s / 2 - 2, cy + s / 2 - 2, '#5a3a2a', 0.85, seed=90 + i, amp=3)
        for k in range(6):
            stone(p, cx + rnd.uniform(-16, 16), cy + rnd.uniform(-16, 16), rnd.uniform(6, 11), '#3a4fb0', seed=k + 10 * i)
        for d in (-1, 1):
            p.ink(bend([(cx, cy), (cx + d * 40, cy + 30 * (1 if i == 0 else -1)), (cx + d * 70, cy + 34 * (1 if i == 0 else -1))], 2, closed=False, seed=i + d), 1.4, INK, 0.8, 0.5)
    # one rug laid on two tiles (a dark and a light one), and rolled rugs waiting on the left
    rect(p, x0 + 3 * s + 5, y0 + 2 * s + 8, x0 + 5 * s - 5, y0 + 3 * s - 8, CORAL, 0.85, seed=40, mix='#d6457a')
    p.ink(bend([(x0 + 4 * s, y0 + 2 * s + 10), (x0 + 4 * s, y0 + 3 * s - 10)], 0.8, closed=False), 1.2, PAPER, 0.8, 0.3)
    for k in range(4):
        y = 150 + k * 80
        rect(p, 120, y, 250, y + 34, [CORAL, GOLD, TEAL, VIOLET][k], 0.85, seed=50 + k)
        blob(p, 250, y + 17, 17, [CORAL, GOLD, TEAL, VIOLET][k], 0.9, seed=60 + k, sq=0.0)
    for k in range(4):
        y = 150 + k * 80
        rect(p, 960, y, 1090, y + 34, [TEAL, CORAL, GOLD, VIOLET][k], 0.85, seed=70 + k)
        blob(p, 960, y + 17, 17, [TEAL, CORAL, GOLD, VIOLET][k], 0.9, seed=80 + k, sq=0.0)
    save(p, 'c0_floor')


@spot
def c0_diagonal():
    """The diagonal: a 2 x 2 tiled courtyard; the tilted square on the tile diagonals is made of 4 half tiles, area 2."""
    p = Painting(W, H, seed=121)
    sky(p, ['#bfe1f0', '#f7d58a', '#a8d0ec'], seed=121, strength=0.4)
    ground(p, 120, '#5fa85a', mix='#a8d468', seed=122, strength=0.55)
    s, cx, cy = 220, 600, 290
    x0, y0 = cx - s, cy - s
    tiles = ['#f2e2b8', '#d9b27a', '#d9b27a', '#f2e2b8']
    for k, (i, j) in enumerate([(0, 0), (0, 1), (1, 0), (1, 1)]):
        rect(p, x0 + j * s + 3, y0 + i * s + 3, x0 + (j + 1) * s - 3, y0 + (i + 1) * s - 3, tiles[k], 0.55, seed=k, amp=1.5)
    # the tilted square through the edge midpoints: each tile's diagonal is a side
    D = [(cx, y0), (x0 + 2 * s, cy), (cx, y0 + 2 * s), (x0, cy)]
    m = p.poly_mask(bend(D, 1.5, seed=9))
    p.wash(m, GOLD, 0.6, wobble=2, edge=0.8, pool=0.6, mix='#f08a24')
    # rope with knots along one tile diagonal
    a, b = (x0, cy), (cx, y0)
    p.ink(bend([a, b], 1.2, closed=False, seed=11), 4.0, '#8a5a3a', 0.95, 0.4)
    for t in np.linspace(0, 1, 6):
        blob(p, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 7, '#5a3a1a', 0.95, seed=int(t * 50) + 20, lift=False, w=1)
    outline(p, D, 2.2, seed=12)
    outline(p, [(x0, y0), (x0 + 2 * s, y0), (x0 + 2 * s, y0 + 2 * s), (x0, y0 + 2 * s)], 2.0, seed=13)
    p.ink(bend([(cx, y0), (cx, y0 + 2 * s)], 1, closed=False, seed=14), 1.2, INK, 0.5, 0.3)
    p.ink(bend([(x0, cy), (x0 + 2 * s, cy)], 1, closed=False, seed=15), 1.2, INK, 0.5, 0.3)
    # labels: each tile has side 1 (area 1); the gold square has area 2
    for xx in (x0 + s / 2, x0 + 1.5 * s):
        sign(p, xx - 32, y0 + 2 * s + 6, xx + 32, y0 + 2 * s + 50, '1', 32, seed=int(xx))
    sign(p, x0 - 80, y0 + s / 2 - 22, x0 - 16, y0 + s / 2 + 22, '1', 32, seed=18)
    banner(p, cx - 60, cy + s / 2 - 40, cx + 60, cy + s / 2 + 40, seed=19, amount=0.6)
    txt(p, cx, cy + s / 2, '2', 64, BROWN)
    save(p, 'c0_diagonal')


@spot
def c0_crates():
    """Crate Market: 36 lanterns packed three ways: 9 crates of 4, 6 crates of 6, 4 crates of 9."""
    p = Painting(W, H, seed=131)
    sky(p, ['#f7c08a', '#f08a6a', '#b9a3e0'], seed=131, strength=0.45)
    ground(p, 500, '#8a5a3a', mix='#c8944a', seed=132)
    rnd = random.Random(131)

    def crate_of(x, y, w, h, n, seed):
        cols = 3 if n == 9 else (3 if n == 6 else 2)
        rows = math.ceil(n / cols)
        crate(p, x, y, x + w, y + h, seed=seed)
        for k in range(n):
            r_, c_ = divmod(k, cols)
            cx = x + w * (c_ + 0.5) / cols
            cy = y + h * (r_ + 0.5) / rows
            blob(p, cx, cy, min(w / cols, h / rows) * 0.32, GOLD, 0.9, seed=seed * 20 + k, w=0.9, deep='#f08a24')

    # stack 1: 9 crates of 4 (3 x 3), stack 2: 6 crates of 6 (3 x 2), stack 3: 4 crates of 9 (2 x 2)
    stacks = [(70, 3, 3, 4, 96, 82), (450, 3, 2, 6, 100, 88), (820, 2, 2, 9, 130, 120)]
    for si, (x0, ncol, nrow, n, w, h) in enumerate(stacks):
        base = 500
        for r_ in range(nrow):
            for c_ in range(ncol):
                crate_of(x0 + c_ * (w + 6), base - (r_ + 1) * (h + 6), w, h, n, seed=si * 50 + r_ * 5 + c_)
        tw = ncol * (w + 6)
        plank(p, x0 + tw / 2 - 90, 520, x0 + tw / 2 + 90, 575, '%d × %d' % (ncol * nrow, n), 34, seed=90 + si)
    sign(p, 1040, 60, 1170, 130, '36', 50, seed=99)
    save(p, 'c0_crates')


@spot
def c0_trios():
    """Doña Trina's trios: 12, 13 and 14 O atoms packed in threes leave 0, 1 and 2 loose atoms."""
    p = Painting(W, H, seed=141)
    p.wash(p.rect_mask(0, 0, W, H), '#2a3a6a', 0.5, wobble=20, edge=0.1, rough=0.8, var=0.7)
    sky(p, ['#2a3a6a', '#4a3a8a', '#2a6a8a'], seed=141, strength=0.6, lights=0)
    for si, n in enumerate((12, 13, 14)):
        y = 175 + si * 165
        brush(p, [(160, y + 4), (1120, y + 6)], 16, 16, '#8a5a3a', 0.9, seed=si)
        plank(p, 30, y - 70, 140, y - 10, n, 40, seed=10 + si)
        for f in range(n // 3):
            cx = 230 + f * 150
            flask(p, cx, y - 4, 46, glass=True, glow='#7fd8ff', seed=si * 10 + f, neck=26)
            for k in range(3):
                a = 2 * math.pi * k / 3 + 0.5
                chip(p, cx + 20 * math.cos(a), y - 50 + 18 * math.sin(a), 'O', r=13, seed=si * 30 + f * 3 + k)
        for k in range(n % 3):
            chip(p, 860 + k * 70, y - 36, 'O', r=28, seed=200 + si * 3 + k, weight=5)
    save(p, 'c0_trios')
