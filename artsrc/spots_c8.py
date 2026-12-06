"""Chapter 8 spots: Fermat's Lighthouse."""
from spotkit import *

assert [pow(3, 2 ** k, 17) for k in range(5)] == [3, 9, 13, 16, 1]
assert pow(2, 340, 341) == 1 and pow(3, 340, 341) == 56 and 341 == 11 * 31


def dove(p, x, y, s=1.0, seed=0, col='#e8e8f0'):
    body = ring_pts(x, y, 20 * s, 20, 0.4, seed)
    blob(p, x, y, 20 * s, col, 0.6, seed=seed, sq=0.4, w=1.2)
    blob(p, x + 20 * s, y - 12 * s, 10 * s, col, 0.6, seed=seed + 1, w=1.2)
    hshape(p, [(x + 29 * s, y - 13 * s), (x + 38 * s, y - 10 * s), (x + 29 * s, y - 8 * s)], GOLD, 0.95, amp=0.4, seed=seed + 2)
    blob(p, x + 22 * s, y - 14 * s, 2.2 * s, INK, 1, seed=seed + 3, lift=False, line=False)
    hshape(p, [(x - 18 * s, y - 2 * s), (x - 34 * s, y - 10 * s), (x - 34 * s, y + 6 * s)], col, 0.6, amp=0.6, seed=seed + 4)


@spot
def c8_pigeons():
    """Pigeonhole: 8 doves, a dovecote with 7 holes (0 to 6); some hole must hold two (hole 3 does)."""
    p = Painting(W, H, seed=901)
    sky(p, ['#bfe1f0', '#a8d0ec', '#f7e0b0'], seed=901, strength=0.4)
    rect(p, 120, 140, 1080, 470, '#d9b27a', 0.75, seed=1, mix='#c8944a')
    hshape(p, [(90, 150), (600, 40), (1110, 150)], '#c0392b', 0.85, amp=2, seed=2)
    brush(p, [(600, 470), (600, 590)], 24, 22, BROWN, 0.9, seed=3)
    xs = [190 + k * 136 for k in range(7)]
    birds = [1, 1, 1, 2, 1, 1, 1]
    for k, x in enumerate(xs):
        hole = ring_pts(x, 300, 52, 30, 0.05, k)
        m = p.poly_mask(bend(hole, 1.5, seed=k))
        p.wash(m, '#3a2418', 0.85, wobble=1, edge=0.8)
        outline(p, hole, 1.4, seed=k)
        brush(p, [(x - 60, 360), (x + 60, 362)], 7, 7, BROWN, 0.9, seed=k + 20)
        if birds[k] == 1:
            dove(p, x - 8, 312, 1.3, seed=10 * k)
        else:
            dove(p, x - 20, 322, 1.0, seed=10 * k)
            dove(p, x + 10, 286, 1.0, seed=10 * k + 5, col='#f2e2f0')
        txt(p, x, 410, k, 30, BROWN)
    save(p, 'c8_pigeons')


@spot
def c8_necklaces():
    """Necklace proof with p = 3 beads, 2 colors: 2³ = 8 strings; 2 are one color, the other 6 fall into 2 necklaces of 3 turns each."""
    p = Painting(W, H, seed=911)
    sky(p, ['#d0c0e8', '#bfe1f0', '#f7d0e0'], seed=911, strength=0.4)
    A, B = CORAL, '#3a6fd0'

    def neck(cx, cy, cols, seed, r=44):
        p.ink(ring_pts(cx, cy, r, 30, 0.0, seed), 2, '#8a8a98', 0.7, 0.3, closed=True)
        for j, c in enumerate(cols):
            a = -math.pi / 2 + 2 * math.pi * j / 3
            blob(p, cx + r * math.cos(a), cy + r * math.sin(a), 18, c, 0.95, seed=seed + j, w=1.1)

    # left: the two single-color strings
    neck(120, 200, [A, A, A], 1)
    neck(120, 420, [B, B, B], 2)
    p.ink(bend([(220, 60), (220, 560)], 2, closed=False), 1.6, INK, 0.4, 0.4)
    # right: the six two-color strings, grouped into two necklaces of three turns
    groups = [[[A, A, B], [B, A, A], [A, B, A]], [[B, B, A], [A, B, B], [B, A, B]]]
    for gi, g in enumerate(groups):
        y = 200 + gi * 220
        banner(p, 270, y - 95, 960, y + 95, seed=20 + gi, amount=0.5, tint='#f4c430')
        for j, cols in enumerate(g):
            neck(380 + j * 240, y, cols, 100 * gi + 10 * j)
            if j < 2:
                txt(p, 500 + j * 240, y, '→', 40, '#6a6a7a')
    plank(p, 990, 230, 1170, 370, '', 30, seed=40)
    power(p, 1080, 275, 2, 3, ' − 2', 34)
    txt(p, 1080, 330, '= 2 · 3', 34)
    save(p, 'c8_necklaces')


