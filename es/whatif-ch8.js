/* Chapter 8 "What if?" lab: change the lighthouse lamp and watch when it comes home. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  // exponents k = 1..max with a^k ≡ t (mod m)
  const lamp = (a, m, t = 1) => max => {
    const out = []; let p = 1;
    for (let k = 1; k <= max; k++) { p = (p * a) % m; if (p === t % m) out.push({ w: k, show: `${a}${sup(k)} ≡ ${t} (mod ${m}), so k` }); }
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: lamp(2, 7),
      title: { en: 'The original lamp', es: 'La lámpara original' },
      desc: { en: 'Multiply by 2 on the 7-clock; the page lists the k with 2ᵏ ≡ 1.', es: 'Multiplica por 2 en el reloj de 7; la página anota los k con 2ᵏ ≡ 1.' } },

    { id: 'm9', group: 'one', make: lamp(2, 9),
      title: { en: 'A 9-clock', es: 'Un reloj de 9' },
      desc: { en: 'Still multiply by 2, but on the 9-clock.', es: 'Sigue multiplicando por 2, pero en el reloj de 9.' },
      why: {
        en: [`Powers of 2 on the 9-clock: 2, 4, 8, 7, 5, 1. The lamp is home after 6 steps, so ord₉(2) = 6.`,
             `By Theorem 8.2, 2${v('ᵏ')} ≡ 1 exactly when 6 | ${v('k')}: the page is 6, 12, 18, …`,
             `Why 6? The 9-clock has φ(9) = 6 units, and the order divides φ(9) (Euler, Theorem 8.6). Here it uses all of them: 2 is a primitive root mod 9.`],
        es: [`Potencias de 2 en el reloj de 9: 2, 4, 8, 7, 5, 1. La lámpara vuelve a casa en 6 pasos: ord₉(2) = 6.`,
             `Por el Teorema 8.2, 2${v('ᵏ')} ≡ 1 exactamente cuando 6 | ${v('k')}: la página es 6, 12, 18, …`,
             `¿Por qué 6? El reloj de 9 tiene φ(9) = 6 unidades, y el orden divide a φ(9) (Euler, Teorema 8.6). Aquí las usa todas: 2 es raíz primitiva módulo 9.`] } },

    { id: 'm11', group: 'one', make: lamp(2, 11),
      title: { en: 'An 11-clock', es: 'Un reloj de 11' },
      desc: { en: 'Still multiply by 2, but on the 11-clock.', es: 'Sigue multiplicando por 2, pero en el reloj de 11.' },
      why: {
        en: [`Fermat (Theorem 8.3): 2¹⁰ ≡ 1 (mod 11), so the order divides 10: it is 1, 2, 5 or 10.`,
             `2² = 4 and 2⁵ = 32 ≡ 10, neither is 1. So ord₁₁(2) = 10, and the page is every multiple of 10.`,
             `Try 10 columns in your head: every page number ends in 0.`],
        es: [`Fermat (Teorema 8.3): 2¹⁰ ≡ 1 (mód 11), así que el orden divide a 10: es 1, 2, 5 o 10.`,
             `2² = 4 y 2⁵ = 32 ≡ 10; ninguno es 1. Así que ord₁₁(2) = 10, y la página son los múltiplos de 10.`,
             `Imagina 10 columnas: todo número de la página termina en 0.`] } },

    { id: 'm15', group: 'one', make: lamp(2, 15),
      title: { en: 'A 15-clock', es: 'Un reloj de 15' },
      desc: { en: 'Still multiply by 2, but on the 15-clock, which is not prime.', es: 'Sigue multiplicando por 2, pero en el reloj de 15, que no es primo.' },
      why: {
        en: [`Powers of 2 on the 15-clock: 2, 4, 8, 1. So ord₁₅(2) = 4 and the page is 4, 8, 12, …`,
             `Note 4 ∤ 14 = 15 − 1: on a composite clock, “${v('m')} − 1” is the wrong exponent. But 4 | φ(15) = 8 (Theorem 8.6).`,
             `Split the clock (Chapter 7): ord₃(2) = 2 and ord₅(2) = 4, and the lamp is home on the 15-clock exactly when it is home on both: lcm(2, 4) = 4.`],
        es: [`Potencias de 2 en el reloj de 15: 2, 4, 8, 1. Así que ord₁₅(2) = 4 y la página es 4, 8, 12, …`,
             `Fíjate: 4 ∤ 14 = 15 − 1. En un reloj compuesto, “${v('m')} − 1” no es el exponente correcto. Pero 4 | φ(15) = 8 (Teorema 8.6).`,
             `Divide el reloj (Capítulo 7): ord₃(2) = 2 y ord₅(2) = 4, y la lámpara está en casa en el reloj de 15 cuando lo está en los dos: mcm(2, 4) = 4.`] } },

    { id: 'a3', group: 'one', make: lamp(3, 7),
      title: { en: 'Multiply by 3', es: 'Multiplica por 3' },
      desc: { en: 'Back on the 7-clock, but the lamp multiplies by 3.', es: 'De vuelta en el reloj de 7, pero la lámpara multiplica por 3.' },
      why: {
        en: [`Powers of 3 on the 7-clock: 3, 2, 6, 4, 5, 1. Every nonzero mark, then home: ord₇(3) = 6.`,
             `The page is the multiples of 6. Fermat promised 3⁶ ≡ 1; here 6 is also the first time.`,
             `A lamp that visits every nonzero mark is a <b>primitive root</b>. 2 is not one mod 7 (it visits only 2, 4, 1); 3 is.`],
        es: [`Potencias de 3 en el reloj de 7: 3, 2, 6, 4, 5, 1. Todas las marcas no nulas, y a casa: ord₇(3) = 6.`,
             `La página son los múltiplos de 6. Fermat prometía 3⁶ ≡ 1; aquí 6 es además la primera vez.`,
             `Una lámpara que visita todas las marcas no nulas es una <b>raíz primitiva</b>. 2 no lo es módulo 7 (solo visita 2, 4, 1); 3 sí.`] } },

    { id: 'a6', group: 'one', make: lamp(6, 7),
      title: { en: 'Multiply by 6', es: 'Multiplica por 6' },
      desc: { en: 'On the 7-clock, multiply by 6.', es: 'En el reloj de 7, multiplica por 6.' },
      why: {
        en: [`6 ≡ −1 (mod 7), so 6${v('ᵏ')} ≡ (−1)${v('ᵏ')}: 1 when ${v('k')} is even, 6 when ${v('k')} is odd.`,
             `The page is every even number: ord₇(6) = 2.`,
             `On any clock, −1 has order 2. On a prime clock it is the only mark of order 2 (Chapter 6, Navigator problem 3).`],
        es: [`6 ≡ −1 (mód 7), así que 6${v('ᵏ')} ≡ (−1)${v('ᵏ')}: 1 si ${v('k')} es par, 6 si ${v('k')} es impar.`,
             `La página son todos los pares: ord₇(6) = 2.`,
             `En cualquier reloj, −1 tiene orden 2. En un reloj primo es la única marca de orden 2 (Capítulo 6, problema Navegante 3).`] } },

    { id: 't2', group: 'one', make: lamp(2, 7, 2),
      title: { en: 'Wait for 2 instead of 1', es: 'Espera el 2 en lugar del 1' },
      desc: { en: '2 on the 7-clock, but the page lists the k with 2ᵏ ≡ 2.', es: '2 en el reloj de 7, pero la página anota los k con 2ᵏ ≡ 2.' },
      why: {
        en: [`2${v('ᵏ')} ≡ 2 means 2${v('ᵏ')}⁻¹ ≡ 1 (cancel one 2, allowed because gcd(2, 7) = 1, Corollary 6.6).`,
             `So ${v('k')} − 1 is a multiple of 3: the page is 1, 4, 7, …, remainder 1 when divided by 3.`,
             `Waiting for a different mark shifts the page, but the step is still the order.`],
        es: [`2${v('ᵏ')} ≡ 2 quiere decir 2${v('ᵏ')}⁻¹ ≡ 1 (cancela un 2, permitido porque mcd(2, 7) = 1, Corolario 6.6).`,
             `Así que ${v('k')} − 1 es múltiplo de 3: la página es 1, 4, 7, …, residuo 1 al dividir entre 3.`,
             `Esperar otra marca desplaza la página, pero el salto sigue siendo el orden.`] } },

    { id: 't3', group: 'one', make: lamp(2, 7, 3),
      title: { en: 'Wait for 3', es: 'Espera el 3' },
      desc: { en: '2 on the 7-clock, and the page lists the k with 2ᵏ ≡ 3.', es: '2 en el reloj de 7, y la página anota los k con 2ᵏ ≡ 3.' },
      why: {
        en: [`The lamp only ever visits 2, 4, 1, 2, 4, 1, …: it repeats with period 3.`,
             `3 is not on that list, so the page is empty, for every ${v('k')}, not just up to 72.`,
             `A lamp that is not a primitive root leaves some marks dark. Which marks a lamp lights is a question for Chapter 9: there, a hard-to-reverse lamp keeps secrets.`],
        es: [`La lámpara solo visita 2, 4, 1, 2, 4, 1, …: se repite con periodo 3.`,
             `El 3 no está en la lista, así que la página está vacía para todo ${v('k')}, no solo hasta 72.`,
             `Una lámpara que no es raíz primitiva deja marcas a oscuras. Qué marcas ilumina una lámpara es una pregunta del Capítulo 9: allí, una lámpara difícil de deshacer guarda secretos.`] } },

    { id: 'a3m11', group: 'two', make: lamp(3, 11),
      title: { en: 'Multiply by 3 on the 11-clock', es: 'Multiplica por 3 en el reloj de 11' },
      desc: { en: 'Change both the multiplier and the clock.', es: 'Cambia el multiplicador y el reloj.' },
      why: {
        en: [`The order divides 10 (Fermat), so it is 1, 2, 5 or 10.`,
             `3² = 9, and 3⁵ = 243 = 22·11 + 1. So ord₁₁(3) = 5: the page is the multiples of 5.`,
             `Same clock as “An 11-clock”, different lamp, different order: the order belongs to the pair (${v('a')}, ${v('m')}).`],
        es: [`El orden divide a 10 (Fermat), así que es 1, 2, 5 o 10.`,
             `3² = 9, y 3⁵ = 243 = 22·11 + 1. Así que ord₁₁(3) = 5: la página son los múltiplos de 5.`,
             `El mismo reloj que «Un reloj de 11», otra lámpara, otro orden: el orden es del par (${v('a')}, ${v('m')}).`] } },

    { id: 'm21', group: 'two', make: lamp(2, 21),
      title: { en: 'A 21-clock', es: 'Un reloj de 21' },
      desc: { en: '2 on the 21-clock = 3 · 7.', es: '2 en el reloj de 21 = 3 · 7.' },
      why: {
        en: [`Split the clock (Chapter 7): 2${v('ᵏ')} ≡ 1 (mod 21) exactly when it holds mod 3 and mod 7.`,
             `ord₃(2) = 2 and ord₇(2) = 3, so ${v('k')} must be a multiple of 2 and of 3: of lcm(2, 3) = 6.`,
             `Euler's exponent is φ(21) = 12, but the lamp is already home at 6. The order divides φ(${v('m')}); it need not equal it.`],
        es: [`Divide el reloj (Capítulo 7): 2${v('ᵏ')} ≡ 1 (mód 21) exactamente cuando se cumple módulo 3 y módulo 7.`,
             `ord₃(2) = 2 y ord₇(2) = 3, así que ${v('k')} debe ser múltiplo de 2 y de 3: de mcm(2, 3) = 6.`,
             `El exponente de Euler es φ(21) = 12, pero la lámpara ya está en casa en 6. El orden divide a φ(${v('m')}); no tiene por qué ser igual.`] } },

    { id: 'dec13', group: 'two', make: lamp(10, 13),
      title: { en: 'Multiply by 10 on the 13-clock', es: 'Multiplica por 10 en el reloj de 13' },
      desc: { en: 'The lamp of long division: 1/13 written as a decimal.', es: 'La lámpara de la división larga: 1/13 escrito en decimal.' },
      why: {
        en: [`Powers of 10 on the 13-clock: 10, 9, 12, 3, 4, 1. So ord₁₃(10) = 6, and the page is the multiples of 6.`,
             `Long division of 1 by 13 multiplies the remainder by 10 at every step, so the digits repeat when the remainder returns to 1: 1/13 = 0.076923 076923 …, period 6.`,
             `In general, for a prime ${v('p')} other than 2 and 5, the period of 1/${v('p')} is ord${v('ₚ')}(10), and it divides ${v('p')} − 1.`],
        es: [`Potencias de 10 en el reloj de 13: 10, 9, 12, 3, 4, 1. Así que ord₁₃(10) = 6, y la página son los múltiplos de 6.`,
             `La división larga de 1 entre 13 multiplica el resto por 10 en cada paso, así que las cifras se repiten cuando el resto vuelve a 1: 1/13 = 0,076923 076923 …, periodo 6.`,
             `En general, para un primo ${v('p')} distinto de 2 y 5, el periodo de 1/${v('p')} es ord${v('ₚ')}(10), y divide a ${v('p')} − 1.`] } }
  ];

  const el = document.getElementById('whatif-lamp');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'lamp', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 6,
    setName: { en: 'logbook page', es: 'la página de la bitácora' },
    intro: { en: 'The lighthouse keeper logs every step ' + v('k') + ', from 1 to 72, when the lamp is back at mark 1. The original lamp multiplies by 2 on the 7-clock: 2, 4, 1, 2, 4, 1, … so the page is 3, 6, 9, … Change one thing about the lamp. What happens to the page?',
             es: 'El farero anota cada paso ' + v('k') + ', del 1 al 72, en que la lámpara vuelve a la marca 1. La lámpara original multiplica por 2 en el reloj de 7: 2, 4, 1, 2, 4, 1, … así que la página es 3, 6, 9, … Cambia una cosa de la lámpara. ¿Qué le pasa a la página?' },
    base: { en: 'The lamp starts at mark 1 of the 7-clock and multiplies by 2 at every step. The page lists the steps ' + v('k') + ' with 2' + '<sup>' + v('k') + '</sup> ≡ 1 (mod 7).',
            es: 'La lámpara empieza en la marca 1 del reloj de 7 y multiplica por 2 en cada paso. La página anota los pasos ' + v('k') + ' con 2' + '<sup>' + v('k') + '</sup> ≡ 1 (mód 7).' },
    rules,
    reverse: { options: ['base', 'm9', 'm11', 'm15', 'a3', 'a6', 't2', 't3', 'm21', 'dec13'],
               pages: ['m15', 'a6', 't2', 'm11', 'm21', 'a3', 'base'] }
  });
})();
