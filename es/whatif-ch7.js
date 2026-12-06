/* Chapter 7 "What if?" lab: rewrite the harbor ledger of a two-dial tower. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  // days x = 1..max with x ≡ a_i (mod m_i) for every [a, m] in conds
  const days = conds => max => {
    const out = [];
    for (let x = 1; x <= max; x++) if (conds.every(([a, m]) => x % m === a)) out.push({ w: x, show: conds.map(([a, m]) => `${m}·${Math.floor(x / m)} + ${a}`).join(' = ') });
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: days([[1, 4], [1, 6]]),
      title: { en: 'The original ledger', es: 'El registro original' },
      desc: { en: 'Dials of 4 and 6 marks, both showing 1.', es: 'Diales de 4 y 6 marcas, los dos en 1.' } },

    { id: 'b3', group: 'one', make: days([[1, 4], [3, 6]]),
      title: { en: 'The 6-dial shows 3', es: 'El dial de 6 marca 3' },
      desc: { en: 'Same dials. The 4-dial still shows 1, but the 6-dial shows 3.', es: 'Los mismos diales. El de 4 sigue en 1, pero el de 6 marca 3.' },
      why: {
        en: [`gcd(4, 6) = 2 divides 1 − 3 = −2, so by Theorem 7.3 there are days, and they form one class mod lcm(4, 6) = 12.`,
             `Find one: the days ≡ 3 (mod 6) are 3, 9, 15, … and 9 = 4·2 + 1. So ${v('x')} ≡ 9 (mod 12): 9, 21, 33, …`,
             `The step did not change (still 12): changing a mark only slides the class along the 12-clock.`],
        es: [`mcd(4, 6) = 2 divide a 1 − 3 = −2, así que por el Teorema 7.3 hay días, y forman una clase módulo mcm(4, 6) = 12.`,
             `Busca uno: los días ≡ 3 (mód 6) son 3, 9, 15, … y 9 = 4·2 + 1. Entonces ${v('x')} ≡ 9 (mód 12): 9, 21, 33, …`,
             `El salto no cambió (sigue siendo 12): cambiar una marca solo desliza la clase en el reloj de 12.`] } },

    { id: 'b2', group: 'one', make: days([[1, 4], [2, 6]]),
      title: { en: 'The 6-dial shows 2', es: 'El dial de 6 marca 2' },
      desc: { en: 'Same dials. The 4-dial shows 1, the 6-dial shows 2.', es: 'Los mismos diales. El de 4 marca 1 y el de 6 marca 2.' },
      why: {
        en: [`A day with 1 on the 4-dial is odd. A day with 2 on the 6-dial is even.`,
             `No day is both: the page is empty, forever, not just up to 72.`,
             `Theorem 7.3 says the same thing: gcd(4, 6) = 2 does not divide 1 − 2.`],
        es: [`Un día con 1 en el dial de 4 es impar. Un día con 2 en el dial de 6 es par.`,
             `Ningún día es las dos cosas: la página está vacía para siempre, no solo hasta 72.`,
             `El Teorema 7.3 dice lo mismo: mcd(4, 6) = 2 no divide a 1 − 2.`] } },

    { id: 'n5', group: 'one', make: days([[1, 4], [1, 5]]),
      title: { en: 'A 5-dial instead of the 6-dial', es: 'Un dial de 5 en lugar del de 6' },
      desc: { en: 'Dials of 4 and 5 marks, both showing 1.', es: 'Diales de 4 y 5 marcas, los dos en 1.' },
      why: {
        en: [`gcd(4, 5) = 1, so by the Chinese Remainder Theorem (7.2) there is exactly one day in every 20.`,
             `${v('x')} = 1 works, so the days are ${v('x')} ≡ 1 (mod 20): 1, 21, 41, 61.`,
             `Swapping 6 for 5 made the dials share nothing, and the step grew from 12 to 20 = 4 · 5.`],
        es: [`mcd(4, 5) = 1, así que por el Teorema Chino del Resto (7.2) hay exactamente un día de cada 20.`,
             `${v('x')} = 1 funciona, así que los días son ${v('x')} ≡ 1 (mód 20): 1, 21, 41, 61.`,
             `Al cambiar 6 por 5 los diales ya no comparten nada, y el salto creció de 12 a 20 = 4 · 5.`] } },

    { id: 'n8', group: 'one', make: days([[1, 4], [1, 8]]),
      title: { en: 'An 8-dial instead of the 6-dial', es: 'Un dial de 8 en lugar del de 6' },
      desc: { en: 'Dials of 4 and 8 marks, both showing 1.', es: 'Diales de 4 y 8 marcas, los dos en 1.' },
      why: {
        en: [`If ${v('x')} ≡ 1 (mod 8), then ${v('x')} − 1 is a multiple of 8, so also of 4: the 4-dial shows 1 automatically.`,
             `So the 4-dial adds nothing, and the days are ${v('x')} ≡ 1 (mod 8): 1, 9, 17, …`,
             `In Theorem 7.3: lcm(4, 8) = 8. When one dial divides the other, the bigger dial decides everything.`],
        es: [`Si ${v('x')} ≡ 1 (mód 8), entonces ${v('x')} − 1 es múltiplo de 8, y también de 4: el dial de 4 marca 1 solo.`,
             `El dial de 4 no añade nada, y los días son ${v('x')} ≡ 1 (mód 8): 1, 9, 17, …`,
             `En el Teorema 7.3: mcm(4, 8) = 8. Cuando un dial divide al otro, el dial grande lo decide todo.`] } },

    { id: 'n9', group: 'one', make: days([[1, 4], [1, 9]]),
      title: { en: 'A 9-dial instead of the 6-dial', es: 'Un dial de 9 en lugar del de 6' },
      desc: { en: 'Dials of 4 and 9 marks, both showing 1.', es: 'Diales de 4 y 9 marcas, los dos en 1.' },
      why: {
        en: [`gcd(4, 9) = 1, so there is one day in every 36 (Theorem 7.2).`,
             `${v('x')} = 1 works, so the days are 1 and 37 up to 72: ${v('x')} ≡ 1 (mod 36).`,
             `The page got sparse: a grid of 72 shows only two days. A conjecture built on two examples is fragile; the theorem is what makes it safe.`],
        es: [`mcd(4, 9) = 1, así que hay un día de cada 36 (Teorema 7.2).`,
             `${v('x')} = 1 funciona, así que los días hasta 72 son 1 y 37: ${v('x')} ≡ 1 (mód 36).`,
             `La página quedó casi vacía: una cuadrícula de 72 muestra solo dos días. Una conjetura con dos ejemplos es frágil; el teorema es lo que la hace segura.`] } },

    { id: 'n5b3', group: 'two', make: days([[1, 4], [3, 5]]),
      title: { en: 'A 5-dial showing 3', es: 'Un dial de 5 que marca 3' },
      desc: { en: 'Dials of 4 and 5. The 4-dial shows 1, the 5-dial shows 3.', es: 'Diales de 4 y 5. El de 4 marca 1 y el de 5 marca 3.' },
      why: {
        en: [`gcd(4, 5) = 1: one day in every 20.`,
             `Bézout: 4·(−1) + 5·1 = 1. The piece 5 is ≡ 1 (mod 4) and ≡ 0 (mod 5); the piece −4 is ≡ 0 (mod 4) and ≡ 1 (mod 5).`,
             `${v('x')} = 1·5 + 3·(−4) = −7 ≡ 13 (mod 20). Check: 13 = 4·3 + 1 = 5·2 + 3. The days are 13, 33, 53.`],
        es: [`mcd(4, 5) = 1: un día de cada 20.`,
             `Bézout: 4·(−1) + 5·1 = 1. La pieza 5 es ≡ 1 (mód 4) y ≡ 0 (mód 5); la pieza −4 es ≡ 0 (mód 4) y ≡ 1 (mód 5).`,
             `${v('x')} = 1·5 + 3·(−4) = −7 ≡ 13 (mód 20). Comprueba: 13 = 4·3 + 1 = 5·2 + 3. Los días son 13, 33, 53.`] } },

    { id: 'three', group: 'two', make: days([[1, 4], [1, 6], [1, 3]]),
      title: { en: 'Add a 3-dial showing 1', es: 'Añade un dial de 3 en 1' },
      desc: { en: 'Keep the 4- and 6-dials at 1, and add a third dial of 3 marks, also at 1.', es: 'Deja los diales de 4 y 6 en 1, y añade un tercer dial de 3 marcas, también en 1.' },
      why: {
        en: [`A day with 1 on the 6-dial already shows 1 on the 3-dial, because 3 | 6.`,
             `So the third dial changes nothing: the days are still ${v('x')} ≡ 1 (mod 12).`,
             `A third clock only helps if it brings a new factor. That is why Corollary 7.4 asks for pairwise coprime clocks.`],
        es: [`Un día con 1 en el dial de 6 ya marca 1 en el dial de 3, porque 3 | 6.`,
             `El tercer dial no cambia nada: los días siguen siendo ${v('x')} ≡ 1 (mód 12).`,
             `Un tercer reloj solo ayuda si trae un factor nuevo. Por eso el Corolario 7.4 pide relojes coprimos dos a dos.`] } },

    { id: 'n10b4', group: 'two', make: days([[1, 4], [4, 10]]),
      title: { en: 'A 10-dial showing 4', es: 'Un dial de 10 que marca 4' },
      desc: { en: 'Dials of 4 and 10. The 4-dial shows 1, the 10-dial shows 4.', es: 'Diales de 4 y 10. El de 4 marca 1 y el de 10 marca 4.' },
      why: {
        en: [`Odd on the 4-dial, even on the 10-dial (4 is even and 10 is even).`,
             `gcd(4, 10) = 2 does not divide 1 − 4 = −3: no day ever, by Theorem 7.3.`,
             `Same empty page as “The 6-dial shows 2”, from a different rule.`],
        es: [`Impar en el dial de 4, par en el dial de 10 (4 es par y 10 es par).`,
             `mcd(4, 10) = 2 no divide a 1 − 4 = −3: ningún día, por el Teorema 7.3.`,
             `La misma página vacía que «El dial de 6 marca 2», con otra regla.`] } }
  ];

  const el = document.getElementById('whatif-ledger');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'ledger', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 12,
    setName: { en: 'ledger page', es: 'la página del registro' },
    intro: { en: 'The harbor ledger lists the days, from 1 to 72, when a tower shows a given pair of marks. On the original page the 4-dial and the 6-dial both show 1: the days ' + v('x') + ' ≡ 1 (mod 12), where the Book of Water meets the Book of Ammonia. Rewrite one entry of the ledger. What happens to the page?',
             es: 'El registro del puerto anota los días, del 1 al 72, en que una torre marca un par dado. En la página original el dial de 4 y el de 6 marcan 1: los días ' + v('x') + ' ≡ 1 (mód 12), donde el Libro del Agua se encuentra con el Libro del Amoníaco. Reescribe una entrada del registro. ¿Qué le pasa a la página?' },
    base: { en: 'A tower with a 4-dial and a 6-dial. Day 0 shows (0, 0) and each day both dials move one mark. The page lists the days that show 1 on both dials.',
            es: 'Una torre con un dial de 4 y otro de 6. El día 0 marca (0, 0) y cada día los dos diales avanzan una marca. La página anota los días que marcan 1 en los dos diales.' },
    rules,
    reverse: { options: ['base', 'b3', 'b2', 'n5', 'n8', 'n9', 'three', 'n10b4'],
               pages: ['n5', 'b3', 'n8', 'three', 'b2', 'n9'] }
  });
})();