@spot
def c8_stairs():
    """Square and multiply on the 17-clock: 3, 3² = 9, 3⁴ ≡ 13, 3⁸ ≡ 16, 3¹⁶ ≡ 1, each step squares the last."""
    p = Painting(W, H, seed=921)
    p.wash(p.rect_mask(0, 0, W, H), '#2a3a6a', 0.5, wobble=20, edge=0.1, rough=0.8, var=0.7)
    sky(p, ['#2a3a6a', '#4a3a7a', '#1a4a6a'], seed=921, strength=0.5, lights=0)
    # the lamp at the top, painted before the steps so its glow never fades the 3^16 label
    lantern(p, 1020, 60, True, GOLD, 26, seed=50, string=False)
    vals = [3, 9, 13, 16, 1]
    for k, v in enumerate(vals):
        x0 = 90 + k * 210
        y0 = 440 - k * 82
        rect(p, x0, y0, x0 + 200, H + 20, '#c8c8d0' if k < 4 else GOLD, 0.7, seed=k, mix='#9a9aa8' if k < 4 else '#f08a24')
        power(p, x0 + 100, y0 + 42, 3, 2 ** k, '', 34, BROWN if k == 4 else INK)
        banner(p, x0 + 40, y0 + 70, x0 + 160, y0 + 130, seed=10 + k, amount=0.6)
        txt(p, x0 + 100, y0 + 101, v, 40, BROWN)
    sign(p, 110, 40, 470, 110, 'mod 17', 40, seed=60)
    save(p, 'c8_stairs')


@spot
def c8_liar():
    """The Liar's Lighthouse: ship 341 = 11 · 31 passes base 2 (2³⁴⁰ ≡ 1) but base 3 catches it (3³⁴⁰ ≡ 56)."""
    p = Painting(W, H, seed=931)
    p.wash(p.rect_mask(0, 0, W, H), '#2a3a6a', 0.45, wobble=20, edge=0.1, rough=0.8, var=0.7)
    sky(p, ['#2a3a6a', '#5a4a8a', '#2a5a7a'], y1=400, seed=931, strength=0.5, lights=0)
    sea(p, 420, seed=932, color='#2a5a7a', mix='#1a3a5a')
    boat(p, 330, 470, 330, hull='#8a5a3a', seed=1, sail_text='341', tsize=38)
    # signal flags from the lighthouse (right): base 2 answers 1 (green), base 3 answers 56 (red)
    for k, (base, val, col) in enumerate([(2, 1, '#5fa85a'), (3, 56, '#c0392b')]):
        y = 120 + k * 150
        banner(p, 680, y - 50, 1120, y + 50, seed=10 + k, amount=0.85)
        power(p, 860, y, base, 340, ' ≡ %d' % val, 42)
        blob(p, 1060, y, 26, col, 0.95, seed=20 + k)
    plank(p, 700, 450, 1100, 520, '341 = 11 · 31', 40, seed=30)
    save(p, 'c8_liar')


@spot
def c8_letter():
    """Toulouse, 1640: a letter on a desk by candlelight, a quill and an inkpot."""
    p = Painting(W, H, seed=941)
    sky(p, ['#4a3a6a', '#6a4a7a', '#3a3a6a'], seed=941, strength=0.6, lights=0)
    p.lift(gaussian_filter(p.ellipse_mask(1085, 200, 230, 200), 60), 0.75)
    p.light(gaussian_filter(p.ellipse_mask(1085, 200, 200, 170), 60), '#ffd88a', 0.6)
    rect(p, -20, 400, W + 20, H + 20, '#8a5a3a', 0.8, seed=1, line=False, lift=False, mix='#6a3a2a')
    # letter, slightly turned
    pts = [(180, 300), (700, 270), (730, 560), (210, 590)]
    m = p.poly_mask(bend(pts, 2, seed=2))
    p.lift(m, 0.95)
    p.wash(m, '#f6ecd2', 0.4, wobble=2, edge=0.7, pool=0.4)
    outline(p, pts, 1.6, seed=2)
    rnd = random.Random(941)
    for k in range(9):
        y = 330 + k * 26
        x1 = 640 - rnd.uniform(0, 120)
        p.ink(bend([(230, y + 4 - k * 0.9), (x1, y - 10 - k * 0.2)], 1.6, closed=False, seed=k), 1.3, '#3a2a4a', 0.5, 0.6)
    txt(p, 600, 525, '1640', 34, '#3a2a4a', MK, angle=4)
    # inkpot and quill
    pot = [(810, 500), (910, 500), (920, 440), (885, 420), (835, 420), (800, 440)]
    hshape(p, pot, '#2a3a6a', 0.9, amp=1.5, seed=3)
    outline(p, pot, 1.5, seed=3)
    hshape(p, [(862, 425), (900, 300), (950, 170), (985, 110), (960, 190), (930, 300), (872, 425)], PAPER, 0.5, amp=1.5, seed=5)
    p.lift(p.poly_mask([(880, 400), (955, 175), (985, 110), (960, 190), (895, 400)]), 0.8)
    brush(p, [(866, 430), (930, 260), (985, 110)], 3, 1, BROWN, 0.85, seed=4)
    # candle
    rect(p, 1055, 250, 1115, 450, '#f2e2b8', 0.6, seed=6)
    hshape(p, [(1085, 250), (1068, 200), (1085, 140), (1102, 200)], GOLD, 0.95, amp=1, seed=7)
    hshape(p, [(1085, 245), (1077, 215), (1085, 185), (1093, 215)], '#f08a24', 0.9, amp=0.8, seed=8)
    save(p, 'c8_letter')
