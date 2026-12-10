"""Checks every number used in the story slots (story/content.py). Run: python3 story/check.py"""
from math import gcd, lcm
from functools import reduce
book = lambda w: w >= 9 and w % 4 == 1
# Ch 0 parejitos
assert (37 + 51) % 2 == 0
# Ch 1 gotitas
assert sum([9, 13, 17, 9, 13]) == 61 and book(61) and 45 % 4 == 1
assert all((k % 4 == 1) == book(9 * k) for k in range(1, 50))
# Ch 2 amonitas
for n in range(1, 40):
    w = sum(6 * k + 7 for k in range(1, n + 1)); assert w == 3 * n * n + 10 * n
    assert book(w) == (n % 2 == 1)
# Ch 3 beetles
assert min(abs(3 + 7 * t) + abs(-2 - 5 * t) for t in range(-20, 20)) == 5
# Ch 4 crabs and the ferryman
unpay = [t for t in range(60) if not any(t - 5 * x >= 0 and (t - 5 * x) % 7 == 0 for x in range(t // 5 + 1))]
assert unpay == [1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18, 23] and len(unpay) == 12
ways = lambda t: [(x, (t - 5 * x) // 7) for x in range(t // 5 + 1) if (t - 5 * x) % 7 == 0]
assert len(ways(70)) == 3 and len(ways(30)) == 1 and 12 == 5 + 7
# Ch 5 goats and seals
def om(n):
    c, d = 0, 2
    while n > 1:
        while n % d == 0: n //= d; c += 1
        d += 1
    return c
assert [n for n in range(2, 100) if om(n) == 6] == [64, 96]
seals = {78: {2, 3, 13}, 195: {3, 5, 13}, 231: {3, 7, 11}, 429: {3, 11, 13}}
for s, ps in seals.items():
    assert s == reduce(lambda a, b: a * b, ps)
assert reduce(gcd, seals) == 3 and 231 % 13
assert 441 == 9 * 49 == 21 * 21
# Ch 6 crabs and gates
assert sorted({8 * k % 12 for k in range(12)}) == [0, 4, 8]
assert [s for s in range(12) if gcd(s, 12) == 1] == [1, 5, 7, 11]
assert [(m, n) for m in range(2, 13) for n in range(m + 1, 13) if lcm(m, n) == 60] == [(5, 12), (10, 12)]
assert [x for x in range(12) if 7 * x % 12 == 3] == [9] and not [x for x in range(12) if 4 * x % 12 == 3]
# Ch 7 deadline, cicadas
assert [d for d in range(18980) if (100 + d) % 260 == 121 and (350 + d) % 365 == 6] == [21]
assert not [d for d in range(18980) if (100 + d) % 260 == 121 and (350 + d) % 365 == 7]
assert lcm(260, 365) == 18980 and lcm(13, 17) == 221 and 1803 + 221 == 2024 and lcm(12, 4) == 12 and lcm(13, 4) == 52
# Ch 8 moths and the liar
assert [pow(3, k, 13) for k in range(4)] == [1, 3, 9, 1]
assert [a for a in range(1, 13) if len({pow(a, k, 13) for k in range(12)}) == 12] == [2, 6, 7, 11]
assert 341 == 11 * 31 and pow(2, 10, 341) == 1 and pow(2, 340, 341) == 1 and pow(3, 340, 341) == 56 and pow(3, 10, 31) == 25
# arc (STORY.md): Ch 9 shared prime, Ch 10 door
assert gcd(61 * 53, 61 * 71) == 61 and 2029 == 2 ** 2 + 45 ** 2 and all(2029 % d for d in range(2, 46))
print('all story numbers check out')
# Ch 9 tide jellies and the two tickets
assert [pow(m, 3, 33) for m in (2, 4, 5)] == [8, 31, 26] and all(pow(m, 21, 33) == m for m in range(33)) and 3 * 7 % 20 == 1
assert pow(1, 2, 33) == pow(32, 2, 33) == 1
assert gcd(3233, 4331) == 61 and 3233 == 61 * 53 and 4331 == 61 * 71 and 65537 % 3120 == 17 and 17 * 2753 == 15 * 3120 + 1
assert pow(65537, -1, 4200) == 2273 and pow(341, 65537, 3233) == 1083 and pow(341, 65537, 4331) == 3462
assert pow(1083, 2753, 3233) == 341 and pow(3462, 2273, 4331) == 341
print('chapter 9 numbers check out')
# Ch 10 ring snails and the door
from math import isqrt
corners = lambda n: sum(1 for x in range(-isqrt(n), isqrt(n) + 1) for y in range(-isqrt(n), isqrt(n) + 1) if x * x + y * y == n)
assert corners(5) == 8 and corners(25) == 12 and corners(21) == 0 and corners(2029) == 8
assert 10 ** 2 + 43 ** 2 == 1949 and 1037 ** 2 == 530 * 2029 - 1 and 1037 * 2 % 2029 == 45 and 45 ** 2 + 2 ** 2 == 2029
from math import factorial
assert factorial(1014) % 2029 == 1037
print('chapter 10 numbers check out')
