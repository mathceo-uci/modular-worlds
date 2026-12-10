/* The Creature Court (games.html#court): the cases. EN/ES.
   Each case: two creatures disagree about a common number theory misconception.
   Every misconception is a true theorem that left home: the creature's rule is true in its
   own habitat (primes, coprime pairs, signed moves...) and breaks outside it.
   verdict: 'A' | 'B' | 'both' (both right) | 'neither' (both wrong).
   test(v, T) returns { A: [status, html], B: [status, html], more?: html } for the bench,
   status 'ok' (the claim holds here), 'no' (counterexample), 'na' (the claim says nothing here).
   treaty: three repaired statements; exactly one has ok: true.
   Numbers checked by tools/check-court.mjs (node). */
(function () {
  const MW = (window.MW = window.MW || {});
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => (a && b ? Math.abs(a / gcd(a, b) * b) : 0);
  const mod = (a, m) => ((a % m) + m) % m;
  const isPrime = n => { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
  const factor = n => { const f = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { f.push(p); n /= p; } if (n > 1) f.push(n); return f; };
  const powmod = (a, e, m) => { let r = 1n, b = BigInt(mod(a, m)), E = BigInt(e), M = BigInt(m); if (M === 1n) return 0; while (E > 0n) { if (E & 1n) r = r * b % M; b = b * b % M; E >>= 1n; } return Number(r); };
  const phi = n => { let r = n; for (let p = 2; p * p <= n; p++) if (n % p === 0) { while (n % p === 0) n /= p; r -= r / p; } if (n > 1) r -= r / n; return r; };
  const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  /* Book numbers 4m + 1 and their factorizations into Book primes */
  const isBook = n => n > 1 && n % 4 === 1;
  const bookPrime = n => { if (!isBook(n)) return false; for (let d = 5; d * d <= n; d += 4) if (n % d === 0 && isBook(n / d)) return false; return true; };
  const bookFacts = (n, min = 5) => {
    if (n === 1) return [[]];
    const out = [];
    for (let d = min; d <= n; d += 4) if (n % d === 0 && bookPrime(d) && (n / d === 1 || isBook(n / d))) bookFacts(n / d, d).forEach(f => out.push([d, ...f]));
    return out;
  };
  /* non-negative piles: a·x + b·y = n with x, y ≥ 0 */
  const piles = (n, a, b) => { for (let x = 0; a * x <= n; x++) if ((n - a * x) % b === 0) return [x, (n - a * x) / b]; return null; };
  const H = { gcd, lcm, mod, isPrime, factor, powmod, phi, isBook, bookPrime, bookFacts, piles };

  const ok = (en, es) => ['ok', [en, es]], no = (en, es) => ['no', [en, es]], na = (en, es) => ['na', [en, es ?? en]];
  const dot = a => a.join(' · ');
  const img = n => `../art/creature${n}.jpg`;
  const C = {
    lumi: { en: 'Lumi the Parejito', es: 'Lumi, el Parejito', img: img(0) },
    nox: { en: 'Nox the Parejito', es: 'Nox, el Parejito', img: img(0) },
    plic: { en: 'Plic the Gotita', es: 'Plic, la Gotita', img: img(1) },
    ploc: { en: 'Ploc the Gotita', es: 'Ploc, la Gotita', img: img(1) },
    espira: { en: 'Espira the Amonita', es: 'Espira, la Amonita', img: img(2) },
    concha: { en: 'Concha the Amonita', es: 'Concha, la Amonita', img: img(2) },
    chispa: { en: 'Chispa the spark beetle', es: 'Chispa, el escarabajo chispa', img: img(3) },
    brasa: { en: 'Brasa the spark beetle', es: 'Brasa, el escarabajo chispa', img: img(3) },
    pinza: { en: 'Pinza the change crab', es: 'Pinza, el cangrejo sin cambio', img: img(4) },
    tenaza: { en: 'Tenaza the change crab', es: 'Tenaza, el cangrejo sin cambio', img: img(4) },
    roca: { en: 'Roca the stone goat', es: 'Roca, la cabra de piedra', img: img(5) },
    guijarro: { en: 'Guijarro the stone goat', es: 'Guijarro, la cabra de piedra', img: img(5) },
    tic: { en: 'Tic the clock crab', es: 'Tic, el cangrejo reloj', img: img(6) },
    tac: { en: 'Tac the clock crab', es: 'Tac, el cangrejo reloj', img: img(6) },
    trece: { en: 'Trece the cicada', es: 'Trece, la cigarra', img: img(7) },
    dieci: { en: 'Diecisiete the cicada', es: 'Diecisiete, la cigarra', img: img(7) },
    mecha: { en: 'Mecha the lamp moth', es: 'Mecha, la polilla del faro', img: img(8) },
    pavesa: { en: 'Pavesa the lamp moth', es: 'Pavesa, la polilla del faro', img: img(8) },
    perla: { en: 'Perla the tide jelly', es: 'Perla, la medusa de marea', img: img(9) },
    ola: { en: 'Ola the tide jelly', es: 'Ola, la medusa de marea', img: img(9) }
  };
  const lab = (ch, en, es) => ({ href: `lab.html#ch${ch}`, en: en || `Proof Lab, Chapter ${ch}`, es: es || `Laboratorio de Pruebas, capítulo ${ch}` });

  const CASES = [
    /* ---------------- Chapter 0 ---------------- */
    { id: 'odd', ch: 0, topic: ['Odd plus odd', 'Impar más impar'],
      A: { who: C.lumi, say: ['Odd + odd is odd. Two dark ones together stay dark.', 'Impar + impar es impar. Dos oscuros juntos siguen oscuros.'], because: ['3 + 5… well, it feels odd.', '3 + 5… bueno, se siente impar.'] },
      B: { who: C.nox, say: ['Odd × odd is odd.', 'Impar × impar es impar.'], because: ['3 × 5 = 15, 7 × 9 = 63. Always a dark one left over.', '3 × 5 = 15, 7 × 9 = 63. Siempre queda uno oscuro.'] },
      verdict: 'B',
      vars: [['a', 3], ['b', 5]], gen: () => ({ a: 2 * rnd(0, 20) + 1, b: 2 * rnd(0, 20) + 1 }),
      test: ({ a, b }) => {
        if (a % 2 === 0 || b % 2 === 0) return { A: na('Lumi only talks about two odd numbers.', 'Lumi solo habla de dos números impares.'), B: na('Nox only talks about two odd numbers.', 'Nox solo habla de dos números impares.') };
        const s = a + b, p = a * b;
        return { A: s % 2 ? ok(`${a} + ${b} = ${s} is odd.`, `${a} + ${b} = ${s} es impar.`) : no(`${a} + ${b} = ${s} is even.`, `${a} + ${b} = ${s} es par.`),
                 B: p % 2 ? ok(`${a} × ${b} = ${p} is odd.`, `${a} × ${b} = ${p} es impar.`) : no(`${a} × ${b} = ${p} is even.`, `${a} × ${b} = ${p} es par.`) };
      },
      why: ['Two odd numbers each have one firefly left over after pairing; together the two leftovers make a pair, so odd + odd is even: (2m + 1) + (2k + 1) = 2(m + k + 1). In a product, (2m + 1)(2k + 1) = 2(2mk + m + k) + 1, one left over. Lumi picked up a true fact about products and carried it to sums.',
            'Cada impar tiene una luciérnaga sobrante al emparejar; juntas, las dos sobrantes forman una pareja, así que impar + impar es par: (2m + 1) + (2k + 1) = 2(m + k + 1). En un producto, (2m + 1)(2k + 1) = 2(2mk + m + k) + 1, sobra una. Lumi tomó un hecho cierto de los productos y lo llevó a las sumas.'],
      treaty: [
        { ok: true, t: ['Odd + odd is even, and odd × odd is odd.', 'Impar + impar es par, e impar × impar es impar.'] },
        { t: ['Odd + odd is odd once the numbers are big enough.', 'Impar + impar es impar cuando los números son bastante grandes.'], fb: ['Try 101 + 103 on the bench.', 'Prueba 101 + 103 en el banco.'] },
        { t: ['Sums and products of odd numbers are both odd.', 'Las sumas y los productos de impares son ambos impares.'], fb: ['One stone breaks that: 1 + 1 = 2.', 'Una piedra lo rompe: 1 + 1 = 2.'] }
      ], proof: { href: 'ch0.html', en: 'Chapter 0', es: 'Capítulo 0' } },

    { id: 'square', ch: 0, topic: ['Even squares', 'Cuadrados pares'],
      A: { who: C.nox, say: ['If n² is even, then n is even.', 'Si n² es par, entonces n es par.'], because: ['An odd n gives an odd n², so an even square must come from an even n.', 'Un n impar da un n² impar, así que un cuadrado par viene de un n par.'] },
      B: { who: C.lumi, say: ['Same with 4: if 4 divides n², then 4 divides n.', 'Igual con 4: si 4 divide a n², entonces 4 divide a n.'], because: ['16 = 4², 64 = 8², 144 = 12². Every time!', '16 = 4², 64 = 8², 144 = 12². ¡Siempre!'] },
      verdict: 'A',
      vars: [['n', 8]], gen: () => ({ n: rnd(1, 30) }),
      test: ({ n }) => {
        const q = n * n;
        const A = q % 2 ? na(`${n}² = ${q} is odd, so Nox's rule says nothing.`, `${n}² = ${q} es impar, así que la regla de Nox no dice nada.`) : (n % 2 ? no(`${q} is even but ${n} is odd.`, `${q} es par pero ${n} es impar.`) : ok(`${q} is even and so is ${n}.`, `${q} es par y ${n} también.`));
        const B = q % 4 ? na(`4 does not divide ${q}.`, `4 no divide a ${q}.`) : (n % 4 ? no(`4 divides ${q} but not ${n}.`, `4 divide a ${q} pero no a ${n}.`) : ok(`4 divides ${q} and ${n}.`, `4 divide a ${q} y a ${n}.`));
        return { A, B };
      },
      why: ['Nox is right: if n were odd, n² would be odd. Lumi checked only multiples of 4. Try n = 2: 4 divides 4 but not 2. What 4 | n² really gives is 2 | n. The rule "p | n² ⇒ p | n" works for primes p (Chapter 5), and 4 is not prime.',
            'Nox tiene razón: si n fuera impar, n² sería impar. Lumi solo revisó múltiplos de 4. Prueba n = 2: 4 divide a 4 pero no a 2. Lo que 4 | n² da de verdad es 2 | n. La regla "p | n² ⇒ p | n" funciona para primos p (capítulo 5), y 4 no es primo.'],
      treaty: [
        { t: ['If 4 divides n² and n > 2, then 4 divides n.', 'Si 4 divide a n² y n > 2, entonces 4 divide a n.'], fb: ['Try n = 6 on the bench.', 'Prueba n = 6 en el banco.'] },
        { ok: true, t: ['If n² is even, n is even; if 4 divides n², we only learn that n is even.', 'Si n² es par, n es par; si 4 divide a n², solo sabemos que n es par.'] },
        { t: ['If n² is even, then 4 divides n.', 'Si n² es par, entonces 4 divide a n.'], fb: ['n = 2 again: 4 is even, but 4 does not divide 2.', 'Otra vez n = 2: 4 es par, pero 4 no divide a 2.'] }
      ], proof: { href: 'ch0.html', en: 'Chapter 0', es: 'Capítulo 0' } },

    /* ---------------- Chapter 1 ---------------- */
    { id: 'remainder', ch: 1, topic: ['Negative remainders', 'Residuos negativos'],
      A: { who: C.plic, say: ['−17 ÷ 5 leaves remainder −2.', '−17 ÷ 5 deja residuo −2.'], because: ['−17 = 5 · (−3) − 2. My calculator says −17 % 5 = −2.', '−17 = 5 · (−3) − 2. Mi calculadora dice −17 % 5 = −2.'] },
      B: { who: C.ploc, say: ['No, the remainder is 3.', 'No, el residuo es 3.'], because: ['−17 = 5 · (−4) + 3, and remainders can\'t be negative.', '−17 = 5 · (−4) + 3, y los residuos no pueden ser negativos.'] },
      verdict: 'B',
      vars: [['n', -17], ['d', 5]], gen: () => ({ n: rnd(-60, 60), d: rnd(2, 12) }),
      test: ({ n, d }) => {
        if (d < 1) return { A: na('Pick d ≥ 1.', 'Elige d ≥ 1.'), B: na('Pick d ≥ 1.', 'Elige d ≥ 1.') };
        const qa = Math.trunc(n / d), ra = n - qa * d, qb = Math.floor(n / d), rb = n - qb * d;
        const show = (q, r) => `${n} = ${d} · (${q}) + ${r}`;
        const okr = r => r >= 0 && r < d;
        return { A: okr(ra) ? ok(`${show(qa, ra)}, and 0 ≤ ${ra} < ${d}.`, `${show(qa, ra)}, y 0 ≤ ${ra} < ${d}.`) : no(`${show(qa, ra)}, but ${ra} is negative.`, `${show(qa, ra)}, pero ${ra} es negativo.`),
                 B: ok(`${show(qb, rb)}, and 0 ≤ ${rb} < ${d}.`, `${show(qb, rb)}, y 0 ≤ ${rb} < ${d}.`),
                 more: [`Same spot on the ${d}-clock? ${ra} − ${rb} = ${ra - rb}, a multiple of ${d}.`, `¿El mismo lugar en el reloj de ${d}? ${ra} − ${rb} = ${ra - rb}, un múltiplo de ${d}.`] };
      },
      why: ['The division algorithm (Chapter 1) promises exactly one remainder r with 0 ≤ r < d, and for −17 and 5 it is 3. Plic didn\'t make an arithmetic mistake: −2 and 3 differ by 5, so they are the same spot on the 5-clock. Plic just used a different rule. Careful: computer languages disagree too. Python gives −17 % 5 = 3, while JavaScript and C give −2.',
            'El algoritmo de la división (capítulo 1) promete exactamente un residuo r con 0 ≤ r < d, y para −17 y 5 es 3. Plic no se equivocó en la cuenta: −2 y 3 difieren en 5, así que son el mismo lugar en el reloj de 5. Plic solo usó otra regla. Ojo: los lenguajes de programación tampoco se ponen de acuerdo. Python da −17 % 5 = 3, mientras que JavaScript y C dan −2.'],
      treaty: [
        { ok: true, t: ['The remainder of −17 ÷ 5 is 3, because 0 ≤ 3 < 5; −2 names the same spot on the 5-clock but is not the remainder.', 'El residuo de −17 ÷ 5 es 3, porque 0 ≤ 3 < 5; −2 nombra el mismo lugar en el reloj de 5 pero no es el residuo.'] },
        { t: ['Negative numbers have negative remainders.', 'Los números negativos tienen residuos negativos.'], fb: ['Then −15 ÷ 5 would leave a negative remainder too. It leaves 0.', 'Entonces −15 ÷ 5 también dejaría un residuo negativo. Deja 0.'] },
        { t: ['Only positive numbers can be divided with remainder.', 'Solo los números positivos se pueden dividir con residuo.'], fb: ['Ploc just did it: −17 = 5 · (−4) + 3.', 'Ploc acaba de hacerlo: −17 = 5 · (−4) + 3.'] }
      ], proof: lab(1) },

    { id: 'book', ch: 1, topic: ['Adding Book numbers', 'Sumar números del Libro'],
      A: { who: C.plic, say: ['Add two Book numbers (4m + 1) and you get a Book number.', 'Suma dos números del Libro (4m + 1) y obtienes un número del Libro.'], because: ['When two gotitas merge, they stay gotitas.', 'Cuando dos gotitas se juntan, siguen siendo gotitas.'] },
      B: { who: C.ploc, say: ['Multiply two Book numbers and you get a Book number.', 'Multiplica dos números del Libro y obtienes un número del Libro.'], because: ['9 × 13 = 117 = 4 · 29 + 1.', '9 × 13 = 117 = 4 · 29 + 1.'] },
      verdict: 'B',
      vars: [['a', 9], ['b', 13]], gen: () => ({ a: 4 * rnd(1, 15) + 1, b: 4 * rnd(1, 15) + 1 }),
      test: ({ a, b }) => {
        if (mod(a, 4) !== 1 || mod(b, 4) !== 1) { const m = na('Both numbers must leave remainder 1 on division by 4.', 'Ambos números deben dejar residuo 1 al dividir entre 4.'); return { A: m, B: m }; }
        const s = a + b, p = a * b;
        return { A: mod(s, 4) === 1 ? ok(`${s} leaves remainder 1.`, `${s} deja residuo 1.`) : no(`${a} + ${b} = ${s} leaves remainder ${mod(s, 4)} on division by 4.`, `${a} + ${b} = ${s} deja residuo ${mod(s, 4)} al dividir entre 4.`),
                 B: ok(`${a} × ${b} = ${p} = 4 · ${(p - 1) / 4} + 1.`, `${a} × ${b} = ${p} = 4 · ${(p - 1) / 4} + 1.`) };
      },
      why: ['(4m + 1) + (4k + 1) = 4(m + k) + 2 always leaves remainder 2, so Plic is never right. (4m + 1)(4k + 1) = 4(4mk + m + k) + 1, so Ploc always is. That is why the Book of Water is about multiplying molecules, not adding them.',
            '(4m + 1) + (4k + 1) = 4(m + k) + 2 siempre deja residuo 2, así que Plic nunca acierta. (4m + 1)(4k + 1) = 4(4mk + m + k) + 1, así que Ploc siempre acierta. Por eso el Libro del Agua trata de multiplicar moléculas, no de sumarlas.'],
      treaty: [
        { t: ['Book numbers are closed under addition and multiplication.', 'Los números del Libro son cerrados bajo la suma y la multiplicación.'], fb: ['9 + 13 = 22 is not a Book number.', '9 + 13 = 22 no es un número del Libro.'] },
        { t: ['Sums of Book numbers are Book numbers when both are large.', 'Las sumas de números del Libro son del Libro cuando ambos son grandes.'], fb: ['The sum always leaves remainder 2, large or not.', 'La suma siempre deja residuo 2, grande o no.'] },
        { ok: true, t: ['A product of Book numbers is a Book number; a sum of two leaves remainder 2.', 'Un producto de números del Libro es del Libro; la suma de dos deja residuo 2.'] }
      ], proof: lab(1) },

    /* ---------------- Chapter 2 ---------------- */
    { id: 'lcm', ch: 2, topic: ['Two divisors, one product', 'Dos divisores, un producto'],
      A: { who: C.espira, say: ['4 | c and 6 | c, so 24 | c. In general: a | c and b | c give ab | c.', '4 | c y 6 | c, así que 24 | c. En general: a | c y b | c dan ab | c.'], because: ['3 | 15 and 5 | 15, and 15 | 15. Works every time.', '3 | 15 y 5 | 15, y 15 | 15. Funciona siempre.'] },
      B: { who: C.concha, say: ['a | c and b | c only give lcm(a, b) | c.', 'a | c y b | c solo dan mcm(a, b) | c.'], because: ['My chambers repeat every lcm.', 'Mis cámaras se repiten cada mcm.'] },
      verdict: 'B',
      vars: [['a', 4], ['b', 6], ['c', 12]], gen: () => { const a = rnd(2, 12), b = rnd(2, 12); return { a, b, c: lcm(a, b) * rnd(1, 3) }; },
      test: ({ a, b, c }) => {
        if (!a || !b || c % a || c % b) { const m = na(`Pick c with ${a} | c and ${b} | c.`, `Elige c con ${a} | c y ${b} | c.`); return { A: m, B: m }; }
        const L = lcm(a, b);
        return { A: c % (a * b) ? no(`${a} · ${b} = ${a * b} does not divide ${c}.`, `${a} · ${b} = ${a * b} no divide a ${c}.`) : ok(`${a * b} divides ${c}.`, `${a * b} divide a ${c}.`),
                 B: ok(`lcm(${a}, ${b}) = ${L} divides ${c}.`, `mcm(${a}, ${b}) = ${L} divide a ${c}.`), more: [`gcd(${a}, ${b}) = ${gcd(a, b)}.`, `mcd(${a}, ${b}) = ${gcd(a, b)}.`] };
      },
      why: ['Concha is right: every common multiple is a multiple of the lcm (Chapter 2). Espira\'s examples all had gcd(a, b) = 1, and then lcm(a, b) = ab, so Espira\'s rule is true in that habitat. 4 and 6 share a 2: 12 is a multiple of both, and 24 does not divide it.',
            'Concha tiene razón: todo múltiplo común es múltiplo del mcm (capítulo 2). Los ejemplos de Espira tenían todos mcd(a, b) = 1, y entonces mcm(a, b) = ab, así que la regla de Espira es cierta en ese hábitat. 4 y 6 comparten un 2: 12 es múltiplo de ambos y 24 no lo divide.'],
      treaty: [
        { ok: true, t: ['If a | c and b | c, then lcm(a, b) | c; so ab | c when gcd(a, b) = 1.', 'Si a | c y b | c, entonces mcm(a, b) | c; así que ab | c cuando mcd(a, b) = 1.'] },
        { t: ['If a | c and b | c, then ab | c whenever a ≠ b.', 'Si a | c y b | c, entonces ab | c siempre que a ≠ b.'], fb: ['4 ≠ 6, and 24 still does not divide 12.', '4 ≠ 6, y aun así 24 no divide a 12.'] },
        { t: ['If a | c and b | c, then a + b | c.', 'Si a | c y b | c, entonces a + b | c.'], fb: ['2 | 6 and 3 | 6, but 5 does not divide 6.', '2 | 6 y 3 | 6, pero 5 no divide a 6.'] }
      ], proof: lab(2) },

    { id: 'coprime', ch: 2, topic: ['Is coprime contagious?', '¿Ser coprimos se contagia?'],
      A: { who: C.concha, say: ['gcd(a, b) = 1 and gcd(b, c) = 1, so gcd(a, c) = 1.', 'mcd(a, b) = 1 y mcd(b, c) = 1, así que mcd(a, c) = 1.'], because: ['Like friends of friends: if a gets along with b and b with c…', 'Como amigos de amigos: si a se lleva bien con b y b con c…'] },
      B: { who: C.espira, say: ['gcd(a, b) = 1 and gcd(a, c) = 1, so gcd(a, bc) = 1.', 'mcd(a, b) = 1 y mcd(a, c) = 1, así que mcd(a, bc) = 1.'], because: ['a shares nothing with b and nothing with c, so nothing with their product.', 'a no comparte nada con b ni con c, así que nada con su producto.'] },
      verdict: 'B',
      vars: [['a', 6], ['b', 5], ['c', 9]], gen: () => ({ a: rnd(2, 30), b: pick([5, 7, 11, 13, 1]), c: rnd(2, 30) }),
      test: ({ a, b, c }) => {
        const A = gcd(a, b) !== 1 || gcd(b, c) !== 1 ? na(`Needs gcd(a, b) = gcd(b, c) = 1; here they are ${gcd(a, b)} and ${gcd(b, c)}.`, `Necesita mcd(a, b) = mcd(b, c) = 1; aquí son ${gcd(a, b)} y ${gcd(b, c)}.`)
          : gcd(a, c) === 1 ? ok(`gcd(${a}, ${c}) = 1.`, `mcd(${a}, ${c}) = 1.`) : no(`gcd(${a}, ${c}) = ${gcd(a, c)}.`, `mcd(${a}, ${c}) = ${gcd(a, c)}.`);
        const B = gcd(a, b) !== 1 || gcd(a, c) !== 1 ? na(`Needs gcd(a, b) = gcd(a, c) = 1; here they are ${gcd(a, b)} and ${gcd(a, c)}.`, `Necesita mcd(a, b) = mcd(a, c) = 1; aquí son ${gcd(a, b)} y ${gcd(a, c)}.`)
          : ok(`gcd(${a}, ${b * c}) = ${gcd(a, b * c)}.`, `mcd(${a}, ${b * c}) = ${gcd(a, b * c)}.`);
        return { A, B };
      },
      why: ['Being coprime is not passed along a chain: 6 and 5 are coprime, 5 and 9 are coprime, and 6 and 9 share a 3. The middle number says nothing about the ends. Espira\'s rule is true: a prime dividing a and bc would divide b or c (Euclid\'s lemma, Chapter 5), or use Bézout (Chapter 3).',
            'Ser coprimos no se pasa por una cadena: 6 y 5 son coprimos, 5 y 9 son coprimos, y 6 y 9 comparten un 3. El número del medio no dice nada de los extremos. La regla de Espira es cierta: un primo que divida a a y a bc dividiría a b o a c (lema de Euclides, capítulo 5), o usa Bézout (capítulo 3).'],
      treaty: [
        { t: ['Coprime passes along chains of odd numbers.', 'Ser coprimos se pasa por cadenas de números impares.'], fb: ['3, 5, 9 are odd, and gcd(3, 9) = 3.', '3, 5, 9 son impares, y mcd(3, 9) = 3.'] },
        { ok: true, t: ['Coprime to b and to c means coprime to bc; but coprime does not pass along a chain a, b, c.', 'Coprimo con b y con c implica coprimo con bc; pero ser coprimos no se pasa por una cadena a, b, c.'] },
        { t: ['If a and c are both coprime to b, then they are coprime to each other.', 'Si a y c son coprimos con b, entonces son coprimos entre sí.'], fb: ['That is Concha\'s rule again: 6, 5, 9.', 'Es otra vez la regla de Concha: 6, 5, 9.'] }
      ], proof: lab(2) },

    { id: 'three', ch: 2, topic: ['gcd · lcm for three', 'mcd · mcm para tres'],
      A: { who: C.espira, say: ['gcd(a, b) · lcm(a, b) = ab.', 'mcd(a, b) · mcm(a, b) = ab.'], because: ['gcd(4, 6) · lcm(4, 6) = 2 · 12 = 24 = 4 · 6.', 'mcd(4, 6) · mcm(4, 6) = 2 · 12 = 24 = 4 · 6.'] },
      B: { who: C.concha, say: ['And for three: gcd(a, b, c) · lcm(a, b, c) = abc.', 'Y para tres: mcd(a, b, c) · mcm(a, b, c) = abc.'], because: ['gcd(2, 3, 5) · lcm(2, 3, 5) = 1 · 30 = 30 = 2 · 3 · 5.', 'mcd(2, 3, 5) · mcm(2, 3, 5) = 1 · 30 = 30 = 2 · 3 · 5.'] },
      verdict: 'A',
      vars: [['a', 2], ['b', 3], ['c', 5]], gen: () => ({ a: rnd(2, 12), b: rnd(2, 12), c: rnd(2, 12) }),
      test: ({ a, b, c }) => {
        const g2 = gcd(a, b), l2 = lcm(a, b), g3 = gcd(g2, c), l3 = lcm(l2, c);
        return { A: ok(`${g2} · ${l2} = ${g2 * l2} = ${a} · ${b}.`, `${g2} · ${l2} = ${g2 * l2} = ${a} · ${b}.`),
                 B: g3 * l3 === a * b * c ? ok(`${g3} · ${l3} = ${g3 * l3} = ${a} · ${b} · ${c}.`, `${g3} · ${l3} = ${g3 * l3} = ${a} · ${b} · ${c}.`) : no(`${g3} · ${l3} = ${g3 * l3}, but ${a} · ${b} · ${c} = ${a * b * c}.`, `${g3} · ${l3} = ${g3 * l3}, pero ${a} · ${b} · ${c} = ${a * b * c}.`) };
      },
      why: ['For two numbers, each prime\'s smaller power goes to the gcd and the larger to the lcm, so together they use every factor exactly once. With three numbers the middle power of each prime is lost. Try 2, 2, 2: gcd · lcm = 2 · 2 = 4, but the product is 8. Concha\'s rule lives where a, b, c are pairwise coprime.',
            'Con dos números, la potencia menor de cada primo va al mcd y la mayor al mcm, así que juntos usan cada factor exactamente una vez. Con tres números se pierde la potencia del medio. Prueba 2, 2, 2: mcd · mcm = 2 · 2 = 4, pero el producto es 8. La regla de Concha vive donde a, b, c son coprimos dos a dos.'],
      treaty: [
        { ok: true, t: ['gcd · lcm = ab for two numbers; for three, gcd · lcm = abc when they are pairwise coprime, but not in general.', 'mcd · mcm = ab para dos números; para tres, mcd · mcm = abc cuando son coprimos dos a dos, pero no en general.'] },
        { t: ['It works for three numbers when they are all even.', 'Funciona para tres números cuando todos son pares.'], fb: ['2, 2, 2 are all even: 4 ≠ 8.', '2, 2, 2 son todos pares: 4 ≠ 8.'] },
        { t: ['It fails for two numbers too, when they share a factor.', 'También falla para dos números cuando comparten un factor.'], fb: ['4 and 6 share a 2, and 2 · 12 = 24 = 4 · 6 still holds.', '4 y 6 comparten un 2, y 2 · 12 = 24 = 4 · 6 sigue valiendo.'] }
      ], proof: lab(2) },

    /* ---------------- Chapter 3 ---------------- */
    { id: 'bezout', ch: 3, topic: ['How many Bézout pairs?', '¿Cuántas parejas de Bézout?'],
      A: { who: C.chispa, say: ['5x + 7y = 1 has exactly one solution: x = 3, y = −2.', '5x + 7y = 1 tiene exactamente una solución: x = 3, y = −2.'], because: ['I ran Euclid\'s algorithm backward and that is what came out.', 'Corrí el algoritmo de Euclides al revés y eso salió.'] },
      B: { who: C.brasa, say: ['And 6x + 9y = 1 has a solution too, if you look hard enough.', 'Y 6x + 9y = 1 también tiene solución, si buscas bien.'], because: ['6 and 9 are just a little bigger than 5 and 7. There must be a way.', '6 y 9 son apenas un poco más grandes que 5 y 7. Tiene que haber manera.'] },
      verdict: 'neither',
      vars: [['x', 3], ['y', -2]], gen: () => ({ x: rnd(-15, 15), y: rnd(-15, 15) }),
      test: ({ x, y }) => {
        const s = 5 * x + 7 * y, t = 6 * x + 9 * y;
        const A = s !== 1 ? na(`5 · (${x}) + 7 · (${y}) = ${s}, not 1.`, `5 · (${x}) + 7 · (${y}) = ${s}, no 1.`) : (x === 3 && y === -2 ? ok('That is Chispa\'s solution.', 'Esa es la solución de Chispa.') : no(`5 · (${x}) + 7 · (${y}) = 1 is a different solution!`, `¡5 · (${x}) + 7 · (${y}) = 1 es otra solución!`));
        const B = t === 1 ? ok('6x + 9y = 1!', '¡6x + 9y = 1!') : no(`6 · (${x}) + 9 · (${y}) = ${t} = 3 · ${t / 3}. Another multiple of 3.`, `6 · (${x}) + 9 · (${y}) = ${t} = 3 · ${t / 3}. Otro múltiplo de 3.`);
        return { A, B, more: ['Hint: start from (3, −2) and step x by −7 and y by +5.', 'Pista: empieza en (3, −2) y mueve x en −7 e y en +5.'] };
      },
      why: ['Both are wrong. (3 − 7t, −2 + 5t) solves 5x + 7y = 1 for every whole t, for example (−4, 3): the steps −7 and +5 cancel, since 5 · (−7) + 7 · 5 = 0. And 6x + 9y is always a multiple of gcd(6, 9) = 3, so it can never be 1 (Bézout, Chapter 3). One stone sinks Chispa; Brasa needs a proof, because no example can show that something never happens.',
            'Ambos se equivocan. (3 − 7t, −2 + 5t) resuelve 5x + 7y = 1 para todo entero t, por ejemplo (−4, 3): los pasos −7 y +5 se cancelan, pues 5 · (−7) + 7 · 5 = 0. Y 6x + 9y es siempre múltiplo de mcd(6, 9) = 3, así que nunca puede ser 1 (Bézout, capítulo 3). Una piedra hunde a Chispa; a Brasa hace falta una demostración, porque ningún ejemplo muestra que algo nunca pasa.'],
      treaty: [
        { t: ['5x + 7y = 1 has exactly two solutions, (3, −2) and (−4, 3).', '5x + 7y = 1 tiene exactamente dos soluciones, (3, −2) y (−4, 3).'], fb: ['Step again: (10, −7) works too.', 'Da otro paso: (10, −7) también sirve.'] },
        { ok: true, t: ['5x + 7y = 1 has infinitely many solutions (3 − 7t, −2 + 5t); 6x + 9y = c has a solution only when 3 | c.', '5x + 7y = 1 tiene infinitas soluciones (3 − 7t, −2 + 5t); 6x + 9y = c tiene solución solo cuando 3 | c.'] },
        { t: ['6x + 9y = 1 has a solution if we allow fractions, so Brasa is right.', '6x + 9y = 1 tiene solución si permitimos fracciones, así que Brasa tiene razón.'], fb: ['On the Forge only whole numbers of sparks count.', 'En la Forja solo cuentan números enteros de chispas.'] }
      ], proof: lab(3) },

    { id: 'habitat', ch: 3, also: 4, topic: ['Every amount, or not?', '¿Toda cantidad, o no?'],
      A: { who: C.chispa, say: ['With 5s and 7s you can make every amount.', 'Con 5 y 7 puedes formar cualquier cantidad.'], because: ['23 = 5 · 6 − 7 · 1. I carry sparks in or out.', '23 = 5 · 6 − 7 · 1. Yo llevo chispas para dentro o para fuera.'] },
      B: { who: C.pinza, say: ['Some amounts can never be made with 5s and 7s, and 23 is the biggest of them.', 'Algunas cantidades nunca se forman con 5 y 7, y 23 es la mayor de ellas.'], because: ['I eat fives and sevens and never give change.', 'Yo como cincos y sietes y nunca doy cambio.'] },
      verdict: 'both',
      vars: [['n', 23]], gen: () => ({ n: rnd(1, 40) }),
      test: ({ n }) => {
        let x = mod(3 * n, 7), y = (n - 5 * x) / 7;
        const p = piles(n, 5, 7);
        const A = ok(`${n} = 5 · (${x}) + 7 · (${y}).`, `${n} = 5 · (${x}) + 7 · (${y}).`);
        const B = n < 1 ? na('Pick an amount ≥ 1.', 'Elige una cantidad ≥ 1.') : p ? (n <= 23 ? ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]} can be made; it is not one of the impossible ones.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]} se puede; no es de las imposibles.`) : ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]}, as Pinza says for every amount above 23.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]}, como dice Pinza para toda cantidad mayor que 23.`))
          : (n > 23 ? no(`${n} cannot be made!`, `¡${n} no se puede formar!`) : ok(`No way to make ${n} with non-negative piles.`, `No hay forma de formar ${n} con montones no negativos.`));
        return { A, B };
      },
      why: ['Both are right, in different habitats. Spark beetles carry in or out, so negative counts are allowed, and since gcd(5, 7) = 1, Bézout gives every whole number (Chapter 3). Change crabs never give change, so counts are 0 or more, and then the impossible amounts are 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 and 23 = 5 · 7 − 5 − 7 (Chapter 4).',
            'Ambos tienen razón, en hábitats distintos. Los escarabajos chispa llevan para dentro o para fuera, así que se permiten cantidades negativas, y como mcd(5, 7) = 1, Bézout da todo entero (capítulo 3). Los cangrejos sin cambio nunca dan cambio, así que las cantidades son 0 o más, y entonces las imposibles son 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 y 23 = 5 · 7 − 5 − 7 (capítulo 4).'],
      treaty: [
        { t: ['One of them is lying: an amount is either makeable or it isn\'t.', 'Uno de los dos miente: una cantidad se puede formar o no.'], fb: ['"Makeable" depends on the rules: with negatives, 23 = 5 · 6 − 7.', '"Se puede formar" depende de las reglas: con negativos, 23 = 5 · 6 − 7.'] },
        { ok: true, t: ['With in-and-out moves every whole number is 5x + 7y; with non-negative piles, 23 = 5 · 7 − 5 − 7 is the largest amount that fails.', 'Con movimientos para dentro y para fuera todo entero es 5x + 7y; con montones no negativos, 23 = 5 · 7 − 5 − 7 es la mayor cantidad que falla.'] },
        { t: ['The beetles are right only for amounts above 23.', 'Los escarabajos tienen razón solo para cantidades mayores que 23.'], fb: ['With negatives allowed, even 1 = 5 · 3 − 7 · 2 works.', 'Con negativos, hasta 1 = 5 · 3 − 7 · 2 funciona.'] }
      ], proof: lab(4) },

    /* ---------------- Chapter 4 ---------------- */
    { id: 'sixnine', ch: 4, topic: ['Nuggets of 6 and 9', 'Paquetes de 6 y 9'],
      A: { who: C.pinza, say: ['With 5s and 7s, every amount from 24 up can be made.', 'Con 5 y 7, toda cantidad desde 24 se puede formar.'], because: ['24, 25, 26, 27, 28: five in a row, then add 5s forever.', '24, 25, 26, 27, 28: cinco seguidas, y luego sumo 5 para siempre.'] },
      B: { who: C.tenaza, say: ['Same with 6s and 9s: past some point, every amount works.', 'Igual con 6 y 9: a partir de algún punto, toda cantidad sale.'], because: ['Two kinds of crates always win in the end.', 'Dos tipos de cajas siempre ganan al final.'] },
      verdict: 'A',
      vars: [['n', 40]], gen: () => ({ n: rnd(24, 80) }),
      test: ({ n }) => {
        const p = piles(n, 5, 7), q = piles(n, 6, 9);
        const A = n < 24 ? na('Pinza only talks about amounts from 24 up.', 'Pinza solo habla de cantidades desde 24.') : p ? ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]}.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]}.`) : no(`${n} cannot be made.`, `${n} no se puede formar.`);
        const B = q ? ok(`${n} = 6 · ${q[0]} + 9 · ${q[1]}.`, `${n} = 6 · ${q[0]} + 9 · ${q[1]}.`) : no(`${n} cannot be made with 6s and 9s${n % 3 ? ': it is not a multiple of 3' : ''}.`, `${n} no se forma con 6 y 9${n % 3 ? ': no es múltiplo de 3' : ''}.`);
        return { A, B };
      },
      why: ['Every 6a + 9b is a multiple of gcd(6, 9) = 3, so no amount like 100 or 1001 can ever be made: there is no "past some point". Tenaza\'s rule lives where the two sizes are coprime; then every amount above ab − a − b works (Chapter 4).',
            'Todo 6a + 9b es múltiplo de mcd(6, 9) = 3, así que cantidades como 100 o 1001 nunca se forman: no hay "a partir de algún punto". La regla de Tenaza vive donde los dos tamaños son coprimos; entonces toda cantidad mayor que ab − a − b funciona (capítulo 4).'],
      treaty: [
        { t: ['With 6 and 9, every amount above 6 · 9 − 6 − 9 = 39 works.', 'Con 6 y 9, toda cantidad mayor que 6 · 9 − 6 − 9 = 39 funciona.'], fb: ['Try 40 on the bench.', 'Prueba 40 en el banco.'] },
        { t: ['Any two crate sizes make every large enough amount.', 'Dos tamaños de caja cualesquiera forman toda cantidad bastante grande.'], fb: ['That is Tenaza\'s rule; 100 breaks it for 6 and 9.', 'Es la regla de Tenaza; 100 la rompe con 6 y 9.'] },
        { ok: true, t: ['If gcd(a, b) = 1, every amount above ab − a − b works; if gcd(a, b) = d > 1, only multiples of d can ever be made.', 'Si mcd(a, b) = 1, toda cantidad mayor que ab − a − b funciona; si mcd(a, b) = d > 1, solo los múltiplos de d se pueden formar.'] }
      ], proof: lab(4) },

    /* ---------------- Chapter 5 ---------------- */
    { id: 'euclid', ch: 5, topic: ['Dividing a product', 'Dividir un producto'],
      A: { who: C.roca, say: ['If a divides bc, then a divides b or a divides c.', 'Si a divide a bc, entonces a divide a b o a divide a c.'], because: ['Every herd I\'ve ever met works that way.', 'Todos los rebaños que he conocido funcionan así.'] },
      B: { who: C.guijarro, say: ['Only when a is prime: p | bc means p | b or p | c.', 'Solo cuando a es primo: p | bc implica p | b o p | c.'], because: ['A prime goat can\'t be split between two herds.', 'Una cabra prima no se puede repartir entre dos rebaños.'] },
      verdict: 'B',
      vars: [['a', 6], ['b', 4], ['c', 9]], gen: () => { const a = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), b = rnd(2, 20); return { a, b, c: a / gcd(a, b) * rnd(1, 4) }; },
      test: ({ a, b, c }) => {
        if (!a || (b * c) % a) { const m = na(`${a} does not divide ${b} · ${c} = ${b * c}.`, `${a} no divide a ${b} · ${c} = ${b * c}.`); return { A: m, B: m }; }
        const hit = b % a === 0 || c % a === 0;
        const res = hit ? ok(`${a} | ${b * c}, and ${a} divides ${b % a === 0 ? b : c}.`, `${a} | ${b * c}, y ${a} divide a ${b % a === 0 ? b : c}.`) : no(`${a} | ${b * c}, but ${a} divides neither ${b} nor ${c}.`, `${a} | ${b * c}, pero ${a} no divide ni a ${b} ni a ${c}.`);
        return { A: res, B: isPrime(a) ? res : na(`${a} is not prime, so Guijarro's rule says nothing.`, `${a} no es primo, así que la regla de Guijarro no dice nada.`) };
      },
      why: ['6 divides 4 · 9 = 36 but divides neither 4 nor 9: the 2 of 6 hides in 4 and the 3 hides in 9. A prime can\'t be split like that, which is Euclid\'s lemma (Lemma 5.4). Roca has spent a life among prime goats, where the rule is true; the mistake was carrying it to composite a.',
            '6 divide a 4 · 9 = 36 pero no divide ni a 4 ni a 9: el 2 de 6 se esconde en 4 y el 3 en 9. Un primo no se puede partir así: es el lema de Euclides (lema 5.4). Roca ha vivido entre cabras primas, donde la regla es cierta; el error fue llevarla a un a compuesto.'],
      treaty: [
        { t: ['If a | bc, then a | b or a | c, whenever a is odd.', 'Si a | bc, entonces a | b o a | c, siempre que a sea impar.'], fb: ['9 is odd: 9 | 3 · 3 but 9 does not divide 3.', '9 es impar: 9 | 3 · 3 pero 9 no divide a 3.'] },
        { ok: true, t: ['If p is prime and p | bc, then p | b or p | c. For any a: if a | bc and gcd(a, b) = 1, then a | c.', 'Si p es primo y p | bc, entonces p | b o p | c. Para cualquier a: si a | bc y mcd(a, b) = 1, entonces a | c.'] },
        { t: ['If a | bc, then a | b and a | c.', 'Si a | bc, entonces a | b y a | c.'], fb: ['2 | 2 · 3 and 2 does not divide 3.', '2 | 2 · 3 y 2 no divide a 3.'] }
      ], proof: lab(5) },

    { id: 'unique', ch: 5, topic: ['One herd or two?', '¿Un rebaño o dos?'],
      A: { who: C.roca, say: ['Every boulder cracks into primes in exactly one way.', 'Cada roca se agrieta en primos de una sola manera.'], because: ['64 is six 2s. Always was, always will be.', '64 son seis 2. Siempre lo fue, siempre lo será.'] },
      B: { who: C.plic, say: ['Not in my Book! 441 = 9 · 49 = 21 · 21: two different herds.', '¡En mi Libro no! 441 = 9 · 49 = 21 · 21: dos rebaños distintos.'], because: ['9, 21 and 49 can\'t be split into Book numbers.', '9, 21 y 49 no se pueden partir en números del Libro.'] },
      verdict: 'both',
      vars: [['n', 441]], gen: () => ({ n: pick([441, 693, 1089, 2205, 4 * rnd(2, 300) + 1]) }),
      test: ({ n }) => {
        if (n < 2) return { A: na('Pick n ≥ 2.', 'Elige n ≥ 2.'), B: na('Pick n ≥ 2.', 'Elige n ≥ 2.') };
        const A = ok(`${n} = ${dot(factor(n))}, one herd.`, `${n} = ${dot(factor(n))}, un rebaño.`);
        if (!isBook(n) || n > 100000) return { A, B: na(`${n} is not a Book number (4m + 1).`, `${n} no es un número del Libro (4m + 1).`) };
        const f = bookFacts(n), s = f.map(dot).join(' and '), se = f.map(dot).join(' y ');
        return { A, B: f.length > 1 ? ok(`In the Book: ${s}, ${f.length} herds.`, `En el Libro: ${se}, ${f.length} rebaños.`) : ['na', [`In the Book: ${s}, one herd. Keep looking.`, `En el Libro: ${se}, un rebaño. Sigue buscando.`]] };
      },
      why: ['Both are right. Unique factorization is a theorem about the whole numbers (Theorem 5.5), and its proof uses Euclid\'s lemma. In the Book world only numbers 4m + 1 exist, 3 and 7 are missing, and 441 = 3 · 3 · 7 · 7 can be grouped as (3 · 3)(7 · 7) or (3 · 7)(3 · 7). Euclid\'s lemma fails there: 21 divides 9 · 49 but divides neither.',
            'Ambos tienen razón. La factorización única es un teorema de los números enteros (teorema 5.5), y su demostración usa el lema de Euclides. En el mundo del Libro solo existen los números 4m + 1, faltan 3 y 7, y 441 = 3 · 3 · 7 · 7 se agrupa como (3 · 3)(7 · 7) o (3 · 7)(3 · 7). Allí falla el lema de Euclides: 21 divide a 9 · 49 pero no divide a ninguno.'],
      treaty: [
        { ok: true, t: ['Factorization into primes is unique in the whole numbers; in the Book world, where 3 and 7 don\'t exist, it can fail.', 'La factorización en primos es única en los enteros; en el mundo del Libro, donde no existen 3 y 7, puede fallar.'] },
        { t: ['Plic made a mistake: 9 and 21 aren\'t really prime anywhere.', 'Plic se equivocó: 9 y 21 no son primos en ninguna parte.'], fb: ['In the Book they can\'t be split: 3 and 7 are not Book numbers.', 'En el Libro no se pueden partir: 3 y 7 no son números del Libro.'] },
        { t: ['Factorization is unique in every world, as long as we use its primes.', 'La factorización es única en todo mundo, si usamos sus primos.'], fb: ['441 in the Book has two herds of Book primes.', '441 en el Libro tiene dos rebaños de primos del Libro.'] }
      ], proof: lab(5) },

    { id: 'sqrt', ch: 5, topic: ['When to stop testing', 'Cuándo dejar de probar'],
      A: { who: C.guijarro, say: ['To test if n is prime, try every divisor up to n/2.', 'Para saber si n es primo, prueba cada divisor hasta n/2.'], because: ['No divisor (except n) is bigger than half of n.', 'Ningún divisor (salvo n) es mayor que la mitad de n.'] },
      B: { who: C.roca, say: ['Up to √n is enough.', 'Hasta √n basta.'], because: ['Divisors come in pairs, and one of each pair is small.', 'Los divisores vienen en parejas, y uno de cada pareja es pequeño.'] },
      verdict: 'both',
      vars: [['n', 437]], gen: () => ({ n: rnd(50, 3000) }),
      test: ({ n }) => {
        if (n < 2) return { A: na('Pick n ≥ 2.', 'Elige n ≥ 2.'), B: na('Pick n ≥ 2.', 'Elige n ≥ 2.') };
        const run = lim => { for (let d = 2; d <= lim; d++) if (n % d === 0) return [d, d - 1]; return [0, Math.max(0, lim - 1)]; };
        const [da, ta] = run(Math.floor(n / 2)), [db, tb] = run(Math.floor(Math.sqrt(n)));
        const say = (d, t) => d ? [`found ${d} after ${t} tries: composite.`, `encontró ${d} tras ${t} pruebas: compuesto.`] : [`no divisor in ${t} tries: prime.`, `ningún divisor en ${t} pruebas: primo.`];
        const s = (isPrime(n) === !da) ? 'ok' : 'no', u = (isPrime(n) === !db) ? 'ok' : 'no';
        return { A: [s, say(da, ta)], B: [u, say(db, tb)] };
      },
      why: ['Both tests always give the right answer, so both are right. If n = ab with a ≤ b, then a · a ≤ ab = n, so a ≤ √n (Proposition 5.3): a composite n always has a divisor that small. Roca\'s test is just much shorter. For n = 437, n/2 means 217 numbers to try (2 to 218), √n means 19 (2 to 20).',
            'Las dos pruebas siempre dan la respuesta correcta, así que ambos tienen razón. Si n = ab con a ≤ b, entonces a · a ≤ ab = n, así que a ≤ √n (proposición 5.3): un n compuesto siempre tiene un divisor así de pequeño. La prueba de Roca solo es mucho más corta. Para n = 437, n/2 significa 217 números por probar (del 2 al 218), √n significa 19 (del 2 al 20).'],
      treaty: [
        { t: ['Only n/2 is safe: √n can miss a factor.', 'Solo n/2 es seguro: √n puede perder un factor.'], fb: ['A missed factor would pair with one below √n.', 'Un factor perdido tendría pareja por debajo de √n.'] },
        { t: ['n/3 is the shortest safe stopping point.', 'n/3 es el punto más corto seguro para parar.'], fb: ['√n is safe and much shorter for large n.', '√n es seguro y mucho más corto para n grande.'] },
        { ok: true, t: ['Both stops work; √n is enough because in n = ab with a ≤ b, a ≤ √n.', 'Ambos puntos sirven; √n basta porque en n = ab con a ≤ b, a ≤ √n.'] }
      ], proof: lab(5) },

    { id: 'one', ch: 5, topic: ['Is 1 prime?', '¿Es primo el 1?'],
      A: { who: C.guijarro, say: ['1 is prime: it is only divisible by 1 and itself.', '1 es primo: solo es divisible entre 1 y sí mismo.'], because: ['That\'s the definition my teacher gave.', 'Esa es la definición que me dieron.'] },
      B: { who: C.roca, say: ['1 is composite: it isn\'t prime, so it must be composite.', '1 es compuesto: no es primo, así que debe ser compuesto.'], because: ['Every number is one or the other.', 'Todo número es lo uno o lo otro.'] },
      verdict: 'neither',
      vars: [['n', 1]], gen: () => ({ n: pick([1, rnd(2, 40)]) }),
      test: ({ n }) => {
        if (n < 1) return { A: na('Pick n ≥ 1.', 'Elige n ≥ 1.'), B: na('Pick n ≥ 1.', 'Elige n ≥ 1.') };
        const d = []; for (let k = 1; k <= n; k++) if (n % k === 0) d.push(k);
        const list = [`Divisors of ${n}: ${d.join(', ')} (${d.length}).`, `Divisores de ${n}: ${d.join(', ')} (${d.length}).`];
        if (n !== 1) return { A: na('They only argue about 1.', 'Solo discuten sobre el 1.'), B: na('They only argue about 1.', 'Solo discuten sobre el 1.'), more: list };
        return { A: no('A prime has exactly two divisors; 1 has one.', 'Un primo tiene exactamente dos divisores; 1 tiene uno.'), B: no('A composite has more than two divisors; 1 has one.', 'Un compuesto tiene más de dos divisores; 1 tiene uno.'), more: list };
      },
      why: ['Both are wrong: 1 is neither. A prime has exactly two divisors, a composite more than two, and 1 has one. Why define it that way? If 1 were prime, factorization would never be unique: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Leaving 1 out keeps Theorem 5.5 true. This debate is settled by a definition, chosen for a reason.',
            'Ambos se equivocan: 1 no es ninguno. Un primo tiene exactamente dos divisores, un compuesto más de dos, y 1 tiene uno. ¿Por qué definirlo así? Si 1 fuera primo, la factorización nunca sería única: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Dejar fuera al 1 mantiene cierto el teorema 5.5. Este debate lo resuelve una definición, elegida por una razón.'],
      treaty: [
        { t: ['1 is prime, but we leave it out of factorizations.', '1 es primo, pero lo dejamos fuera de las factorizaciones.'], fb: ['A prime needs exactly two divisors.', 'Un primo necesita exactamente dos divisores.'] },
        { ok: true, t: ['1 is neither prime nor composite; leaving it out keeps factorization into primes unique.', '1 no es primo ni compuesto; dejarlo fuera mantiene única la factorización en primos.'] },
        { t: ['1 is composite because 1 = 1 · 1.', '1 es compuesto porque 1 = 1 · 1.'], fb: ['Then 7 = 7 · 1 would be composite too.', 'Entonces 7 = 7 · 1 también sería compuesto.'] }
      ], proof: { href: 'ch5.html#fta', en: 'Chapter 5', es: 'Capítulo 5' } },

    { id: 'euclidplus', ch: 5, topic: ['Multiply the primes, add 1', 'Multiplica los primos, suma 1'],
      A: { who: C.roca, say: ['Multiply the first primes and add 1: the result is always prime.', 'Multiplica los primeros primos y suma 1: el resultado siempre es primo.'], because: ['3, 7, 31, 211, 2311. All prime! That\'s Euclid\'s proof.', '3, 7, 31, 211, 2311. ¡Todos primos! Es la prueba de Euclides.'] },
      B: { who: C.guijarro, say: ['2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. Euclid\'s proof is broken, so the primes run out.', '2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. La prueba de Euclides falla, así que los primos se acaban.'], because: ['One counterexample sinks a claim. You said so!', 'Un contraejemplo hunde una afirmación. ¡Tú lo dijiste!'] },
      verdict: 'neither',
      vars: [['k', 6]], gen: () => ({ k: rnd(1, 10) }),
      test: ({ k }) => {
        if (k < 1 || k > 10) return { A: na('Pick k from 1 to 10.', 'Elige k de 1 a 10.'), B: na('Pick k from 1 to 10.', 'Elige k de 1 a 10.') };
        const ps = PRIMES.slice(0, k), Q = ps.reduce((x, y) => x * y, 1) + 1, f = factor(Q);
        const A = f.length === 1 ? ok(`${dot(ps)} + 1 = ${Q} is prime.`, `${dot(ps)} + 1 = ${Q} es primo.`) : no(`${dot(ps)} + 1 = ${Q} = ${dot(f)}.`, `${dot(ps)} + 1 = ${Q} = ${dot(f)}.`);
        const B = no(`Prime factors of ${Q}: ${[...new Set(f)].join(', ')}. None is in the list ${ps.join(', ')}: new primes.`, `Factores primos de ${Q}: ${[...new Set(f)].join(', ')}. Ninguno está en la lista ${ps.join(', ')}: primos nuevos.`);
        return { A, B };
      },
      why: ['Both are wrong. Euclid never claimed p₁ ⋯ pₖ + 1 is prime. He showed it leaves remainder 1 when divided by each pᵢ, so its prime factors are new primes, missing from the list (Theorem 5.2). 30031 = 59 · 509 shows exactly that: 59 and 509 are new. Guijarro sank a claim that Euclid never made.',
            'Ambos se equivocan. Euclides nunca dijo que p₁ ⋯ pₖ + 1 sea primo. Mostró que deja residuo 1 al dividir entre cada pᵢ, así que sus factores primos son primos nuevos, que faltan en la lista (teorema 5.2). 30031 = 59 · 509 muestra justo eso: 59 y 509 son nuevos. Guijarro hundió una afirmación que Euclides nunca hizo.'],
      treaty: [
        { t: ['p₁ ⋯ pₖ + 1 is prime for small lists, so Euclid\'s proof only works up to 2311.', 'p₁ ⋯ pₖ + 1 es primo para listas pequeñas, así que la prueba de Euclides solo sirve hasta 2311.'], fb: ['The proof never needs the number to be prime.', 'La prueba nunca necesita que el número sea primo.'] },
        { ok: true, t: ['p₁ ⋯ pₖ + 1 need not be prime, but each of its prime factors is a new prime, so no finite list holds every prime.', 'p₁ ⋯ pₖ + 1 no tiene que ser primo, pero cada uno de sus factores primos es nuevo, así que ninguna lista finita contiene todos los primos.'] },
        { t: ['The primes run out somewhere past 30031.', 'Los primos se acaban en algún punto después de 30031.'], fb: ['59 and 509 are already new primes past the list.', '59 y 509 ya son primos nuevos fuera de la lista.'] }
      ], proof: lab(5) },

    { id: 'patterns', ch: 5, topic: ['Patterns that break', 'Patrones que se rompen'],
      A: { who: C.guijarro, say: ['n² + n + 41 is prime for every n.', 'n² + n + 41 es primo para todo n.'], because: ['I checked n = 0, 1, 2, …, 30. Thirty-one primes in a row!', 'Revisé n = 0, 1, 2, …, 30. ¡Treinta y un primos seguidos!'] },
      B: { who: C.roca, say: ['2ᵖ − 1 is prime for every prime p.', '2ᵖ − 1 es primo para todo primo p.'], because: ['3, 7, 31, 127. Prime goats make prime boulders.', '3, 7, 31, 127. Cabras primas hacen rocas primas.'] },
      verdict: 'neither',
      vars: [['n', 10], ['p', 7]], gen: () => ({ n: rnd(0, 45), p: pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]) }),
      test: ({ n, p }) => {
        const q = n * n + n + 41;
        const A = n < 0 ? na('Pick n ≥ 0.', 'Elige n ≥ 0.') : isPrime(q) ? ok(`${q} is prime.`, `${q} es primo.`) : no(`${q} = ${dot(factor(q))}.`, `${q} = ${dot(factor(q))}.`);
        let B;
        if (!isPrime(p)) B = na(`${p} is not prime.`, `${p} no es primo.`);
        else if (p > 31) B = na('Pick p ≤ 31 here.', 'Elige p ≤ 31 aquí.');
        else { const m = 2 ** p - 1; B = isPrime(m) ? ok(`2^${p} − 1 = ${m} is prime.`, `2^${p} − 1 = ${m} es primo.`) : no(`2^${p} − 1 = ${m} = ${dot(factor(m))}.`, `2^${p} − 1 = ${m} = ${dot(factor(m))}.`); }
        return { A, B };
      },
      why: ['Both are wrong. n² + n + 41 is prime for n = 0 to 39 and then n = 40 gives 40 · 41 + 41 = 41². And 2¹¹ − 1 = 2047 = 23 · 89. What is true goes the other way: if 2ⁿ − 1 is prime, then n is prime. Forty examples are evidence; one counterexample is a verdict.',
            'Ambos se equivocan. n² + n + 41 es primo para n = 0 a 39, y luego n = 40 da 40 · 41 + 41 = 41². Y 2¹¹ − 1 = 2047 = 23 · 89. Lo cierto va al revés: si 2ⁿ − 1 es primo, entonces n es primo. Cuarenta ejemplos son evidencia; un contraejemplo es un veredicto.'],
      treaty: [
        { t: ['Both patterns hold for odd inputs.', 'Ambos patrones valen para entradas impares.'], fb: ['11 is odd, and 2047 = 23 · 89.', '11 es impar, y 2047 = 23 · 89.'] },
        { t: ['n² + n + 41 is prime for every n below 41.', 'n² + n + 41 es primo para todo n menor que 41.'], fb: ['n = 40 gives 1681 = 41².', 'n = 40 da 1681 = 41².'] },
        { ok: true, t: ['Many examples can still fail: n = 40 and p = 11 break the patterns. What is true: if 2ⁿ − 1 is prime, then n is prime.', 'Muchos ejemplos aún pueden fallar: n = 40 y p = 11 rompen los patrones. Lo cierto: si 2ⁿ − 1 es primo, entonces n es primo.'] }
      ], proof: lab(5) },

    /* ---------------- Chapter 6 ---------------- */
    { id: 'cancel', ch: 6, topic: ['Cancelling on a clock', 'Cancelar en un reloj'],
      A: { who: C.tic, say: ['4 · 3 ≡ 4 · 0 (mod 12), so 3 ≡ 0. Just cancel the 4.', '4 · 3 ≡ 4 · 0 (mód 12), así que 3 ≡ 0. Solo cancela el 4.'], because: ['We cancel in ordinary equations all the time.', 'Cancelamos en ecuaciones normales todo el tiempo.'] },
      B: { who: C.tac, say: ['On a clock you can never cancel.', 'En un reloj nunca se puede cancelar.'], because: ['Tic just proved 3 = 0. Cancelling is banned.', 'Tic acaba de probar que 3 = 0. Cancelar está prohibido.'] },
      verdict: 'neither',
      vars: [['m', 12], ['c', 4]], gen: () => ({ m: rnd(5, 16), c: rnd(2, 10) }),
      test: ({ m, c }) => {
        if (m < 2 || mod(c, m) === 0) { const x = na('Pick m ≥ 2 and c not ≡ 0.', 'Elige m ≥ 2 y c no ≡ 0.'); return { A: x, B: x }; }
        const g = gcd(c, m);
        if (g > 1) { const a = m / g; return { A: no(`${c} · ${a} ≡ ${c} · 0 (mod ${m}), but ${a} ≢ 0.`, `${c} · ${a} ≡ ${c} · 0 (mód ${m}), pero ${a} ≢ 0.`), B: ok(`Cancelling ${c} fails on the ${m}-clock (gcd = ${g}).`, `Cancelar ${c} falla en el reloj de ${m} (mcd = ${g}).`) }; }
        let inv = 1; while (mod(c * inv, m) !== 1) inv++;
        return { A: ok(`Safe: ${c} · ${inv} ≡ 1, so multiply both sides by ${inv}.`, `Seguro: ${c} · ${inv} ≡ 1, así que multiplica ambos lados por ${inv}.`), B: no(`Cancelling ${c} always works on the ${m}-clock: ${c} has inverse ${inv}.`, `Cancelar ${c} siempre funciona en el reloj de ${m}: ${c} tiene inverso ${inv}.`) };
      },
      why: ['Both are wrong. Cancelling c on the m-clock is safe exactly when gcd(c, m) = 1: then c has an inverse (Theorem 6.5), and multiplying by it undoes c. When c shares a factor with m, c · (m/g) ≡ 0 and cancelling breaks, as with 4 on the 12-clock. Tic\'s habitat is ordinary numbers; Tac overreacted to one bad case.',
            'Ambos se equivocan. Cancelar c en el reloj de m es seguro exactamente cuando mcd(c, m) = 1: entonces c tiene inverso (teorema 6.5), y multiplicar por él deshace c. Cuando c comparte un factor con m, c · (m/g) ≡ 0 y cancelar falla, como con 4 en el reloj de 12. El hábitat de Tic son los números normales; Tac exageró por un mal caso.'],
      treaty: [
        { t: ['You may cancel c when c is odd.', 'Puedes cancelar c cuando c es impar.'], fb: ['m = 9, c = 3: 3 · 3 ≡ 3 · 0.', 'm = 9, c = 3: 3 · 3 ≡ 3 · 0.'] },
        { ok: true, t: ['On the m-clock you may cancel c exactly when gcd(c, m) = 1.', 'En el reloj de m puedes cancelar c exactamente cuando mcd(c, m) = 1.'] },
        { t: ['You may cancel on prime clocks only.', 'Solo puedes cancelar en relojes primos.'], fb: ['On the 12-clock, cancelling 5 is safe.', 'En el reloj de 12, cancelar 5 es seguro.'] }
      ], proof: lab(6) },

    { id: 'half', ch: 6, topic: ['Half an hour on a clock', 'Media hora en un reloj'],
      A: { who: C.tac, say: ['½ on the 7-clock is 4.', '½ en el reloj de 7 es 4.'], because: ['2 · 4 = 8 ≡ 1. Half is whatever undoes doubling.', '2 · 4 = 8 ≡ 1. La mitad es lo que deshace el doble.'] },
      B: { who: C.tic, say: ['And ½ on the 12-clock is 6.', 'Y ½ en el reloj de 12 es 6.'], because: ['6 is half of 12. Easy.', '6 es la mitad de 12. Fácil.'] },
      verdict: 'A',
      vars: [['m', 12], ['a', 2]], gen: () => ({ m: rnd(5, 15), a: rnd(2, 9) }),
      test: ({ m, a }) => {
        if (m < 2) return { A: na('Pick m ≥ 2.', 'Elige m ≥ 2.'), B: na('Pick m ≥ 2.', 'Elige m ≥ 2.') };
        const row = []; let inv = 0; for (let x = 0; x < m; x++) { const v = mod(a * x, m); row.push(v); if (v === 1 && !inv) inv = x; }
        return { A: ok('2 · 4 = 8 ≡ 1 (mod 7).', '2 · 4 = 8 ≡ 1 (mód 7).'), B: no('2 · 6 = 12 ≡ 0 (mod 12), not 1.', '2 · 6 = 12 ≡ 0 (mód 12), no 1.'),
                 more: [`Row of ${a} on the ${m}-clock: ${row.join(', ')}. ${inv ? `1/${a} = ${inv}.` : `1 never appears: 1/${a} does not exist (gcd = ${gcd(a, m)}).`}`, `Fila de ${a} en el reloj de ${m}: ${row.join(', ')}. ${inv ? `1/${a} = ${inv}.` : `El 1 nunca aparece: 1/${a} no existe (mcd = ${gcd(a, m)}).`}`] };
      },
      why: ['"½" on a clock means the number that gives 1 when doubled. On the 7-clock that is 4. On the 12-clock, 2x is always even, so it never lands on 1: ½ does not exist there (Theorem 6.5, inverses exist iff gcd = 1). Tic was thinking of 12 ÷ 2, which is a different question.',
            '"½" en un reloj es el número que da 1 al doblarlo. En el reloj de 7 es 4. En el reloj de 12, 2x siempre es par, así que nunca cae en 1: ½ no existe allí (teorema 6.5, hay inverso si y solo si mcd = 1). Tic pensaba en 12 ÷ 2, que es otra pregunta.'],
      treaty: [
        { ok: true, t: ['a has an inverse on the m-clock exactly when gcd(a, m) = 1: ½ is 4 on the 7-clock and does not exist on the 12-clock.', 'a tiene inverso en el reloj de m exactamente cuando mcd(a, m) = 1: ½ es 4 en el reloj de 7 y no existe en el reloj de 12.'] },
        { t: ['½ is m/2 on every even clock.', '½ es m/2 en todo reloj par.'], fb: ['2 · 6 ≡ 0 on the 12-clock, not 1.', '2 · 6 ≡ 0 en el reloj de 12, no 1.'] },
        { t: ['½ never exists on a clock: clocks have no fractions.', '½ nunca existe en un reloj: los relojes no tienen fracciones.'], fb: ['2 · 4 ≡ 1 on the 7-clock.', '2 · 4 ≡ 1 en el reloj de 7.'] }
      ], proof: lab(6) },

    { id: 'zero', ch: 6, topic: ['Zero products', 'Productos cero'],
      A: { who: C.tic, say: ['If a · b ≡ 0, then a ≡ 0 or b ≡ 0.', 'Si a · b ≡ 0, entonces a ≡ 0 o b ≡ 0.'], because: ['Everyone learns that in school.', 'Todo el mundo lo aprende en la escuela.'] },
      B: { who: C.tac, say: ['That only holds on prime clocks.', 'Eso solo vale en relojes primos.'], because: ['On my 12-clock, 3 · 4 lands on 0.', 'En mi reloj de 12, 3 · 4 cae en 0.'] },
      verdict: 'B',
      vars: [['m', 12], ['a', 3], ['b', 4]], gen: () => { const m = rnd(5, 16); return { m, a: rnd(1, m - 1), b: rnd(1, m - 1) }; },
      test: ({ m, a, b }) => {
        if (m < 2) return { A: na('Pick m ≥ 2.', 'Elige m ≥ 2.'), B: na('Pick m ≥ 2.', 'Elige m ≥ 2.') };
        const p = mod(a * b, m);
        if (p) { const x = na(`${a} · ${b} ≡ ${p}, not 0.`, `${a} · ${b} ≡ ${p}, no 0.`); return { A: x, B: x }; }
        const z = mod(a, m) === 0 || mod(b, m) === 0;
        const r = z ? ok('One factor is ≡ 0.', 'Un factor es ≡ 0.') : no(`${a} · ${b} ≡ 0 (mod ${m}) with neither ≡ 0.`, `${a} · ${b} ≡ 0 (mód ${m}) sin que ninguno sea ≡ 0.`);
        return { A: r, B: isPrime(m) ? r : na(`${m} is not prime.`, `${m} no es primo.`) };
      },
      why: ['If m is prime and m | ab, Euclid\'s lemma says m | a or m | b: the school rule holds. If m = rs is composite, r · s ≡ 0 with neither factor 0. The school rule is really a fact about prime clocks (and about ordinary numbers).',
            'Si m es primo y m | ab, el lema de Euclides dice m | a o m | b: la regla escolar vale. Si m = rs es compuesto, r · s ≡ 0 sin que ningún factor sea 0. La regla escolar es en realidad un hecho de los relojes primos (y de los números normales).'],
      treaty: [
        { t: ['Zero products only happen on even clocks.', 'Los productos cero solo pasan en relojes pares.'], fb: ['3 · 3 ≡ 0 on the 9-clock.', '3 · 3 ≡ 0 en el reloj de 9.'] },
        { t: ['If a · b ≡ 0, then a ≡ b.', 'Si a · b ≡ 0, entonces a ≡ b.'], fb: ['3 · 4 ≡ 0 (mod 12) and 3 ≢ 4.', '3 · 4 ≡ 0 (mód 12) y 3 ≢ 4.'] },
        { ok: true, t: ['On a prime clock, a · b ≡ 0 forces a ≡ 0 or b ≡ 0; on a composite clock m = rs, r · s ≡ 0.', 'En un reloj primo, a · b ≡ 0 obliga a ≡ 0 o b ≡ 0; en un reloj compuesto m = rs, r · s ≡ 0.'] }
      ], proof: lab(6) },

    /* ---------------- Chapter 7 ---------------- */
    { id: 'sync', ch: 7, topic: ['Do two dials always meet?', '¿Dos diales siempre coinciden?'],
      A: { who: C.trece, say: ['Wait long enough and any pair of readings shows up: r on one dial, s on the other.', 'Espera lo suficiente y aparece cualquier par de lecturas: r en un dial, s en el otro.'], because: ['13 and 17 hit every pair. Patience!', '13 y 17 dan todos los pares. ¡Paciencia!'] },
      B: { who: C.dieci, say: ['On dials m and n, (r, s) shows up only when r ≡ s (mod gcd(m, n)).', 'En diales m y n, (r, s) aparece solo cuando r ≡ s (mód mcd(m, n)).'], because: ['Both dials move one step a day, so their difference is stuck.', 'Ambos diales avanzan un paso al día, así que su diferencia queda fija.'] },
      verdict: 'B',
      vars: [['m', 12], ['n', 18], ['r', 1], ['s', 2]], gen: () => { const m = rnd(4, 20), n = rnd(4, 20); return { m, n, r: rnd(0, m - 1), s: rnd(0, n - 1) }; },
      test: ({ m, n, r, s }) => {
        if (m < 2 || n < 2) return { A: na('Pick dials ≥ 2.', 'Elige diales ≥ 2.'), B: na('Pick dials ≥ 2.', 'Elige diales ≥ 2.') };
        const L = lcm(m, n), g = gcd(m, n); let day = -1; for (let d = 0; d < L; d++) if (mod(d, m) === mod(r, m) && mod(d, n) === mod(s, n)) { day = d; break; }
        const A = day >= 0 ? ok(`Day ${day} shows (${mod(r, m)}, ${mod(s, n)}).`, `El día ${day} muestra (${mod(r, m)}, ${mod(s, n)}).`) : no(`In a full cycle of ${L} days, (${mod(r, m)}, ${mod(s, n)}) never shows up.`, `En un ciclo completo de ${L} días, (${mod(r, m)}, ${mod(s, n)}) nunca aparece.`);
        const pred = mod(r - s, g) === 0;
        const B = pred === (day >= 0) ? ok(`gcd = ${g}; r − s = ${r - s} ${pred ? 'is' : 'is not'} a multiple of ${g}, and the pair ${day >= 0 ? 'shows up' : 'never shows up'}.`, `mcd = ${g}; r − s = ${r - s} ${pred ? 'es' : 'no es'} múltiplo de ${g}, y el par ${day >= 0 ? 'aparece' : 'nunca aparece'}.`) : no('Mismatch!', '¡No coincide!');
        return { A, B };
      },
      why: ['Each day both dials move one step, so the reading difference r − s never changes mod gcd(m, n). On dials 12 and 18 (gcd 6), the pair (1, 2) never shows up. Trece\'s habitat is coprime dials like 13 and 17, where gcd = 1 and every pair does appear, once every lcm days: that is the Chinese Remainder Theorem (Chapter 7).',
            'Cada día ambos diales avanzan un paso, así que la diferencia r − s nunca cambia módulo mcd(m, n). En diales de 12 y 18 (mcd 6), el par (1, 2) nunca aparece. El hábitat de Trece son diales coprimos como 13 y 17, donde mcd = 1 y todo par aparece, una vez cada mcm días: es el teorema chino del residuo (capítulo 7).'],
      treaty: [
        { t: ['Every pair shows up if you wait 2 · lcm(m, n) days.', 'Todo par aparece si esperas 2 · mcm(m, n) días.'], fb: ['After lcm days the dials repeat, so waiting longer adds nothing.', 'Tras mcm días los diales se repiten, así que esperar más no agrega nada.'] },
        { ok: true, t: ['(r, s) shows up exactly when r ≡ s (mod gcd(m, n)), once every lcm(m, n) days; if gcd(m, n) = 1, every pair shows up.', '(r, s) aparece exactamente cuando r ≡ s (mód mcd(m, n)), una vez cada mcm(m, n) días; si mcd(m, n) = 1, todo par aparece.'] },
        { t: ['Only pairs with r = s ever show up.', 'Solo aparecen pares con r = s.'], fb: ['On dials 12 and 18, (7, 13) shows up on day 31.', 'En diales de 12 y 18, (7, 13) aparece el día 31.'] }
      ], proof: lab(7) },

    { id: 'broods', ch: 7, topic: ['When broods meet', 'Cuándo coinciden las crías'],
      A: { who: C.trece, say: ['Broods of 12 and 18 years meet every 12 · 18 = 216 years.', 'Crías de 12 y 18 años coinciden cada 12 · 18 = 216 años.'], because: ['13 and 17 meet every 221 = 13 · 17. Multiply!', '13 y 17 coinciden cada 221 = 13 · 17. ¡Multiplica!'] },
      B: { who: C.dieci, say: ['They meet every 36 years.', 'Coinciden cada 36 años.'], because: ['36 is the first year both cycles finish.', '36 es el primer año en que ambos ciclos terminan.'] },
      verdict: 'B',
      vars: [['a', 12], ['b', 18]], gen: () => ({ a: rnd(2, 20), b: rnd(2, 20) }),
      test: ({ a, b }) => {
        if (a < 1 || b < 1) return { A: na('Pick cycles ≥ 1.', 'Elige ciclos ≥ 1.'), B: na('Pick cycles ≥ 1.', 'Elige ciclos ≥ 1.') };
        const L = lcm(a, b), meets = [L, 2 * L, 3 * L];
        return { A: L === a * b ? ok(`First meeting: year ${L} = ${a} · ${b}.`, `Primera coincidencia: año ${L} = ${a} · ${b}.`) : no(`They already meet in year ${L}, before ${a * b}.`, `Ya coinciden el año ${L}, antes de ${a * b}.`),
                 B: ok(`Meetings: years ${meets.join(', ')}, … every lcm(${a}, ${b}) = ${L}.`, `Coincidencias: años ${meets.join(', ')}, … cada mcm(${a}, ${b}) = ${L}.`) };
      },
      why: ['They meet in the years that are multiples of both 12 and 18, the common multiples, and the smallest is lcm(12, 18) = 36. Trece\'s example 13 · 17 = 221 is right because gcd(13, 17) = 1, so the lcm is the product. That is why real cicadas with prime cycles rarely meet.',
            'Coinciden en los años que son múltiplos de 12 y de 18, los múltiplos comunes, y el menor es mcm(12, 18) = 36. El ejemplo de Trece, 13 · 17 = 221, es correcto porque mcd(13, 17) = 1, así que el mcm es el producto. Por eso las cigarras reales con ciclos primos casi nunca coinciden.'],
      treaty: [
        { t: ['They meet every gcd(12, 18) = 6 years.', 'Coinciden cada mcd(12, 18) = 6 años.'], fb: ['In year 6 the 12-year brood is still underground.', 'El año 6 la cría de 12 años sigue bajo tierra.'] },
        { t: ['They meet every 12 + 18 = 30 years.', 'Coinciden cada 12 + 18 = 30 años.'], fb: ['30 is not a multiple of 12.', '30 no es múltiplo de 12.'] },
        { ok: true, t: ['Broods of a and b years meet every lcm(a, b) years, which is ab only when gcd(a, b) = 1.', 'Crías de a y b años coinciden cada mcm(a, b) años, que es ab solo cuando mcd(a, b) = 1.'] }
      ], proof: lab(7) },

    /* ---------------- Chapter 8 ---------------- */
    { id: 'fermat', ch: 8, topic: ['Passing the lighthouse test', 'Pasar la prueba del faro'],
      A: { who: C.mecha, say: ['2³⁴⁰ ≡ 1 (mod 341), so 341 is prime.', '2³⁴⁰ ≡ 1 (mód 341), así que 341 es primo.'], because: ['Fermat says primes pass the test. 341 passed!', 'Fermat dice que los primos pasan la prueba. ¡341 pasó!'] },
      B: { who: C.pavesa, say: ['If p is prime and p ∤ a, then aᵖ⁻¹ ≡ 1 (mod p).', 'Si p es primo y p ∤ a, entonces aᵖ⁻¹ ≡ 1 (mód p).'], because: ['That\'s what Fermat actually said.', 'Eso es lo que Fermat dijo de verdad.'] },
      verdict: 'B',
      vars: [['n', 341], ['a', 2]], gen: () => ({ n: pick([341, 561, 645, 1105, 91, 97, 101, 221, rnd(10, 400)]), a: pick([2, 3, 5]) }),
      test: ({ n, a }) => {
        if (n < 3) return { A: na('Pick n ≥ 3.', 'Elige n ≥ 3.'), B: na('Pick n ≥ 3.', 'Elige n ≥ 3.') };
        const r = powmod(a, n - 1, n), pr = isPrime(n);
        const line = `${a}^${n - 1} ≡ ${r} (mod ${n})`, lineEs = `${a}^${n - 1} ≡ ${r} (mód ${n})`;
        const A = r !== 1 ? na(`${line}: n fails the test, so Mecha's rule says nothing.`, `${lineEs}: n no pasa la prueba, así que la regla de Mecha no dice nada.`) : pr ? ok(`${line}, and ${n} is prime.`, `${lineEs}, y ${n} es primo.`) : no(`${line}, but ${n} = ${dot(factor(n))}.`, `${lineEs}, pero ${n} = ${dot(factor(n))}.`);
        const B = !pr || n % a === 0 ? na(`${n} is not prime or divides ${a}.`, `${n} no es primo o divide a ${a}.`) : r === 1 ? ok(`${line}.`, `${lineEs}.`) : no(line, lineEs);
        return { A, B };
      },
      why: ['Fermat\'s little theorem goes one way: prime ⇒ passes. 341 = 11 · 31 passes for a = 2 anyway (a "liar" base), and fails for a = 3. Worse, 561 = 3 · 11 · 17 passes for every base coprime to it (a Carmichael number). A pass is evidence, a fail is a proof of compositeness (Chapter 8).',
            'El pequeño teorema de Fermat va en un sentido: primo ⇒ pasa. 341 = 11 · 31 pasa con a = 2 de todos modos (una base "mentirosa"), y falla con a = 3. Peor aún, 561 = 3 · 11 · 17 pasa con toda base coprima con él (un número de Carmichael). Pasar es evidencia; fallar es una demostración de que es compuesto (capítulo 8).'],
      treaty: [
        { t: ['A number that passes for every base coprime to it must be prime.', 'Un número que pasa con toda base coprima con él debe ser primo.'], fb: ['561 = 3 · 11 · 17 passes them all.', '561 = 3 · 11 · 17 las pasa todas.'] },
        { ok: true, t: ['If p is prime and p ∤ a, then aᵖ⁻¹ ≡ 1 (mod p); the converse fails: 341 = 11 · 31 passes for a = 2.', 'Si p es primo y p ∤ a, entonces aᵖ⁻¹ ≡ 1 (mód p); el recíproco falla: 341 = 11 · 31 pasa con a = 2.'] },
        { t: ['Fermat\'s theorem works for every n, prime or not.', 'El teorema de Fermat vale para todo n, primo o no.'], fb: ['3³⁴⁰ is not ≡ 1 (mod 341).', '3³⁴⁰ no es ≡ 1 (mód 341).'] }
      ], proof: lab(8) },

    { id: 'sqrt1', ch: 8, topic: ['Square roots of 1', 'Raíces cuadradas de 1'],
      A: { who: C.pavesa, say: ['If x² ≡ 1 (mod n), then x ≡ 1 or x ≡ −1.', 'Si x² ≡ 1 (mód n), entonces x ≡ 1 o x ≡ −1.'], because: ['x² = 1 has two roots. Algebra!', 'x² = 1 tiene dos raíces. ¡Álgebra!'] },
      B: { who: C.mecha, say: ['That\'s only guaranteed when n is prime.', 'Eso solo está garantizado cuando n es primo.'], because: ['On the 8-ring my lamps 3, 5 and 7 all square to 1.', 'En el anillo de 8 mis faroles 3, 5 y 7 elevados al cuadrado dan 1.'] },
      verdict: 'B',
      vars: [['n', 8]], gen: () => ({ n: rnd(3, 40) }),
      test: ({ n }) => {
        if (n < 3) return { A: na('Pick n ≥ 3.', 'Elige n ≥ 3.'), B: na('Pick n ≥ 3.', 'Elige n ≥ 3.') };
        const roots = []; for (let x = 0; x < n; x++) if (mod(x * x, n) === 1) roots.push(x);
        const extra = roots.filter(x => x !== 1 && x !== n - 1);
        const r = extra.length ? no(`Square roots of 1 mod ${n}: ${roots.join(', ')}. Extra: ${extra.join(', ')}.`, `Raíces cuadradas de 1 módulo ${n}: ${roots.join(', ')}. De más: ${extra.join(', ')}.`) : ok(`Square roots of 1 mod ${n}: ${roots.join(', ')} only.`, `Raíces cuadradas de 1 módulo ${n}: solo ${roots.join(', ')}.`);
        return { A: r, B: isPrime(n) ? r : na(`${n} is not prime.`, `${n} no es primo.`) };
      },
      why: ['x² ≡ 1 means n | (x − 1)(x + 1). If n is prime, Euclid\'s lemma gives n | x − 1 or n | x + 1, so only ±1. If n is composite, its factors can split between x − 1 and x + 1: mod 8, 3² = 9 ≡ 1; mod 15, 4² = 16 ≡ 1. This is exactly the "square root of 1" check that catches Carmichael numbers in Chapter 8.',
            'x² ≡ 1 significa n | (x − 1)(x + 1). Si n es primo, el lema de Euclides da n | x − 1 o n | x + 1, así que solo ±1. Si n es compuesto, sus factores pueden repartirse entre x − 1 y x + 1: módulo 8, 3² = 9 ≡ 1; módulo 15, 4² = 16 ≡ 1. Es justo la prueba de la "raíz cuadrada de 1" que atrapa a los números de Carmichael en el capítulo 8.'],
      treaty: [
        { t: ['Only even rings have extra square roots of 1.', 'Solo los anillos pares tienen raíces cuadradas de 1 de más.'], fb: ['4² = 16 ≡ 1 (mod 15).', '4² = 16 ≡ 1 (mód 15).'] },
        { ok: true, t: ['On a prime ring, x² ≡ 1 forces x ≡ ±1; on composite rings there can be more, like 3, 5, 7 mod 8.', 'En un anillo primo, x² ≡ 1 obliga x ≡ ±1; en anillos compuestos puede haber más, como 3, 5, 7 módulo 8.'] },
        { t: ['Every ring has exactly two square roots of 1.', 'Todo anillo tiene exactamente dos raíces cuadradas de 1.'], fb: ['Mod 8 there are four.', 'Módulo 8 hay cuatro.'] }
      ], proof: lab(8) },

    { id: 'exponent', ch: 8, topic: ['Shrinking exponents', 'Encoger exponentes'],
      A: { who: C.mecha, say: ['To find 2⁵ mod 3, reduce the exponent mod 3 too: 2⁵ ≡ 2².', 'Para hallar 2⁵ módulo 3, reduce también el exponente módulo 3: 2⁵ ≡ 2².'], because: ['Everything else gets reduced mod 3, why not the exponent?', 'Todo lo demás se reduce módulo 3, ¿por qué no el exponente?'] },
      B: { who: C.pavesa, say: ['Reduce the exponent mod φ(3) = 2 instead: 2⁵ ≡ 2¹.', 'Reduce el exponente módulo φ(3) = 2: 2⁵ ≡ 2¹.'], because: ['My lamps cycle with length φ(m), not m.', 'Mis faroles dan la vuelta con longitud φ(m), no m.'] },
      verdict: 'B',
      vars: [['a', 2], ['e', 5], ['m', 3]], gen: () => { const m = pick([5, 7, 9, 10, 11, 13]); let a; do { a = rnd(2, 12); } while (gcd(a, m) !== 1); return { a, e: rnd(5, 40), m }; },
      test: ({ a, e, m }) => {
        if (m < 2 || e < 0) return { A: na('Pick m ≥ 2 and e ≥ 0.', 'Elige m ≥ 2 y e ≥ 0.'), B: na('Pick m ≥ 2 and e ≥ 0.', 'Elige m ≥ 2 y e ≥ 0.') };
        const t = powmod(a, e, m), ea = e % m, ra = powmod(a, ea, m), f = phi(m), eb = e % f, rb = powmod(a, eb, m);
        const head = [`Truth: ${a}^${e} ≡ ${t} (mod ${m}).`, `Verdad: ${a}^${e} ≡ ${t} (mód ${m}).`];
        const A = ra === t ? ok(`${a}^${ea} ≡ ${ra}: matches here.`, `${a}^${ea} ≡ ${ra}: coincide aquí.`) : no(`${a}^${ea} ≡ ${ra}, not ${t}.`, `${a}^${ea} ≡ ${ra}, no ${t}.`);
        const B = gcd(a, m) !== 1 ? na(`gcd(${a}, ${m}) ≠ 1, so Pavesa's rule says nothing.`, `mcd(${a}, ${m}) ≠ 1, así que la regla de Pavesa no dice nada.`) : rb === t ? ok(`φ(${m}) = ${f}; ${a}^${eb} ≡ ${rb}.`, `φ(${m}) = ${f}; ${a}^${eb} ≡ ${rb}.`) : no(`${a}^${eb} ≡ ${rb}.`, `${a}^${eb} ≡ ${rb}.`);
        return { A, B, more: head };
      },
      why: ['Powers of a cycle with a length that divides φ(m) when gcd(a, m) = 1 (Euler\'s theorem, Chapter 8): a^φ(m) ≡ 1, so exponents can be reduced mod φ(m). They don\'t cycle with length m: 2⁵ = 32 ≡ 2 (mod 3), but 2² = 4 ≡ 1. Bases live on the m-clock; exponents live on the φ(m)-clock.',
            'Las potencias de a dan la vuelta con una longitud que divide a φ(m) cuando mcd(a, m) = 1 (teorema de Euler, capítulo 8): a^φ(m) ≡ 1, así que los exponentes se reducen módulo φ(m). No dan la vuelta con longitud m: 2⁵ = 32 ≡ 2 (mód 3), pero 2² = 4 ≡ 1. Las bases viven en el reloj de m; los exponentes, en el reloj de φ(m).'],
      treaty: [
        { t: ['Exponents can be reduced mod m when m is prime.', 'Los exponentes se reducen módulo m cuando m es primo.'], fb: ['3 is prime and 2⁵ ≢ 2² (mod 3).', '3 es primo y 2⁵ ≢ 2² (mód 3).'] },
        { t: ['Exponents can never be reduced.', 'Los exponentes nunca se pueden reducir.'], fb: ['2⁵ ≡ 2¹ (mod 3) works, and Euler says why.', '2⁵ ≡ 2¹ (mód 3) funciona, y Euler dice por qué.'] },
        { ok: true, t: ['When gcd(a, m) = 1, exponents can be reduced mod φ(m) (Euler), not mod m.', 'Cuando mcd(a, m) = 1, los exponentes se reducen módulo φ(m) (Euler), no módulo m.'] }
      ], proof: lab(8) },

    /* ---------------- Chapter 9 ---------------- */
    { id: 'tide', ch: 9, topic: ['Undoing a tide', 'Deshacer una marea'],
      A: { who: C.ola, say: ['On the pq-clock, the tide m ↦ mᵉ can be undone exactly when gcd(e, (p − 1)(q − 1)) = 1.', 'En el reloj de pq, la marea m ↦ mᵉ se puede deshacer exactamente cuando mcd(e, (p − 1)(q − 1)) = 1.'], because: ['Then e has an inverse d on the φ-clock, and otherwise two beads collide.', 'Entonces e tiene un inverso d en el reloj de φ, y si no, dos cuentas chocan.'] },
      B: { who: C.perla, say: ['Every tide can be undone, as long as e shares no factor with n.', 'Toda marea se puede deshacer, siempre que e no comparta factores con n.'], because: ['Powers only move beads around the ring.', 'Las potencias solo mueven las cuentas por el anillo.'] },
      verdict: 'A',
      vars: [['p', 3], ['q', 11], ['e', 5]], gen: () => { const p = pick([2, 3, 5, 7, 11, 13]); let q; do { q = pick([2, 3, 5, 7, 11, 13, 17]); } while (q === p); return { p, q, e: rnd(2, 15) }; },
      test: ({ p, q, e }) => {
        if (!isPrime(p) || !isPrime(q) || p === q || e < 1) return { A: na('Pick two different primes p, q and e ≥ 1.', 'Elige dos primos distintos p, q y e ≥ 1.'), B: na('Pick two different primes p, q and e ≥ 1.', 'Elige dos primos distintos p, q y e ≥ 1.') };
        const n = p * q, f = (p - 1) * (q - 1), hit = new Set(); for (let m = 0; m < n; m++) hit.add(powmod(m, e, n));
        const sh = hit.size === n, line = `On the ${n}-clock, m ↦ m^${e} hits ${hit.size} of ${n} posts`, lineEs = `En el reloj de ${n}, m ↦ m^${e} llega a ${hit.size} de ${n} postes`;
        const A = (gcd(e, f) === 1) === sh ? ok(`${line}; gcd(${e}, ${f}) = ${gcd(e, f)}.`, `${lineEs}; mcd(${e}, ${f}) = ${gcd(e, f)}.`) : no(`${line}.`, `${lineEs}.`);
        const B = gcd(e, n) !== 1 ? na(`gcd(${e}, ${n}) ≠ 1, so Perla's rule says nothing.`, `mcd(${e}, ${n}) ≠ 1, así que la regla de Perla no dice nada.`) : sh ? ok(`${line}: a shuffle.`, `${lineEs}: una permutación.`) : no(`${line}: beads collide, though gcd(${e}, ${n}) = 1.`, `${lineEs}: las cuentas chocan, aunque mcd(${e}, ${n}) = 1.`);
        return { A, B };
      },
      why: ['If gcd(e, φ) = 1, Euclid backwards gives d with ed ≡ 1 (mod φ), and Theorem 9.2 says the tide d brings every bead home. If a prime r divides e and p − 1, a bead x ≢ 1 with xʳ ≡ 1 exists, so xᵉ ≡ 1ᵉ: two beads collide. Being coprime to n is about the beads, not the exponent: on the 33-clock, gcd(5, 33) = 1, yet 4⁵ ≡ 1⁵ ≡ 1.',
            'Si mcd(e, φ) = 1, Euclides hacia atrás da d con ed ≡ 1 (mód φ), y el Teorema 9.2 dice que la marea d devuelve toda cuenta a casa. Si un primo r divide a e y a p − 1, existe una cuenta x ≢ 1 con xʳ ≡ 1, así que xᵉ ≡ 1ᵉ: dos cuentas chocan. Ser coprimo con n tiene que ver con las cuentas, no con el exponente: en el reloj de 33, mcd(5, 33) = 1, y aun así 4⁵ ≡ 1⁵ ≡ 1.'],
      treaty: [
        { t: ['Every odd tide can be undone.', 'Toda marea impar se puede deshacer.'], fb: ['5 is odd, and 4⁵ ≡ 1⁵ (mod 33).', '5 es impar, y 4⁵ ≡ 1⁵ (mód 33).'] },
        { ok: true, t: ['On the pq-clock (p ≠ q primes), m ↦ mᵉ can be undone exactly when gcd(e, (p − 1)(q − 1)) = 1; the return tide is d = e⁻¹ mod (p − 1)(q − 1).', 'En el reloj de pq (p ≠ q primos), m ↦ mᵉ se puede deshacer exactamente cuando mcd(e, (p − 1)(q − 1)) = 1; la marea de vuelta es d = e⁻¹ mód (p − 1)(q − 1).'] },
        { t: ['A tide can be undone exactly when gcd(e, n) = 1.', 'Una marea se puede deshacer exactamente cuando mcd(e, n) = 1.'], fb: ['gcd(5, 33) = 1, but the tide 5 is not a shuffle of the 33-clock.', 'mcd(5, 33) = 1, pero la marea 5 no permuta el reloj de 33.'] }
      ], proof: lab(9) }
  ];

  /* Some cases are written with the right creature second but shown with it first, so that
     "the second creature is right" is not a pattern students can learn instead of the math. */
  const SWAP = ['odd', 'book', 'lcm', 'coprime'];
  CASES.forEach(c => {
    if (!SWAP.includes(c.id)) return;
    [c.A, c.B] = [c.B, c.A];
    c.verdict = { A: 'B', B: 'A' }[c.verdict] || c.verdict;
    const t = c.test; c.test = (v, T) => { const r = t(v, T); return Object.assign({}, r, { A: r.B, B: r.A }); };
  });
  MW.court = { CASES, H };
})();
