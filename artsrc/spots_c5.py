"""Chapter 5 spots: Prime Peaks."""
from spotkit import *

assert 2 * 3 * 5 * 7 * 11 * 13 + 1 == 30031 == 59 * 509
assert 437 == 19 * 23 and 20 < 437 ** 0.5 < 21
assert 441 == 9 * 49 == 21 * 21
assert 28 == 1 + 2 + 4 + 7 + 14


def peak(p, x, base, w, h, color, seed, flag=None, fcol=CORAL):
    pts = [(x - w / 2, base), (x - w * 0.12, base - h * 0.8), (x, base - h), (x + w * 0.14, base - h * 0.82), (x + w / 2, base)]
    hshape(p, pts, color, 0.75, amp=4, seed=seed, mix='#5a4a9a')
    hshape(p, [(x - w * 0.1, base - h * 0.84), (x, base - h), (x + w * 0.11, base - h * 0.86), (x + w * 0.03, base - h * 0.8)], PAPER, 0.4, amp=1.5, seed=seed + 1)
    if flag is not None:
        brush(p, [(x, base - h + 2), (x + 1, base - h - 60)], 4, 3, BROWN, 0.95, seed=seed + 2)
        fw = 30 + 14 * len(str(flag))
        hshape(p, [(x + 2, base - h - 60), (x + fw, base - h - 50), (x + 2, base - h - 30)], fcol, 0.9, amp=1, seed=seed + 3)
        txt(p, x + fw * 0.38, base - h - 46, flag, 18, PAPER)


@spot
def c5_euclid():
    """The peaks never run out: 2·3·5·7·11·13 + 1 = 30031 = 59 · 509, and two new peaks, 59 and 509, rise beyond the six."""
    p = Painting(W, H, seed=601)
    sky(p, ['#f7d0b0', '#d0c0e8', '#bfe1f0'], seed=601, strength=0.42)
    for k, (x, pr) in enumerate(zip([90, 210, 320, 430, 540, 650], [2, 3, 5, 7, 11, 13])):
        peak(p, x, 470, 180, 200 + (k % 3) * 25, '#7a6ab8', seed=10 * k, flag=pr)
    for k, (x, pr) in enumerate(zip([860, 1060], [59, 509])):
        peak(p, x, 470, 260, 330 - k * 20, '#4a5ab0', seed=100 + 10 * k, flag=pr, fcol=GOLD)
    p.lift(gaussian_filter(p.rect_mask(730, 380, 1200, 470), 25), 0.35)
    ground(p, 460, '#8ab868', mix='#5fa85a', seed=602)
    plank(p, 140, 500, 1060, 570, '2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509', 32, seed=5)
    save(p, 'c5_euclid')


@spot
def c5_sqrt():
    """Testing 437: try the primes up to √437 ≈ 20.9 (a rope at 21); stone 19 splits it, 437 = 19 · 23."""
    p = Painting(W, H, seed=611)
    sky(p, ['#bfe1f0', '#f7d58a', '#a8d0ec'], seed=611, strength=0.4)
    hill = [(-30, 560), (300, 470), (700, 330), (1000, 200), (1230, 170)]
    wet_band(p, hill, H + 30, '#8a7ab8', 0.6, mix='#6a5aa8', seed=612, amp=6)

    def hy(x):
        for (x0, y0), (x1, y1) in zip(hill, hill[1:]):
            if x0 <= x <= x1:
                return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    primes = [2, 3, 5, 7, 11, 13, 17, 19]
    for k, q in enumerate(primes):
        x = 90 + k * 120
        y = hy(x) - 12
        hit = q == 19
        if hit:
            p.lift(gaussian_filter(p.ellipse_mask(x, y - 20, 70, 60), 18), 0.6)
        stone(p, x, y - 20, 34, GOLD if hit else '#c8c8d0', q, seed=k, size=26)
    # the rope at 21: no need to climb past it
    brush(p, [(1035, 40), (1040, hy(1040) + 10)], 6, 5, BROWN, 0.9, seed=30)
    p.ink(bend([(1052, 110), (1180, 118)], 1, closed=False, seed=31), 3, '#c0392b', 0.9, 0.3)
    txt(p, 1120, 90, '√437', 30)
    plank(p, 120, 60, 520, 130, '437 = 19 · 23', 42, seed=40)
    save(p, 'c5_sqrt')


