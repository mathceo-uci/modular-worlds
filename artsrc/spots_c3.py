"""Chapter 3 spots: Euclid's Forge."""
from spotkit import *


def weight(p, x, base, kind, w=70, seed=0):
    """A forge weight: a little trapezoid block, red O (5) or blue N (7)."""
    h = w * 0.75
    pts = [(x - w * 0.36, base - h), (x + w * 0.36, base - h), (x + w / 2, base), (x - w / 2, base)]
    m = p.poly_mask(bend(pts, 1.4, seed=seed))
    p.lift(m, 0.92)
    p.wash(m, CHIP[kind], 0.9, wobble=1, edge=0.85, pool=0.7)
    outline(p, pts, 1.4, seed=seed)
    blob(p, x, base - h - 8, 9, '#6a6a7a', 0.8, seed=seed + 3, w=1)
    txt(p, x, base - h * 0.45, WEIGHT[kind], int(w * 0.42), PAPER)


@spot
def c3_balance():
    """The smiths' balance: two O weights (10) on the left balance one N weight (7) and a bead of 3 on the right."""
    p = Painting(W, H, seed=401)
    p.wash(p.rect_mask(0, 0, W, H), '#3a2a5a', 0.5, wobble=20, edge=0.1, rough=0.8, var=0.7)
    sky(p, ['#4a3a7a', '#6a4a9a', '#2a3a6a'], seed=401, strength=0.5, lights=0)
    rnd = random.Random(401)
    for k in range(16):
        star(p, rnd.uniform(30, W - 30), rnd.uniform(25, 200), rnd.uniform(3, 7), '#fff2b0', seed=k)
    ground(p, 500, '#2a2a3a', mix='#4a3a4a', seed=402)
    # stand and level beam
    brush(p, [(600, 500), (600, 190)], 22, 14, '#8a5a3a', 0.95, seed=1)
    brush(p, [(280, 190), (920, 190)], 14, 14, '#a8703a', 0.95, seed=2)
    blob(p, 600, 190, 16, GOLD, 0.95, seed=3)
    for cx in (330, 870):
        for dx in (-90, 90):
            p.ink(bend([(cx, 196), (cx + dx, 390)], 0.8, closed=False, seed=cx + dx), 1.6, '#e8d8b0', 0.85, 0.3)
        pan = [(cx - 120, 390), (cx + 120, 390), (cx + 90, 418), (cx - 90, 418)]
        hshape(p, pan, '#c8a040', 0.9, amp=1.2, seed=cx)
        outline(p, pan, 1.6, seed=cx + 1)
    weight(p, 280, 390, 'O', seed=10)
    weight(p, 380, 390, 'O', seed=20)
    weight(p, 830, 390, 'N', seed=30)
    # the bead of 3
    p.lift(gaussian_filter(p.ellipse_mask(925, 365, 45, 45), 12), 0.6)
    blob(p, 925, 362, 26, GOLD, 0.95, seed=40, deep='#f08a24')
    txt(p, 925, 363, 3, 28, BROWN)
    plank(p, 210, 460, 450, 520, '5 + 5', 38, seed=50)
    plank(p, 750, 460, 990, 520, '7 + 3', 38, seed=51)
    save(p, 'c3_balance')


