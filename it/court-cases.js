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
    lumi: { en: 'Lumi il Parejito', es: 'Lumi, el Parejito', img: img(0) },
    nox: { en: 'Nox il Parejito', es: 'Nox, el Parejito', img: img(0) },
    plic: { en: 'Plic la Gotita', es: 'Plic, la Gotita', img: img(1) },
    ploc: { en: 'Ploc la Gotita', es: 'Ploc, la Gotita', img: img(1) },
    espira: { en: 'Espira l\'Amonita', es: 'Espira, la Amonita', img: img(2) },
    concha: { en: 'Concha l\'Amonita', es: 'Concha, la Amonita', img: img(2) },
    chispa: { en: 'Chispa lo scarabeo scintilla', es: 'Chispa, el escarabajo chispa', img: img(3) },
    brasa: { en: 'Brasa lo scarabeo scintilla', es: 'Brasa, el escarabajo chispa', img: img(3) },
    pinza: { en: 'Pinza il granchio senza resto', es: 'Pinza, el cangrejo sin cambio', img: img(4) },
    tenaza: { en: 'Tenaza il granchio senza resto', es: 'Tenaza, el cangrejo sin cambio', img: img(4) },
    roca: { en: 'Roca la capra di pietra', es: 'Roca, la cabra de piedra', img: img(5) },
    guijarro: { en: 'Guijarro la capra di pietra', es: 'Guijarro, la cabra de piedra', img: img(5) },
    tic: { en: 'Tic il granchio orologio', es: 'Tic, el cangrejo reloj', img: img(6) },
    tac: { en: 'Tac il granchio orologio', es: 'Tac, el cangrejo reloj', img: img(6) },
    trece: { en: 'Trece la cicala', es: 'Trece, la cigarra', img: img(7) },
    dieci: { en: 'Diecisiete la cicala', es: 'Diecisiete, la cigarra', img: img(7) },
    mecha: { en: 'Mecha la falena del faro', es: 'Mecha, la polilla del faro', img: img(8) },
    pavesa: { en: 'Pavesa la falena del faro', es: 'Pavesa, la polilla del faro', img: img(8) },
    perla: { en: 'Perla la medusa di marea', es: 'Perla, la medusa de marea', img: img(9) },
    ola: { en: 'Ola la medusa di marea', es: 'Ola, la medusa de marea', img: img(9) }
  };
  const lab = (ch, en, es) => ({ href: `lab.html#ch${ch}`, en: en || `Laboratorio delle Dimostrazioni, Capitolo ${ch}`, es: es || `Laboratorio de Pruebas, capítulo ${ch}` });

  const CASES = [
    /* ---------------- Chapter 0 ---------------- */
    { id: 'odd', ch: 0, topic: ['Dispari più dispari', 'Impar más impar'],
      A: { who: C.lumi, say: ['Dispari + dispari fa dispari. Due scure insieme restano scure.', 'Impar + impar es impar. Dos oscuros juntos siguen oscuros.'], because: ['3 + 5… boh, mi sembra dispari.', '3 + 5… bueno, se siente impar.'] },
      B: { who: C.nox, say: ['Dispari × dispari fa dispari.', 'Impar × impar es impar.'], because: ['3 × 5 = 15, 7 × 9 = 63. Ne avanza sempre una scura.', '3 × 5 = 15, 7 × 9 = 63. Siempre queda uno oscuro.'] },
      verdict: 'B',
      vars: [['a', 3], ['b', 5]], gen: () => ({ a: 2 * rnd(0, 20) + 1, b: 2 * rnd(0, 20) + 1 }),
      test: ({ a, b }) => {
        if (a % 2 === 0 || b % 2 === 0) return { A: na('Lumi parla solo di due numeri dispari.', 'Lumi solo habla de dos números impares.'), B: na('Nox parla solo di due numeri dispari.', 'Nox solo habla de dos números impares.') };
        const s = a + b, p = a * b;
        return { A: s % 2 ? ok(`${a} + ${b} = ${s} è dispari.`, `${a} + ${b} = ${s} es impar.`) : no(`${a} + ${b} = ${s} è pari.`, `${a} + ${b} = ${s} es par.`),
                 B: p % 2 ? ok(`${a} × ${b} = ${p} è dispari.`, `${a} × ${b} = ${p} es impar.`) : no(`${a} × ${b} = ${p} è pari.`, `${a} × ${b} = ${p} es par.`) };
      },
      why: ['Due numeri dispari hanno ciascuno una lucciola che avanza dopo averle messe in coppia; insieme le due avanzate formano una coppia, quindi dispari + dispari fa pari: (2m + 1) + (2k + 1) = 2(m + k + 1). In un prodotto, (2m + 1)(2k + 1) = 2(2mk + m + k) + 1: ne avanza una. Lumi ha raccolto un fatto vero sui prodotti e l\'ha portato sulle somme.',
            'Cada impar tiene una luciérnaga sobrante al emparejar; juntas, las dos sobrantes forman una pareja, así que impar + impar es par: (2m + 1) + (2k + 1) = 2(m + k + 1). En un producto, (2m + 1)(2k + 1) = 2(2mk + m + k) + 1, sobra una. Lumi tomó un hecho cierto de los productos y lo llevó a las sumas.'],
      treaty: [
        { ok: true, t: ['Dispari + dispari fa pari, e dispari × dispari fa dispari.', 'Impar + impar es par, e impar × impar es impar.'] },
        { t: ['Dispari + dispari fa dispari quando i numeri sono abbastanza grandi.', 'Impar + impar es impar cuando los números son bastante grandes.'], fb: ['Prova 101 + 103 sul banco.', 'Prueba 101 + 103 en el banco.'] },
        { t: ['Somme e prodotti di numeri dispari sono entrambi dispari.', 'Las sumas y los productos de impares son ambos impares.'], fb: ['Una pietra lo smentisce: 1 + 1 = 2.', 'Una piedra lo rompe: 1 + 1 = 2.'] }
      ], proof: { href: 'ch0.html', en: 'Capitolo 0', es: 'Capítulo 0' } },

    { id: 'square', ch: 0, topic: ['Quadrati pari', 'Cuadrados pares'],
      A: { who: C.nox, say: ['Se n² è pari, allora n è pari.', 'Si n² es par, entonces n es par.'], because: ['Un n dispari dà un n² dispari, quindi un quadrato pari deve venire da un n pari.', 'Un n impar da un n² impar, así que un cuadrado par viene de un n par.'] },
      B: { who: C.lumi, say: ['Lo stesso con 4: se 4 divide n², allora 4 divide n.', 'Igual con 4: si 4 divide a n², entonces 4 divide a n.'], because: ['16 = 4², 64 = 8², 144 = 12². Ogni volta!', '16 = 4², 64 = 8², 144 = 12². ¡Siempre!'] },
      verdict: 'A',
      vars: [['n', 8]], gen: () => ({ n: rnd(1, 30) }),
      test: ({ n }) => {
        const q = n * n;
        const A = q % 2 ? na(`${n}² = ${q} è dispari, quindi la regola di Nox non dice niente.`, `${n}² = ${q} es impar, así que la regla de Nox no dice nada.`) : (n % 2 ? no(`${q} è pari ma ${n} è dispari.`, `${q} es par pero ${n} es impar.`) : ok(`${q} è pari e lo è anche ${n}.`, `${q} es par y ${n} también.`));
        const B = q % 4 ? na(`4 non divide ${q}.`, `4 no divide a ${q}.`) : (n % 4 ? no(`4 divide ${q} ma non ${n}.`, `4 divide a ${q} pero no a ${n}.`) : ok(`4 divide ${q} e ${n}.`, `4 divide a ${q} y a ${n}.`));
        return { A, B };
      },
      why: ['Nox ha ragione: se n fosse dispari, n² sarebbe dispari. Lumi ha controllato solo multipli di 4. Prova n = 2: 4 divide 4 ma non 2. Quello che 4 | n² dà davvero è 2 | n. La regola "p | n² ⇒ p | n" funziona per i primi p (Capitolo 5), e 4 non è primo.',
            'Nox tiene razón: si n fuera impar, n² sería impar. Lumi solo revisó múltiplos de 4. Prueba n = 2: 4 divide a 4 pero no a 2. Lo que 4 | n² da de verdad es 2 | n. La regla "p | n² ⇒ p | n" funciona para primos p (capítulo 5), y 4 no es primo.'],
      treaty: [
        { t: ['Se 4 divide n² e n > 2, allora 4 divide n.', 'Si 4 divide a n² y n > 2, entonces 4 divide a n.'], fb: ['Prova n = 6 sul banco.', 'Prueba n = 6 en el banco.'] },
        { ok: true, t: ['Se n² è pari, n è pari; se 4 divide n², scopriamo solo che n è pari.', 'Si n² es par, n es par; si 4 divide a n², solo sabemos que n es par.'] },
        { t: ['Se n² è pari, allora 4 divide n.', 'Si n² es par, entonces 4 divide a n.'], fb: ['Di nuovo n = 2: 4 è pari, ma 4 non divide 2.', 'Otra vez n = 2: 4 es par, pero 4 no divide a 2.'] }
      ], proof: { href: 'ch0.html', en: 'Capitolo 0', es: 'Capítulo 0' } },

    /* ---------------- Chapter 1 ---------------- */
    { id: 'remainder', ch: 1, topic: ['Resti negativi', 'Residuos negativos'],
      A: { who: C.plic, say: ['−17 ÷ 5 dà resto −2.', '−17 ÷ 5 deja residuo −2.'], because: ['−17 = 5 · (−3) − 2. La mia calcolatrice dice −17 % 5 = −2.', '−17 = 5 · (−3) − 2. Mi calculadora dice −17 % 5 = −2.'] },
      B: { who: C.ploc, say: ['No, il resto è 3.', 'No, el residuo es 3.'], because: ['−17 = 5 · (−4) + 3, e i resti non possono essere negativi.', '−17 = 5 · (−4) + 3, y los residuos no pueden ser negativos.'] },
      verdict: 'B',
      vars: [['n', -17], ['d', 5]], gen: () => ({ n: rnd(-60, 60), d: rnd(2, 12) }),
      test: ({ n, d }) => {
        if (d < 1) return { A: na('Scegli d ≥ 1.', 'Elige d ≥ 1.'), B: na('Scegli d ≥ 1.', 'Elige d ≥ 1.') };
        const qa = Math.trunc(n / d), ra = n - qa * d, qb = Math.floor(n / d), rb = n - qb * d;
        const show = (q, r) => `${n} = ${d} · (${q}) + ${r}`;
        const okr = r => r >= 0 && r < d;
        return { A: okr(ra) ? ok(`${show(qa, ra)}, e 0 ≤ ${ra} < ${d}.`, `${show(qa, ra)}, y 0 ≤ ${ra} < ${d}.`) : no(`${show(qa, ra)}, ma ${ra} è negativo.`, `${show(qa, ra)}, pero ${ra} es negativo.`),
                 B: ok(`${show(qb, rb)}, e 0 ≤ ${rb} < ${d}.`, `${show(qb, rb)}, y 0 ≤ ${rb} < ${d}.`),
                 more: [`Stesso posto sull'orologio da ${d}? ${ra} − ${rb} = ${ra - rb}, un multiplo di ${d}.`, `¿El mismo lugar en el reloj de ${d}? ${ra} − ${rb} = ${ra - rb}, un múltiplo de ${d}.`] };
      },
      why: ['L\'algoritmo della divisione (Capitolo 1) promette esattamente un resto r con 0 ≤ r < d, e per −17 e 5 è 3. Plic non ha sbagliato i conti: −2 e 3 differiscono di 5, quindi sono lo stesso posto sull\'orologio da 5. Plic ha solo usato un\'altra regola. Attenzione: anche i linguaggi di programmazione non sono d\'accordo. Python dà −17 % 5 = 3, mentre JavaScript e C danno −2.',
            'El algoritmo de la división (capítulo 1) promete exactamente un residuo r con 0 ≤ r < d, y para −17 y 5 es 3. Plic no se equivocó en la cuenta: −2 y 3 difieren en 5, así que son el mismo lugar en el reloj de 5. Plic solo usó otra regla. Ojo: los lenguajes de programación tampoco se ponen de acuerdo. Python da −17 % 5 = 3, mientras que JavaScript y C dan −2.'],
      treaty: [
        { ok: true, t: ['Il resto di −17 ÷ 5 è 3, perché 0 ≤ 3 < 5; −2 indica lo stesso posto sull\'orologio da 5 ma non è il resto.', 'El residuo de −17 ÷ 5 es 3, porque 0 ≤ 3 < 5; −2 nombra el mismo lugar en el reloj de 5 pero no es el residuo.'] },
        { t: ['I numeri negativi hanno resti negativi.', 'Los números negativos tienen residuos negativos.'], fb: ['Allora anche −15 ÷ 5 darebbe un resto negativo. Dà 0.', 'Entonces −15 ÷ 5 también dejaría un residuo negativo. Deja 0.'] },
        { t: ['Solo i numeri positivi si possono dividere con resto.', 'Solo los números positivos se pueden dividir con residuo.'], fb: ['Ploc l\'ha appena fatto: −17 = 5 · (−4) + 3.', 'Ploc acaba de hacerlo: −17 = 5 · (−4) + 3.'] }
      ], proof: lab(1) },

    { id: 'book', ch: 1, topic: ['Sommare numeri del Libro', 'Sumar números del Libro'],
      A: { who: C.plic, say: ['Somma due numeri del Libro (4m + 1) e ottieni un numero del Libro.', 'Suma dos números del Libro (4m + 1) y obtienes un número del Libro.'], because: ['Quando due gotitas si uniscono, restano gotitas.', 'Cuando dos gotitas se juntan, siguen siendo gotitas.'] },
      B: { who: C.ploc, say: ['Moltiplica due numeri del Libro e ottieni un numero del Libro.', 'Multiplica dos números del Libro y obtienes un número del Libro.'], because: ['9 × 13 = 117 = 4 · 29 + 1.', '9 × 13 = 117 = 4 · 29 + 1.'] },
      verdict: 'B',
      vars: [['a', 9], ['b', 13]], gen: () => ({ a: 4 * rnd(1, 15) + 1, b: 4 * rnd(1, 15) + 1 }),
      test: ({ a, b }) => {
        if (mod(a, 4) !== 1 || mod(b, 4) !== 1) { const m = na('Entrambi i numeri devono dare resto 1 nella divisione per 4.', 'Ambos números deben dejar residuo 1 al dividir entre 4.'); return { A: m, B: m }; }
        const s = a + b, p = a * b;
        return { A: mod(s, 4) === 1 ? ok(`${s} dà resto 1.`, `${s} deja residuo 1.`) : no(`${a} + ${b} = ${s} dà resto ${mod(s, 4)} nella divisione per 4.`, `${a} + ${b} = ${s} deja residuo ${mod(s, 4)} al dividir entre 4.`),
                 B: ok(`${a} × ${b} = ${p} = 4 · ${(p - 1) / 4} + 1.`, `${a} × ${b} = ${p} = 4 · ${(p - 1) / 4} + 1.`) };
      },
      why: ['(4m + 1) + (4k + 1) = 4(m + k) + 2 dà sempre resto 2, quindi Plic non ha mai ragione. (4m + 1)(4k + 1) = 4(4mk + m + k) + 1, quindi Ploc ce l\'ha sempre. Ecco perché il Libro dell\'Acqua parla di moltiplicare molecole, non di sommarle.',
            '(4m + 1) + (4k + 1) = 4(m + k) + 2 siempre deja residuo 2, así que Plic nunca acierta. (4m + 1)(4k + 1) = 4(4mk + m + k) + 1, así que Ploc siempre acierta. Por eso el Libro del Agua trata de multiplicar moléculas, no de sumarlas.'],
      treaty: [
        { t: ['I numeri del Libro sono chiusi rispetto alla somma e al prodotto.', 'Los números del Libro son cerrados bajo la suma y la multiplicación.'], fb: ['9 + 13 = 22 non è un numero del Libro.', '9 + 13 = 22 no es un número del Libro.'] },
        { t: ['Le somme di numeri del Libro sono numeri del Libro quando sono entrambi grandi.', 'Las sumas de números del Libro son del Libro cuando ambos son grandes.'], fb: ['La somma dà sempre resto 2, grande o no.', 'La suma siempre deja residuo 2, grande o no.'] },
        { ok: true, t: ['Un prodotto di numeri del Libro è un numero del Libro; una somma di due dà resto 2.', 'Un producto de números del Libro es del Libro; la suma de dos deja residuo 2.'] }
      ], proof: lab(1) },

    /* ---------------- Chapter 2 ---------------- */
    { id: 'lcm', ch: 2, topic: ['Due divisori, un prodotto', 'Dos divisores, un producto'],
      A: { who: C.espira, say: ['4 | c e 6 | c, quindi 24 | c. In generale: a | c e b | c danno ab | c.', '4 | c y 6 | c, así que 24 | c. En general: a | c y b | c dan ab | c.'], because: ['3 | 15 e 5 | 15, e 15 | 15. Funziona ogni volta.', '3 | 15 y 5 | 15, y 15 | 15. Funciona siempre.'] },
      B: { who: C.concha, say: ['a | c e b | c danno solo mcm(a, b) | c.', 'a | c y b | c solo dan mcm(a, b) | c.'], because: ['Le mie camere si ripetono ogni mcm.', 'Mis cámaras se repiten cada mcm.'] },
      verdict: 'B',
      vars: [['a', 4], ['b', 6], ['c', 12]], gen: () => { const a = rnd(2, 12), b = rnd(2, 12); return { a, b, c: lcm(a, b) * rnd(1, 3) }; },
      test: ({ a, b, c }) => {
        if (!a || !b || c % a || c % b) { const m = na(`Scegli c con ${a} | c e ${b} | c.`, `Elige c con ${a} | c y ${b} | c.`); return { A: m, B: m }; }
        const L = lcm(a, b);
        return { A: c % (a * b) ? no(`${a} · ${b} = ${a * b} non divide ${c}.`, `${a} · ${b} = ${a * b} no divide a ${c}.`) : ok(`${a * b} divide ${c}.`, `${a * b} divide a ${c}.`),
                 B: ok(`lcm(${a}, ${b}) = ${L} divide ${c}.`, `mcm(${a}, ${b}) = ${L} divide a ${c}.`), more: [`gcd(${a}, ${b}) = ${gcd(a, b)}.`, `mcd(${a}, ${b}) = ${gcd(a, b)}.`] };
      },
      why: ['Ha ragione Concha: ogni multiplo comune è un multiplo del mcm (Capitolo 2). Gli esempi di Espira avevano tutti MCD(a, b) = 1, e allora mcm(a, b) = ab, quindi la regola di Espira è vera in quell\'habitat. 4 e 6 hanno in comune un 2: 12 è multiplo di entrambi, e 24 non lo divide.',
            'Concha tiene razón: todo múltiplo común es múltiplo del mcm (capítulo 2). Los ejemplos de Espira tenían todos mcd(a, b) = 1, y entonces mcm(a, b) = ab, así que la regla de Espira es cierta en ese hábitat. 4 y 6 comparten un 2: 12 es múltiplo de ambos y 24 no lo divide.'],
      treaty: [
        { ok: true, t: ['Se a | c e b | c, allora mcm(a, b) | c; quindi ab | c quando MCD(a, b) = 1.', 'Si a | c y b | c, entonces mcm(a, b) | c; así que ab | c cuando mcd(a, b) = 1.'] },
        { t: ['Se a | c e b | c, allora ab | c ogni volta che a ≠ b.', 'Si a | c y b | c, entonces ab | c siempre que a ≠ b.'], fb: ['4 ≠ 6, eppure 24 non divide 12.', '4 ≠ 6, y aun así 24 no divide a 12.'] },
        { t: ['Se a | c e b | c, allora a + b | c.', 'Si a | c y b | c, entonces a + b | c.'], fb: ['2 | 6 e 3 | 6, ma 5 non divide 6.', '2 | 6 y 3 | 6, pero 5 no divide a 6.'] }
      ], proof: lab(2) },

    { id: 'coprime', ch: 2, topic: ['Essere coprimi è contagioso?', '¿Ser coprimos se contagia?'],
      A: { who: C.concha, say: ['MCD(a, b) = 1 e MCD(b, c) = 1, quindi MCD(a, c) = 1.', 'mcd(a, b) = 1 y mcd(b, c) = 1, así que mcd(a, c) = 1.'], because: ['Come gli amici degli amici: se a va d\'accordo con b e b con c…', 'Como amigos de amigos: si a se lleva bien con b y b con c…'] },
      B: { who: C.espira, say: ['MCD(a, b) = 1 e MCD(a, c) = 1, quindi MCD(a, bc) = 1.', 'mcd(a, b) = 1 y mcd(a, c) = 1, así que mcd(a, bc) = 1.'], because: ['a non ha niente in comune con b e niente con c, quindi niente con il loro prodotto.', 'a no comparte nada con b ni con c, así que nada con su producto.'] },
      verdict: 'B',
      vars: [['a', 6], ['b', 5], ['c', 9]], gen: () => ({ a: rnd(2, 30), b: pick([5, 7, 11, 13, 1]), c: rnd(2, 30) }),
      test: ({ a, b, c }) => {
        const A = gcd(a, b) !== 1 || gcd(b, c) !== 1 ? na(`Serve MCD(a, b) = MCD(b, c) = 1; qui valgono ${gcd(a, b)} e ${gcd(b, c)}.`, `Necesita mcd(a, b) = mcd(b, c) = 1; aquí son ${gcd(a, b)} y ${gcd(b, c)}.`)
          : gcd(a, c) === 1 ? ok(`gcd(${a}, ${c}) = 1.`, `mcd(${a}, ${c}) = 1.`) : no(`gcd(${a}, ${c}) = ${gcd(a, c)}.`, `mcd(${a}, ${c}) = ${gcd(a, c)}.`);
        const B = gcd(a, b) !== 1 || gcd(a, c) !== 1 ? na(`Serve MCD(a, b) = MCD(a, c) = 1; qui valgono ${gcd(a, b)} e ${gcd(a, c)}.`, `Necesita mcd(a, b) = mcd(a, c) = 1; aquí son ${gcd(a, b)} y ${gcd(a, c)}.`)
          : ok(`gcd(${a}, ${b * c}) = ${gcd(a, b * c)}.`, `mcd(${a}, ${b * c}) = ${gcd(a, b * c)}.`);
        return { A, B };
      },
      why: ['Essere coprimi non si trasmette lungo una catena: 6 e 5 sono coprimi, 5 e 9 sono coprimi, e 6 e 9 hanno in comune un 3. Il numero in mezzo non dice niente sugli estremi. La regola di Espira è vera: un primo che divide a e bc dividerebbe b o c (lemma di Euclide, Capitolo 5), oppure usa Bézout (Capitolo 3).',
            'Ser coprimos no se pasa por una cadena: 6 y 5 son coprimos, 5 y 9 son coprimos, y 6 y 9 comparten un 3. El número del medio no dice nada de los extremos. La regla de Espira es cierta: un primo que divida a a y a bc dividiría a b o a c (lema de Euclides, capítulo 5), o usa Bézout (capítulo 3).'],
      treaty: [
        { t: ['Essere coprimi si trasmette lungo catene di numeri dispari.', 'Ser coprimos se pasa por cadenas de números impares.'], fb: ['3, 5, 9 sono dispari, e MCD(3, 9) = 3.', '3, 5, 9 son impares, y mcd(3, 9) = 3.'] },
        { ok: true, t: ['Coprimo con b e con c vuol dire coprimo con bc; ma essere coprimi non si trasmette lungo una catena a, b, c.', 'Coprimo con b y con c implica coprimo con bc; pero ser coprimos no se pasa por una cadena a, b, c.'] },
        { t: ['Se a e c sono entrambi coprimi con b, allora sono coprimi tra loro.', 'Si a y c son coprimos con b, entonces son coprimos entre sí.'], fb: ['È di nuovo la regola di Concha: 6, 5, 9.', 'Es otra vez la regla de Concha: 6, 5, 9.'] }
      ], proof: lab(2) },

    { id: 'three', ch: 2, topic: ['MCD · mcm per tre', 'mcd · mcm para tres'],
      A: { who: C.espira, say: ['MCD(a, b) · mcm(a, b) = ab.', 'mcd(a, b) · mcm(a, b) = ab.'], because: ['MCD(4, 6) · mcm(4, 6) = 2 · 12 = 24 = 4 · 6.', 'mcd(4, 6) · mcm(4, 6) = 2 · 12 = 24 = 4 · 6.'] },
      B: { who: C.concha, say: ['E per tre: MCD(a, b, c) · mcm(a, b, c) = abc.', 'Y para tres: mcd(a, b, c) · mcm(a, b, c) = abc.'], because: ['MCD(2, 3, 5) · mcm(2, 3, 5) = 1 · 30 = 30 = 2 · 3 · 5.', 'mcd(2, 3, 5) · mcm(2, 3, 5) = 1 · 30 = 30 = 2 · 3 · 5.'] },
      verdict: 'A',
      vars: [['a', 2], ['b', 3], ['c', 5]], gen: () => ({ a: rnd(2, 12), b: rnd(2, 12), c: rnd(2, 12) }),
      test: ({ a, b, c }) => {
        const g2 = gcd(a, b), l2 = lcm(a, b), g3 = gcd(g2, c), l3 = lcm(l2, c);
        return { A: ok(`${g2} · ${l2} = ${g2 * l2} = ${a} · ${b}.`, `${g2} · ${l2} = ${g2 * l2} = ${a} · ${b}.`),
                 B: g3 * l3 === a * b * c ? ok(`${g3} · ${l3} = ${g3 * l3} = ${a} · ${b} · ${c}.`, `${g3} · ${l3} = ${g3 * l3} = ${a} · ${b} · ${c}.`) : no(`${g3} · ${l3} = ${g3 * l3}, ma ${a} · ${b} · ${c} = ${a * b * c}.`, `${g3} · ${l3} = ${g3 * l3}, pero ${a} · ${b} · ${c} = ${a * b * c}.`) };
      },
      why: ['Con due numeri, la potenza più piccola di ogni primo va nell\'MCD e la più grande nel mcm, quindi insieme usano ogni fattore esattamente una volta. Con tre numeri la potenza di mezzo di ogni primo va persa. Prova 2, 2, 2: MCD · mcm = 2 · 2 = 4, ma il prodotto è 8. La regola di Concha vive dove a, b, c sono coprimi a due a due.',
            'Con dos números, la potencia menor de cada primo va al mcd y la mayor al mcm, así que juntos usan cada factor exactamente una vez. Con tres números se pierde la potencia del medio. Prueba 2, 2, 2: mcd · mcm = 2 · 2 = 4, pero el producto es 8. La regla de Concha vive donde a, b, c son coprimos dos a dos.'],
      treaty: [
        { ok: true, t: ['MCD · mcm = ab per due numeri; per tre, MCD · mcm = abc quando sono coprimi a due a due, ma non in generale.', 'mcd · mcm = ab para dos números; para tres, mcd · mcm = abc cuando son coprimos dos a dos, pero no en general.'] },
        { t: ['Funziona per tre numeri quando sono tutti pari.', 'Funciona para tres números cuando todos son pares.'], fb: ['2, 2, 2 sono tutti pari: 4 ≠ 8.', '2, 2, 2 son todos pares: 4 ≠ 8.'] },
        { t: ['Fallisce anche per due numeri, quando hanno un fattore in comune.', 'También falla para dos números cuando comparten un factor.'], fb: ['4 e 6 hanno in comune un 2, e 2 · 12 = 24 = 4 · 6 vale lo stesso.', '4 y 6 comparten un 2, y 2 · 12 = 24 = 4 · 6 sigue valiendo.'] }
      ], proof: lab(2) },

    /* ---------------- Chapter 3 ---------------- */
    { id: 'bezout', ch: 3, topic: ['Quante coppie di Bézout?', '¿Cuántas parejas de Bézout?'],
      A: { who: C.chispa, say: ['5x + 7y = 1 ha esattamente una soluzione: x = 3, y = −2.', '5x + 7y = 1 tiene exactamente una solución: x = 3, y = −2.'], because: ['Ho fatto girare l\'algoritmo di Euclide all\'indietro ed è uscito questo.', 'Corrí el algoritmo de Euclides al revés y eso salió.'] },
      B: { who: C.brasa, say: ['E anche 6x + 9y = 1 ha una soluzione, se cerchi bene.', 'Y 6x + 9y = 1 también tiene solución, si buscas bien.'], because: ['6 e 9 sono solo un po\' più grandi di 5 e 7. Ci dev\'essere un modo.', '6 y 9 son apenas un poco más grandes que 5 y 7. Tiene que haber manera.'] },
      verdict: 'neither',
      vars: [['x', 3], ['y', -2]], gen: () => ({ x: rnd(-15, 15), y: rnd(-15, 15) }),
      test: ({ x, y }) => {
        const s = 5 * x + 7 * y, t = 6 * x + 9 * y;
        const A = s !== 1 ? na(`5 · (${x}) + 7 · (${y}) = ${s}, non 1.`, `5 · (${x}) + 7 · (${y}) = ${s}, no 1.`) : (x === 3 && y === -2 ? ok('È la soluzione di Chispa.', 'Esa es la solución de Chispa.') : no(`5 · (${x}) + 7 · (${y}) = 1 è un'altra soluzione!`, `¡5 · (${x}) + 7 · (${y}) = 1 es otra solución!`));
        const B = t === 1 ? ok('6x + 9y = 1!', '¡6x + 9y = 1!') : no(`6 · (${x}) + 9 · (${y}) = ${t} = 3 · ${t / 3}. Un altro multiplo di 3.`, `6 · (${x}) + 9 · (${y}) = ${t} = 3 · ${t / 3}. Otro múltiplo de 3.`);
        return { A, B, more: ['Suggerimento: parti da (3, −2) e sposta x di −7 e y di +5.', 'Pista: empieza en (3, −2) y mueve x en −7 e y en +5.'] };
      },
      why: ['Hanno torto entrambi. (3 − 7t, −2 + 5t) risolve 5x + 7y = 1 per ogni t intero, per esempio (−4, 3): i passi −7 e +5 si annullano, perché 5 · (−7) + 7 · 5 = 0. E 6x + 9y è sempre un multiplo di MCD(6, 9) = 3, quindi non può mai essere 1 (Bézout, Capitolo 3). Una pietra affonda Chispa; per Brasa serve una dimostrazione, perché nessun esempio può mostrare che una cosa non succede mai.',
            'Ambos se equivocan. (3 − 7t, −2 + 5t) resuelve 5x + 7y = 1 para todo entero t, por ejemplo (−4, 3): los pasos −7 y +5 se cancelan, pues 5 · (−7) + 7 · 5 = 0. Y 6x + 9y es siempre múltiplo de mcd(6, 9) = 3, así que nunca puede ser 1 (Bézout, capítulo 3). Una piedra hunde a Chispa; a Brasa hace falta una demostración, porque ningún ejemplo muestra que algo nunca pasa.'],
      treaty: [
        { t: ['5x + 7y = 1 ha esattamente due soluzioni, (3, −2) e (−4, 3).', '5x + 7y = 1 tiene exactamente dos soluciones, (3, −2) y (−4, 3).'], fb: ['Fai un altro passo: funziona anche (10, −7).', 'Da otro paso: (10, −7) también sirve.'] },
        { ok: true, t: ['5x + 7y = 1 ha infinite soluzioni (3 − 7t, −2 + 5t); 6x + 9y = c ha una soluzione solo quando 3 | c.', '5x + 7y = 1 tiene infinitas soluciones (3 − 7t, −2 + 5t); 6x + 9y = c tiene solución solo cuando 3 | c.'] },
        { t: ['6x + 9y = 1 ha una soluzione se ammettiamo le frazioni, quindi Brasa ha ragione.', '6x + 9y = 1 tiene solución si permitimos fracciones, así que Brasa tiene razón.'], fb: ['Alla Forgia contano solo numeri interi di scintille.', 'En la Forja solo cuentan números enteros de chispas.'] }
      ], proof: lab(3) },

    { id: 'habitat', ch: 3, also: 4, topic: ['Ogni quantità, o no?', '¿Toda cantidad, o no?'],
      A: { who: C.chispa, say: ['Con 5 e 7 puoi formare qualsiasi quantità.', 'Con 5 y 7 puedes formar cualquier cantidad.'], because: ['23 = 5 · 6 − 7 · 1. Le scintille le porto dentro o fuori.', '23 = 5 · 6 − 7 · 1. Yo llevo chispas para dentro o para fuera.'] },
      B: { who: C.pinza, say: ['Alcune quantità non si possono mai formare con 5 e 7, e 23 è la più grande.', 'Algunas cantidades nunca se forman con 5 y 7, y 23 es la mayor de ellas.'], because: ['Mangio cinque e sette e non do mai resto.', 'Yo como cincos y sietes y nunca doy cambio.'] },
      verdict: 'both',
      vars: [['n', 23]], gen: () => ({ n: rnd(1, 40) }),
      test: ({ n }) => {
        let x = mod(3 * n, 7), y = (n - 5 * x) / 7;
        const p = piles(n, 5, 7);
        const A = ok(`${n} = 5 · (${x}) + 7 · (${y}).`, `${n} = 5 · (${x}) + 7 · (${y}).`);
        const B = n < 1 ? na('Scegli una quantità ≥ 1.', 'Elige una cantidad ≥ 1.') : p ? (n <= 23 ? ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]} si può formare; non è una di quelle impossibili.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]} se puede; no es de las imposibles.`) : ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]}, come dice Pinza per ogni quantità sopra 23.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]}, como dice Pinza para toda cantidad mayor que 23.`))
          : (n > 23 ? no(`${n} non si può formare!`, `¡${n} no se puede formar!`) : ok(`Non c'è modo di formare ${n} con mucchi non negativi.`, `No hay forma de formar ${n} con montones no negativos.`));
        return { A, B };
      },
      why: ['Hanno ragione entrambi, in habitat diversi. Gli scarabei scintilla portano dentro o fuori, quindi sono ammessi conteggi negativi, e poiché MCD(5, 7) = 1, Bézout dà ogni numero intero (Capitolo 3). I granchi senza resto non danno mai resto, quindi i conteggi sono 0 o più, e allora le quantità impossibili sono 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 e 23 = 5 · 7 − 5 − 7 (Capitolo 4).',
            'Ambos tienen razón, en hábitats distintos. Los escarabajos chispa llevan para dentro o para fuera, así que se permiten cantidades negativas, y como mcd(5, 7) = 1, Bézout da todo entero (capítulo 3). Los cangrejos sin cambio nunca dan cambio, así que las cantidades son 0 o más, y entonces las imposibles son 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 y 23 = 5 · 7 − 5 − 7 (capítulo 4).'],
      treaty: [
        { t: ['Uno dei due mente: una quantità o si può formare o no.', 'Uno de los dos miente: una cantidad se puede formar o no.'], fb: ['"Si può formare" dipende dalle regole: con i negativi, 23 = 5 · 6 − 7.', '"Se puede formar" depende de las reglas: con negativos, 23 = 5 · 6 − 7.'] },
        { ok: true, t: ['Con mosse dentro e fuori ogni numero intero è 5x + 7y; con mucchi non negativi, 23 = 5 · 7 − 5 − 7 è la quantità più grande che non si forma.', 'Con movimientos para dentro y para fuera todo entero es 5x + 7y; con montones no negativos, 23 = 5 · 7 − 5 − 7 es la mayor cantidad que falla.'] },
        { t: ['Gli scarabei hanno ragione solo per quantità sopra 23.', 'Los escarabajos tienen razón solo para cantidades mayores que 23.'], fb: ['Con i negativi ammessi, funziona perfino 1 = 5 · 3 − 7 · 2.', 'Con negativos, hasta 1 = 5 · 3 − 7 · 2 funciona.'] }
      ], proof: lab(4) },

    /* ---------------- Chapter 4 ---------------- */
    { id: 'sixnine', ch: 4, topic: ['Crocchette da 6 e da 9', 'Paquetes de 6 y 9'],
      A: { who: C.pinza, say: ['Con 5 e 7 si può formare ogni quantità da 24 in su.', 'Con 5 y 7, toda cantidad desde 24 se puede formar.'], because: ['24, 25, 26, 27, 28: cinque di fila, poi aggiungi 5 per sempre.', '24, 25, 26, 27, 28: cinco seguidas, y luego sumo 5 para siempre.'] },
      B: { who: C.tenaza, say: ['Lo stesso con 6 e 9: da un certo punto in poi, ogni quantità funziona.', 'Igual con 6 y 9: a partir de algún punto, toda cantidad sale.'], because: ['Due tipi di casse alla fine vincono sempre.', 'Dos tipos de cajas siempre ganan al final.'] },
      verdict: 'A',
      vars: [['n', 40]], gen: () => ({ n: rnd(24, 80) }),
      test: ({ n }) => {
        const p = piles(n, 5, 7), q = piles(n, 6, 9);
        const A = n < 24 ? na('Pinza parla solo di quantità da 24 in su.', 'Pinza solo habla de cantidades desde 24.') : p ? ok(`${n} = 5 · ${p[0]} + 7 · ${p[1]}.`, `${n} = 5 · ${p[0]} + 7 · ${p[1]}.`) : no(`${n} non si può formare.`, `${n} no se puede formar.`);
        const B = q ? ok(`${n} = 6 · ${q[0]} + 9 · ${q[1]}.`, `${n} = 6 · ${q[0]} + 9 · ${q[1]}.`) : no(`${n} non si può formare con 6 e 9${n % 3 ? ': non è un multiplo di 3' : ''}.`, `${n} no se forma con 6 y 9${n % 3 ? ': no es múltiplo de 3' : ''}.`);
        return { A, B };
      },
      why: ['Ogni 6a + 9b è un multiplo di MCD(6, 9) = 3, quindi nessuna quantità come 100 o 1001 si può mai formare: non c\'è nessun "da un certo punto in poi". La regola di Tenaza vive dove le due misure sono coprime; allora funziona ogni quantità sopra ab − a − b (Capitolo 4).',
            'Todo 6a + 9b es múltiplo de mcd(6, 9) = 3, así que cantidades como 100 o 1001 nunca se forman: no hay "a partir de algún punto". La regla de Tenaza vive donde los dos tamaños son coprimos; entonces toda cantidad mayor que ab − a − b funciona (capítulo 4).'],
      treaty: [
        { t: ['Con 6 e 9, funziona ogni quantità sopra 6 · 9 − 6 − 9 = 39.', 'Con 6 y 9, toda cantidad mayor que 6 · 9 − 6 − 9 = 39 funciona.'], fb: ['Prova 40 sul banco.', 'Prueba 40 en el banco.'] },
        { t: ['Due misure di casse qualsiasi formano ogni quantità abbastanza grande.', 'Dos tamaños de caja cualesquiera forman toda cantidad bastante grande.'], fb: ['È la regola di Tenaza; 100 la smentisce per 6 e 9.', 'Es la regla de Tenaza; 100 la rompe con 6 y 9.'] },
        { ok: true, t: ['Se MCD(a, b) = 1, funziona ogni quantità sopra ab − a − b; se MCD(a, b) = d > 1, si possono formare solo multipli di d.', 'Si mcd(a, b) = 1, toda cantidad mayor que ab − a − b funciona; si mcd(a, b) = d > 1, solo los múltiplos de d se pueden formar.'] }
      ], proof: lab(4) },

    /* ---------------- Chapter 5 ---------------- */
    { id: 'euclid', ch: 5, topic: ['Dividere un prodotto', 'Dividir un producto'],
      A: { who: C.roca, say: ['Se a divide bc, allora a divide b oppure a divide c.', 'Si a divide a bc, entonces a divide a b o a divide a c.'], because: ['Tutti i greggi che ho conosciuto funzionano così.', 'Todos los rebaños que he conocido funcionan así.'] },
      B: { who: C.guijarro, say: ['Solo quando a è primo: p | bc vuol dire p | b o p | c.', 'Solo cuando a es primo: p | bc implica p | b o p | c.'], because: ['Una capra prima non si può dividere tra due greggi.', 'Una cabra prima no se puede repartir entre dos rebaños.'] },
      verdict: 'B',
      vars: [['a', 6], ['b', 4], ['c', 9]], gen: () => { const a = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), b = rnd(2, 20); return { a, b, c: a / gcd(a, b) * rnd(1, 4) }; },
      test: ({ a, b, c }) => {
        if (!a || (b * c) % a) { const m = na(`${a} non divide ${b} · ${c} = ${b * c}.`, `${a} no divide a ${b} · ${c} = ${b * c}.`); return { A: m, B: m }; }
        const hit = b % a === 0 || c % a === 0;
        const res = hit ? ok(`${a} | ${b * c}, e ${a} divide ${b % a === 0 ? b : c}.`, `${a} | ${b * c}, y ${a} divide a ${b % a === 0 ? b : c}.`) : no(`${a} | ${b * c}, ma ${a} non divide né ${b} né ${c}.`, `${a} | ${b * c}, pero ${a} no divide ni a ${b} ni a ${c}.`);
        return { A: res, B: isPrime(a) ? res : na(`${a} non è primo, quindi la regola di Guijarro non dice niente.`, `${a} no es primo, así que la regla de Guijarro no dice nada.`) };
      },
      why: ['6 divide 4 · 9 = 36 ma non divide né 4 né 9: il 2 di 6 si nasconde nel 4 e il 3 nel 9. Un primo non si può dividere così, ed è il lemma di Euclide (Lemma 5.4). Roca ha passato la vita tra capre prime, dove la regola è vera; l\'errore è stato portarla ad a composti.',
            '6 divide a 4 · 9 = 36 pero no divide ni a 4 ni a 9: el 2 de 6 se esconde en 4 y el 3 en 9. Un primo no se puede partir así: es el lema de Euclides (lema 5.4). Roca ha vivido entre cabras primas, donde la regla es cierta; el error fue llevarla a un a compuesto.'],
      treaty: [
        { t: ['Se a | bc, allora a | b o a | c, ogni volta che a è dispari.', 'Si a | bc, entonces a | b o a | c, siempre que a sea impar.'], fb: ['9 è dispari: 9 | 3 · 3 ma 9 non divide 3.', '9 es impar: 9 | 3 · 3 pero 9 no divide a 3.'] },
        { ok: true, t: ['Se p è primo e p | bc, allora p | b o p | c. Per un a qualsiasi: se a | bc e MCD(a, b) = 1, allora a | c.', 'Si p es primo y p | bc, entonces p | b o p | c. Para cualquier a: si a | bc y mcd(a, b) = 1, entonces a | c.'] },
        { t: ['Se a | bc, allora a | b e a | c.', 'Si a | bc, entonces a | b y a | c.'], fb: ['2 | 2 · 3 e 2 non divide 3.', '2 | 2 · 3 y 2 no divide a 3.'] }
      ], proof: lab(5) },

    { id: 'unique', ch: 5, topic: ['Un gregge o due?', '¿Un rebaño o dos?'],
      A: { who: C.roca, say: ['Ogni masso si spacca in primi in un solo modo.', 'Cada roca se agrieta en primos de una sola manera.'], because: ['64 è sei 2. Lo è sempre stato e lo sarà sempre.', '64 son seis 2. Siempre lo fue, siempre lo será.'] },
      B: { who: C.plic, say: ['Non nel mio Libro! 441 = 9 · 49 = 21 · 21: due greggi diversi.', '¡En mi Libro no! 441 = 9 · 49 = 21 · 21: dos rebaños distintos.'], because: ['9, 21 e 49 non si possono spezzare in numeri del Libro.', '9, 21 y 49 no se pueden partir en números del Libro.'] },
      verdict: 'both',
      vars: [['n', 441]], gen: () => ({ n: pick([441, 693, 1089, 2205, 4 * rnd(2, 300) + 1]) }),
      test: ({ n }) => {
        if (n < 2) return { A: na('Scegli n ≥ 2.', 'Elige n ≥ 2.'), B: na('Scegli n ≥ 2.', 'Elige n ≥ 2.') };
        const A = ok(`${n} = ${dot(factor(n))}, un solo gregge.`, `${n} = ${dot(factor(n))}, un rebaño.`);
        if (!isBook(n) || n > 100000) return { A, B: na(`${n} non è un numero del Libro (4m + 1).`, `${n} no es un número del Libro (4m + 1).`) };
        const f = bookFacts(n), s = f.map(dot).join(' e '), se = f.map(dot).join(' y ');
        return { A, B: f.length > 1 ? ok(`Nel Libro: ${s}, ${f.length} greggi.`, `En el Libro: ${se}, ${f.length} rebaños.`) : ['na', [`Nel Libro: ${s}, un solo gregge. Continua a cercare.`, `En el Libro: ${se}, un rebaño. Sigue buscando.`]] };
      },
      why: ['Hanno ragione entrambe. La fattorizzazione unica è un teorema sui numeri interi (Teorema 5.5), e la sua dimostrazione usa il lemma di Euclide. Nel mondo del Libro esistono solo i numeri 4m + 1, 3 e 7 mancano, e 441 = 3 · 3 · 7 · 7 si può raggruppare come (3 · 3)(7 · 7) o (3 · 7)(3 · 7). Lì il lemma di Euclide non vale: 21 divide 9 · 49 ma non divide nessuno dei due.',
            'Ambos tienen razón. La factorización única es un teorema de los números enteros (teorema 5.5), y su demostración usa el lema de Euclides. En el mundo del Libro solo existen los números 4m + 1, faltan 3 y 7, y 441 = 3 · 3 · 7 · 7 se agrupa como (3 · 3)(7 · 7) o (3 · 7)(3 · 7). Allí falla el lema de Euclides: 21 divide a 9 · 49 pero no divide a ninguno.'],
      treaty: [
        { ok: true, t: ['La fattorizzazione in primi è unica nei numeri interi; nel mondo del Libro, dove 3 e 7 non esistono, può non esserlo.', 'La factorización en primos es única en los enteros; en el mundo del Libro, donde no existen 3 y 7, puede fallar.'] },
        { t: ['Plic si è sbagliata: 9 e 21 non sono davvero primi da nessuna parte.', 'Plic se equivocó: 9 y 21 no son primos en ninguna parte.'], fb: ['Nel Libro non si possono spezzare: 3 e 7 non sono numeri del Libro.', 'En el Libro no se pueden partir: 3 y 7 no son números del Libro.'] },
        { t: ['La fattorizzazione è unica in ogni mondo, purché usiamo i suoi primi.', 'La factorización es única en todo mundo, si usamos sus primos.'], fb: ['441 nel Libro ha due greggi di primi del Libro.', '441 en el Libro tiene dos rebaños de primos del Libro.'] }
      ], proof: lab(5) },

    { id: 'sqrt', ch: 5, topic: ['Quando smettere di provare', 'Cuándo dejar de probar'],
      A: { who: C.guijarro, say: ['Per sapere se n è primo, prova tutti i divisori fino a n/2.', 'Para saber si n es primo, prueba cada divisor hasta n/2.'], because: ['Nessun divisore (tranne n) è più grande della metà di n.', 'Ningún divisor (salvo n) es mayor que la mitad de n.'] },
      B: { who: C.roca, say: ['Basta arrivare a √n.', 'Hasta √n basta.'], because: ['I divisori vengono a coppie, e uno di ogni coppia è piccolo.', 'Los divisores vienen en parejas, y uno de cada pareja es pequeño.'] },
      verdict: 'both',
      vars: [['n', 437]], gen: () => ({ n: rnd(50, 3000) }),
      test: ({ n }) => {
        if (n < 2) return { A: na('Scegli n ≥ 2.', 'Elige n ≥ 2.'), B: na('Scegli n ≥ 2.', 'Elige n ≥ 2.') };
        const run = lim => { for (let d = 2; d <= lim; d++) if (n % d === 0) return [d, d - 1]; return [0, Math.max(0, lim - 1)]; };
        const [da, ta] = run(Math.floor(n / 2)), [db, tb] = run(Math.floor(Math.sqrt(n)));
        const say = (d, t) => d ? [`trovato ${d} dopo ${t} tentativi: composto.`, `encontró ${d} tras ${t} pruebas: compuesto.`] : [`nessun divisore in ${t} tentativi: primo.`, `ningún divisor en ${t} pruebas: primo.`];
        const s = (isPrime(n) === !da) ? 'ok' : 'no', u = (isPrime(n) === !db) ? 'ok' : 'no';
        return { A: [s, say(da, ta)], B: [u, say(db, tb)] };
      },
      why: ['Entrambi i test danno sempre la risposta giusta, quindi hanno ragione entrambe. Se n = ab con a ≤ b, allora a · a ≤ ab = n, quindi a ≤ √n (Proposizione 5.3): un n composto ha sempre un divisore così piccolo. Il test di Roca è solo molto più corto. Per n = 437, n/2 vuol dire 217 numeri da provare (da 2 a 218), √n vuol dire 19 (da 2 a 20).',
            'Las dos pruebas siempre dan la respuesta correcta, así que ambos tienen razón. Si n = ab con a ≤ b, entonces a · a ≤ ab = n, así que a ≤ √n (proposición 5.3): un n compuesto siempre tiene un divisor así de pequeño. La prueba de Roca solo es mucho más corta. Para n = 437, n/2 significa 217 números por probar (del 2 al 218), √n significa 19 (del 2 al 20).'],
      treaty: [
        { t: ['Solo n/2 è sicuro: √n può perdersi un fattore.', 'Solo n/2 es seguro: √n puede perder un factor.'], fb: ['Un fattore perso farebbe coppia con uno sotto √n.', 'Un factor perdido tendría pareja por debajo de √n.'] },
        { t: ['n/3 è il punto di arresto sicuro più corto.', 'n/3 es el punto más corto seguro para parar.'], fb: ['√n è sicuro e molto più corto per n grandi.', '√n es seguro y mucho más corto para n grande.'] },
        { ok: true, t: ['Entrambi i punti di arresto funzionano; √n basta perché in n = ab con a ≤ b, a ≤ √n.', 'Ambos puntos sirven; √n basta porque en n = ab con a ≤ b, a ≤ √n.'] }
      ], proof: lab(5) },

    { id: 'one', ch: 5, topic: ['1 è primo?', '¿Es primo el 1?'],
      A: { who: C.guijarro, say: ['1 è primo: è divisibile solo per 1 e per sé stesso.', '1 es primo: solo es divisible entre 1 y sí mismo.'], because: ['È la definizione che mi ha dato la mia prof.', 'Esa es la definición que me dieron.'] },
      B: { who: C.roca, say: ['1 è composto: non è primo, quindi deve essere composto.', '1 es compuesto: no es primo, así que debe ser compuesto.'], because: ['Ogni numero è o l\'uno o l\'altro.', 'Todo número es lo uno o lo otro.'] },
      verdict: 'neither',
      vars: [['n', 1]], gen: () => ({ n: pick([1, rnd(2, 40)]) }),
      test: ({ n }) => {
        if (n < 1) return { A: na('Scegli n ≥ 1.', 'Elige n ≥ 1.'), B: na('Scegli n ≥ 1.', 'Elige n ≥ 1.') };
        const d = []; for (let k = 1; k <= n; k++) if (n % k === 0) d.push(k);
        const list = [`Divisori di ${n}: ${d.join(', ')} (${d.length}).`, `Divisores de ${n}: ${d.join(', ')} (${d.length}).`];
        if (n !== 1) return { A: na('Litigano solo sull\'1.', 'Solo discuten sobre el 1.'), B: na('Litigano solo sull\'1.', 'Solo discuten sobre el 1.'), more: list };
        return { A: no('Un primo ha esattamente due divisori; 1 ne ha uno.', 'Un primo tiene exactamente dos divisores; 1 tiene uno.'), B: no('Un composto ha più di due divisori; 1 ne ha uno.', 'Un compuesto tiene más de dos divisores; 1 tiene uno.'), more: list };
      },
      why: ['Hanno torto entrambe: 1 non è né l\'uno né l\'altro. Un primo ha esattamente due divisori, un composto più di due, e 1 ne ha uno. Perché definirlo così? Se 1 fosse primo, la fattorizzazione non sarebbe mai unica: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Lasciare fuori l\'1 mantiene vero il Teorema 5.5. Questa disputa si risolve con una definizione, scelta per un motivo.',
            'Ambos se equivocan: 1 no es ninguno. Un primo tiene exactamente dos divisores, un compuesto más de dos, y 1 tiene uno. ¿Por qué definirlo así? Si 1 fuera primo, la factorización nunca sería única: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Dejar fuera al 1 mantiene cierto el teorema 5.5. Este debate lo resuelve una definición, elegida por una razón.'],
      treaty: [
        { t: ['1 è primo, ma lo lasciamo fuori dalle fattorizzazioni.', '1 es primo, pero lo dejamos fuera de las factorizaciones.'], fb: ['Un primo deve avere esattamente due divisori.', 'Un primo necesita exactamente dos divisores.'] },
        { ok: true, t: ['1 non è né primo né composto; lasciarlo fuori rende unica la fattorizzazione in primi.', '1 no es primo ni compuesto; dejarlo fuera mantiene única la factorización en primos.'] },
        { t: ['1 è composto perché 1 = 1 · 1.', '1 es compuesto porque 1 = 1 · 1.'], fb: ['Allora anche 7 = 7 · 1 sarebbe composto.', 'Entonces 7 = 7 · 1 también sería compuesto.'] }
      ], proof: { href: 'ch5.html#fta', en: 'Capitolo 5', es: 'Capítulo 5' } },

    { id: 'euclidplus', ch: 5, topic: ['Moltiplica i primi, aggiungi 1', 'Multiplica los primos, suma 1'],
      A: { who: C.roca, say: ['Moltiplica i primi numeri primi e aggiungi 1: il risultato è sempre primo.', 'Multiplica los primeros primos y suma 1: el resultado siempre es primo.'], because: ['3, 7, 31, 211, 2311. Tutti primi! È la dimostrazione di Euclide.', '3, 7, 31, 211, 2311. ¡Todos primos! Es la prueba de Euclides.'] },
      B: { who: C.guijarro, say: ['2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. La dimostrazione di Euclide è rotta, quindi i primi finiscono.', '2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. La prueba de Euclides falla, así que los primos se acaban.'], because: ['Un controesempio affonda un\'affermazione. L\'hai detto tu!', 'Un contraejemplo hunde una afirmación. ¡Tú lo dijiste!'] },
      verdict: 'neither',
      vars: [['k', 6]], gen: () => ({ k: rnd(1, 10) }),
      test: ({ k }) => {
        if (k < 1 || k > 10) return { A: na('Scegli k da 1 a 10.', 'Elige k de 1 a 10.'), B: na('Scegli k da 1 a 10.', 'Elige k de 1 a 10.') };
        const ps = PRIMES.slice(0, k), Q = ps.reduce((x, y) => x * y, 1) + 1, f = factor(Q);
        const A = f.length === 1 ? ok(`${dot(ps)} + 1 = ${Q} è primo.`, `${dot(ps)} + 1 = ${Q} es primo.`) : no(`${dot(ps)} + 1 = ${Q} = ${dot(f)}.`, `${dot(ps)} + 1 = ${Q} = ${dot(f)}.`);
        const B = no(`Fattori primi di ${Q}: ${[...new Set(f)].join(', ')}. Nessuno è nella lista ${ps.join(', ')}: primi nuovi.`, `Factores primos de ${Q}: ${[...new Set(f)].join(', ')}. Ninguno está en la lista ${ps.join(', ')}: primos nuevos.`);
        return { A, B };
      },
      why: ['Hanno torto entrambe. Euclide non ha mai detto che p₁ ⋯ pₖ + 1 è primo. Ha mostrato che dà resto 1 nella divisione per ogni pᵢ, quindi i suoi fattori primi sono primi nuovi, che mancano dalla lista (Teorema 5.2). 30031 = 59 · 509 mostra proprio questo: 59 e 509 sono nuovi. Guijarro ha affondato un\'affermazione che Euclide non ha mai fatto.',
            'Ambos se equivocan. Euclides nunca dijo que p₁ ⋯ pₖ + 1 sea primo. Mostró que deja residuo 1 al dividir entre cada pᵢ, así que sus factores primos son primos nuevos, que faltan en la lista (teorema 5.2). 30031 = 59 · 509 muestra justo eso: 59 y 509 son nuevos. Guijarro hundió una afirmación que Euclides nunca hizo.'],
      treaty: [
        { t: ['p₁ ⋯ pₖ + 1 è primo per liste piccole, quindi la dimostrazione di Euclide funziona solo fino a 2311.', 'p₁ ⋯ pₖ + 1 es primo para listas pequeñas, así que la prueba de Euclides solo sirve hasta 2311.'], fb: ['La dimostrazione non ha mai bisogno che il numero sia primo.', 'La prueba nunca necesita que el número sea primo.'] },
        { ok: true, t: ['p₁ ⋯ pₖ + 1 non deve per forza essere primo, ma ognuno dei suoi fattori primi è un primo nuovo, quindi nessuna lista finita contiene tutti i primi.', 'p₁ ⋯ pₖ + 1 no tiene que ser primo, pero cada uno de sus factores primos es nuevo, así que ninguna lista finita contiene todos los primos.'] },
        { t: ['I primi finiscono da qualche parte dopo 30031.', 'Los primos se acaban en algún punto después de 30031.'], fb: ['59 e 509 sono già primi nuovi oltre la lista.', '59 y 509 ya son primos nuevos fuera de la lista.'] }
      ], proof: lab(5) },

    { id: 'patterns', ch: 5, topic: ['Schemi che si rompono', 'Patrones que se rompen'],
      A: { who: C.guijarro, say: ['n² + n + 41 è primo per ogni n.', 'n² + n + 41 es primo para todo n.'], because: ['Ho controllato n = 0, 1, 2, …, 30. Trentuno primi di fila!', 'Revisé n = 0, 1, 2, …, 30. ¡Treinta y un primos seguidos!'] },
      B: { who: C.roca, say: ['2ᵖ − 1 è primo per ogni primo p.', '2ᵖ − 1 es primo para todo primo p.'], because: ['3, 7, 31, 127. Capre prime fanno massi primi.', '3, 7, 31, 127. Cabras primas hacen rocas primas.'] },
      verdict: 'neither',
      vars: [['n', 10], ['p', 7]], gen: () => ({ n: rnd(0, 45), p: pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]) }),
      test: ({ n, p }) => {
        const q = n * n + n + 41;
        const A = n < 0 ? na('Scegli n ≥ 0.', 'Elige n ≥ 0.') : isPrime(q) ? ok(`${q} è primo.`, `${q} es primo.`) : no(`${q} = ${dot(factor(q))}.`, `${q} = ${dot(factor(q))}.`);
        let B;
        if (!isPrime(p)) B = na(`${p} non è primo.`, `${p} no es primo.`);
        else if (p > 31) B = na('Qui scegli p ≤ 31.', 'Elige p ≤ 31 aquí.');
        else { const m = 2 ** p - 1; B = isPrime(m) ? ok(`2^${p} − 1 = ${m} è primo.`, `2^${p} − 1 = ${m} es primo.`) : no(`2^${p} − 1 = ${m} = ${dot(factor(m))}.`, `2^${p} − 1 = ${m} = ${dot(factor(m))}.`); }
        return { A, B };
      },
      why: ['Hanno torto entrambe. n² + n + 41 è primo per n da 0 a 39 e poi n = 40 dà 40 · 41 + 41 = 41². E 2¹¹ − 1 = 2047 = 23 · 89. Quello che è vero va nell\'altro verso: se 2ⁿ − 1 è primo, allora n è primo. Quaranta esempi sono indizi; un controesempio è una sentenza.',
            'Ambos se equivocan. n² + n + 41 es primo para n = 0 a 39, y luego n = 40 da 40 · 41 + 41 = 41². Y 2¹¹ − 1 = 2047 = 23 · 89. Lo cierto va al revés: si 2ⁿ − 1 es primo, entonces n es primo. Cuarenta ejemplos son evidencia; un contraejemplo es un veredicto.'],
      treaty: [
        { t: ['Entrambi gli schemi valgono per input dispari.', 'Ambos patrones valen para entradas impares.'], fb: ['11 è dispari, e 2047 = 23 · 89.', '11 es impar, y 2047 = 23 · 89.'] },
        { t: ['n² + n + 41 è primo per ogni n sotto 41.', 'n² + n + 41 es primo para todo n menor que 41.'], fb: ['n = 40 dà 1681 = 41².', 'n = 40 da 1681 = 41².'] },
        { ok: true, t: ['Anche tanti esempi possono fallire: n = 40 e p = 11 rompono gli schemi. Quello che è vero: se 2ⁿ − 1 è primo, allora n è primo.', 'Muchos ejemplos aún pueden fallar: n = 40 y p = 11 rompen los patrones. Lo cierto: si 2ⁿ − 1 es primo, entonces n es primo.'] }
      ], proof: lab(5) },

    /* ---------------- Chapter 6 ---------------- */
    { id: 'cancel', ch: 6, topic: ['Semplificare su un orologio', 'Cancelar en un reloj'],
      A: { who: C.tic, say: ['4 · 3 ≡ 4 · 0 (mod 12), quindi 3 ≡ 0. Basta semplificare il 4.', '4 · 3 ≡ 4 · 0 (mód 12), así que 3 ≡ 0. Solo cancela el 4.'], because: ['Nelle equazioni normali semplifichiamo sempre.', 'Cancelamos en ecuaciones normales todo el tiempo.'] },
      B: { who: C.tac, say: ['Su un orologio non si può mai semplificare.', 'En un reloj nunca se puede cancelar.'], because: ['Tic ha appena dimostrato che 3 = 0. Semplificare è vietato.', 'Tic acaba de probar que 3 = 0. Cancelar está prohibido.'] },
      verdict: 'neither',
      vars: [['m', 12], ['c', 4]], gen: () => ({ m: rnd(5, 16), c: rnd(2, 10) }),
      test: ({ m, c }) => {
        if (m < 2 || mod(c, m) === 0) { const x = na('Scegli m ≥ 2 e c non ≡ 0.', 'Elige m ≥ 2 y c no ≡ 0.'); return { A: x, B: x }; }
        const g = gcd(c, m);
        if (g > 1) { const a = m / g; return { A: no(`${c} · ${a} ≡ ${c} · 0 (mod ${m}), ma ${a} ≢ 0.`, `${c} · ${a} ≡ ${c} · 0 (mód ${m}), pero ${a} ≢ 0.`), B: ok(`Semplificare ${c} non funziona sull'orologio da ${m} (MCD = ${g}).`, `Cancelar ${c} falla en el reloj de ${m} (mcd = ${g}).`) }; }
        let inv = 1; while (mod(c * inv, m) !== 1) inv++;
        return { A: ok(`Sicuro: ${c} · ${inv} ≡ 1, quindi moltiplica entrambi i lati per ${inv}.`, `Seguro: ${c} · ${inv} ≡ 1, así que multiplica ambos lados por ${inv}.`), B: no(`Semplificare ${c} funziona sempre sull'orologio da ${m}-clock: ${c} ha inverso ${inv}.`, `Cancelar ${c} siempre funciona en el reloj de ${m}: ${c} tiene inverso ${inv}.`) };
      },
      why: ['Hanno torto entrambi. Semplificare c sull\'orologio da m è sicuro esattamente quando MCD(c, m) = 1: allora c ha un inverso (Teorema 6.5), e moltiplicare per l\'inverso annulla c. Quando c ha un fattore in comune con m, c · (m/g) ≡ 0 e semplificare non funziona, come con 4 sull\'orologio da 12. L\'habitat di Tic sono i numeri normali; Tac ha esagerato per un solo caso sbagliato.',
            'Ambos se equivocan. Cancelar c en el reloj de m es seguro exactamente cuando mcd(c, m) = 1: entonces c tiene inverso (teorema 6.5), y multiplicar por él deshace c. Cuando c comparte un factor con m, c · (m/g) ≡ 0 y cancelar falla, como con 4 en el reloj de 12. El hábitat de Tic son los números normales; Tac exageró por un mal caso.'],
      treaty: [
        { t: ['Puoi semplificare c quando c è dispari.', 'Puedes cancelar c cuando c es impar.'], fb: ['m = 9, c = 3: 3 · 3 ≡ 3 · 0.', 'm = 9, c = 3: 3 · 3 ≡ 3 · 0.'] },
        { ok: true, t: ['Sull\'orologio da m puoi semplificare c esattamente quando MCD(c, m) = 1.', 'En el reloj de m puedes cancelar c exactamente cuando mcd(c, m) = 1.'] },
        { t: ['Puoi semplificare solo sugli orologi primi.', 'Solo puedes cancelar en relojes primos.'], fb: ['Sull\'orologio da 12, semplificare 5 è sicuro.', 'En el reloj de 12, cancelar 5 es seguro.'] }
      ], proof: lab(6) },

    { id: 'half', ch: 6, topic: ['Mezz\'ora su un orologio', 'Media hora en un reloj'],
      A: { who: C.tac, say: ['½ sull\'orologio da 7 è 4.', '½ en el reloj de 7 es 4.'], because: ['2 · 4 = 8 ≡ 1. La metà è ciò che annulla il raddoppio.', '2 · 4 = 8 ≡ 1. La mitad es lo que deshace el doble.'] },
      B: { who: C.tic, say: ['E ½ sull\'orologio da 12 è 6.', 'Y ½ en el reloj de 12 es 6.'], because: ['6 è la metà di 12. Facile.', '6 es la mitad de 12. Fácil.'] },
      verdict: 'A',
      vars: [['m', 12], ['a', 2]], gen: () => ({ m: rnd(5, 15), a: rnd(2, 9) }),
      test: ({ m, a }) => {
        if (m < 2) return { A: na('Scegli m ≥ 2.', 'Elige m ≥ 2.'), B: na('Scegli m ≥ 2.', 'Elige m ≥ 2.') };
        const row = []; let inv = 0; for (let x = 0; x < m; x++) { const v = mod(a * x, m); row.push(v); if (v === 1 && !inv) inv = x; }
        return { A: ok('2 · 4 = 8 ≡ 1 (mod 7).', '2 · 4 = 8 ≡ 1 (mód 7).'), B: no('2 · 6 = 12 ≡ 0 (mod 12), non 1.', '2 · 6 = 12 ≡ 0 (mód 12), no 1.'),
                 more: [`Riga di ${a} sull'orologio da ${m}-clock: ${row.join(', ')}. ${inv ? `1/${a} = ${inv}.` : `1 non compare mai: 1/${a} non esiste (MCD = ${gcd(a, m)}).`}`, `Fila de ${a} en el reloj de ${m}: ${row.join(', ')}. ${inv ? `1/${a} = ${inv}.` : `El 1 nunca aparece: 1/${a} no existe (mcd = ${gcd(a, m)}).`}`] };
      },
      why: ['"½" su un orologio vuol dire il numero che raddoppiato dà 1. Sull\'orologio da 7 è 4. Sull\'orologio da 12, 2x è sempre pari, quindi non cade mai su 1: lì ½ non esiste (Teorema 6.5, gli inversi esistono se e solo se MCD = 1). Tic pensava a 12 ÷ 2, che è un\'altra domanda.',
            '"½" en un reloj es el número que da 1 al doblarlo. En el reloj de 7 es 4. En el reloj de 12, 2x siempre es par, así que nunca cae en 1: ½ no existe allí (teorema 6.5, hay inverso si y solo si mcd = 1). Tic pensaba en 12 ÷ 2, que es otra pregunta.'],
      treaty: [
        { ok: true, t: ['a ha un inverso sull\'orologio da m esattamente quando MCD(a, m) = 1: ½ è 4 sull\'orologio da 7 e non esiste sull\'orologio da 12.', 'a tiene inverso en el reloj de m exactamente cuando mcd(a, m) = 1: ½ es 4 en el reloj de 7 y no existe en el reloj de 12.'] },
        { t: ['½ è m/2 su ogni orologio pari.', '½ es m/2 en todo reloj par.'], fb: ['2 · 6 ≡ 0 sull\'orologio da 12, non 1.', '2 · 6 ≡ 0 en el reloj de 12, no 1.'] },
        { t: ['½ non esiste mai su un orologio: gli orologi non hanno frazioni.', '½ nunca existe en un reloj: los relojes no tienen fracciones.'], fb: ['2 · 4 ≡ 1 sull\'orologio da 7.', '2 · 4 ≡ 1 en el reloj de 7.'] }
      ], proof: lab(6) },

    { id: 'zero', ch: 6, topic: ['Prodotti nulli', 'Productos cero'],
      A: { who: C.tic, say: ['Se a · b ≡ 0, allora a ≡ 0 o b ≡ 0.', 'Si a · b ≡ 0, entonces a ≡ 0 o b ≡ 0.'], because: ['Lo impariamo tutti a scuola.', 'Todo el mundo lo aprende en la escuela.'] },
      B: { who: C.tac, say: ['Vale solo sugli orologi primi.', 'Eso solo vale en relojes primos.'], because: ['Sul mio orologio da 12, 3 · 4 cade su 0.', 'En mi reloj de 12, 3 · 4 cae en 0.'] },
      verdict: 'B',
      vars: [['m', 12], ['a', 3], ['b', 4]], gen: () => { const m = rnd(5, 16); return { m, a: rnd(1, m - 1), b: rnd(1, m - 1) }; },
      test: ({ m, a, b }) => {
        if (m < 2) return { A: na('Scegli m ≥ 2.', 'Elige m ≥ 2.'), B: na('Scegli m ≥ 2.', 'Elige m ≥ 2.') };
        const p = mod(a * b, m);
        if (p) { const x = na(`${a} · ${b} ≡ ${p}, non 0.`, `${a} · ${b} ≡ ${p}, no 0.`); return { A: x, B: x }; }
        const z = mod(a, m) === 0 || mod(b, m) === 0;
        const r = z ? ok('Un fattore è ≡ 0.', 'Un factor es ≡ 0.') : no(`${a} · ${b} ≡ 0 (mod ${m}) senza che nessuno dei due sia ≡ 0.`, `${a} · ${b} ≡ 0 (mód ${m}) sin que ninguno sea ≡ 0.`);
        return { A: r, B: isPrime(m) ? r : na(`${m} non è primo.`, `${m} no es primo.`) };
      },
      why: ['Se m è primo e m | ab, il lemma di Euclide dice m | a o m | b: la regola della scuola vale. Se m = rs è composto, r · s ≡ 0 senza che nessuno dei due fattori sia 0. La regola della scuola è in realtà un fatto sugli orologi primi (e sui numeri normali).',
            'Si m es primo y m | ab, el lema de Euclides dice m | a o m | b: la regla escolar vale. Si m = rs es compuesto, r · s ≡ 0 sin que ningún factor sea 0. La regla escolar es en realidad un hecho de los relojes primos (y de los números normales).'],
      treaty: [
        { t: ['I prodotti nulli capitano solo sugli orologi pari.', 'Los productos cero solo pasan en relojes pares.'], fb: ['3 · 3 ≡ 0 sull\'orologio da 9.', '3 · 3 ≡ 0 en el reloj de 9.'] },
        { t: ['Se a · b ≡ 0, allora a ≡ b.', 'Si a · b ≡ 0, entonces a ≡ b.'], fb: ['3 · 4 ≡ 0 (mod 12) e 3 ≢ 4.', '3 · 4 ≡ 0 (mód 12) y 3 ≢ 4.'] },
        { ok: true, t: ['Su un orologio primo, a · b ≡ 0 obbliga a ≡ 0 o b ≡ 0; su un orologio composto m = rs, r · s ≡ 0.', 'En un reloj primo, a · b ≡ 0 obliga a ≡ 0 o b ≡ 0; en un reloj compuesto m = rs, r · s ≡ 0.'] }
      ], proof: lab(6) },

    /* ---------------- Chapter 7 ---------------- */
    { id: 'sync', ch: 7, topic: ['Due quadranti si incontrano sempre?', '¿Dos diales siempre coinciden?'],
      A: { who: C.trece, say: ['Aspetta abbastanza e compare qualsiasi coppia di letture: r su un quadrante, s sull\'altro.', 'Espera lo suficiente y aparece cualquier par de lecturas: r en un dial, s en el otro.'], because: ['13 e 17 fanno uscire ogni coppia. Pazienza!', '13 y 17 dan todos los pares. ¡Paciencia!'] },
      B: { who: C.dieci, say: ['Sui quadranti m e n, (r, s) compare solo quando r ≡ s (mod MCD(m, n)).', 'En diales m y n, (r, s) aparece solo cuando r ≡ s (mód mcd(m, n)).'], because: ['Entrambi i quadranti avanzano di un passo al giorno, quindi la loro differenza resta bloccata.', 'Ambos diales avanzan un paso al día, así que su diferencia queda fija.'] },
      verdict: 'B',
      vars: [['m', 12], ['n', 18], ['r', 1], ['s', 2]], gen: () => { const m = rnd(4, 20), n = rnd(4, 20); return { m, n, r: rnd(0, m - 1), s: rnd(0, n - 1) }; },
      test: ({ m, n, r, s }) => {
        if (m < 2 || n < 2) return { A: na('Scegli quadranti ≥ 2.', 'Elige diales ≥ 2.'), B: na('Scegli quadranti ≥ 2.', 'Elige diales ≥ 2.') };
        const L = lcm(m, n), g = gcd(m, n); let day = -1; for (let d = 0; d < L; d++) if (mod(d, m) === mod(r, m) && mod(d, n) === mod(s, n)) { day = d; break; }
        const A = day >= 0 ? ok(`Il giorno ${day} mostra (${mod(r, m)}, ${mod(s, n)}).`, `El día ${day} muestra (${mod(r, m)}, ${mod(s, n)}).`) : no(`In un ciclo completo di ${L} giorni, (${mod(r, m)}, ${mod(s, n)}) non compare mai.`, `En un ciclo completo de ${L} días, (${mod(r, m)}, ${mod(s, n)}) nunca aparece.`);
        const pred = mod(r - s, g) === 0;
        const B = pred === (day >= 0) ? ok(`MCD = ${g}; r − s = ${r - s} ${pred ? 'è' : 'non è'} un multiplo di ${g}, e la coppia ${day >= 0 ? 'compare' : 'non compare mai'}.`, `mcd = ${g}; r − s = ${r - s} ${pred ? 'es' : 'no es'} múltiplo de ${g}, y el par ${day >= 0 ? 'aparece' : 'nunca aparece'}.`) : no('Non torna!', '¡No coincide!');
        return { A, B };
      },
      why: ['Ogni giorno entrambi i quadranti avanzano di un passo, quindi la differenza delle letture r − s non cambia mai mod MCD(m, n). Sui quadranti 12 e 18 (MCD 6), la coppia (1, 2) non compare mai. L\'habitat di Trece sono i quadranti coprimi come 13 e 17, dove MCD = 1 e ogni coppia compare davvero, una volta ogni mcm giorni: è il Teorema cinese del resto (Capitolo 7).',
            'Cada día ambos diales avanzan un paso, así que la diferencia r − s nunca cambia módulo mcd(m, n). En diales de 12 y 18 (mcd 6), el par (1, 2) nunca aparece. El hábitat de Trece son diales coprimos como 13 y 17, donde mcd = 1 y todo par aparece, una vez cada mcm días: es el teorema chino del residuo (capítulo 7).'],
      treaty: [
        { t: ['Ogni coppia compare se aspetti 2 · mcm(m, n) giorni.', 'Todo par aparece si esperas 2 · mcm(m, n) días.'], fb: ['Dopo mcm giorni i quadranti si ripetono, quindi aspettare di più non aggiunge niente.', 'Tras mcm días los diales se repiten, así que esperar más no agrega nada.'] },
        { ok: true, t: ['(r, s) compare esattamente quando r ≡ s (mod MCD(m, n)), una volta ogni mcm(m, n) giorni; se MCD(m, n) = 1, compare ogni coppia.', '(r, s) aparece exactamente cuando r ≡ s (mód mcd(m, n)), una vez cada mcm(m, n) días; si mcd(m, n) = 1, todo par aparece.'] },
        { t: ['Compaiono solo le coppie con r = s.', 'Solo aparecen pares con r = s.'], fb: ['Sui quadranti 12 e 18, (7, 13) compare il giorno 31.', 'En diales de 12 y 18, (7, 13) aparece el día 31.'] }
      ], proof: lab(7) },

    { id: 'broods', ch: 7, topic: ['Quando si incontrano le covate', 'Cuándo coinciden las crías'],
      A: { who: C.trece, say: ['Covate di 12 e 18 anni si incontrano ogni 12 · 18 = 216 anni.', 'Crías de 12 y 18 años coinciden cada 12 · 18 = 216 años.'], because: ['13 e 17 si incontrano ogni 221 = 13 · 17. Moltiplica!', '13 y 17 coinciden cada 221 = 13 · 17. ¡Multiplica!'] },
      B: { who: C.dieci, say: ['Si incontrano ogni 36 anni.', 'Coinciden cada 36 años.'], because: ['36 è il primo anno in cui finiscono entrambi i cicli.', '36 es el primer año en que ambos ciclos terminan.'] },
      verdict: 'B',
      vars: [['a', 12], ['b', 18]], gen: () => ({ a: rnd(2, 20), b: rnd(2, 20) }),
      test: ({ a, b }) => {
        if (a < 1 || b < 1) return { A: na('Scegli cicli ≥ 1.', 'Elige ciclos ≥ 1.'), B: na('Scegli cicli ≥ 1.', 'Elige ciclos ≥ 1.') };
        const L = lcm(a, b), meets = [L, 2 * L, 3 * L];
        return { A: L === a * b ? ok(`Primo incontro: anno ${L} = ${a} · ${b}.`, `Primera coincidencia: año ${L} = ${a} · ${b}.`) : no(`Si incontrano già nell'anno ${L}, prima di ${a * b}.`, `Ya coinciden el año ${L}, antes de ${a * b}.`),
                 B: ok(`Incontri: anni ${meets.join(', ')}, … ogni mcm(${a}, ${b}) = ${L}.`, `Coincidencias: años ${meets.join(', ')}, … cada mcm(${a}, ${b}) = ${L}.`) };
      },
      why: ['Si incontrano negli anni che sono multipli sia di 12 sia di 18, i multipli comuni, e il più piccolo è mcm(12, 18) = 36. L\'esempio di Trece 13 · 17 = 221 è giusto perché MCD(13, 17) = 1, quindi il mcm è il prodotto. Ecco perché le cicale vere con cicli primi si incontrano di rado.',
            'Coinciden en los años que son múltiplos de 12 y de 18, los múltiplos comunes, y el menor es mcm(12, 18) = 36. El ejemplo de Trece, 13 · 17 = 221, es correcto porque mcd(13, 17) = 1, así que el mcm es el producto. Por eso las cigarras reales con ciclos primos casi nunca coinciden.'],
      treaty: [
        { t: ['Si incontrano ogni MCD(12, 18) = 6 anni.', 'Coinciden cada mcd(12, 18) = 6 años.'], fb: ['Nell\'anno 6 la covata da 12 anni è ancora sottoterra.', 'El año 6 la cría de 12 años sigue bajo tierra.'] },
        { t: ['Si incontrano ogni 12 + 18 = 30 anni.', 'Coinciden cada 12 + 18 = 30 años.'], fb: ['30 non è un multiplo di 12.', '30 no es múltiplo de 12.'] },
        { ok: true, t: ['Covate di a e b anni si incontrano ogni mcm(a, b) anni, che fa ab solo quando MCD(a, b) = 1.', 'Crías de a y b años coinciden cada mcm(a, b) años, que es ab solo cuando mcd(a, b) = 1.'] }
      ], proof: lab(7) },

    /* ---------------- Chapter 8 ---------------- */
    { id: 'fermat', ch: 8, topic: ['Superare il test del faro', 'Pasar la prueba del faro'],
      A: { who: C.mecha, say: ['2³⁴⁰ ≡ 1 (mod 341), quindi 341 è primo.', '2³⁴⁰ ≡ 1 (mód 341), así que 341 es primo.'], because: ['Fermat dice che i primi superano il test. 341 l\'ha superato!', 'Fermat dice que los primos pasan la prueba. ¡341 pasó!'] },
      B: { who: C.pavesa, say: ['Se p è primo e p ∤ a, allora aᵖ⁻¹ ≡ 1 (mod p).', 'Si p es primo y p ∤ a, entonces aᵖ⁻¹ ≡ 1 (mód p).'], because: ['È quello che ha detto davvero Fermat.', 'Eso es lo que Fermat dijo de verdad.'] },
      verdict: 'B',
      vars: [['n', 341], ['a', 2]], gen: () => ({ n: pick([341, 561, 645, 1105, 91, 97, 101, 221, rnd(10, 400)]), a: pick([2, 3, 5]) }),
      test: ({ n, a }) => {
        if (n < 3) return { A: na('Scegli n ≥ 3.', 'Elige n ≥ 3.'), B: na('Scegli n ≥ 3.', 'Elige n ≥ 3.') };
        const r = powmod(a, n - 1, n), pr = isPrime(n);
        const line = `${a}^${n - 1} ≡ ${r} (mod ${n})`, lineEs = `${a}^${n - 1} ≡ ${r} (mód ${n})`;
        const A = r !== 1 ? na(`${line}: n non supera il test, quindi la regola di Mecha non dice niente.`, `${lineEs}: n no pasa la prueba, así que la regla de Mecha no dice nada.`) : pr ? ok(`${line}, e ${n} è primo.`, `${lineEs}, y ${n} es primo.`) : no(`${line}, ma ${n} = ${dot(factor(n))}.`, `${lineEs}, pero ${n} = ${dot(factor(n))}.`);
        const B = !pr || n % a === 0 ? na(`${n} non è primo o divide ${a}.`, `${n} no es primo o divide a ${a}.`) : r === 1 ? ok(`${line}.`, `${lineEs}.`) : no(line, lineEs);
        return { A, B };
      },
      why: ['Il piccolo teorema di Fermat va in un solo verso: primo ⇒ supera il test. 341 = 11 · 31 lo supera comunque per a = 2 (una base "bugiarda"), e fallisce per a = 3. Peggio ancora, 561 = 3 · 11 · 17 lo supera per ogni base coprima con lui (un numero di Carmichael). Superare il test è un indizio, fallirlo è una dimostrazione che il numero è composto (Capitolo 8).',
            'El pequeño teorema de Fermat va en un sentido: primo ⇒ pasa. 341 = 11 · 31 pasa con a = 2 de todos modos (una base "mentirosa"), y falla con a = 3. Peor aún, 561 = 3 · 11 · 17 pasa con toda base coprima con él (un número de Carmichael). Pasar es evidencia; fallar es una demostración de que es compuesto (capítulo 8).'],
      treaty: [
        { t: ['Un numero che supera il test per ogni base coprima con lui deve essere primo.', 'Un número que pasa con toda base coprima con él debe ser primo.'], fb: ['561 = 3 · 11 · 17 li supera tutti.', '561 = 3 · 11 · 17 las pasa todas.'] },
        { ok: true, t: ['Se p è primo e p ∤ a, allora aᵖ⁻¹ ≡ 1 (mod p); il viceversa non vale: 341 = 11 · 31 supera il test per a = 2.', 'Si p es primo y p ∤ a, entonces aᵖ⁻¹ ≡ 1 (mód p); el recíproco falla: 341 = 11 · 31 pasa con a = 2.'] },
        { t: ['Il teorema di Fermat funziona per ogni n, primo o no.', 'El teorema de Fermat vale para todo n, primo o no.'], fb: ['3³⁴⁰ non è ≡ 1 (mod 341).', '3³⁴⁰ no es ≡ 1 (mód 341).'] }
      ], proof: lab(8) },

    { id: 'sqrt1', ch: 8, topic: ['Radici quadrate di 1', 'Raíces cuadradas de 1'],
      A: { who: C.pavesa, say: ['Se x² ≡ 1 (mod n), allora x ≡ 1 o x ≡ −1.', 'Si x² ≡ 1 (mód n), entonces x ≡ 1 o x ≡ −1.'], because: ['x² = 1 ha due radici. Algebra!', 'x² = 1 tiene dos raíces. ¡Álgebra!'] },
      B: { who: C.mecha, say: ['È garantito solo quando n è primo.', 'Eso solo está garantizado cuando n es primo.'], because: ['Sull\'anello da 8 le mie lanterne 3, 5 e 7 al quadrato fanno tutte 1.', 'En el anillo de 8 mis faroles 3, 5 y 7 elevados al cuadrado dan 1.'] },
      verdict: 'B',
      vars: [['n', 8]], gen: () => ({ n: rnd(3, 40) }),
      test: ({ n }) => {
        if (n < 3) return { A: na('Scegli n ≥ 3.', 'Elige n ≥ 3.'), B: na('Scegli n ≥ 3.', 'Elige n ≥ 3.') };
        const roots = []; for (let x = 0; x < n; x++) if (mod(x * x, n) === 1) roots.push(x);
        const extra = roots.filter(x => x !== 1 && x !== n - 1);
        const r = extra.length ? no(`Radici quadrate di 1 mod ${n}: ${roots.join(', ')}. In più: ${extra.join(', ')}.`, `Raíces cuadradas de 1 módulo ${n}: ${roots.join(', ')}. De más: ${extra.join(', ')}.`) : ok(`Radici quadrate di 1 mod ${n}: ${roots.join(', ')} e basta.`, `Raíces cuadradas de 1 módulo ${n}: solo ${roots.join(', ')}.`);
        return { A: r, B: isPrime(n) ? r : na(`${n} non è primo.`, `${n} no es primo.`) };
      },
      why: ['x² ≡ 1 vuol dire n | (x − 1)(x + 1). Se n è primo, il lemma di Euclide dà n | x − 1 o n | x + 1, quindi solo ±1. Se n è composto, i suoi fattori possono dividersi tra x − 1 e x + 1: mod 8, 3² = 9 ≡ 1; mod 15, 4² = 16 ≡ 1. È proprio il controllo della "radice quadrata di 1" che smaschera i numeri di Carmichael nel Capitolo 8.',
            'x² ≡ 1 significa n | (x − 1)(x + 1). Si n es primo, el lema de Euclides da n | x − 1 o n | x + 1, así que solo ±1. Si n es compuesto, sus factores pueden repartirse entre x − 1 y x + 1: módulo 8, 3² = 9 ≡ 1; módulo 15, 4² = 16 ≡ 1. Es justo la prueba de la "raíz cuadrada de 1" que atrapa a los números de Carmichael en el capítulo 8.'],
      treaty: [
        { t: ['Solo gli anelli pari hanno radici quadrate di 1 in più.', 'Solo los anillos pares tienen raíces cuadradas de 1 de más.'], fb: ['4² = 16 ≡ 1 (mod 15).', '4² = 16 ≡ 1 (mód 15).'] },
        { ok: true, t: ['Su un anello primo, x² ≡ 1 obbliga x ≡ ±1; sugli anelli composti ce ne possono essere di più, come 3, 5, 7 mod 8.', 'En un anillo primo, x² ≡ 1 obliga x ≡ ±1; en anillos compuestos puede haber más, como 3, 5, 7 módulo 8.'] },
        { t: ['Ogni anello ha esattamente due radici quadrate di 1.', 'Todo anillo tiene exactamente dos raíces cuadradas de 1.'], fb: ['Mod 8 ce ne sono quattro.', 'Módulo 8 hay cuatro.'] }
      ], proof: lab(8) },

    { id: 'exponent', ch: 8, topic: ['Esponenti che si accorciano', 'Encoger exponentes'],
      A: { who: C.mecha, say: ['Per trovare 2⁵ mod 3, riduci anche l\'esponente mod 3: 2⁵ ≡ 2².', 'Para hallar 2⁵ módulo 3, reduce también el exponente módulo 3: 2⁵ ≡ 2².'], because: ['Tutto il resto si riduce mod 3, perché non l\'esponente?', 'Todo lo demás se reduce módulo 3, ¿por qué no el exponente?'] },
      B: { who: C.pavesa, say: ['Riduci invece l\'esponente mod φ(3) = 2: 2⁵ ≡ 2¹.', 'Reduce el exponente módulo φ(3) = 2: 2⁵ ≡ 2¹.'], because: ['Le mie lanterne fanno il giro con lunghezza φ(m), non m.', 'Mis faroles dan la vuelta con longitud φ(m), no m.'] },
      verdict: 'B',
      vars: [['a', 2], ['e', 5], ['m', 3]], gen: () => { const m = pick([5, 7, 9, 10, 11, 13]); let a; do { a = rnd(2, 12); } while (gcd(a, m) !== 1); return { a, e: rnd(5, 40), m }; },
      test: ({ a, e, m }) => {
        if (m < 2 || e < 0) return { A: na('Scegli m ≥ 2 ed e ≥ 0.', 'Elige m ≥ 2 y e ≥ 0.'), B: na('Scegli m ≥ 2 ed e ≥ 0.', 'Elige m ≥ 2 y e ≥ 0.') };
        const t = powmod(a, e, m), ea = e % m, ra = powmod(a, ea, m), f = phi(m), eb = e % f, rb = powmod(a, eb, m);
        const head = [`Verità: ${a}^${e} ≡ ${t} (mod ${m}).`, `Verdad: ${a}^${e} ≡ ${t} (mód ${m}).`];
        const A = ra === t ? ok(`${a}^${ea} ≡ ${ra}: qui torna.`, `${a}^${ea} ≡ ${ra}: coincide aquí.`) : no(`${a}^${ea} ≡ ${ra}, non ${t}.`, `${a}^${ea} ≡ ${ra}, no ${t}.`);
        const B = gcd(a, m) !== 1 ? na(`gcd(${a}, ${m}) ≠ 1, quindi la regola di Pavesa non dice niente.`, `mcd(${a}, ${m}) ≠ 1, así que la regla de Pavesa no dice nada.`) : rb === t ? ok(`φ(${m}) = ${f}; ${a}^${eb} ≡ ${rb}.`, `φ(${m}) = ${f}; ${a}^${eb} ≡ ${rb}.`) : no(`${a}^${eb} ≡ ${rb}.`, `${a}^${eb} ≡ ${rb}.`);
        return { A, B, more: head };
      },
      why: ['Le potenze di a fanno il giro con una lunghezza che divide φ(m) quando MCD(a, m) = 1 (teorema di Euler, Capitolo 8): a^φ(m) ≡ 1, quindi gli esponenti si possono ridurre mod φ(m). Non fanno il giro con lunghezza m: 2⁵ = 32 ≡ 2 (mod 3), ma 2² = 4 ≡ 1. Le basi vivono sull\'orologio da m; gli esponenti vivono sull\'orologio da φ(m).',
            'Las potencias de a dan la vuelta con una longitud que divide a φ(m) cuando mcd(a, m) = 1 (teorema de Euler, capítulo 8): a^φ(m) ≡ 1, así que los exponentes se reducen módulo φ(m). No dan la vuelta con longitud m: 2⁵ = 32 ≡ 2 (mód 3), pero 2² = 4 ≡ 1. Las bases viven en el reloj de m; los exponentes, en el reloj de φ(m).'],
      treaty: [
        { t: ['Gli esponenti si possono ridurre mod m quando m è primo.', 'Los exponentes se reducen módulo m cuando m es primo.'], fb: ['3 è primo e 2⁵ ≢ 2² (mod 3).', '3 es primo y 2⁵ ≢ 2² (mód 3).'] },
        { t: ['Gli esponenti non si possono mai ridurre.', 'Los exponentes nunca se pueden reducir.'], fb: ['2⁵ ≡ 2¹ (mod 3) funziona, ed Euler spiega perché.', '2⁵ ≡ 2¹ (mód 3) funciona, y Euler dice por qué.'] },
        { ok: true, t: ['Quando MCD(a, m) = 1, gli esponenti si possono ridurre mod φ(m) (Euler), non mod m.', 'Cuando mcd(a, m) = 1, los exponentes se reducen módulo φ(m) (Euler), no módulo m.'] }
      ], proof: lab(8) },

    /* ---------------- Chapter 9 ---------------- */
    { id: 'tide', ch: 9, topic: ['Annullare una marea', 'Deshacer una marea'],
      A: { who: C.ola, say: ['Sull\'orologio da pq, la marea m ↦ mᵉ si può annullare esattamente quando MCD(e, (p − 1)(q − 1)) = 1.', 'En el reloj de pq, la marea m ↦ mᵉ se puede deshacer exactamente cuando mcd(e, (p − 1)(q − 1)) = 1.'], because: ['Allora e ha un inverso d sull\'orologio da φ; altrimenti due perline si scontrano.', 'Entonces e tiene un inverso d en el reloj de φ, y si no, dos cuentas chocan.'] },
      B: { who: C.perla, say: ['Ogni marea si può annullare, purché e non abbia fattori in comune con n.', 'Toda marea se puede deshacer, siempre que e no comparta factores con n.'], because: ['Le potenze spostano solo le perline lungo l\'anello.', 'Las potencias solo mueven las cuentas por el anillo.'] },
      verdict: 'A',
      vars: [['p', 3], ['q', 11], ['e', 5]], gen: () => { const p = pick([2, 3, 5, 7, 11, 13]); let q; do { q = pick([2, 3, 5, 7, 11, 13, 17]); } while (q === p); return { p, q, e: rnd(2, 15) }; },
      test: ({ p, q, e }) => {
        if (!isPrime(p) || !isPrime(q) || p === q || e < 1) return { A: na('Scegli due primi diversi p, q ed e ≥ 1.', 'Elige dos primos distintos p, q y e ≥ 1.'), B: na('Scegli due primi diversi p, q ed e ≥ 1.', 'Elige dos primos distintos p, q y e ≥ 1.') };
        const n = p * q, f = (p - 1) * (q - 1), hit = new Set(); for (let m = 0; m < n; m++) hit.add(powmod(m, e, n));
        const sh = hit.size === n, line = `Sull'orologio da ${n}, m ↦ m^${e} raggiunge ${hit.size} su ${n} pali`, lineEs = `En el reloj de ${n}, m ↦ m^${e} llega a ${hit.size} de ${n} postes`;
        const A = (gcd(e, f) === 1) === sh ? ok(`${line}; MCD(${e}, ${f}) = ${gcd(e, f)}.`, `${lineEs}; mcd(${e}, ${f}) = ${gcd(e, f)}.`) : no(`${line}.`, `${lineEs}.`);
        const B = gcd(e, n) !== 1 ? na(`gcd(${e}, ${n}) ≠ 1, quindi la regola di Perla non dice niente.`, `mcd(${e}, ${n}) ≠ 1, así que la regla de Perla no dice nada.`) : sh ? ok(`${line}: una permutazione.`, `${lineEs}: una permutación.`) : no(`${line}: le perline si scontrano, anche se MCD(${e}, ${n}) = 1.`, `${lineEs}: las cuentas chocan, aunque mcd(${e}, ${n}) = 1.`);
        return { A, B };
      },
      why: ['Se MCD(e, φ) = 1, Euclide all\'indietro dà d con ed ≡ 1 (mod φ), e il Teorema 9.2 dice che la marea d riporta a casa ogni perlina. Se un primo r divide sia e sia p − 1, esiste una perlina x ≢ 1 con xʳ ≡ 1, quindi xᵉ ≡ 1ᵉ: due perline si scontrano. Essere coprimo con n riguarda le perline, non l\'esponente: sull\'orologio da 33, MCD(5, 33) = 1, eppure 4⁵ ≡ 1⁵ ≡ 1.',
            'Si mcd(e, φ) = 1, Euclides hacia atrás da d con ed ≡ 1 (mód φ), y el Teorema 9.2 dice que la marea d devuelve toda cuenta a casa. Si un primo r divide a e y a p − 1, existe una cuenta x ≢ 1 con xʳ ≡ 1, así que xᵉ ≡ 1ᵉ: dos cuentas chocan. Ser coprimo con n tiene que ver con las cuentas, no con el exponente: en el reloj de 33, mcd(5, 33) = 1, y aun así 4⁵ ≡ 1⁵ ≡ 1.'],
      treaty: [
        { t: ['Ogni marea dispari si può annullare.', 'Toda marea impar se puede deshacer.'], fb: ['5 è dispari, e 4⁵ ≡ 1⁵ (mod 33).', '5 es impar, y 4⁵ ≡ 1⁵ (mód 33).'] },
        { ok: true, t: ['Sull\'orologio da pq (p ≠ q primi), m ↦ mᵉ si può annullare esattamente quando MCD(e, (p − 1)(q − 1)) = 1; la marea di ritorno è d = e⁻¹ mod (p − 1)(q − 1).', 'En el reloj de pq (p ≠ q primos), m ↦ mᵉ se puede deshacer exactamente cuando mcd(e, (p − 1)(q − 1)) = 1; la marea de vuelta es d = e⁻¹ mód (p − 1)(q − 1).'] },
        { t: ['Una marea si può annullare esattamente quando MCD(e, n) = 1.', 'Una marea se puede deshacer exactamente cuando mcd(e, n) = 1.'], fb: ['MCD(5, 33) = 1, ma la marea 5 non è una permutazione dell\'orologio da 33.', 'mcd(5, 33) = 1, pero la marea 5 no permuta el reloj de 33.'] }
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