@spot
def c5_trees():
    """One way only: 360 split two ways (8 · 45 and 10 · 36) ends in the same six gold stones 2, 2, 2, 3, 3, 5."""
    p = Painting(W, H, seed=621)
    sky(p, ['#d0c0e8', '#bfe1f0', '#f7e0b0'], seed=621, strength=0.4)
    ground(p, 520, '#8ab868', mix='#5fa85a', seed=622)

    def tree(x, y, node, dx, seed):
        n, kids = node
        if kids:
            for j, kid in enumerate(kids):
                cx = x + (j * 2 - 1) * dx
                brush(p, [(x, y + 26), (cx, y + 95)], 5, 4, BROWN, 0.85, seed=seed + j)
                tree(cx, y + 115, kid, dx * 0.55, seed + 10 * (j + 1))
        prime = not kids
        stone(p, x, y, 30 if n < 100 else 40, GOLD if prime else '#b8b8c8', n, seed=seed, size=24 if n < 100 else 28)

    left = (360, [(8, [(2, []), (4, [(2, []), (2, [])])]), (45, [(5, []), (9, [(3, []), (3, [])])])])
    right = (360, [(10, [(2, []), (5, [])]), (36, [(6, [(2, []), (3, [])]), (6, [(2, []), (3, [])])])])
    tree(300, 70, left, 140, 1)
    tree(900, 70, right, 140, 500)
    save(p, 'c5_trees')


@spot
def c5_market():
    """Where the Market cheats: in the Hilbert Market (1, 5, 9, 13, …), 441 splits two ways into unbreakable stones: 9 · 49 and 21 · 21."""
    p = Painting(W, H, seed=631)
    sky(p, ['#f7c08a', '#f0a868', '#f7e0b0'], y1=420, seed=631, strength=0.42)
    ground(p, 430, '#c8944a', mix='#a8703a', seed=632)
    # an awning
    for k in range(8):
        x = 100 + k * 125
        hshape(p, [(x, 40), (x + 125, 40), (x + 125, 110), (x + 62, 130), (x, 110)], [CORAL, PAPER][k % 2], 0.8, amp=1.2, seed=k)
    for x in (110, 1090):
        brush(p, [(x, 110), (x + 2, 460)], 12, 10, BROWN, 0.9, seed=x)
    stone(p, 600, 230, 62, '#b8b8c8', 441, seed=1, size=40)
    for k, (a, b) in enumerate([(9, 49), (21, 21)]):
        cx = 330 + k * 540
        brush(p, [(600 + (k * 2 - 1) * 60, 270), (cx, 360)], 5, 4, BROWN, 0.6, seed=k)
        bowl = [(cx - 150, 390), (cx + 150, 390), (cx + 110, 470), (cx - 110, 470)]
        hshape(p, bowl, '#a8703a', 0.85, amp=2, seed=10 + k, mix='#8a5a3a')
        outline(p, bowl, 1.5, seed=11 + k)
        stone(p, cx - 60, 372, 42, GOLD, a, seed=20 + k, size=30)
        stone(p, cx + 60, 372, 42, GOLD, b, seed=30 + k, size=30)
    save(p, 'c5_market')


@spot
def c5_perfect():
    """A perfect number: 28 balances its proper divisors 1 + 2 + 4 + 7 + 14."""
    p = Painting(W, H, seed=641)
    sky(p, ['#bfe1f0', '#d0c0e8', '#f7d58a'], seed=641, strength=0.4)
    ground(p, 500, '#8a7ab8', mix='#6a5aa8', seed=642)
    brush(p, [(600, 500), (600, 190)], 22, 14, '#8a5a3a', 0.95, seed=1)
    brush(p, [(250, 190), (950, 190)], 14, 14, '#a8703a', 0.95, seed=2)
    blob(p, 600, 190, 16, GOLD, 0.95, seed=3)
    for cx in (320, 880):
        for dx in (-110, 110):
            p.ink(bend([(cx, 196), (cx + dx, 400)], 0.8, closed=False, seed=cx + dx), 1.6, INK, 0.6, 0.3)
        pan = [(cx - 150, 400), (cx + 150, 400), (cx + 115, 428), (cx - 115, 428)]
        hshape(p, pan, '#c8a040', 0.9, amp=1.2, seed=cx)
        outline(p, pan, 1.6, seed=cx + 1)
    stone(p, 320, 352, 62, GOLD, 28, seed=10, size=40)
    xs = [(1, 760, 16), (2, 800, 20), (4, 848, 26), (7, 912, 32), (14, 985, 42)]
    for v, x, r in xs:
        stone(p, x, 400 - r * 0.7, r, '#c8c8d0', v, seed=20 + v, size=int(r * 0.8) + 4)
    plank(p, 640, 460, 1120, 520, '1 + 2 + 4 + 7 + 14', 32, seed=30)
    save(p, 'c5_perfect')