@spot
def c3_rods():
    """Greatest common measure: a rod of 6 measures both 18 (three times) and 12 (twice)."""
    p = Painting(W, H, seed=411)
    sky(p, ['#bfe1f0', '#a8c8e0', '#d0c0e8'], seed=411, strength=0.4)
    u = 50
    x0 = 140
    rows = [(18, 120, '#a8703a'), (12, 290, '#8a5a3a'), (6, 460, GOLD)]
    for n, y, col in rows:
        for seg in range(n // 6):
            xa = x0 + seg * 6 * u
            rect(p, xa + 3, y, xa + 6 * u - 3, y + 54, GOLD if seg % 2 == 0 else '#f0a030', 0.85, seed=n * 10 + seg)
            txt(p, xa + 3 * u, y + 34, 6, 24, BROWN)
            for t in range(1, 6):
                p.ink([(xa + t * u, y + 4), (xa + t * u, y + 18)], 1.4, INK, 0.6, 0.3)
        plank(p, x0 - 120, y + 2, x0 - 20, y + 52, n, 36, seed=n)
    save(p, 'c3_rods')


@spot
def c3_quilt():
    """Euclid's algorithm as a floor of squares: 21 x 8 = two 8s, a 5, a 3, a 2 and two 1s; the smallest square is gcd 1."""
    p = Painting(W, H, seed=421)
    p.wash(p.rect_mask(0, 0, W, H), '#2a2030', 0.45, wobble=20, edge=0.1, rough=0.8, var=0.7)
    u = 46
    X0, Y0 = (W - 21 * u) / 2, 110
    squares = [(0, 0, 8, '#e0412a'), (8, 0, 8, '#e0412a'), (16, 0, 5, '#f08a24'), (16, 5, 3, GOLD),
               (19, 5, 2, TEAL), (19, 7, 1, '#4f8fd0'), (20, 7, 1, '#4f8fd0')]
    for k, (x, y, s, col) in enumerate(squares):
        rect(p, X0 + x * u + 3, Y0 + y * u + 3, X0 + (x + s) * u - 3, Y0 + (y + s) * u - 3, col, 0.85, seed=k, mix='#c8301a' if s == 8 else None)
        txt(p, X0 + (x + s / 2) * u, Y0 + (y + s / 2) * u, s, max(18, int(s * u * 0.32)), PAPER if s >= 3 else INK)
    outline(p, [(X0, Y0), (X0 + 21 * u, Y0), (X0 + 21 * u, Y0 + 8 * u), (X0, Y0 + 8 * u)], 2.2, seed=9)
    plank(p, 420, 500, 780, 565, 'gcd(21, 8) = 1', 38, seed=10)
    # sparks from the forge
    rnd = random.Random(421)
    for k in range(30):
        x, y = rnd.uniform(40, W - 40), rnd.uniform(30, 95)
        blob(p, x, y, rnd.uniform(2, 4), rnd.choice([GOLD, '#f08a24']), 0.9, seed=k, line=False)
    save(p, 'c3_quilt')


@spot
def c3_scrolls():
    """One algorithm, many forges: a Greek scroll, Chinese bamboo slips with counting rods, a palm-leaf manuscript, by lamplight."""
    p = Painting(W, H, seed=431)
    glow = gaussian_filter(p.ellipse_mask(600, 260, 430, 260), 90)
    glow = glow / glow.max()
    p.wash(np.clip(1 - glow * 0.9, 0, 1), '#5a2a3a', 0.7, wobble=20, edge=0.05, rough=0.8, var=0.7)
    p.wash(glow, '#f4c430', 0.35, wobble=20, edge=0.05, rough=0.8, var=0.5)
    rect(p, -20, 420, W + 20, H + 20, '#6a4a2a', 0.85, seed=1, line=False, lift=False)
    # oil lamp
    hshape(p, [(520, 415), (680, 415), (710, 375), (600, 352), (490, 375)], '#c8743a', 0.9, amp=1.5, seed=2)
    outline(p, [(520, 415), (680, 415), (710, 375), (600, 352), (490, 375)], 1.5, seed=2)
    hshape(p, [(600, 350), (578, 290), (600, 230), (622, 290)], '#f4c430', 0.95, amp=1, seed=3)
    hshape(p, [(600, 340), (590, 300), (600, 270), (610, 300)], '#f08a24', 0.8, amp=1, seed=4)
    # Greek scroll (left): an unrolled sheet between two rods
    rect(p, 90, 300, 430, 400, '#f2e2b8', 0.5, seed=4)
    for x in (90, 430):
        brush(p, [(x, 290), (x, 410)], 20, 20, '#8a5a3a', 0.9, seed=x)
    for k in range(5):
        p.ink(bend([(120, 318 + k * 16), (400, 318 + k * 16)], 1.5, closed=False, seed=k), 1.0, BROWN, 0.35, 0.4)
    # bamboo slips (middle right), tied with cord, with counting rods beside
    for k in range(9):
        x = 700 + k * 28
        rect(p, x, 250, x + 22, 410, '#d9c070', 0.75, seed=20 + k, w=1.2)
    for y in (280, 380):
        p.ink(bend([(694, y), (958, y)], 1, closed=False, seed=y), 2, BROWN, 0.8, 0.3)
    for k in range(7):
        brush(p, [(990 + k * 14, 360), (990 + k * 14 + 3, 410)], 5, 5, '#c0392b' if k % 2 else INK, 0.9, seed=30 + k)
    # palm leaf manuscript (front), long and narrow, held by a string
    rect(p, 250, 450, 950, 500, '#d9b27a', 0.7, seed=40, mix='#a8803a')
    for k in range(3):
        p.ink(bend([(290, 462 + k * 12), (910, 462 + k * 12)], 1.5, closed=False, seed=k + 50), 1.0, BROWN, 0.4, 0.4)
    blob(p, 600, 475, 7, BROWN, 0.9, seed=60)
    save(p, 'c3_scrolls')
