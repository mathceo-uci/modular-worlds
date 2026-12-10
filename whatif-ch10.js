/* Chapter 10 "What if?" lab: change the door's formula x² + y² and see which primes it can make. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  // primes up to max made by f(x, y) with x, y in the given ranges
  const form = (f, show, x0 = 0, y0 = 0, big = false) => max => {
    const out = [], seen = new Set(), lim = big ? max + 1 : 2 * Math.sqrt(max);
    for (let x = x0; x <= lim; x++) for (let y = y0; y <= lim; y++) {
      const w = f(x, y);
      if (w >= 1 && w <= max && isPrime(w) && !seen.has(w)) { seen.add(w); out.push({ w, show: show(x, y) }); }
    }
    return out;
  };
  const three = max => {
    const out = [], seen = new Set();
    for (let x = 0; x * x <= max; x++) for (let y = x; x * x + y * y <= max; y++) for (let z = y; x * x + y * y + z * z <= max; z++) {
      const w = x * x + y * y + z * z;
      if (isPrime(w) && !seen.has(w)) { seen.add(w); out.push({ w, show: `${x}² + ${y}² + ${z}²` }); }
    }
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: form((x, y) => x * x + y * y, (x, y) => `${x}² + ${y}²`),
      title: { en: 'The door: x² + y²', es: 'La puerta: x² + y²' },
      desc: { en: 'Primes that are a sum of two squares (0 allowed).', es: 'Primos que son suma de dos cuadrados (se vale el 0).' } },

    { id: 'x4', group: 'one', make: form((x, y) => x * x + 4 * y * y, (x, y) => `${x}² + 4·${y}²`),
      title: { en: 'x² + 4y²', es: 'x² + 4y²' },
      desc: { en: 'The second square must be the square of an even number.', es: 'El segundo cuadrado tiene que ser el cuadrado de un número par.' },
      why: {
        en: [`${v('x')}² + 4${v('y')}² = ${v('x')}² + (2${v('y')})², so every prime on this page is on the door's page: 2 or a prime in the Book (Proposition 6.4). And 2 is not ${v('x')}² + 4${v('y')}²: try ${v('y')} = 0 and ${v('y')} = 1.`,
             `Conversely, a Book prime ${v('p')} is ${v('a')}² + ${v('b')}² (Theorem 10.5). ${v('p')} is odd, so one of ${v('a')}, ${v('b')} is even and the other odd. Call the even one 2${v('y')}: ${v('p')} = ${v('a')}² + 4${v('y')}².`,
             `So the page is exactly the primes in the Book of Water: 5, 13, 17, 29, … The door's page minus the prime 2.`],
        es: [`${v('x')}² + 4${v('y')}² = ${v('x')}² + (2${v('y')})², así que todo primo de esta página está en la página de la puerta: el 2 o un primo del Libro (Proposición 6.4). Y 2 no es ${v('x')}² + 4${v('y')}²: prueba ${v('y')} = 0 y ${v('y')} = 1.`,
             `Al revés, un primo del Libro ${v('p')} es ${v('a')}² + ${v('b')}² (Teorema 10.5). ${v('p')} es impar, así que uno de ${v('a')}, ${v('b')} es par y el otro impar. Llama 2${v('y')} al par: ${v('p')} = ${v('a')}² + 4${v('y')}².`,
             `Así que la página es exactamente la de los primos del Libro del Agua: 5, 13, 17, 29, … La página de la puerta sin el primo 2.`] } },

    { id: 'x2', group: 'one', make: form((x, y) => x * x + 2 * y * y, (x, y) => `${x}² + 2·${y}²`),
      title: { en: 'x² + 2y²', es: 'x² + 2y²' },
      desc: { en: 'Twice the second square.', es: 'El doble del segundo cuadrado.' },
      why: {
        en: [`For an odd prime ${v('p')} = ${v('x')}² + 2${v('y')}², ${v('x')} is odd, so ${v('x')}² ≡ 1 (mod 8), and 2${v('y')}² ≡ 0 or 2 (mod 8). So ${v('p')} ≡ 1 or 3 (mod 8): look at the 8 columns.`,
             `The converse is the same door proof with −2 in place of −1. If ${v('x')}² ≡ −2 (mod ${v('p')}), Thue's box (Lemma 10.4) gives ${v('u')} ≡ ${v('x')}${v('v')} with ${v('u')}² + 2${v('v')}² a multiple of ${v('p')} below 3${v('p')}. If it is 2${v('p')}, then ${v('u')} is even, ${v('u')} = 2${v('w')}, and ${v('v')}² + 2${v('w')}² = ${v('p')}.`,
             `That −2 has a square root on exactly the clocks ${v('p')} ≡ 1, 3 (mod 8) was stated by Fermat and proved by Euler and Lagrange; it is a piece of Gauss's quadratic reciprocity, past the end of this book.`],
        es: [`Para un primo impar ${v('p')} = ${v('x')}² + 2${v('y')}², ${v('x')} es impar, así que ${v('x')}² ≡ 1 (mód 8), y 2${v('y')}² ≡ 0 o 2 (mód 8). Así que ${v('p')} ≡ 1 o 3 (mód 8): mira las 8 columnas.`,
             `Lo recíproco es la misma demostración de la puerta con −2 en lugar de −1. Si ${v('x')}² ≡ −2 (mód ${v('p')}), la caja de Thue (Lema 10.4) da ${v('u')} ≡ ${v('x')}${v('v')} con ${v('u')}² + 2${v('v')}² múltiplo de ${v('p')} menor que 3${v('p')}. Si es 2${v('p')}, ${v('u')} es par, ${v('u')} = 2${v('w')}, y ${v('v')}² + 2${v('w')}² = ${v('p')}.`,
             `Que −2 tiene raíz cuadrada exactamente en los relojes ${v('p')} ≡ 1, 3 (mód 8) lo afirmó Fermat y lo demostraron Euler y Lagrange; es un pedazo de la reciprocidad cuadrática de Gauss, más allá del final de este libro.`] } },

    { id: 'x3', group: 'one', make: form((x, y) => x * x + 3 * y * y, (x, y) => `${x}² + 3·${y}²`),
      title: { en: 'x² + 3y²', es: 'x² + 3y²' },
      desc: { en: 'Three times the second square.', es: 'El triple del segundo cuadrado.' },
      why: {
        en: [`On the 3-clock, ${v('x')}² + 3${v('y')}² ≡ ${v('x')}², which is 0 or 1. A prime ${v('p')} ≠ 3 is not a multiple of 3, so ${v('p')} ≡ 1 (mod 3). Use 3 or 6 columns.`,
             `Conversely, if ${v('p')} ≡ 1 (mod 3), a primitive root gives a mark ${v('w')} of order 3, so ${v('w')}² + ${v('w')} + 1 ≡ 0 and (2${v('w')} + 1)² ≡ −3: a square root of −3.`,
             `Thue's box then gives ${v('u')}² + 3${v('v')}² equal to ${v('p')}, 2${v('p')} or 3${v('p')}. Not 2${v('p')}: then ${v('u')}, ${v('v')} have the same parity and the sum is a multiple of 4. If 3${v('p')}, then 3 | ${v('u')}, and ${v('v')}² + 3(${v('u')}/3)² = ${v('p')}.`],
        es: [`En el reloj de 3, ${v('x')}² + 3${v('y')}² ≡ ${v('x')}², que es 0 o 1. Un primo ${v('p')} ≠ 3 no es múltiplo de 3, así que ${v('p')} ≡ 1 (mód 3). Usa 3 o 6 columnas.`,
             `Al revés, si ${v('p')} ≡ 1 (mód 3), una raíz primitiva da una marca ${v('w')} de orden 3, así que ${v('w')}² + ${v('w')} + 1 ≡ 0 y (2${v('w')} + 1)² ≡ −3: una raíz cuadrada de −3.`,
             `La caja de Thue da entonces ${v('u')}² + 3${v('v')}² igual a ${v('p')}, 2${v('p')} o 3${v('p')}. No 2${v('p')}: entonces ${v('u')}, ${v('v')} tienen la misma paridad y la suma es múltiplo de 4. Si es 3${v('p')}, entonces 3 | ${v('u')}, y ${v('v')}² + 3(${v('u')}/3)² = ${v('p')}.`] } },

    { id: 'xy', group: 'one', make: form((x, y) => x * x + x * y + y * y, (x, y) => `${x}² + ${x}·${y} + ${y}²`),
      title: { en: 'x² + xy + y²', es: 'x² + xy + y²' },
      desc: { en: 'Add the product of the two numbers.', es: 'Suma el producto de los dos números.' },
      why: {
        en: [`${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} − ${v('y')})² + 3${v('x')}${v('y')} ≡ (${v('x')} − ${v('y')})² (mod 3), so again a prime other than 3 is ≡ 1 (mod 3).`,
             `In fact this page is the page of ${v('x')}² + 3${v('y')}². One way: ${v('x')}² + 3${v('y')}² = (${v('x')} − ${v('y')})² + (${v('x')} − ${v('y')})(2${v('y')}) + (2${v('y')})².`,
             `The other way: if ${v('y')} is even, ${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} + ${v('y')}/2)² + 3(${v('y')}/2)². If ${v('x')} and ${v('y')} are both odd, replace ${v('y')} by −${v('x')} − ${v('y')}, which is even and gives the same value. Two formulas, one page.`],
        es: [`${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} − ${v('y')})² + 3${v('x')}${v('y')} ≡ (${v('x')} − ${v('y')})² (mód 3), así que otra vez un primo distinto de 3 es ≡ 1 (mód 3).`,
             `De hecho esta página es la de ${v('x')}² + 3${v('y')}². En un sentido: ${v('x')}² + 3${v('y')}² = (${v('x')} − ${v('y')})² + (${v('x')} − ${v('y')})(2${v('y')}) + (2${v('y')})².`,
             `En el otro: si ${v('y')} es par, ${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} + ${v('y')}/2)² + 3(${v('y')}/2)². Si ${v('x')} y ${v('y')} son impares, cambia ${v('y')} por −${v('x')} − ${v('y')}, que es par y da el mismo valor. Dos fórmulas, una página.`] } },

    { id: 'diff', group: 'one', make: form((x, y) => x > y ? x * x - y * y : 0, (x, y) => `${x}² − ${y}²`, 0, 0, true),
      title: { en: 'x² − y²', es: 'x² − y²' },
      desc: { en: 'Subtract instead of add (x bigger than y).', es: 'Resta en lugar de sumar (x mayor que y).' },
      why: {
        en: [`Every odd prime is a difference of two consecutive squares: ${v('p')} = ((${v('p')} + 1)/2)² − ((${v('p')} − 1)/2)². For example 13 = 7² − 6².`,
             `2 is not: ${v('x')}² − ${v('y')}² = (${v('x')} − ${v('y')})(${v('x')} + ${v('y')}), and the two factors have the same parity, so the product is odd or a multiple of 4.`,
             `So the page is every odd prime. A minus sign makes the door open for everyone except 2: subtraction has no "${v('p')} ≡ 1 (mod 4)" condition at all.`],
        es: [`Todo primo impar es diferencia de dos cuadrados consecutivos: ${v('p')} = ((${v('p')} + 1)/2)² − ((${v('p')} − 1)/2)². Por ejemplo 13 = 7² − 6².`,
             `El 2 no: ${v('x')}² − ${v('y')}² = (${v('x')} − ${v('y')})(${v('x')} + ${v('y')}), y los dos factores tienen la misma paridad, así que el producto es impar o múltiplo de 4.`,
             `Así que la página es la de todos los primos impares. Un signo menos abre la puerta para todos menos el 2: la resta no tiene ninguna condición "${v('p')} ≡ 1 (mód 4)".`] } },

    { id: 'three', group: 'one', make: three,
      title: { en: 'x² + y² + z²', es: 'x² + y² + z²' },
      desc: { en: 'Three squares instead of two.', es: 'Tres cuadrados en lugar de dos.' },
      why: {
        en: [`Squares on the 8-clock are 0, 1 and 4 (check 0² to 7²). Three of them add up to 0, 1, 2, 3, 4, 5 or 6, never 7. So no number ≡ 7 (mod 8) is a sum of three squares: 7, 23, 31, 47, 71 are missing.`,
             `Every other prime appears. That is a theorem of Legendre (1798) and Gauss (1801): a number is a sum of three squares exactly when it is not of the form 4${v('ᵃ')}(8${v('b')} + 7). Its proof is longer than this book.`,
             `And with four squares, every number at all is a sum (Lagrange, 1770). Two squares need the Book; four need nothing.`],
        es: [`Los cuadrados en el reloj de 8 son 0, 1 y 4 (revisa de 0² a 7²). Tres de ellos suman 0, 1, 2, 3, 4, 5 o 6, nunca 7. Así que ningún número ≡ 7 (mód 8) es suma de tres cuadrados: faltan 7, 23, 31, 47, 71.`,
             `Todos los demás primos aparecen. Es un teorema de Legendre (1798) y Gauss (1801): un número es suma de tres cuadrados exactamente cuando no es de la forma 4${v('ᵃ')}(8${v('b')} + 7). Su demostración es más larga que este libro.`,
             `Y con cuatro cuadrados, todo número es una suma (Lagrange, 1770). Dos cuadrados necesitan el Libro; cuatro no necesitan nada.`] } },

    { id: 'x3pos', group: 'two', make: form((x, y) => x * x + 3 * y * y, (x, y) => `${x}² + 3·${y}²`, 1, 1),
      title: { en: 'x² + 3y², and no zeros', es: 'x² + 3y², y sin ceros' },
      desc: { en: 'Two changes: the coefficient 3, and x and y must both be at least 1.', es: 'Dos cambios: el coeficiente 3, y x, y tienen que ser al menos 1.' },
      why: {
        en: [`Start from the page of ${v('x')}² + 3${v('y')}²: 3 and the primes ≡ 1 (mod 3).`,
             `3 = 0² + 3 · 1² needs ${v('x')} = 0, and ${v('x')}² + 3${v('y')}² = 3 with ${v('x')} ≥ 1 is impossible. So 3 drops out.`,
             `Any other prime ${v('p')} = ${v('x')}² + 3${v('y')}² already has ${v('x')} ≥ 1 (else 3 | ${v('p')}) and ${v('y')} ≥ 1 (a prime is not a square). The page is exactly the primes ≡ 1 (mod 3): 7, 13, 19, 31, …`],
        es: [`Parte de la página de ${v('x')}² + 3${v('y')}²: el 3 y los primos ≡ 1 (mód 3).`,
             `3 = 0² + 3 · 1² necesita ${v('x')} = 0, y ${v('x')}² + 3${v('y')}² = 3 con ${v('x')} ≥ 1 es imposible. Así que el 3 sale.`,
             `Cualquier otro primo ${v('p')} = ${v('x')}² + 3${v('y')}² ya tiene ${v('x')} ≥ 1 (si no, 3 | ${v('p')}) y ${v('y')} ≥ 1 (un primo no es un cuadrado). La página es exactamente la de los primos ≡ 1 (mód 3): 7, 13, 19, 31, …`] } }
  ];

  const el = document.getElementById('whatif-door');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'door', max: 72, cols: [2, 3, 4, 6, 8, 12], defaultCols: 4,
    setName: { en: 'door page', es: 'la página de la puerta' },
    intro: { en: 'The Vault keeper writes down every prime up to 72 that the door\'s formula can make. For the door ' + v('x') + '² + ' + v('y') + '² (0 allowed) the page is 2, 5, 13, 17, 29, 37, 41, 53, 61. Change the formula. Which primes land on the new page?',
             es: 'El guardián de la Bóveda anota cada primo hasta 72 que la fórmula de la puerta puede formar. Para la puerta ' + v('x') + '² + ' + v('y') + '² (se vale el 0) la página es 2, 5, 13, 17, 29, 37, 41, 53, 61. Cambia la fórmula. ¿Qué primos caen en la nueva página?' },
    base: { en: 'The door: primes ' + v('p') + ' = ' + v('x') + '² + ' + v('y') + '² with ' + v('x') + ', ' + v('y') + ' ≥ 0.',
            es: 'La puerta: primos ' + v('p') + ' = ' + v('x') + '² + ' + v('y') + '² con ' + v('x') + ', ' + v('y') + ' ≥ 0.' },
    rules,
    reverse: { options: ['base', 'x4', 'x2', 'x3', 'xy', 'diff', 'three', 'x3pos'],
               pages: ['x4', 'x3', 'diff', 'three', 'x2'] }
  });
})();
