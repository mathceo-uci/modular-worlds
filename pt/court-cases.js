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
    lumi: { en: 'Lumi (Parejito)', es: 'Lumi, el Parejito', img: img(0) },
    nox: { en: 'Nox (Parejito)', es: 'Nox, el Parejito', img: img(0) },
    plic: { en: 'Plic (Gotita)', es: 'Plic, la Gotita', img: img(1) },
    ploc: { en: 'Ploc (Gotita)', es: 'Ploc, la Gotita', img: img(1) },
    espira: { en: 'Espira (Amonita)', es: 'Espira, la Amonita', img: img(2) },
    concha: { en: 'Concha (Amonita)', es: 'Concha, la Amonita', img: img(2) },
    chispa: { en: 'Chispa (besouro-faísca)', es: 'Chispa, el escarabajo chispa', img: img(3) },
    brasa: { en: 'Brasa (besouro-faísca)', es: 'Brasa, el escarabajo chispa', img: img(3) },
    pinza: { en: 'Pinza (caranguejo sem troco)', es: 'Pinza, el cangrejo sin cambio', img: img(4) },
    tenaza: { en: 'Tenaza (caranguejo sem troco)', es: 'Tenaza, el cangrejo sin cambio', img: img(4) },
    roca: { en: 'Roca (cabra de pedra)', es: 'Roca, la cabra de piedra', img: img(5) },
    guijarro: { en: 'Guijarro (cabra de pedra)', es: 'Guijarro, la cabra de piedra', img: img(5) },
    tic: { en: 'Tic (caranguejo-relógio)', es: 'Tic, el cangrejo reloj', img: img(6) },
    tac: { en: 'Tac (caranguejo-relógio)', es: 'Tac, el cangrejo reloj', img: img(6) },
    trece: { en: 'Trece (cigarra)', es: 'Trece, la cigarra', img: img(7) },
    dieci: { en: 'Diecisiete (cigarra)', es: 'Diecisiete, la cigarra', img: img(7) },
    mecha: { en: 'Mecha (mariposa do farol)', es: 'Mecha, la polilla del faro', img: img(8) },
    pavesa: { en: 'Pavesa (mariposa do farol)', es: 'Pavesa, la polilla del faro', img: img(8) },
    perla: { en: 'Perla (água-viva da maré)', es: 'Perla, la medusa de marea', img: img(9) },
    ola: { en: 'Ola (água-viva da maré)', es: 'Ola, la medusa de marea', img: img(9) }
  };
  const lab = (ch, en, es) => ({ href: `lab.html#ch${ch}`, en: en || `Laboratório de Demonstrações, Capítulo ${ch}`, es: es || `Laboratorio de Pruebas, capítulo ${ch}` });

  const CASES = [
    /* ---------------- Chapter 0 ---------------- */
    { id: 'odd', ch: 0, topic: ['Ímpar mais ímpar', 'Impar más impar'],
      A: { who: C.lumi, say: ['Ímpar + ímpar é ímpar. Dois escuros juntos continuam escuros.', 'Impar + impar es impar. Dos oscuros juntos siguen oscuros.'], because: ['3 + 5… bom, parece ímpar.', '3 + 5… bueno, se siente impar.'] },
      B: { who: C.nox, say: ['Ímpar × ímpar é ímpar.', 'Impar × impar es impar.'], because: ['3 × 5 = 15, 7 × 9 = 63. Sempre sobra um escuro.', '3 × 5 = 15, 7 × 9 = 63. Siempre queda uno oscuro.'] },
      verdict: 'B',
      vars: [['a', 3], ['b', 5]], gen: () => ({ a: 2 * rnd(0, 20) + 1, b: 2 * rnd(0, 20) + 1 }),
      test: ({ a, b }) => {
        if (a % 2 === 0 || b % 2 === 0) return { A: na('Lumi só fala de dois números ímpares.', 'Lumi solo habla de dos números impares.'), B: na('Nox só fala de dois números ímpares.', 'Nox solo habla de dos números impares.') };
        const s = a + b, p = a * b;
        return { A: s % 2 ? ok(`${a} + ${b} = ${s} é ímpar.`, `${a} + ${b} = ${s} es impar.`) : no(`${a} + ${b} = ${s} é par.`, `${a} + ${b} = ${s} es par.`),
                 B: p % 2 ? ok(`${a} × ${b} = ${p} é ímpar.`, `${a} × ${b} = ${p} es impar.`) : no(`${a} × ${b} = ${p} é par.`, `${a} × ${b} = ${p} es par.`) };
      },
      why: ['Cada número ímpar tem um vaga-lume sobrando depois de formar os pares; juntas, as duas sobras formam um par, então ímpar + ímpar é par: (2m + 1) + (2k + 1) = 2(m + k + 1). Num produto, (2m + 1)(2k + 1) = 2(2mk + m + k) + 1, sobra um. Lumi pegou um fato verdadeiro sobre produtos e o levou para as somas.',
            'Cada impar tiene una luciérnaga sobrante al emparejar; juntas, las dos sobrantes forman una pareja, así que impar + impar es par: (2m + 1) + (2k + 1) = 2(m + k + 1). En un producto, (2m + 1)(2k + 1) = 2(2mk + m + k) + 1, sobra una. Lumi tomó un hecho cierto de los productos y lo llevó a las sumas.'],
      treaty: [
        { ok: true, t: ['Ímpar + ímpar é par, e ímpar × ímpar é ímpar.', 'Impar + impar es par, e impar × impar es impar.'] },
        { t: ['Ímpar + ímpar é ímpar quando os números são grandes o bastante.', 'Impar + impar es impar cuando los números son bastante grandes.'], fb: ['Teste 101 + 103 na bancada.', 'Prueba 101 + 103 en el banco.'] },
        { t: ['Somas e produtos de números ímpares são ambos ímpares.', 'Las sumas y los productos de impares son ambos impares.'], fb: ['Uma pedra derruba isso: 1 + 1 = 2.', 'Una piedra lo rompe: 1 + 1 = 2.'] }
      ], proof: { href: 'ch0.html', en: 'Capítulo 0', es: 'Capítulo 0' } },

    { id: 'square', ch: 0, topic: ['Quadrados pares', 'Cuadrados pares'],
      A: { who: C.nox, say: ['Se n² é par, então n é par.', 'Si n² es par, entonces n es par.'], because: ['Um n ímpar dá um n² ímpar, então um quadrado par tem que vir de um n par.', 'Un n impar da un n² impar, así que un cuadrado par viene de un n par.'] },
      B: { who: C.lumi, say: ['O mesmo com 4: se 4 divide n², então 4 divide n.', 'Igual con 4: si 4 divide a n², entonces 4 divide a n.'], because: ['16 = 4², 64 = 8², 144 = 12². Sempre!', '16 = 4², 64 = 8², 144 = 12². ¡Siempre!'] },
      verdict: 'A',
      vars: [['n', 8]], gen: () => ({ n: rnd(1, 30) }),
      test: ({ n }) => {
        const q = n * n;
        const A = q % 2 ? na(`${n}² = ${q} é ímpar, então a regra de Nox não diz nada.`, `${n}² = ${q} es impar, así que la regla de Nox no dice nada.`) : (n % 2 ? no(`${q} é par, mas ${n} é ímpar.`, `${q} es par pero ${n} es impar.`) : ok(`${q} é par, e também é par o ${n}.`, `${q} es par y ${n} también.`));
        const B = q % 4 ? na(`4 não divide ${q}.`, `4 no divide a ${q}.`) : (n % 4 ? no(`4 divide ${q} mas não ${n}.`, `4 divide a ${q} pero no a ${n}.`) : ok(`4 divide ${q} e ${n}.`, `4 divide a ${q} y a ${n}.`));
        return { A, B };
      },
      why: ['Nox tem razão: se n fosse ímpar, n² seria ímpar. Lumi só conferiu múltiplos de 4. Teste n = 2: 4 divide 4, mas não divide 2. O que 4 | n² dá de verdade é 2 | n. A regra “p | n² ⇒ p | n” vale para primos p (Capítulo 5), e 4 não é primo.',
            'Nox tiene razón: si n fuera impar, n² sería impar. Lumi solo revisó múltiplos de 4. Prueba n = 2: 4 divide a 4 pero no a 2. Lo que 4 | n² da de verdad es 2 | n. La regla "p | n² ⇒ p | n" funciona para primos p (capítulo 5), y 4 no es primo.'],
      treaty: [
        { t: ['Se 4 divide n² e n > 2, então 4 divide n.', 'Si 4 divide a n² y n > 2, entonces 4 divide a n.'], fb: ['Teste n = 6 na bancada.', 'Prueba n = 6 en el banco.'] },
        { ok: true, t: ['Se n² é par, n é par; se 4 divide n², só descobrimos que n é par.', 'Si n² es par, n es par; si 4 divide a n², solo sabemos que n es par.'] },
        { t: ['Se n² é par, então 4 divide n.', 'Si n² es par, entonces 4 divide a n.'], fb: ['n = 2 de novo: 4 é par, mas 4 não divide 2.', 'Otra vez n = 2: 4 es par, pero 4 no divide a 2.'] }
      ], proof: { href: 'ch0.html', en: 'Capítulo 0', es: 'Capítulo 0' } },

    /* ---------------- Chapter 1 ---------------- */
    { id: 'remainder', ch: 1, topic: ['Restos negativos', 'Residuos negativos'],
      A: { who: C.plic, say: ['−17 ÷ 5 deixa resto −2.', '−17 ÷ 5 deja residuo −2.'], because: ['−17 = 5 · (−3) − 2. Minha calculadora diz −17 % 5 = −2.', '−17 = 5 · (−3) − 2. Mi calculadora dice −17 % 5 = −2.'] },
      B: { who: C.ploc, say: ['Não, o resto é 3.', 'No, el residuo es 3.'], because: ['−17 = 5 · (−4) + 3, e restos não podem ser negativos.', '−17 = 5 · (−4) + 3, y los residuos no pueden ser negativos.'] },
      verdict: 'B',
      vars: [['n', -17], ['d', 5]], gen: () => ({ n: rnd(-60, 60), d: rnd(2, 12) }),
      test: ({ n, d }) => {
        if (d < 1) return { A: na('Escolha d ≥ 1.', 'Elige d ≥ 1.'), B: na('Escolha d ≥ 1.', 'Elige d ≥ 1.') };
        const qa = Math.trunc(n / d), ra = n - qa * d, qb = Math.floor(n / d), rb = n - qb * d;
        const show = (q, r) => `${n} = ${d} · (${q}) + ${r}`;
        const okr = r => r >= 0 && r < d;
        return { A: okr(ra) ? ok(`${show(qa, ra)}, e 0 ≤ ${ra} < ${d}.`, `${show(qa, ra)}, y 0 ≤ ${ra} < ${d}.`) : no(`${show(qa, ra)}, mas ${ra} é negativo.`, `${show(qa, ra)}, pero ${ra} es negativo.`),
                 B: ok(`${show(qb, rb)}, e 0 ≤ ${rb} < ${d}.`, `${show(qb, rb)}, y 0 ≤ ${rb} < ${d}.`),
                 more: [`Mesmo lugar no relógio de ${d}? ${ra} − ${rb} = ${ra - rb}, um múltiplo de ${d}.`, `¿El mismo lugar en el reloj de ${d}? ${ra} − ${rb} = ${ra - rb}, un múltiplo de ${d}.`] };
      },
      why: ['O algoritmo da divisão (Capítulo 1) garante exatamente um resto r com 0 ≤ r < d, e para −17 e 5 ele é 3. Plic não errou a conta: −2 e 3 diferem por 5, então são o mesmo lugar no relógio de 5. Plic só usou outra regra. Cuidado: as linguagens de programação também discordam. Python dá −17 % 5 = 3, enquanto JavaScript e C dão −2.',
            'El algoritmo de la división (capítulo 1) promete exactamente un residuo r con 0 ≤ r < d, y para −17 y 5 es 3. Plic no se equivocó en la cuenta: −2 y 3 difieren en 5, así que son el mismo lugar en el reloj de 5. Plic solo usó otra regla. Ojo: los lenguajes de programación tampoco se ponen de acuerdo. Python da −17 % 5 = 3, mientras que JavaScript y C dan −2.'],
      treaty: [
        { ok: true, t: ['O resto de −17 ÷ 5 é 3, porque 0 ≤ 3 < 5; −2 indica o mesmo lugar no relógio de 5, mas não é o resto.', 'El residuo de −17 ÷ 5 es 3, porque 0 ≤ 3 < 5; −2 nombra el mismo lugar en el reloj de 5 pero no es el residuo.'] },
        { t: ['Números negativos têm restos negativos.', 'Los números negativos tienen residuos negativos.'], fb: ['Então −15 ÷ 5 também deixaria um resto negativo. Deixa 0.', 'Entonces −15 ÷ 5 también dejaría un residuo negativo. Deja 0.'] },
        { t: ['Só números positivos podem ser divididos com resto.', 'Solo los números positivos se pueden dividir con residuo.'], fb: ['Ploc acabou de fazer isso: −17 = 5 · (−4) + 3.', 'Ploc acaba de hacerlo: −17 = 5 · (−4) + 3.'] }
      ], proof: lab(1) },

    { id: 'book', ch: 1, topic: ['Somando números do Livro', 'Sumar números del Libro'],
      A: { who: C.plic, say: ['Some dois números do Livro (4m + 1) e você obtém um número do Livro.', 'Suma dos números del Libro (4m + 1) y obtienes un número del Libro.'], because: ['Quando duas gotitas se juntam, continuam gotitas.', 'Cuando dos gotitas se juntan, siguen siendo gotitas.'] },
      B: { who: C.ploc, say: ['Multiplique dois números do Livro e você obtém um número do Livro.', 'Multiplica dos números del Libro y obtienes un número del Libro.'], because: ['9 × 13 = 117 = 4 · 29 + 1.', '9 × 13 = 117 = 4 · 29 + 1.'] },
      verdict: 'B',
      vars: [['a', 9], ['b', 13]], gen: () => ({ a: 4 * rnd(1, 15) + 1, b: 4 * rnd(1, 15) + 1 }),
      test: ({ a, b }) => {
        if (mod(a, 4) !== 1 || mod(b, 4) !== 1) { const m = na('Os dois números precisam deixar resto 1 na divisão por 4.', 'Ambos números deben dejar residuo 1 al dividir entre 4.'); return { A: m, B: m }; }
        const s = a + b, p = a * b;
        return { A: mod(s, 4) === 1 ? ok(`${s} deixa resto 1.`, `${s} deja residuo 1.`) : no(`${a} + ${b} = ${s} deixa resto ${mod(s, 4)} na divisão por 4.`, `${a} + ${b} = ${s} deja residuo ${mod(s, 4)} al dividir entre 4.`),
                 B: ok(`${a} × ${b} = ${p} = 4 · ${(p - 1) / 4} + 1.`, `${a} × ${b} = ${p} = 4 · ${(p - 1) / 4} + 1.`) };
      },
      why: ['(4m + 1) + (4k + 1) = 4(m + k) + 2 sempre deixa resto 2, então Plic nunca tem razão. (4m + 1)(4k + 1) = 4(4mk + m + k) + 1, então Ploc sempre tem. É por isso que o Livro da Água trata de multiplicar moléculas, não de somá-las.',
            '(4m + 1) + (4k + 1) = 4(m + k) + 2 siempre deja residuo 2, así que Plic nunca acierta. (4m + 1)(4k + 1) = 4(4mk + m + k) + 1, así que Ploc siempre acierta. Por eso el Libro del Agua trata de multiplicar moléculas, no de sumarlas.'],
      treaty: [
        { t: ['Os números do Livro são fechados para a soma e a multiplicação.', 'Los números del Libro son cerrados bajo la suma y la multiplicación.'], fb: ['9 + 13 = 22 não é um número do Livro.', '9 + 13 = 22 no es un número del Libro.'] },
        { t: ['Somas de números do Livro são números do Livro quando os dois são grandes.', 'Las sumas de números del Libro son del Libro cuando ambos son grandes.'], fb: ['A soma sempre deixa resto 2, grande ou não.', 'La suma siempre deja residuo 2, grande o no.'] },
        { ok: true, t: ['Um produto de números do Livro é um número do Livro; a soma de dois deixa resto 2.', 'Un producto de números del Libro es del Libro; la suma de dos deja residuo 2.'] }
      ], proof: lab(1) },

    /* ---------------- Chapter 2 ---------------- */
    { id: 'lcm', ch: 2, topic: ['Dois divisores, um produto', 'Dos divisores, un producto'],
      A: { who: C.espira, say: ['4 | c e 6 | c, então 24 | c. Em geral: a | c e b | c dão ab | c.', '4 | c y 6 | c, así que 24 | c. En general: a | c y b | c dan ab | c.'], because: ['3 | 15 e 5 | 15, e 15 | 15. Funciona sempre.', '3 | 15 y 5 | 15, y 15 | 15. Funciona siempre.'] },
      B: { who: C.concha, say: ['a | c e b | c só dão mmc(a, b) | c.', 'a | c y b | c solo dan mcm(a, b) | c.'], because: ['Minhas câmaras se repetem a cada mmc.', 'Mis cámaras se repiten cada mcm.'] },
      verdict: 'B',
      vars: [['a', 4], ['b', 6], ['c', 12]], gen: () => { const a = rnd(2, 12), b = rnd(2, 12); return { a, b, c: lcm(a, b) * rnd(1, 3) }; },
      test: ({ a, b, c }) => {
        if (!a || !b || c % a || c % b) { const m = na(`Escolha c com ${a} | c e ${b} | c.`, `Elige c con ${a} | c y ${b} | c.`); return { A: m, B: m }; }
        const L = lcm(a, b);
        return { A: c % (a * b) ? no(`${a} · ${b} = ${a * b} não divide ${c}.`, `${a} · ${b} = ${a * b} no divide a ${c}.`) : ok(`${a * b} divide ${c}.`, `${a * b} divide a ${c}.`),
                 B: ok(`lcm(${a}, ${b}) = ${L} divide ${c}.`, `mcm(${a}, ${b}) = ${L} divide a ${c}.`), more: [`gcd(${a}, ${b}) = ${gcd(a, b)}.`, `mcd(${a}, ${b}) = ${gcd(a, b)}.`] };
      },
      why: ['Concha tem razão: todo múltiplo comum é múltiplo do mmc (Capítulo 2). Os exemplos de Espira tinham todos mdc(a, b) = 1, e aí mmc(a, b) = ab, então a regra de Espira é verdadeira nesse hábitat. 4 e 6 compartilham um 2: 12 é múltiplo dos dois, e 24 não o divide.',
            'Concha tiene razón: todo múltiplo común es múltiplo del mcm (capítulo 2). Los ejemplos de Espira tenían todos mcd(a, b) = 1, y entonces mcm(a, b) = ab, así que la regla de Espira es cierta en ese hábitat. 4 y 6 comparten un 2: 12 es múltiplo de ambos y 24 no lo divide.'],
      treaty: [
        { ok: true, t: ['Se a | c e b | c, então mmc(a, b) | c; logo ab | c quando mdc(a, b) = 1.', 'Si a | c y b | c, entonces mcm(a, b) | c; así que ab | c cuando mcd(a, b) = 1.'] },
        { t: ['Se a | c e b | c, então ab | c sempre que a ≠ b.', 'Si a | c y b | c, entonces ab | c siempre que a ≠ b.'], fb: ['4 ≠ 6, e mesmo assim 24 não divide 12.', '4 ≠ 6, y aun así 24 no divide a 12.'] },
        { t: ['Se a | c e b | c, então a + b | c.', 'Si a | c y b | c, entonces a + b | c.'], fb: ['2 | 6 e 3 | 6, mas 5 não divide 6.', '2 | 6 y 3 | 6, pero 5 no divide a 6.'] }
      ], proof: lab(2) },

    { id: 'coprime', ch: 2, topic: ['Ser coprimo é contagioso?', '¿Ser coprimos se contagia?'],
      A: { who: C.concha, say: ['mdc(a, b) = 1 e mdc(b, c) = 1, então mdc(a, c) = 1.', 'mcd(a, b) = 1 y mcd(b, c) = 1, así que mcd(a, c) = 1.'], because: ['Como amigos de amigos: se a se dá bem com b, e b com c…', 'Como amigos de amigos: si a se lleva bien con b y b con c…'] },
      B: { who: C.espira, say: ['mdc(a, b) = 1 e mdc(a, c) = 1, então mdc(a, bc) = 1.', 'mcd(a, b) = 1 y mcd(a, c) = 1, así que mcd(a, bc) = 1.'], because: ['a não compartilha nada com b nem com c, então nada com o produto deles.', 'a no comparte nada con b ni con c, así que nada con su producto.'] },
      verdict: 'B',
      vars: [['a', 6], ['b', 5], ['c', 9]], gen: () => ({ a: rnd(2, 30), b: pick([5, 7, 11, 13, 1]), c: rnd(2, 30) }),
      test: ({ a, b, c }) => {
        const A = gcd(a, b) !== 1 || gcd(b, c) !== 1 ? na(`Precisa de mdc(a, b) = mdc(b, c) = 1; aqui eles são ${gcd(a, b)} e ${gcd(b, c)}.`, `Necesita mcd(a, b) = mcd(b, c) = 1; aquí son ${gcd(a, b)} y ${gcd(b, c)}.`)
          : gcd(a, c) === 1 ? ok(`gcd(${a}, ${c}) = 1.`, `mcd(${a}, ${c}) = 1.`) : no(`gcd(${a}, ${c}) = ${gcd(a, c)}.`, `mcd(${a}, ${c}) = ${gcd(a, c)}.`);
        const B = gcd(a, b) !== 1 || gcd(a, c) !== 1 ? na(`Precisa de mdc(a, b) = mdc(a, c) = 1; aqui eles são ${gcd(a, b)} e ${gcd(a, c)}.`, `Necesita mcd(a, b) = mcd(a, c) = 1; aquí son ${gcd(a, b)} y ${gcd(a, c)}.`)
          : ok(`gcd(${a}, ${b * c}) = ${gcd(a, b * c)}.`, `mcd(${a}, ${b * c}) = ${gcd(a, b * c)}.`);
        return { A, B };
      },
      why: ['Ser coprimo não passa adiante numa corrente: 6 e 5 são coprimos, 5 e 9 são coprimos, e 6 e 9 compartilham um 3. O número do meio não diz nada sobre as pontas. A regra de Espira é verdadeira: um primo que divide a e bc dividiria b ou c (lema de Euclides, Capítulo 5), ou use Bézout (Capítulo 3).',
            'Ser coprimos no se pasa por una cadena: 6 y 5 son coprimos, 5 y 9 son coprimos, y 6 y 9 comparten un 3. El número del medio no dice nada de los extremos. La regla de Espira es cierta: un primo que divida a a y a bc dividiría a b o a c (lema de Euclides, capítulo 5), o usa Bézout (capítulo 3).'],
      treaty: [
        { t: ['Ser coprimo passa adiante em correntes de números ímpares.', 'Ser coprimos se pasa por cadenas de números impares.'], fb: ['3, 5, 9 são ímpares, e mdc(3, 9) = 3.', '3, 5, 9 son impares, y mcd(3, 9) = 3.'] },
        { ok: true, t: ['Coprimo com b e com c significa coprimo com bc; mas ser coprimo não passa adiante numa corrente a, b, c.', 'Coprimo con b y con c implica coprimo con bc; pero ser coprimos no se pasa por una cadena a, b, c.'] },
        { t: ['Se a e c são ambos coprimos com b, então são coprimos entre si.', 'Si a y c son coprimos con b, entonces son coprimos entre sí.'], fb: ['Essa é de novo a regra de Concha: 6, 5, 9.', 'Es otra vez la regla de Concha: 6, 5, 9.'] }
      ], proof: lab(2) },

    { id: 'three', ch: 2, topic: ['mdc · mmc para três', 'mcd · mcm para tres'],
      A: { who: C.espira, say: ['mdc(a, b) · mmc(a, b) = ab.', 'mcd(a, b) · mcm(a, b) = ab.'], because: ['mdc(4, 6) · mmc(4, 6) = 2 · 12 = 24 = 4 · 6.', 'mcd(4, 6) · mcm(4, 6) = 2 · 12 = 24 = 4 · 6.'] },
      B: { who: C.concha, say: ['E para três: mdc(a, b, c) · mmc(a, b, c) = abc.', 'Y para tres: mcd(a, b, c) · mcm(a, b, c) = abc.'], because: ['mdc(2, 3, 5) · mmc(2, 3, 5) = 1 · 30 = 30 = 2 · 3 · 5.', 'mcd(2, 3, 5) · mcm(2, 3, 5) = 1 · 30 = 30 = 2 · 3 · 5.'] },
      verdict: 'A',
      vars: [['a', 2], ['b', 3], ['c', 5]], gen: () => ({ a: rnd(2, 12), b: rnd(2, 12), c: rnd(2, 12) }),
      test: ({ a, b, c }) => {
        const g2 = gcd(a, b), l2 = lcm(a, b), g3 = gcd(g2, c), l3 = lcm(l2, c);
        return { A: ok(`${g2} · ${l2} = ${g2 * l2} = ${a} · ${b}.`, `${g2} · ${l2} = ${g2 * l2} = ${a} · ${b}.`),
                 B: g3 * l3 === a * b * c ? ok(`${g3} · ${l3} = ${g3 * l3} = ${a} · ${b} · ${c}.`, `${g3} · ${l3} = ${g3 * l3} = ${a} · ${b} · ${c}.`) : no(`${g3} · ${l3} = ${g3 * l3}, mas ${a} · ${b} · ${c} = ${a * b * c}.`, `${g3} · ${l3} = ${g3 * l3}, pero ${a} · ${b} · ${c} = ${a * b * c}.`) };
      },
      why: ['Para dois números, a menor potência de cada primo vai para o mdc e a maior para o mmc, então juntos eles usam cada fator exatamente uma vez. Com três números, a potência do meio de cada primo se perde. Teste 2, 2, 2: mdc · mmc = 2 · 2 = 4, mas o produto é 8. A regra de Concha mora onde a, b, c são coprimos dois a dois.',
            'Con dos números, la potencia menor de cada primo va al mcd y la mayor al mcm, así que juntos usan cada factor exactamente una vez. Con tres números se pierde la potencia del medio. Prueba 2, 2, 2: mcd · mcm = 2 · 2 = 4, pero el producto es 8. La regla de Concha vive donde a, b, c son coprimos dos a dos.'],
      treaty: [
        { ok: true, t: ['mdc · mmc = ab para dois números; para três, mdc · mmc = abc quando eles são coprimos dois a dois, mas não em geral.', 'mcd · mcm = ab para dos números; para tres, mcd · mcm = abc cuando son coprimos dos a dos, pero no en general.'] },
        { t: ['Funciona para três números quando são todos pares.', 'Funciona para tres números cuando todos son pares.'], fb: ['2, 2, 2 são todos pares: 4 ≠ 8.', '2, 2, 2 son todos pares: 4 ≠ 8.'] },
        { t: ['Também falha para dois números, quando eles compartilham um fator.', 'También falla para dos números cuando comparten un factor.'], fb: ['4 e 6 compartilham um 2, e 2 · 12 = 24 = 4 · 6 continua valendo.', '4 y 6 comparten un 2, y 2 · 12 = 24 = 4 · 6 sigue valiendo.'] }
      ], proof: lab(2) },

    /* ---------------- Chapter 3 ---------------- */
    { id: 'bezout', ch: 3, topic: ['Quantos pares de Bézout?', '¿Cuántas parejas de Bézout?'],
      A: { who: C.chispa, say: ['5x + 7y = 1 tem exatamente uma solução: x = 3, y = −2.', '5x + 7y = 1 tiene exactamente una solución: x = 3, y = −2.'], because: ['Rodei o algoritmo de Euclides de trás para frente e foi isso que saiu.', 'Corrí el algoritmo de Euclides al revés y eso salió.'] },
      B: { who: C.brasa, say: ['E 6x + 9y = 1 também tem solução, se você procurar bem.', 'Y 6x + 9y = 1 también tiene solución, si buscas bien.'], because: ['6 e 9 são só um pouquinho maiores que 5 e 7. Tem que haver um jeito.', '6 y 9 son apenas un poco más grandes que 5 y 7. Tiene que haber manera.'] },
      verdict: 'neither',
      vars: [['x', 3], ['y', -2]], gen: () => ({ x: rnd(-15, 15), y: rnd(-15, 15) }),
      test: ({ x, y }) => {
        const s = 5 * x + 7 * y, t = 6 * x + 9 * y;
        const A = s !== 1 ? na(`5 · (${x}) + 7 · (${y}) = ${s}, não 1.`, `5 · (${x}) + 7 · (${y}) = ${s}, no 1.`) : (x === 3 && y === -2 ? ok('Essa é a solução de Chispa.', 'Esa es la solución de Chispa.') : no(`5 · (${x}) + 7 · (${y}) = 1 é uma solução diferente!`, `¡5 · (${x}) + 7 · (${y}) = 1 es otra solución!`));
        const B = t === 1 ? ok('6x + 9y = 1!', '¡6x + 9y = 1!') : no(`6 · (${x}) + 9 · (${y}) = ${t} = 3 · ${t / 3}. Outro múltiplo de 3.`, `6 · (${x}) + 9 · (${y}) = ${t} = 3 · ${t / 3}. Otro múltiplo de 3.`);
        return { A, B, more: ['Dica: comece de (3, −2) e mova x de −7 em −7 e y de +5 em +5.', 'Pista: empieza en (3, −2) y mueve x en −7 e y en +5.'] };
      },
      why: ['As duas estão erradas. (3 − 7t, −2 + 5t) resolve 5x + 7y = 1 para todo t inteiro, por exemplo (−4, 3): os passos −7 e +5 se cancelam, pois 5 · (−7) + 7 · 5 = 0. E 6x + 9y é sempre múltiplo de mdc(6, 9) = 3, então nunca pode ser 1 (Bézout, Capítulo 3). Uma pedra afunda Chispa; Brasa precisa de uma demonstração, porque nenhum exemplo consegue mostrar que algo nunca acontece.',
            'Ambos se equivocan. (3 − 7t, −2 + 5t) resuelve 5x + 7y = 1 para todo entero t, por ejemplo (−4, 3): los pasos −7 y +5 se cancelan, pues 5 · (−7) + 7 · 5 = 0. Y 6x + 9y es siempre múltiplo de mcd(6, 9) = 3, así que nunca puede ser 1 (Bézout, capítulo 3). Una piedra hunde a Chispa; a Brasa hace falta una demostración, porque ningún ejemplo muestra que algo nunca pasa.'],
      treaty: [
        { t: ['5x + 7y = 1 tem exatamente duas soluções, (3, −2) e (−4, 3).', '5x + 7y = 1 tiene exactamente dos soluciones, (3, −2) y (−4, 3).'], fb: ['Dê mais um passo: (10, −7) também funciona.', 'Da otro paso: (10, −7) también sirve.'] },
        { ok: true, t: ['5x + 7y = 1 tem infinitas soluções (3 − 7t, −2 + 5t); 6x + 9y = c tem solução só quando 3 | c.', '5x + 7y = 1 tiene infinitas soluciones (3 − 7t, −2 + 5t); 6x + 9y = c tiene solución solo cuando 3 | c.'] },
        { t: ['6x + 9y = 1 tem solução se permitirmos frações, então Brasa tem razão.', '6x + 9y = 1 tiene solución si permitimos fracciones, así que Brasa tiene razón.'], fb: ['Na Forja só contam números inteiros de faíscas.', 'En la Forja solo cuentan números enteros de chispas.'] }
      ], proof: lab(3) },

    { id: 'habitat', ch: 3, also: 4, topic: ['Toda quantia, ou não?', '¿Toda cantidad, o no?'],
      A: { who: C.chispa, say: ['Com 5s e 7s dá para formar qualquer quantia.', 'Con 5 y 7 puedes formar cualquier cantidad.'], because: ['23 = 5 · 6 − 7 · 1. Eu levo faíscas para dentro ou para fora.', '23 = 5 · 6 − 7 · 1. Yo llevo chispas para dentro o para fuera.'] },
      B: { who: C.pinza, say: ['Algumas quantias nunca podem ser formadas com 5s e 7s, e 23 é a maior delas.', 'Algunas cantidades nunca se forman con 5 y 7, y 23 es la mayor de ellas.'], because: ['Eu como cincos e setes e nunca dou troco.', 'Yo como cincos y sietes y nunca doy cambio.'] },
      verdict: 'both',
      vars: [['n', 23]], gen: () => ({ n: rnd(1, 40) }),
      test: ({ n }) => {
        let x = mod(3 * n, 7), y = (n - 5 * x) / 7;
        const p = piles(n, 5, 7);
        const A = ok(`${n} = 5 · (${x}) + 7 · (${y}).`, `${n} = 5 · (${x}) + 7 · (${y}).`);
        const B = n < 1 ? na('Escolha uma quantia ≥ 1.', 'Elige una cantidad ≥ 1.') : p ? (n <= 23 ? ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]} dá para formar; não é uma das impossíveis.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]} se puede; no es de las imposibles.`) : ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]}, como Pinza diz para toda quantia acima de 23.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]}, como dice Pinza para toda cantidad mayor que 23.`))
          : (n > 23 ? no(`${n} não pode ser formada!`, `¡${n} no se puede formar!`) : ok(`Não há como formar ${n} com montes não negativos.`, `No hay forma de formar ${n} con montones no negativos.`));
        return { A, B };
      },
      why: ['As duas têm razão, em hábitats diferentes. Os besouros-faísca levam para dentro ou para fora, então contagens negativas são permitidas, e como mdc(5, 7) = 1, Bézout dá todo número inteiro (Capítulo 3). Os caranguejos sem troco nunca dão troco, então as contagens são 0 ou mais, e aí as quantias impossíveis são 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 e 23 = 5 · 7 − 5 − 7 (Capítulo 4).',
            'Ambos tienen razón, en hábitats distintos. Los escarabajos chispa llevan para dentro o para fuera, así que se permiten cantidades negativas, y como mcd(5, 7) = 1, Bézout da todo entero (capítulo 3). Los cangrejos sin cambio nunca dan cambio, así que las cantidades son 0 o más, y entonces las imposibles son 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 y 23 = 5 · 7 − 5 − 7 (capítulo 4).'],
      treaty: [
        { t: ['Uma das duas está mentindo: uma quantia ou dá para formar ou não dá.', 'Uno de los dos miente: una cantidad se puede formar o no.'], fb: ['“Dá para formar” depende das regras: com negativos, 23 = 5 · 6 − 7.', '"Se puede formar" depende de las reglas: con negativos, 23 = 5 · 6 − 7.'] },
        { ok: true, t: ['Com movimentos para dentro e para fora, todo número inteiro é 5x + 7y; com montes não negativos, 23 = 5 · 7 − 5 − 7 é a maior quantia que falha.', 'Con movimientos para dentro y para fuera todo entero es 5x + 7y; con montones no negativos, 23 = 5 · 7 − 5 − 7 es la mayor cantidad que falla.'] },
        { t: ['Os besouros só têm razão para quantias acima de 23.', 'Los escarabajos tienen razón solo para cantidades mayores que 23.'], fb: ['Com negativos permitidos, até 1 = 5 · 3 − 7 · 2 funciona.', 'Con negativos, hasta 1 = 5 · 3 − 7 · 2 funciona.'] }
      ], proof: lab(4) },

    /* ---------------- Chapter 4 ---------------- */
    { id: 'sixnine', ch: 4, topic: ['Caixas de 6 e de 9', 'Paquetes de 6 y 9'],
      A: { who: C.pinza, say: ['Com 5s e 7s, toda quantia de 24 para cima pode ser formada.', 'Con 5 y 7, toda cantidad desde 24 se puede formar.'], because: ['24, 25, 26, 27, 28: cinco seguidas, depois é só somar 5s para sempre.', '24, 25, 26, 27, 28: cinco seguidas, y luego sumo 5 para siempre.'] },
      B: { who: C.tenaza, say: ['O mesmo com 6s e 9s: a partir de algum ponto, toda quantia funciona.', 'Igual con 6 y 9: a partir de algún punto, toda cantidad sale.'], because: ['Dois tipos de caixa sempre ganham no final.', 'Dos tipos de cajas siempre ganan al final.'] },
      verdict: 'A',
      vars: [['n', 40]], gen: () => ({ n: rnd(24, 80) }),
      test: ({ n }) => {
        const p = piles(n, 5, 7), q = piles(n, 6, 9);
        const A = n < 24 ? na('Pinza só fala de quantias de 24 para cima.', 'Pinza solo habla de cantidades desde 24.') : p ? ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]}.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]}.`) : no(`${n} não pode ser formada.`, `${n} no se puede formar.`);
        const B = q ? ok(`${n} = 6 · ${q[0]} + 9 · ${q[1]}.`, `${n} = 6 · ${q[0]} + 9 · ${q[1]}.`) : no(`${n} não pode ser formada com 6s e 9s${n % 3 ? ': não é múltiplo de 3' : ''}.`, `${n} no se forma con 6 y 9${n % 3 ? ': no es múltiplo de 3' : ''}.`);
        return { A, B };
      },
      why: ['Todo 6a + 9b é múltiplo de mdc(6, 9) = 3, então nenhuma quantia como 100 ou 1001 pode ser formada: não existe “a partir de algum ponto”. A regra de Tenaza mora onde os dois tamanhos são coprimos; aí toda quantia acima de ab − a − b funciona (Capítulo 4).',
            'Todo 6a + 9b es múltiplo de mcd(6, 9) = 3, así que cantidades como 100 o 1001 nunca se forman: no hay "a partir de algún punto". La regla de Tenaza vive donde los dos tamaños son coprimos; entonces toda cantidad mayor que ab − a − b funciona (capítulo 4).'],
      treaty: [
        { t: ['Com 6 e 9, toda quantia acima de 6 · 9 − 6 − 9 = 39 funciona.', 'Con 6 y 9, toda cantidad mayor que 6 · 9 − 6 − 9 = 39 funciona.'], fb: ['Teste 40 na bancada.', 'Prueba 40 en el banco.'] },
        { t: ['Quaisquer dois tamanhos de caixa formam toda quantia grande o bastante.', 'Dos tamaños de caja cualesquiera forman toda cantidad bastante grande.'], fb: ['Essa é a regra de Tenaza; o 100 a quebra para 6 e 9.', 'Es la regla de Tenaza; 100 la rompe con 6 y 9.'] },
        { ok: true, t: ['Se mdc(a, b) = 1, toda quantia acima de ab − a − b funciona; se mdc(a, b) = d > 1, só múltiplos de d podem ser formados.', 'Si mcd(a, b) = 1, toda cantidad mayor que ab − a − b funciona; si mcd(a, b) = d > 1, solo los múltiplos de d se pueden formar.'] }
      ], proof: lab(4) },

    /* ---------------- Chapter 5 ---------------- */
    { id: 'euclid', ch: 5, topic: ['Dividindo um produto', 'Dividir un producto'],
      A: { who: C.roca, say: ['Se a divide bc, então a divide b ou a divide c.', 'Si a divide a bc, entonces a divide a b o a divide a c.'], because: ['Todo rebanho que já conheci funciona assim.', 'Todos los rebaños que he conocido funcionan así.'] },
      B: { who: C.guijarro, say: ['Só quando a é primo: p | bc significa p | b ou p | c.', 'Solo cuando a es primo: p | bc implica p | b o p | c.'], because: ['Uma cabra prima não pode ser dividida entre dois rebanhos.', 'Una cabra prima no se puede repartir entre dos rebaños.'] },
      verdict: 'B',
      vars: [['a', 6], ['b', 4], ['c', 9]], gen: () => { const a = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), b = rnd(2, 20); return { a, b, c: a / gcd(a, b) * rnd(1, 4) }; },
      test: ({ a, b, c }) => {
        if (!a || (b * c) % a) { const m = na(`${a} não divide ${b} · ${c} = ${b * c}.`, `${a} no divide a ${b} · ${c} = ${b * c}.`); return { A: m, B: m }; }
        const hit = b % a === 0 || c % a === 0;
        const res = hit ? ok(`${a} | ${b * c}, e ${a} divide ${b % a === 0 ? b : c}.`, `${a} | ${b * c}, y ${a} divide a ${b % a === 0 ? b : c}.`) : no(`${a} | ${b * c}, mas ${a} não divide nem ${b} nem ${c}.`, `${a} | ${b * c}, pero ${a} no divide ni a ${b} ni a ${c}.`);
        return { A: res, B: isPrime(a) ? res : na(`${a} não é primo, então a regra de Guijarro não diz nada.`, `${a} no es primo, así que la regla de Guijarro no dice nada.`) };
      },
      why: ['6 divide 4 · 9 = 36, mas não divide nem 4 nem 9: o 2 do 6 se esconde no 4 e o 3 se esconde no 9. Um primo não pode ser dividido assim, e isso é o lema de Euclides (Lema 5.4). Roca passou a vida entre cabras primas, onde a regra é verdadeira; o erro foi levá-la para um a composto.',
            '6 divide a 4 · 9 = 36 pero no divide ni a 4 ni a 9: el 2 de 6 se esconde en 4 y el 3 en 9. Un primo no se puede partir así: es el lema de Euclides (lema 5.4). Roca ha vivido entre cabras primas, donde la regla es cierta; el error fue llevarla a un a compuesto.'],
      treaty: [
        { t: ['Se a | bc, então a | b ou a | c, sempre que a for ímpar.', 'Si a | bc, entonces a | b o a | c, siempre que a sea impar.'], fb: ['9 é ímpar: 9 | 3 · 3, mas 9 não divide 3.', '9 es impar: 9 | 3 · 3 pero 9 no divide a 3.'] },
        { ok: true, t: ['Se p é primo e p | bc, então p | b ou p | c. Para qualquer a: se a | bc e mdc(a, b) = 1, então a | c.', 'Si p es primo y p | bc, entonces p | b o p | c. Para cualquier a: si a | bc y mcd(a, b) = 1, entonces a | c.'] },
        { t: ['Se a | bc, então a | b e a | c.', 'Si a | bc, entonces a | b y a | c.'], fb: ['2 | 2 · 3 e 2 não divide 3.', '2 | 2 · 3 y 2 no divide a 3.'] }
      ], proof: lab(5) },

    { id: 'unique', ch: 5, topic: ['Um rebanho ou dois?', '¿Un rebaño o dos?'],
      A: { who: C.roca, say: ['Toda rocha se parte em primos de exatamente um jeito.', 'Cada roca se agrieta en primos de una sola manera.'], because: ['64 são seis 2s. Sempre foi, sempre será.', '64 son seis 2. Siempre lo fue, siempre lo será.'] },
      B: { who: C.plic, say: ['No meu Livro, não! 441 = 9 · 49 = 21 · 21: dois rebanhos diferentes.', '¡En mi Libro no! 441 = 9 · 49 = 21 · 21: dos rebaños distintos.'], because: ['9, 21 e 49 não podem ser divididos em números do Livro.', '9, 21 y 49 no se pueden partir en números del Libro.'] },
      verdict: 'both',
      vars: [['n', 441]], gen: () => ({ n: pick([441, 693, 1089, 2205, 4 * rnd(2, 300) + 1]) }),
      test: ({ n }) => {
        if (n < 2) return { A: na('Escolha n ≥ 2.', 'Elige n ≥ 2.'), B: na('Escolha n ≥ 2.', 'Elige n ≥ 2.') };
        const A = ok(`${n} = ${dot(factor(n))}, um rebanho.`, `${n} = ${dot(factor(n))}, un rebaño.`);
        if (!isBook(n) || n > 100000) return { A, B: na(`${n} não é um número do Livro (4m + 1).`, `${n} no es un número del Libro (4m + 1).`) };
        const f = bookFacts(n), s = f.map(dot).join(' e '), se = f.map(dot).join(' y ');
        return { A, B: f.length > 1 ? ok(`No Livro: ${s}, ${f.length} rebanhos.`, `En el Libro: ${se}, ${f.length} rebaños.`) : ['na', [`No Livro: ${s}, um rebanho. Continue procurando.`, `En el Libro: ${se}, un rebaño. Sigue buscando.`]] };
      },
      why: ['As duas têm razão. A fatoração única é um teorema sobre os números inteiros (Teorema 5.5), e sua demonstração usa o lema de Euclides. No mundo do Livro só existem os números 4m + 1, o 3 e o 7 estão faltando, e 441 = 3 · 3 · 7 · 7 pode ser agrupado como (3 · 3)(7 · 7) ou (3 · 7)(3 · 7). O lema de Euclides falha ali: 21 divide 9 · 49, mas não divide nenhum dos dois.',
            'Ambos tienen razón. La factorización única es un teorema de los números enteros (teorema 5.5), y su demostración usa el lema de Euclides. En el mundo del Libro solo existen los números 4m + 1, faltan 3 y 7, y 441 = 3 · 3 · 7 · 7 se agrupa como (3 · 3)(7 · 7) o (3 · 7)(3 · 7). Allí falla el lema de Euclides: 21 divide a 9 · 49 pero no divide a ninguno.'],
      treaty: [
        { ok: true, t: ['A fatoração em primos é única nos números inteiros; no mundo do Livro, onde o 3 e o 7 não existem, ela pode falhar.', 'La factorización en primos es única en los enteros; en el mundo del Libro, donde no existen 3 y 7, puede fallar.'] },
        { t: ['Plic errou: 9 e 21 não são primos de verdade em lugar nenhum.', 'Plic se equivocó: 9 y 21 no son primos en ninguna parte.'], fb: ['No Livro eles não podem ser divididos: 3 e 7 não são números do Livro.', 'En el Libro no se pueden partir: 3 y 7 no son números del Libro.'] },
        { t: ['A fatoração é única em todo mundo, desde que usemos os primos dele.', 'La factorización es única en todo mundo, si usamos sus primos.'], fb: ['441 no Livro tem dois rebanhos de primos do Livro.', '441 en el Libro tiene dos rebaños de primos del Libro.'] }
      ], proof: lab(5) },

    { id: 'sqrt', ch: 5, topic: ['Quando parar de testar', 'Cuándo dejar de probar'],
      A: { who: C.guijarro, say: ['Para testar se n é primo, tente todo divisor até n/2.', 'Para saber si n es primo, prueba cada divisor hasta n/2.'], because: ['Nenhum divisor (exceto n) é maior que a metade de n.', 'Ningún divisor (salvo n) es mayor que la mitad de n.'] },
      B: { who: C.roca, say: ['Até √n basta.', 'Hasta √n basta.'], because: ['Os divisores vêm em pares, e um de cada par é pequeno.', 'Los divisores vienen en parejas, y uno de cada pareja es pequeño.'] },
      verdict: 'both',
      vars: [['n', 437]], gen: () => ({ n: rnd(50, 3000) }),
      test: ({ n }) => {
        if (n < 2) return { A: na('Escolha n ≥ 2.', 'Elige n ≥ 2.'), B: na('Escolha n ≥ 2.', 'Elige n ≥ 2.') };
        const run = lim => { for (let d = 2; d <= lim; d++) if (n % d === 0) return [d, d - 1]; return [0, Math.max(0, lim - 1)]; };
        const [da, ta] = run(Math.floor(n / 2)), [db, tb] = run(Math.floor(Math.sqrt(n)));
        const say = (d, t) => d ? [`encontrou ${d} depois de ${t} tentativas: composto.`, `encontró ${d} tras ${t} pruebas: compuesto.`] : [`nenhum divisor em ${t} tentativas: primo.`, `ningún divisor en ${t} pruebas: primo.`];
        const s = (isPrime(n) === !da) ? 'ok' : 'no', u = (isPrime(n) === !db) ? 'ok' : 'no';
        return { A: [s, say(da, ta)], B: [u, say(db, tb)] };
      },
      why: ['Os dois testes sempre dão a resposta certa, então as duas têm razão. Se n = ab com a ≤ b, então a · a ≤ ab = n, logo a ≤ √n (Proposição 5.3): um n composto sempre tem um divisor pequeno assim. O teste de Roca é só muito mais curto. Para n = 437, n/2 significa 217 números para testar (2 a 218), √n significa 19 (2 a 20).',
            'Las dos pruebas siempre dan la respuesta correcta, así que ambos tienen razón. Si n = ab con a ≤ b, entonces a · a ≤ ab = n, así que a ≤ √n (proposición 5.3): un n compuesto siempre tiene un divisor así de pequeño. La prueba de Roca solo es mucho más corta. Para n = 437, n/2 significa 217 números por probar (del 2 al 218), √n significa 19 (del 2 al 20).'],
      treaty: [
        { t: ['Só n/2 é seguro: √n pode deixar passar um fator.', 'Solo n/2 es seguro: √n puede perder un factor.'], fb: ['Um fator perdido faria par com um abaixo de √n.', 'Un factor perdido tendría pareja por debajo de √n.'] },
        { t: ['n/3 é o ponto de parada seguro mais curto.', 'n/3 es el punto más corto seguro para parar.'], fb: ['√n é seguro e muito mais curto para n grande.', '√n es seguro y mucho más corto para n grande.'] },
        { ok: true, t: ['As duas paradas funcionam; √n basta porque em n = ab com a ≤ b, a ≤ √n.', 'Ambos puntos sirven; √n basta porque en n = ab con a ≤ b, a ≤ √n.'] }
      ], proof: lab(5) },

    { id: 'one', ch: 5, topic: ['1 é primo?', '¿Es primo el 1?'],
      A: { who: C.guijarro, say: ['1 é primo: só é divisível por 1 e por ele mesmo.', '1 es primo: solo es divisible entre 1 y sí mismo.'], because: ['Foi essa a definição que minha professora deu.', 'Esa es la definición que me dieron.'] },
      B: { who: C.roca, say: ['1 é composto: não é primo, então tem que ser composto.', '1 es compuesto: no es primo, así que debe ser compuesto.'], because: ['Todo número é uma coisa ou outra.', 'Todo número es lo uno o lo otro.'] },
      verdict: 'neither',
      vars: [['n', 1]], gen: () => ({ n: pick([1, rnd(2, 40)]) }),
      test: ({ n }) => {
        if (n < 1) return { A: na('Escolha n ≥ 1.', 'Elige n ≥ 1.'), B: na('Escolha n ≥ 1.', 'Elige n ≥ 1.') };
        const d = []; for (let k = 1; k <= n; k++) if (n % k === 0) d.push(k);
        const list = [`Divisores de ${n}: ${d.join(', ')} (${d.length}).`, `Divisores de ${n}: ${d.join(', ')} (${d.length}).`];
        if (n !== 1) return { A: na('Elas só discutem sobre o 1.', 'Solo discuten sobre el 1.'), B: na('Elas só discutem sobre o 1.', 'Solo discuten sobre el 1.'), more: list };
        return { A: no('Um primo tem exatamente dois divisores; 1 tem um.', 'Un primo tiene exactamente dos divisores; 1 tiene uno.'), B: no('Um composto tem mais de dois divisores; 1 tem um.', 'Un compuesto tiene más de dos divisores; 1 tiene uno.'), more: list };
      },
      why: ['As duas estão erradas: 1 não é nem um nem outro. Um primo tem exatamente dois divisores, um composto mais de dois, e 1 tem um. Por que definir assim? Se 1 fosse primo, a fatoração nunca seria única: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Deixar o 1 de fora mantém o Teorema 5.5 verdadeiro. Esse debate é resolvido por uma definição, escolhida por um motivo.',
            'Ambos se equivocan: 1 no es ninguno. Un primo tiene exactamente dos divisores, un compuesto más de dos, y 1 tiene uno. ¿Por qué definirlo así? Si 1 fuera primo, la factorización nunca sería única: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Dejar fuera al 1 mantiene cierto el teorema 5.5. Este debate lo resuelve una definición, elegida por una razón.'],
      treaty: [
        { t: ['1 é primo, mas o deixamos fora das fatorações.', '1 es primo, pero lo dejamos fuera de las factorizaciones.'], fb: ['Um primo precisa de exatamente dois divisores.', 'Un primo necesita exactamente dos divisores.'] },
        { ok: true, t: ['1 não é nem primo nem composto; deixá-lo de fora mantém única a fatoração em primos.', '1 no es primo ni compuesto; dejarlo fuera mantiene única la factorización en primos.'] },
        { t: ['1 é composto porque 1 = 1 · 1.', '1 es compuesto porque 1 = 1 · 1.'], fb: ['Então 7 = 7 · 1 também seria composto.', 'Entonces 7 = 7 · 1 también sería compuesto.'] }
      ], proof: { href: 'ch5.html#fta', en: 'Capítulo 5', es: 'Capítulo 5' } },

    { id: 'euclidplus', ch: 5, topic: ['Multiplique os primos, some 1', 'Multiplica los primos, suma 1'],
      A: { who: C.roca, say: ['Multiplique os primeiros primos e some 1: o resultado é sempre primo.', 'Multiplica los primeros primos y suma 1: el resultado siempre es primo.'], because: ['3, 7, 31, 211, 2311. Todos primos! Essa é a demonstração de Euclides.', '3, 7, 31, 211, 2311. ¡Todos primos! Es la prueba de Euclides.'] },
      B: { who: C.guijarro, say: ['2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. A demonstração de Euclides está quebrada, então os primos acabam.', '2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. La prueba de Euclides falla, así que los primos se acaban.'], because: ['Um contraexemplo afunda uma afirmação. Você mesmo disse!', 'Un contraejemplo hunde una afirmación. ¡Tú lo dijiste!'] },
      verdict: 'neither',
      vars: [['k', 6]], gen: () => ({ k: rnd(1, 10) }),
      test: ({ k }) => {
        if (k < 1 || k > 10) return { A: na('Escolha k de 1 a 10.', 'Elige k de 1 a 10.'), B: na('Escolha k de 1 a 10.', 'Elige k de 1 a 10.') };
        const ps = PRIMES.slice(0, k), Q = ps.reduce((x, y) => x * y, 1) + 1, f = factor(Q);
        const A = f.length === 1 ? ok(`${dot(ps)} + 1 = ${Q} é primo.`, `${dot(ps)} + 1 = ${Q} es primo.`) : no(`${dot(ps)} + 1 = ${Q} = ${dot(f)}.`, `${dot(ps)} + 1 = ${Q} = ${dot(f)}.`);
        const B = no(`Fatores primos de ${Q}: ${[...new Set(f)].join(', ')}. Nenhum está na lista ${ps.join(', ')}: primos novos.`, `Factores primos de ${Q}: ${[...new Set(f)].join(', ')}. Ninguno está en la lista ${ps.join(', ')}: primos nuevos.`);
        return { A, B };
      },
      why: ['As duas estão erradas. Euclides nunca afirmou que p₁ ⋯ pₖ + 1 é primo. Ele mostrou que esse número deixa resto 1 na divisão por cada pᵢ, então seus fatores primos são primos novos, que faltam na lista (Teorema 5.2). 30031 = 59 · 509 mostra exatamente isso: 59 e 509 são novos. Guijarro afundou uma afirmação que Euclides nunca fez.',
            'Ambos se equivocan. Euclides nunca dijo que p₁ ⋯ pₖ + 1 sea primo. Mostró que deja residuo 1 al dividir entre cada pᵢ, así que sus factores primos son primos nuevos, que faltan en la lista (teorema 5.2). 30031 = 59 · 509 muestra justo eso: 59 y 509 son nuevos. Guijarro hundió una afirmación que Euclides nunca hizo.'],
      treaty: [
        { t: ['p₁ ⋯ pₖ + 1 é primo para listas pequenas, então a demonstração de Euclides só funciona até 2311.', 'p₁ ⋯ pₖ + 1 es primo para listas pequeñas, así que la prueba de Euclides solo sirve hasta 2311.'], fb: ['A demonstração nunca precisa que o número seja primo.', 'La prueba nunca necesita que el número sea primo.'] },
        { ok: true, t: ['p₁ ⋯ pₖ + 1 não precisa ser primo, mas cada um dos seus fatores primos é um primo novo, então nenhuma lista finita contém todos os primos.', 'p₁ ⋯ pₖ + 1 no tiene que ser primo, pero cada uno de sus factores primos es nuevo, así que ninguna lista finita contiene todos los primos.'] },
        { t: ['Os primos acabam em algum lugar depois de 30031.', 'Los primos se acaban en algún punto después de 30031.'], fb: ['59 e 509 já são primos novos, fora da lista.', '59 y 509 ya son primos nuevos fuera de la lista.'] }
      ], proof: lab(5) },

    { id: 'patterns', ch: 5, topic: ['Padrões que quebram', 'Patrones que se rompen'],
      A: { who: C.guijarro, say: ['n² + n + 41 é primo para todo n.', 'n² + n + 41 es primo para todo n.'], because: ['Conferi n = 0, 1, 2, …, 30. Trinta e um primos seguidos!', 'Revisé n = 0, 1, 2, …, 30. ¡Treinta y un primos seguidos!'] },
      B: { who: C.roca, say: ['2ᵖ − 1 é primo para todo primo p.', '2ᵖ − 1 es primo para todo primo p.'], because: ['3, 7, 31, 127. Cabras primas fazem rochas primas.', '3, 7, 31, 127. Cabras primas hacen rocas primas.'] },
      verdict: 'neither',
      vars: [['n', 10], ['p', 7]], gen: () => ({ n: rnd(0, 45), p: pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]) }),
      test: ({ n, p }) => {
        const q = n * n + n + 41;
        const A = n < 0 ? na('Escolha n ≥ 0.', 'Elige n ≥ 0.') : isPrime(q) ? ok(`${q} é primo.`, `${q} es primo.`) : no(`${q} = ${dot(factor(q))}.`, `${q} = ${dot(factor(q))}.`);
        let B;
        if (!isPrime(p)) B = na(`${p} não é primo.`, `${p} no es primo.`);
        else if (p > 31) B = na('Escolha p ≤ 31 aqui.', 'Elige p ≤ 31 aquí.');
        else { const m = 2 ** p - 1; B = isPrime(m) ? ok(`2^${p} − 1 = ${m} é primo.`, `2^${p} − 1 = ${m} es primo.`) : no(`2^${p} − 1 = ${m} = ${dot(factor(m))}.`, `2^${p} − 1 = ${m} = ${dot(factor(m))}.`); }
        return { A, B };
      },
      why: ['As duas estão erradas. n² + n + 41 é primo para n = 0 até 39, e aí n = 40 dá 40 · 41 + 41 = 41². E 2¹¹ − 1 = 2047 = 23 · 89. O que é verdade vai no sentido contrário: se 2ⁿ − 1 é primo, então n é primo. Quarenta exemplos são indícios; um contraexemplo é um veredito.',
            'Ambos se equivocan. n² + n + 41 es primo para n = 0 a 39, y luego n = 40 da 40 · 41 + 41 = 41². Y 2¹¹ − 1 = 2047 = 23 · 89. Lo cierto va al revés: si 2ⁿ − 1 es primo, entonces n es primo. Cuarenta ejemplos son evidencia; un contraejemplo es un veredicto.'],
      treaty: [
        { t: ['Os dois padrões valem para entradas ímpares.', 'Ambos patrones valen para entradas impares.'], fb: ['11 é ímpar, e 2047 = 23 · 89.', '11 es impar, y 2047 = 23 · 89.'] },
        { t: ['n² + n + 41 é primo para todo n abaixo de 41.', 'n² + n + 41 es primo para todo n menor que 41.'], fb: ['n = 40 dá 1681 = 41².', 'n = 40 da 1681 = 41².'] },
        { ok: true, t: ['Muitos exemplos ainda podem falhar: n = 40 e p = 11 quebram os padrões. O que é verdade: se 2ⁿ − 1 é primo, então n é primo.', 'Muchos ejemplos aún pueden fallar: n = 40 y p = 11 rompen los patrones. Lo cierto: si 2ⁿ − 1 es primo, entonces n es primo.'] }
      ], proof: lab(5) },

    /* ---------------- Chapter 6 ---------------- */
    { id: 'cancel', ch: 6, topic: ['Cancelando num relógio', 'Cancelar en un reloj'],
      A: { who: C.tic, say: ['4 · 3 ≡ 4 · 0 (mod 12), então 3 ≡ 0. É só cancelar o 4.', '4 · 3 ≡ 4 · 0 (mód 12), así que 3 ≡ 0. Solo cancela el 4.'], because: ['A gente cancela em equações comuns o tempo todo.', 'Cancelamos en ecuaciones normales todo el tiempo.'] },
      B: { who: C.tac, say: ['Num relógio você nunca pode cancelar.', 'En un reloj nunca se puede cancelar.'], because: ['Tic acabou de provar que 3 = 0. Cancelar está proibido.', 'Tic acaba de probar que 3 = 0. Cancelar está prohibido.'] },
      verdict: 'neither',
      vars: [['m', 12], ['c', 4]], gen: () => ({ m: rnd(5, 16), c: rnd(2, 10) }),
      test: ({ m, c }) => {
        if (m < 2 || mod(c, m) === 0) { const x = na('Escolha m ≥ 2 e c não ≡ 0.', 'Elige m ≥ 2 y c no ≡ 0.'); return { A: x, B: x }; }
        const g = gcd(c, m);
        if (g > 1) { const a = m / g; return { A: no(`${c} · ${a} ≡ ${c} · 0 (mod ${m}), mas ${a} ≢ 0.`, `${c} · ${a} ≡ ${c} · 0 (mód ${m}), pero ${a} ≢ 0.`), B: ok(`Cancelar o ${c} falha no relógio de ${m} (mdc = ${g}).`, `Cancelar ${c} falla en el reloj de ${m} (mcd = ${g}).`) }; }
        let inv = 1; while (mod(c * inv, m) !== 1) inv++;
        return { A: ok(`Seguro: ${c} · ${inv} ≡ 1, então multiplique os dois lados por ${inv}.`, `Seguro: ${c} · ${inv} ≡ 1, así que multiplica ambos lados por ${inv}.`), B: no(`Cancelar o ${c} sempre funciona no relógio de ${m}-clock: ${c} tem inverso ${inv}.`, `Cancelar ${c} siempre funciona en el reloj de ${m}: ${c} tiene inverso ${inv}.`) };
      },
      why: ['As duas estão erradas. Cancelar c no relógio de m é seguro exatamente quando mdc(c, m) = 1: aí c tem inverso (Teorema 6.5), e multiplicar por ele desfaz o c. Quando c compartilha um fator com m, c · (m/g) ≡ 0 e o cancelamento quebra, como com o 4 no relógio de 12. O hábitat de Tic são os números comuns; Tac exagerou por causa de um caso ruim.',
            'Ambos se equivocan. Cancelar c en el reloj de m es seguro exactamente cuando mcd(c, m) = 1: entonces c tiene inverso (teorema 6.5), y multiplicar por él deshace c. Cuando c comparte un factor con m, c · (m/g) ≡ 0 y cancelar falla, como con 4 en el reloj de 12. El hábitat de Tic son los números normales; Tac exageró por un mal caso.'],
      treaty: [
        { t: ['Você pode cancelar c quando c é ímpar.', 'Puedes cancelar c cuando c es impar.'], fb: ['m = 9, c = 3: 3 · 3 ≡ 3 · 0.', 'm = 9, c = 3: 3 · 3 ≡ 3 · 0.'] },
        { ok: true, t: ['No relógio de m você pode cancelar c exatamente quando mdc(c, m) = 1.', 'En el reloj de m puedes cancelar c exactamente cuando mcd(c, m) = 1.'] },
        { t: ['Só dá para cancelar em relógios primos.', 'Solo puedes cancelar en relojes primos.'], fb: ['No relógio de 12, cancelar o 5 é seguro.', 'En el reloj de 12, cancelar 5 es seguro.'] }
      ], proof: lab(6) },

    { id: 'half', ch: 6, topic: ['Meia hora num relógio', 'Media hora en un reloj'],
      A: { who: C.tac, say: ['½ no relógio de 7 é 4.', '½ en el reloj de 7 es 4.'], because: ['2 · 4 = 8 ≡ 1. A metade é o que desfaz o dobro.', '2 · 4 = 8 ≡ 1. La mitad es lo que deshace el doble.'] },
      B: { who: C.tic, say: ['E ½ no relógio de 12 é 6.', 'Y ½ en el reloj de 12 es 6.'], because: ['6 é a metade de 12. Fácil.', '6 es la mitad de 12. Fácil.'] },
      verdict: 'A',
      vars: [['m', 12], ['a', 2]], gen: () => ({ m: rnd(5, 15), a: rnd(2, 9) }),
      test: ({ m, a }) => {
        if (m < 2) return { A: na('Escolha m ≥ 2.', 'Elige m ≥ 2.'), B: na('Escolha m ≥ 2.', 'Elige m ≥ 2.') };
        const row = []; let inv = 0; for (let x = 0; x < m; x++) { const v = mod(a * x, m); row.push(v); if (v === 1 && !inv) inv = x; }
        return { A: ok('2 · 4 = 8 ≡ 1 (mod 7).', '2 · 4 = 8 ≡ 1 (mód 7).'), B: no('2 · 6 = 12 ≡ 0 (mod 12), não 1.', '2 · 6 = 12 ≡ 0 (mód 12), no 1.'),
                 more: [`Linha do ${a} no relógio de ${m}-clock: ${row.join(', ')}. ${inv ? `1/${a} = ${inv}.` : `O 1 nunca aparece: 1/${a} não existe (mdc = ${gcd(a, m)}).`}`, `Fila de ${a} en el reloj de ${m}: ${row.join(', ')}. ${inv ? `1/${a} = ${inv}.` : `El 1 nunca aparece: 1/${a} no existe (mcd = ${gcd(a, m)}).`}`] };
      },
      why: ['“½” num relógio significa o número que dá 1 quando dobrado. No relógio de 7 é o 4. No relógio de 12, 2x é sempre par, então nunca cai no 1: ½ não existe ali (Teorema 6.5, inversos existem se e só se mdc = 1). Tic estava pensando em 12 ÷ 2, que é outra pergunta.',
            '"½" en un reloj es el número que da 1 al doblarlo. En el reloj de 7 es 4. En el reloj de 12, 2x siempre es par, así que nunca cae en 1: ½ no existe allí (teorema 6.5, hay inverso si y solo si mcd = 1). Tic pensaba en 12 ÷ 2, que es otra pregunta.'],
      treaty: [
        { ok: true, t: ['a tem inverso no relógio de m exatamente quando mdc(a, m) = 1: ½ é 4 no relógio de 7 e não existe no relógio de 12.', 'a tiene inverso en el reloj de m exactamente cuando mcd(a, m) = 1: ½ es 4 en el reloj de 7 y no existe en el reloj de 12.'] },
        { t: ['½ é m/2 em todo relógio par.', '½ es m/2 en todo reloj par.'], fb: ['2 · 6 ≡ 0 no relógio de 12, não 1.', '2 · 6 ≡ 0 en el reloj de 12, no 1.'] },
        { t: ['½ nunca existe num relógio: relógios não têm frações.', '½ nunca existe en un reloj: los relojes no tienen fracciones.'], fb: ['2 · 4 ≡ 1 no relógio de 7.', '2 · 4 ≡ 1 en el reloj de 7.'] }
      ], proof: lab(6) },

    { id: 'zero', ch: 6, topic: ['Produtos zero', 'Productos cero'],
      A: { who: C.tic, say: ['Se a · b ≡ 0, então a ≡ 0 ou b ≡ 0.', 'Si a · b ≡ 0, entonces a ≡ 0 o b ≡ 0.'], because: ['Todo mundo aprende isso na escola.', 'Todo el mundo lo aprende en la escuela.'] },
      B: { who: C.tac, say: ['Isso só vale em relógios primos.', 'Eso solo vale en relojes primos.'], because: ['No meu relógio de 12, 3 · 4 cai no 0.', 'En mi reloj de 12, 3 · 4 cae en 0.'] },
      verdict: 'B',
      vars: [['m', 12], ['a', 3], ['b', 4]], gen: () => { const m = rnd(5, 16); return { m, a: rnd(1, m - 1), b: rnd(1, m - 1) }; },
      test: ({ m, a, b }) => {
        if (m < 2) return { A: na('Escolha m ≥ 2.', 'Elige m ≥ 2.'), B: na('Escolha m ≥ 2.', 'Elige m ≥ 2.') };
        const p = mod(a * b, m);
        if (p) { const x = na(`${a} · ${b} ≡ ${p}, não 0.`, `${a} · ${b} ≡ ${p}, no 0.`); return { A: x, B: x }; }
        const z = mod(a, m) === 0 || mod(b, m) === 0;
        const r = z ? ok('Um fator é ≡ 0.', 'Un factor es ≡ 0.') : no(`${a} · ${b} ≡ 0 (mod ${m}) sem nenhum fator ≡ 0.`, `${a} · ${b} ≡ 0 (mód ${m}) sin que ninguno sea ≡ 0.`);
        return { A: r, B: isPrime(m) ? r : na(`${m} não é primo.`, `${m} no es primo.`) };
      },
      why: ['Se m é primo e m | ab, o lema de Euclides diz que m | a ou m | b: a regra da escola vale. Se m = rs é composto, r · s ≡ 0 sem que nenhum fator seja 0. A regra da escola é, na verdade, um fato sobre relógios primos (e sobre os números comuns).',
            'Si m es primo y m | ab, el lema de Euclides dice m | a o m | b: la regla escolar vale. Si m = rs es compuesto, r · s ≡ 0 sin que ningún factor sea 0. La regla escolar es en realidad un hecho de los relojes primos (y de los números normales).'],
      treaty: [
        { t: ['Produtos zero só acontecem em relógios pares.', 'Los productos cero solo pasan en relojes pares.'], fb: ['3 · 3 ≡ 0 no relógio de 9.', '3 · 3 ≡ 0 en el reloj de 9.'] },
        { t: ['Se a · b ≡ 0, então a ≡ b.', 'Si a · b ≡ 0, entonces a ≡ b.'], fb: ['3 · 4 ≡ 0 (mod 12) e 3 ≢ 4.', '3 · 4 ≡ 0 (mód 12) y 3 ≢ 4.'] },
        { ok: true, t: ['Num relógio primo, a · b ≡ 0 obriga a ≡ 0 ou b ≡ 0; num relógio composto m = rs, r · s ≡ 0.', 'En un reloj primo, a · b ≡ 0 obliga a ≡ 0 o b ≡ 0; en un reloj compuesto m = rs, r · s ≡ 0.'] }
      ], proof: lab(6) },

    /* ---------------- Chapter 7 ---------------- */
    { id: 'sync', ch: 7, topic: ['Dois mostradores sempre se encontram?', '¿Dos diales siempre coinciden?'],
      A: { who: C.trece, say: ['Espere o bastante e qualquer par de leituras aparece: r num mostrador, s no outro.', 'Espera lo suficiente y aparece cualquier par de lecturas: r en un dial, s en el otro.'], because: ['13 e 17 acertam todos os pares. Paciência!', '13 y 17 dan todos los pares. ¡Paciencia!'] },
      B: { who: C.dieci, say: ['Nos mostradores m e n, (r, s) só aparece quando r ≡ s (mod mdc(m, n)).', 'En diales m y n, (r, s) aparece solo cuando r ≡ s (mód mcd(m, n)).'], because: ['Os dois mostradores andam um passo por dia, então a diferença entre eles fica travada.', 'Ambos diales avanzan un paso al día, así que su diferencia queda fija.'] },
      verdict: 'B',
      vars: [['m', 12], ['n', 18], ['r', 1], ['s', 2]], gen: () => { const m = rnd(4, 20), n = rnd(4, 20); return { m, n, r: rnd(0, m - 1), s: rnd(0, n - 1) }; },
      test: ({ m, n, r, s }) => {
        if (m < 2 || n < 2) return { A: na('Escolha mostradores ≥ 2.', 'Elige diales ≥ 2.'), B: na('Escolha mostradores ≥ 2.', 'Elige diales ≥ 2.') };
        const L = lcm(m, n), g = gcd(m, n); let day = -1; for (let d = 0; d < L; d++) if (mod(d, m) === mod(r, m) && mod(d, n) === mod(s, n)) { day = d; break; }
        const A = day >= 0 ? ok(`O dia ${day} mostra (${mod(r, m)}, ${mod(s, n)}).`, `El día ${day} muestra (${mod(r, m)}, ${mod(s, n)}).`) : no(`Num ciclo completo de ${L} dias, (${mod(r, m)}, ${mod(s, n)}) nunca aparece.`, `En un ciclo completo de ${L} días, (${mod(r, m)}, ${mod(s, n)}) nunca aparece.`);
        const pred = mod(r - s, g) === 0;
        const B = pred === (day >= 0) ? ok(`mdc = ${g}; r − s = ${r - s} ${pred ? 'é' : 'não é'} múltiplo de ${g}, e o par ${day >= 0 ? 'aparece' : 'nunca aparece'}.`, `mcd = ${g}; r − s = ${r - s} ${pred ? 'es' : 'no es'} múltiplo de ${g}, y el par ${day >= 0 ? 'aparece' : 'nunca aparece'}.`) : no('Não bate!', '¡No coincide!');
        return { A, B };
      },
      why: ['A cada dia os dois mostradores andam um passo, então a diferença de leitura r − s nunca muda mod mdc(m, n). Nos mostradores 12 e 18 (mdc 6), o par (1, 2) nunca aparece. O hábitat de Trece são mostradores coprimos como 13 e 17, onde mdc = 1 e todo par aparece, uma vez a cada mmc dias: isso é o Teorema Chinês do Resto (Capítulo 7).',
            'Cada día ambos diales avanzan un paso, así que la diferencia r − s nunca cambia módulo mcd(m, n). En diales de 12 y 18 (mcd 6), el par (1, 2) nunca aparece. El hábitat de Trece son diales coprimos como 13 y 17, donde mcd = 1 y todo par aparece, una vez cada mcm días: es el teorema chino del residuo (capítulo 7).'],
      treaty: [
        { t: ['Todo par aparece se você esperar 2 · mmc(m, n) dias.', 'Todo par aparece si esperas 2 · mcm(m, n) días.'], fb: ['Depois de mmc dias os mostradores se repetem, então esperar mais não acrescenta nada.', 'Tras mcm días los diales se repiten, así que esperar más no agrega nada.'] },
        { ok: true, t: ['(r, s) aparece exatamente quando r ≡ s (mod mdc(m, n)), uma vez a cada mmc(m, n) dias; se mdc(m, n) = 1, todo par aparece.', '(r, s) aparece exactamente cuando r ≡ s (mód mcd(m, n)), una vez cada mcm(m, n) días; si mcd(m, n) = 1, todo par aparece.'] },
        { t: ['Só aparecem pares com r = s.', 'Solo aparecen pares con r = s.'], fb: ['Nos mostradores 12 e 18, (7, 13) aparece no dia 31.', 'En diales de 12 y 18, (7, 13) aparece el día 31.'] }
      ], proof: lab(7) },

    { id: 'broods', ch: 7, topic: ['Quando as ninhadas se encontram', 'Cuándo coinciden las crías'],
      A: { who: C.trece, say: ['Ninhadas de 12 e de 18 anos se encontram a cada 12 · 18 = 216 anos.', 'Crías de 12 y 18 años coinciden cada 12 · 18 = 216 años.'], because: ['13 e 17 se encontram a cada 221 = 13 · 17. Multiplique!', '13 y 17 coinciden cada 221 = 13 · 17. ¡Multiplica!'] },
      B: { who: C.dieci, say: ['Elas se encontram a cada 36 anos.', 'Coinciden cada 36 años.'], because: ['36 é o primeiro ano em que os dois ciclos terminam.', '36 es el primer año en que ambos ciclos terminan.'] },
      verdict: 'B',
      vars: [['a', 12], ['b', 18]], gen: () => ({ a: rnd(2, 20), b: rnd(2, 20) }),
      test: ({ a, b }) => {
        if (a < 1 || b < 1) return { A: na('Escolha ciclos ≥ 1.', 'Elige ciclos ≥ 1.'), B: na('Escolha ciclos ≥ 1.', 'Elige ciclos ≥ 1.') };
        const L = lcm(a, b), meets = [L, 2 * L, 3 * L];
        return { A: L === a * b ? ok(`Primeiro encontro: ano ${L} = ${a} · ${b}.`, `Primera coincidencia: año ${L} = ${a} · ${b}.`) : no(`Elas já se encontram no ano ${L}, antes de ${a * b}.`, `Ya coinciden el año ${L}, antes de ${a * b}.`),
                 B: ok(`Encontros: anos ${meets.join(', ')}, … a cada mmc(${a}, ${b}) = ${L}.`, `Coincidencias: años ${meets.join(', ')}, … cada mcm(${a}, ${b}) = ${L}.`) };
      },
      why: ['Elas se encontram nos anos que são múltiplos de 12 e de 18 ao mesmo tempo, os múltiplos comuns, e o menor é mmc(12, 18) = 36. O exemplo de Trece, 13 · 17 = 221, está certo porque mdc(13, 17) = 1, então o mmc é o produto. É por isso que cigarras de verdade com ciclos primos raramente se encontram.',
            'Coinciden en los años que son múltiplos de 12 y de 18, los múltiplos comunes, y el menor es mcm(12, 18) = 36. El ejemplo de Trece, 13 · 17 = 221, es correcto porque mcd(13, 17) = 1, así que el mcm es el producto. Por eso las cigarras reales con ciclos primos casi nunca coinciden.'],
      treaty: [
        { t: ['Elas se encontram a cada mdc(12, 18) = 6 anos.', 'Coinciden cada mcd(12, 18) = 6 años.'], fb: ['No ano 6 a ninhada de 12 anos ainda está debaixo da terra.', 'El año 6 la cría de 12 años sigue bajo tierra.'] },
        { t: ['Elas se encontram a cada 12 + 18 = 30 anos.', 'Coinciden cada 12 + 18 = 30 años.'], fb: ['30 não é múltiplo de 12.', '30 no es múltiplo de 12.'] },
        { ok: true, t: ['Ninhadas de a e b anos se encontram a cada mmc(a, b) anos, que é ab só quando mdc(a, b) = 1.', 'Crías de a y b años coinciden cada mcm(a, b) años, que es ab solo cuando mcd(a, b) = 1.'] }
      ], proof: lab(7) },

    /* ---------------- Chapter 8 ---------------- */
    { id: 'fermat', ch: 8, topic: ['Passando no teste do farol', 'Pasar la prueba del faro'],
      A: { who: C.mecha, say: ['2³⁴⁰ ≡ 1 (mod 341), então 341 é primo.', '2³⁴⁰ ≡ 1 (mód 341), así que 341 es primo.'], because: ['Fermat diz que os primos passam no teste. O 341 passou!', 'Fermat dice que los primos pasan la prueba. ¡341 pasó!'] },
      B: { who: C.pavesa, say: ['Se p é primo e p ∤ a, então aᵖ⁻¹ ≡ 1 (mod p).', 'Si p es primo y p ∤ a, entonces aᵖ⁻¹ ≡ 1 (mód p).'], because: ['Foi isso que Fermat disse de verdade.', 'Eso es lo que Fermat dijo de verdad.'] },
      verdict: 'B',
      vars: [['n', 341], ['a', 2]], gen: () => ({ n: pick([341, 561, 645, 1105, 91, 97, 101, 221, rnd(10, 400)]), a: pick([2, 3, 5]) }),
      test: ({ n, a }) => {
        if (n < 3) return { A: na('Escolha n ≥ 3.', 'Elige n ≥ 3.'), B: na('Escolha n ≥ 3.', 'Elige n ≥ 3.') };
        const r = powmod(a, n - 1, n), pr = isPrime(n);
        const line = `${a}^${n - 1} ≡ ${r} (mod ${n})`, lineEs = `${a}^${n - 1} ≡ ${r} (mód ${n})`;
        const A = r !== 1 ? na(`${line}: n não passa no teste, então a regra de Mecha não diz nada.`, `${lineEs}: n no pasa la prueba, así que la regla de Mecha no dice nada.`) : pr ? ok(`${line}, e ${n} é primo.`, `${lineEs}, y ${n} es primo.`) : no(`${line}, mas ${n} = ${dot(factor(n))}.`, `${lineEs}, pero ${n} = ${dot(factor(n))}.`);
        const B = !pr || n % a === 0 ? na(`${n} não é primo ou divide ${a}.`, `${n} no es primo o divide a ${a}.`) : r === 1 ? ok(`${line}.`, `${lineEs}.`) : no(line, lineEs);
        return { A, B };
      },
      why: ['O pequeno teorema de Fermat vai num sentido só: primo ⇒ passa. 341 = 11 · 31 passa para a = 2 mesmo assim (uma base “mentirosa”), e falha para a = 3. Pior: 561 = 3 · 11 · 17 passa para toda base coprima com ele (um número de Carmichael). Passar é um indício; falhar é uma prova de que o número é composto (Capítulo 8).',
            'El pequeño teorema de Fermat va en un sentido: primo ⇒ pasa. 341 = 11 · 31 pasa con a = 2 de todos modos (una base "mentirosa"), y falla con a = 3. Peor aún, 561 = 3 · 11 · 17 pasa con toda base coprima con él (un número de Carmichael). Pasar es evidencia; fallar es una demostración de que es compuesto (capítulo 8).'],
      treaty: [
        { t: ['Um número que passa para toda base coprima com ele tem que ser primo.', 'Un número que pasa con toda base coprima con él debe ser primo.'], fb: ['561 = 3 · 11 · 17 passa em todas.', '561 = 3 · 11 · 17 las pasa todas.'] },
        { ok: true, t: ['Se p é primo e p ∤ a, então aᵖ⁻¹ ≡ 1 (mod p); a recíproca falha: 341 = 11 · 31 passa para a = 2.', 'Si p es primo y p ∤ a, entonces aᵖ⁻¹ ≡ 1 (mód p); el recíproco falla: 341 = 11 · 31 pasa con a = 2.'] },
        { t: ['O teorema de Fermat funciona para todo n, primo ou não.', 'El teorema de Fermat vale para todo n, primo o no.'], fb: ['3³⁴⁰ não é ≡ 1 (mod 341).', '3³⁴⁰ no es ≡ 1 (mód 341).'] }
      ], proof: lab(8) },

    { id: 'sqrt1', ch: 8, topic: ['Raízes quadradas de 1', 'Raíces cuadradas de 1'],
      A: { who: C.pavesa, say: ['Se x² ≡ 1 (mod n), então x ≡ 1 ou x ≡ −1.', 'Si x² ≡ 1 (mód n), entonces x ≡ 1 o x ≡ −1.'], because: ['x² = 1 tem duas raízes. Álgebra!', 'x² = 1 tiene dos raíces. ¡Álgebra!'] },
      B: { who: C.mecha, say: ['Isso só é garantido quando n é primo.', 'Eso solo está garantizado cuando n es primo.'], because: ['No anel de 8, minhas lâmpadas 3, 5 e 7 têm todas quadrado 1.', 'En el anillo de 8 mis faroles 3, 5 y 7 elevados al cuadrado dan 1.'] },
      verdict: 'B',
      vars: [['n', 8]], gen: () => ({ n: rnd(3, 40) }),
      test: ({ n }) => {
        if (n < 3) return { A: na('Escolha n ≥ 3.', 'Elige n ≥ 3.'), B: na('Escolha n ≥ 3.', 'Elige n ≥ 3.') };
        const roots = []; for (let x = 0; x < n; x++) if (mod(x * x, n) === 1) roots.push(x);
        const extra = roots.filter(x => x !== 1 && x !== n - 1);
        const r = extra.length ? no(`Raízes quadradas de 1 mod ${n}: ${roots.join(', ')}. A mais: ${extra.join(', ')}.`, `Raíces cuadradas de 1 módulo ${n}: ${roots.join(', ')}. De más: ${extra.join(', ')}.`) : ok(`Raízes quadradas de 1 mod ${n}: ${roots.join(', ')} e só.`, `Raíces cuadradas de 1 módulo ${n}: solo ${roots.join(', ')}.`);
        return { A: r, B: isPrime(n) ? r : na(`${n} não é primo.`, `${n} no es primo.`) };
      },
      why: ['x² ≡ 1 significa n | (x − 1)(x + 1). Se n é primo, o lema de Euclides dá n | x − 1 ou n | x + 1, então só ±1. Se n é composto, seus fatores podem se dividir entre x − 1 e x + 1: mod 8, 3² = 9 ≡ 1; mod 15, 4² = 16 ≡ 1. Essa é exatamente a verificação da “raiz quadrada de 1” que pega os números de Carmichael no Capítulo 8.',
            'x² ≡ 1 significa n | (x − 1)(x + 1). Si n es primo, el lema de Euclides da n | x − 1 o n | x + 1, así que solo ±1. Si n es compuesto, sus factores pueden repartirse entre x − 1 y x + 1: módulo 8, 3² = 9 ≡ 1; módulo 15, 4² = 16 ≡ 1. Es justo la prueba de la "raíz cuadrada de 1" que atrapa a los números de Carmichael en el capítulo 8.'],
      treaty: [
        { t: ['Só anéis pares têm raízes quadradas de 1 a mais.', 'Solo los anillos pares tienen raíces cuadradas de 1 de más.'], fb: ['4² = 16 ≡ 1 (mod 15).', '4² = 16 ≡ 1 (mód 15).'] },
        { ok: true, t: ['Num anel primo, x² ≡ 1 obriga x ≡ ±1; em anéis compostos pode haver mais, como 3, 5, 7 mod 8.', 'En un anillo primo, x² ≡ 1 obliga x ≡ ±1; en anillos compuestos puede haber más, como 3, 5, 7 módulo 8.'] },
        { t: ['Todo anel tem exatamente duas raízes quadradas de 1.', 'Todo anillo tiene exactamente dos raíces cuadradas de 1.'], fb: ['Mod 8 há quatro.', 'Módulo 8 hay cuatro.'] }
      ], proof: lab(8) },

    { id: 'exponent', ch: 8, topic: ['Expoentes que encolhem', 'Encoger exponentes'],
      A: { who: C.mecha, say: ['Para achar 2⁵ mod 3, reduza o expoente mod 3 também: 2⁵ ≡ 2².', 'Para hallar 2⁵ módulo 3, reduce también el exponente módulo 3: 2⁵ ≡ 2².'], because: ['Todo o resto é reduzido mod 3, por que não o expoente?', 'Todo lo demás se reduce módulo 3, ¿por qué no el exponente?'] },
      B: { who: C.pavesa, say: ['Reduza o expoente mod φ(3) = 2: 2⁵ ≡ 2¹.', 'Reduce el exponente módulo φ(3) = 2: 2⁵ ≡ 2¹.'], because: ['Minhas lâmpadas fazem ciclos de comprimento φ(m), não m.', 'Mis faroles dan la vuelta con longitud φ(m), no m.'] },
      verdict: 'B',
      vars: [['a', 2], ['e', 5], ['m', 3]], gen: () => { const m = pick([5, 7, 9, 10, 11, 13]); let a; do { a = rnd(2, 12); } while (gcd(a, m) !== 1); return { a, e: rnd(5, 40), m }; },
      test: ({ a, e, m }) => {
        if (m < 2 || e < 0) return { A: na('Escolha m ≥ 2 e e ≥ 0.', 'Elige m ≥ 2 y e ≥ 0.'), B: na('Escolha m ≥ 2 e e ≥ 0.', 'Elige m ≥ 2 y e ≥ 0.') };
        const t = powmod(a, e, m), ea = e % m, ra = powmod(a, ea, m), f = phi(m), eb = e % f, rb = powmod(a, eb, m);
        const head = [`Verdade: ${a}^${e} ≡ ${t} (mod ${m}).`, `Verdad: ${a}^${e} ≡ ${t} (mód ${m}).`];
        const A = ra === t ? ok(`${a}^${ea} ≡ ${ra}: bate aqui.`, `${a}^${ea} ≡ ${ra}: coincide aquí.`) : no(`${a}^${ea} ≡ ${ra}, não ${t}.`, `${a}^${ea} ≡ ${ra}, no ${t}.`);
        const B = gcd(a, m) !== 1 ? na(`gcd(${a}, ${m}) ≠ 1, então a regra de Pavesa não diz nada.`, `mcd(${a}, ${m}) ≠ 1, así que la regla de Pavesa no dice nada.`) : rb === t ? ok(`φ(${m}) = ${f}; ${a}^${eb} ≡ ${rb}.`, `φ(${m}) = ${f}; ${a}^${eb} ≡ ${rb}.`) : no(`${a}^${eb} ≡ ${rb}.`, `${a}^${eb} ≡ ${rb}.`);
        return { A, B, more: head };
      },
      why: ['As potências de a formam um ciclo com comprimento que divide φ(m) quando mdc(a, m) = 1 (teorema de Euler, Capítulo 8): a^φ(m) ≡ 1, então os expoentes podem ser reduzidos mod φ(m). Elas não fazem ciclos de comprimento m: 2⁵ = 32 ≡ 2 (mod 3), mas 2² = 4 ≡ 1. As bases moram no relógio de m; os expoentes moram no relógio de φ(m).',
            'Las potencias de a dan la vuelta con una longitud que divide a φ(m) cuando mcd(a, m) = 1 (teorema de Euler, capítulo 8): a^φ(m) ≡ 1, así que los exponentes se reducen módulo φ(m). No dan la vuelta con longitud m: 2⁵ = 32 ≡ 2 (mód 3), pero 2² = 4 ≡ 1. Las bases viven en el reloj de m; los exponentes, en el reloj de φ(m).'],
      treaty: [
        { t: ['Os expoentes podem ser reduzidos mod m quando m é primo.', 'Los exponentes se reducen módulo m cuando m es primo.'], fb: ['3 é primo e 2⁵ ≢ 2² (mod 3).', '3 es primo y 2⁵ ≢ 2² (mód 3).'] },
        { t: ['Os expoentes nunca podem ser reduzidos.', 'Los exponentes nunca se pueden reducir.'], fb: ['2⁵ ≡ 2¹ (mod 3) funciona, e Euler explica por quê.', '2⁵ ≡ 2¹ (mód 3) funciona, y Euler dice por qué.'] },
        { ok: true, t: ['Quando mdc(a, m) = 1, os expoentes podem ser reduzidos mod φ(m) (Euler), não mod m.', 'Cuando mcd(a, m) = 1, los exponentes se reducen módulo φ(m) (Euler), no módulo m.'] }
      ], proof: lab(8) },

    /* ---------------- Chapter 9 ---------------- */
    { id: 'tide', ch: 9, topic: ['Desfazer uma maré', 'Deshacer una marea'],
      A: { who: C.ola, say: ['No relógio de pq, a maré m ↦ mᵉ pode ser desfeita exatamente quando mdc(e, (p − 1)(q − 1)) = 1.', 'En el reloj de pq, la marea m ↦ mᵉ se puede deshacer exactamente cuando mcd(e, (p − 1)(q − 1)) = 1.'], because: ['Aí e tem um inverso d no relógio de φ; senão, duas contas colidem.', 'Entonces e tiene un inverso d en el reloj de φ, y si no, dos cuentas chocan.'] },
      B: { who: C.perla, say: ['Toda maré pode ser desfeita, desde que e não tenha fator em comum com n.', 'Toda marea se puede deshacer, siempre que e no comparta factores con n.'], because: ['As potências só mudam as contas de lugar no anel.', 'Las potencias solo mueven las cuentas por el anillo.'] },
      verdict: 'A',
      vars: [['p', 3], ['q', 11], ['e', 5]], gen: () => { const p = pick([2, 3, 5, 7, 11, 13]); let q; do { q = pick([2, 3, 5, 7, 11, 13, 17]); } while (q === p); return { p, q, e: rnd(2, 15) }; },
      test: ({ p, q, e }) => {
        if (!isPrime(p) || !isPrime(q) || p === q || e < 1) return { A: na('Escolha dois primos diferentes p, q e e ≥ 1.', 'Elige dos primos distintos p, q y e ≥ 1.'), B: na('Escolha dois primos diferentes p, q e e ≥ 1.', 'Elige dos primos distintos p, q y e ≥ 1.') };
        const n = p * q, f = (p - 1) * (q - 1), hit = new Set(); for (let m = 0; m < n; m++) hit.add(powmod(m, e, n));
        const sh = hit.size === n, line = `No relógio de ${n}, m ↦ m^${e} atinge ${hit.size} de ${n} postes`, lineEs = `En el reloj de ${n}, m ↦ m^${e} llega a ${hit.size} de ${n} postes`;
        const A = (gcd(e, f) === 1) === sh ? ok(`${line}; mdc(${e}, ${f}) = ${gcd(e, f)}.`, `${lineEs}; mcd(${e}, ${f}) = ${gcd(e, f)}.`) : no(`${line}.`, `${lineEs}.`);
        const B = gcd(e, n) !== 1 ? na(`gcd(${e}, ${n}) ≠ 1, então a regra de Perla não diz nada.`, `mcd(${e}, ${n}) ≠ 1, así que la regla de Perla no dice nada.`) : sh ? ok(`${line}: uma permutação.`, `${lineEs}: una permutación.`) : no(`${line}: as contas colidem, mesmo com mdc(${e}, ${n}) = 1.`, `${lineEs}: las cuentas chocan, aunque mcd(${e}, ${n}) = 1.`);
        return { A, B };
      },
      why: ['Se mdc(e, φ) = 1, Euclides de trás para frente dá d com ed ≡ 1 (mod φ), e o Teorema 9.2 diz que a maré d leva toda conta de volta para casa. Se um primo r divide e e p − 1, existe uma conta x ≢ 1 com xʳ ≡ 1, então xᵉ ≡ 1ᵉ: duas contas colidem. Ser coprimo com n tem a ver com as contas, não com o expoente: no relógio de 33, mdc(5, 33) = 1, e mesmo assim 4⁵ ≡ 1⁵ ≡ 1.',
            'Si mcd(e, φ) = 1, Euclides hacia atrás da d con ed ≡ 1 (mód φ), y el Teorema 9.2 dice que la marea d devuelve toda cuenta a casa. Si un primo r divide a e y a p − 1, existe una cuenta x ≢ 1 con xʳ ≡ 1, así que xᵉ ≡ 1ᵉ: dos cuentas chocan. Ser coprimo con n tiene que ver con las cuentas, no con el exponente: en el reloj de 33, mcd(5, 33) = 1, y aun así 4⁵ ≡ 1⁵ ≡ 1.'],
      treaty: [
        { t: ['Toda maré ímpar pode ser desfeita.', 'Toda marea impar se puede deshacer.'], fb: ['5 é ímpar, e 4⁵ ≡ 1⁵ (mod 33).', '5 es impar, y 4⁵ ≡ 1⁵ (mód 33).'] },
        { ok: true, t: ['No relógio de pq (p ≠ q primos), m ↦ mᵉ pode ser desfeita exatamente quando mdc(e, (p − 1)(q − 1)) = 1; a maré de volta é d = e⁻¹ mod (p − 1)(q − 1).', 'En el reloj de pq (p ≠ q primos), m ↦ mᵉ se puede deshacer exactamente cuando mcd(e, (p − 1)(q − 1)) = 1; la marea de vuelta es d = e⁻¹ mód (p − 1)(q − 1).'] },
        { t: ['Uma maré pode ser desfeita exatamente quando mdc(e, n) = 1.', 'Una marea se puede deshacer exactamente cuando mcd(e, n) = 1.'], fb: ['mdc(5, 33) = 1, mas a maré 5 não é uma permutação do relógio de 33.', 'mcd(5, 33) = 1, pero la marea 5 no permuta el reloj de 33.'] }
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
