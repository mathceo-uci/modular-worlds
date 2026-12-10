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
      title: { en: 'A porta: x² + y²', es: 'La puerta: x² + y²' },
      desc: { en: 'Primos que são soma de dois quadrados (o 0 vale).', es: 'Primos que son suma de dos cuadrados (se vale el 0).' } },

    { id: 'x4', group: 'one', make: form((x, y) => x * x + 4 * y * y, (x, y) => `${x}² + 4·${y}²`),
      title: { en: 'x² + 4y²', es: 'x² + 4y²' },
      desc: { en: 'O segundo quadrado tem que ser o quadrado de um número par.', es: 'El segundo cuadrado tiene que ser el cuadrado de un número par.' },
      why: {
        en: [`${v('x')}² + 4${v('y')}² = ${v('x')}² + (2${v('y')})², então todo primo desta página está na página da porta: o 2 ou um primo do Livro (Proposição 6.4). E 2 não é ${v('x')}² + 4${v('y')}²: tente ${v('y')} = 0 e ${v('y')} = 1.`,
             `Reciprocamente, um primo do Livro ${v('p')} é ${v('a')}² + ${v('b')}² (Teorema 10.5). ${v('p')} é ímpar, então um de ${v('a')}, ${v('b')} é par e o outro ímpar. Chame o par de 2${v('y')}: ${v('p')} = ${v('a')}² + 4${v('y')}².`,
             `Então a página é exatamente a dos primos do Livro da Água: 5, 13, 17, 29, … A página da porta sem o primo 2.`],
        es: [`${v('x')}² + 4${v('y')}² = ${v('x')}² + (2${v('y')})², así que todo primo de esta página está en la página de la puerta: el 2 o un primo del Libro (Proposición 6.4). Y 2 no es ${v('x')}² + 4${v('y')}²: prueba ${v('y')} = 0 y ${v('y')} = 1.`,
             `Al revés, un primo del Libro ${v('p')} es ${v('a')}² + ${v('b')}² (Teorema 10.5). ${v('p')} es impar, así que uno de ${v('a')}, ${v('b')} es par y el otro impar. Llama 2${v('y')} al par: ${v('p')} = ${v('a')}² + 4${v('y')}².`,
             `Así que la página es exactamente la de los primos del Libro del Agua: 5, 13, 17, 29, … La página de la puerta sin el primo 2.`] } },

    { id: 'x2', group: 'one', make: form((x, y) => x * x + 2 * y * y, (x, y) => `${x}² + 2·${y}²`),
      title: { en: 'x² + 2y²', es: 'x² + 2y²' },
      desc: { en: 'O dobro do segundo quadrado.', es: 'El doble del segundo cuadrado.' },
      why: {
        en: [`Para um primo ímpar ${v('p')} = ${v('x')}² + 2${v('y')}², ${v('x')} é ímpar, então ${v('x')}² ≡ 1 (mod 8), e 2${v('y')}² ≡ 0 ou 2 (mod 8). Então ${v('p')} ≡ 1 ou 3 (mod 8): olhe as 8 colunas.`,
             `A recíproca é a mesma demonstração da porta com −2 no lugar de −1. Se ${v('x')}² ≡ −2 (mod ${v('p')}), a caixa de Thue (Lema 10.4) dá ${v('u')} ≡ ${v('x')}${v('v')} com ${v('u')}² + 2${v('v')}² múltiplo de ${v('p')} menor que 3${v('p')}. Se for 2${v('p')}, então ${v('u')} é par, ${v('u')} = 2${v('w')}, e ${v('v')}² + 2${v('w')}² = ${v('p')}.`,
             `Que −2 tem raiz quadrada exatamente nos relógios ${v('p')} ≡ 1, 3 (mod 8) foi afirmado por Fermat e demonstrado por Euler e Lagrange; é um pedaço da reciprocidade quadrática de Gauss, além do fim deste livro.`],
        es: [`Para un primo impar ${v('p')} = ${v('x')}² + 2${v('y')}², ${v('x')} es impar, así que ${v('x')}² ≡ 1 (mód 8), y 2${v('y')}² ≡ 0 o 2 (mód 8). Así que ${v('p')} ≡ 1 o 3 (mód 8): mira las 8 columnas.`,
             `Lo recíproco es la misma demostración de la puerta con −2 en lugar de −1. Si ${v('x')}² ≡ −2 (mód ${v('p')}), la caja de Thue (Lema 10.4) da ${v('u')} ≡ ${v('x')}${v('v')} con ${v('u')}² + 2${v('v')}² múltiplo de ${v('p')} menor que 3${v('p')}. Si es 2${v('p')}, ${v('u')} es par, ${v('u')} = 2${v('w')}, y ${v('v')}² + 2${v('w')}² = ${v('p')}.`,
             `Que −2 tiene raíz cuadrada exactamente en los relojes ${v('p')} ≡ 1, 3 (mód 8) lo afirmó Fermat y lo demostraron Euler y Lagrange; es un pedazo de la reciprocidad cuadrática de Gauss, más allá del final de este libro.`] } },

    { id: 'x3', group: 'one', make: form((x, y) => x * x + 3 * y * y, (x, y) => `${x}² + 3·${y}²`),
      title: { en: 'x² + 3y²', es: 'x² + 3y²' },
      desc: { en: 'O triplo do segundo quadrado.', es: 'El triple del segundo cuadrado.' },
      why: {
        en: [`No relógio de 3, ${v('x')}² + 3${v('y')}² ≡ ${v('x')}², que é 0 ou 1. Um primo ${v('p')} ≠ 3 não é múltiplo de 3, então ${v('p')} ≡ 1 (mod 3). Use 3 ou 6 colunas.`,
             `Reciprocamente, se ${v('p')} ≡ 1 (mod 3), uma raiz primitiva dá uma marca ${v('w')} de ordem 3, então ${v('w')}² + ${v('w')} + 1 ≡ 0 e (2${v('w')} + 1)² ≡ −3: uma raiz quadrada de −3.`,
             `A caixa de Thue então dá ${v('u')}² + 3${v('v')}² igual a ${v('p')}, 2${v('p')} ou 3${v('p')}. Não 2${v('p')}: então ${v('u')}, ${v('v')} têm a mesma paridade e a soma é múltiplo de 4. Se for 3${v('p')}, então 3 | ${v('u')}, e ${v('v')}² + 3(${v('u')}/3)² = ${v('p')}.`],
        es: [`En el reloj de 3, ${v('x')}² + 3${v('y')}² ≡ ${v('x')}², que es 0 o 1. Un primo ${v('p')} ≠ 3 no es múltiplo de 3, así que ${v('p')} ≡ 1 (mód 3). Usa 3 o 6 columnas.`,
             `Al revés, si ${v('p')} ≡ 1 (mód 3), una raíz primitiva da una marca ${v('w')} de orden 3, así que ${v('w')}² + ${v('w')} + 1 ≡ 0 y (2${v('w')} + 1)² ≡ −3: una raíz cuadrada de −3.`,
             `La caja de Thue da entonces ${v('u')}² + 3${v('v')}² igual a ${v('p')}, 2${v('p')} o 3${v('p')}. No 2${v('p')}: entonces ${v('u')}, ${v('v')} tienen la misma paridad y la suma es múltiplo de 4. Si es 3${v('p')}, entonces 3 | ${v('u')}, y ${v('v')}² + 3(${v('u')}/3)² = ${v('p')}.`] } },

    { id: 'xy', group: 'one', make: form((x, y) => x * x + x * y + y * y, (x, y) => `${x}² + ${x}·${y} + ${y}²`),
      title: { en: 'x² + xy + y²', es: 'x² + xy + y²' },
      desc: { en: 'Some o produto dos dois números.', es: 'Suma el producto de los dos números.' },
      why: {
        en: [`${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} − ${v('y')})² + 3${v('x')}${v('y')} ≡ (${v('x')} − ${v('y')})² (mod 3), então de novo um primo diferente de 3 é ≡ 1 (mod 3).`,
             `Na verdade, esta página é a página de ${v('x')}² + 3${v('y')}². Num sentido: ${v('x')}² + 3${v('y')}² = (${v('x')} − ${v('y')})² + (${v('x')} − ${v('y')})(2${v('y')}) + (2${v('y')})².`,
             `No outro sentido: se ${v('y')} é par, ${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} + ${v('y')}/2)² + 3(${v('y')}/2)². Se ${v('x')} e ${v('y')} são ambos ímpares, troque ${v('y')} por −${v('x')} − ${v('y')}, que é par e dá o mesmo valor. Duas fórmulas, uma página.`],
        es: [`${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} − ${v('y')})² + 3${v('x')}${v('y')} ≡ (${v('x')} − ${v('y')})² (mód 3), así que otra vez un primo distinto de 3 es ≡ 1 (mód 3).`,
             `De hecho esta página es la de ${v('x')}² + 3${v('y')}². En un sentido: ${v('x')}² + 3${v('y')}² = (${v('x')} − ${v('y')})² + (${v('x')} − ${v('y')})(2${v('y')}) + (2${v('y')})².`,
             `En el otro: si ${v('y')} es par, ${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} + ${v('y')}/2)² + 3(${v('y')}/2)². Si ${v('x')} y ${v('y')} son impares, cambia ${v('y')} por −${v('x')} − ${v('y')}, que es par y da el mismo valor. Dos fórmulas, una página.`] } },

    { id: 'diff', group: 'one', make: form((x, y) => x > y ? x * x - y * y : 0, (x, y) => `${x}² − ${y}²`, 0, 0, true),
      title: { en: 'x² − y²', es: 'x² − y²' },
      desc: { en: 'Subtraia em vez de somar (x maior que y).', es: 'Resta en lugar de sumar (x mayor que y).' },
      why: {
        en: [`Todo primo ímpar é diferença de dois quadrados consecutivos: ${v('p')} = ((${v('p')} + 1)/2)² − ((${v('p')} − 1)/2)². Por exemplo, 13 = 7² − 6².`,
             `O 2 não: ${v('x')}² − ${v('y')}² = (${v('x')} − ${v('y')})(${v('x')} + ${v('y')}), e os dois fatores têm a mesma paridade, então o produto é ímpar ou múltiplo de 4.`,
             `Então a página é a de todos os primos ímpares. Um sinal de menos abre a porta para todo mundo menos o 2: a subtração não tem nenhuma condição “${v('p')} ≡ 1 (mod 4)”.`],
        es: [`Todo primo impar es diferencia de dos cuadrados consecutivos: ${v('p')} = ((${v('p')} + 1)/2)² − ((${v('p')} − 1)/2)². Por ejemplo 13 = 7² − 6².`,
             `El 2 no: ${v('x')}² − ${v('y')}² = (${v('x')} − ${v('y')})(${v('x')} + ${v('y')}), y los dos factores tienen la misma paridad, así que el producto es impar o múltiplo de 4.`,
             `Así que la página es la de todos los primos impares. Un signo menos abre la puerta para todos menos el 2: la resta no tiene ninguna condición "${v('p')} ≡ 1 (mód 4)".`] } },

    { id: 'three', group: 'one', make: three,
      title: { en: 'x² + y² + z²', es: 'x² + y² + z²' },
      desc: { en: 'Três quadrados em vez de dois.', es: 'Tres cuadrados en lugar de dos.' },
      why: {
        en: [`Os quadrados no relógio de 8 são 0, 1 e 4 (confira de 0² a 7²). Três deles somam 0, 1, 2, 3, 4, 5 ou 6, nunca 7. Então nenhum número ≡ 7 (mod 8) é soma de três quadrados: faltam 7, 23, 31, 47, 71.`,
             `Todos os outros primos aparecem. É um teorema de Legendre (1798) e Gauss (1801): um número é soma de três quadrados exatamente quando não é da forma 4${v('ᵃ')}(8${v('b')} + 7). A demonstração é mais longa que este livro.`,
             `E com quatro quadrados, todo número, sem exceção, é uma soma (Lagrange, 1770). Dois quadrados precisam do Livro; quatro não precisam de nada.`],
        es: [`Los cuadrados en el reloj de 8 son 0, 1 y 4 (revisa de 0² a 7²). Tres de ellos suman 0, 1, 2, 3, 4, 5 o 6, nunca 7. Así que ningún número ≡ 7 (mód 8) es suma de tres cuadrados: faltan 7, 23, 31, 47, 71.`,
             `Todos los demás primos aparecen. Es un teorema de Legendre (1798) y Gauss (1801): un número es suma de tres cuadrados exactamente cuando no es de la forma 4${v('ᵃ')}(8${v('b')} + 7). Su demostración es más larga que este libro.`,
             `Y con cuatro cuadrados, todo número es una suma (Lagrange, 1770). Dos cuadrados necesitan el Libro; cuatro no necesitan nada.`] } },

    { id: 'x3pos', group: 'two', make: form((x, y) => x * x + 3 * y * y, (x, y) => `${x}² + 3·${y}²`, 1, 1),
      title: { en: 'x² + 3y², e sem zeros', es: 'x² + 3y², y sin ceros' },
      desc: { en: 'Duas mudanças: o coeficiente 3, e x e y têm que ser os dois pelo menos 1.', es: 'Dos cambios: el coeficiente 3, y x, y tienen que ser al menos 1.' },
      why: {
        en: [`Comece pela página de ${v('x')}² + 3${v('y')}²: o 3 e os primos ≡ 1 (mod 3).`,
             `3 = 0² + 3 · 1² precisa de ${v('x')} = 0, e ${v('x')}² + 3${v('y')}² = 3 com ${v('x')} ≥ 1 é impossível. Então o 3 sai.`,
             `Qualquer outro primo ${v('p')} = ${v('x')}² + 3${v('y')}² já tem ${v('x')} ≥ 1 (senão 3 | ${v('p')}) e ${v('y')} ≥ 1 (um primo não é um quadrado). A página é exatamente a dos primos ≡ 1 (mod 3): 7, 13, 19, 31, …`],
        es: [`Parte de la página de ${v('x')}² + 3${v('y')}²: el 3 y los primos ≡ 1 (mód 3).`,
             `3 = 0² + 3 · 1² necesita ${v('x')} = 0, y ${v('x')}² + 3${v('y')}² = 3 con ${v('x')} ≥ 1 es imposible. Así que el 3 sale.`,
             `Cualquier otro primo ${v('p')} = ${v('x')}² + 3${v('y')}² ya tiene ${v('x')} ≥ 1 (si no, 3 | ${v('p')}) y ${v('y')} ≥ 1 (un primo no es un cuadrado). La página es exactamente la de los primos ≡ 1 (mód 3): 7, 13, 19, 31, …`] } }
  ];

  const el = document.getElementById('whatif-door');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'door', max: 72, cols: [2, 3, 4, 6, 8, 12], defaultCols: 4,
    setName: { en: 'a nova página da porta', es: 'la página de la puerta' },
    intro: { en: 'O guardião do Cofre anota cada primo até 72 que a fórmula da porta consegue formar. Para a porta ' + v('x') + '² + ' + v('y') + '² (o 0 vale), a página é 2, 5, 13, 17, 29, 37, 41, 53, 61. Mude a fórmula. Quais primos caem na nova página?',
             es: 'El guardián de la Bóveda anota cada primo hasta 72 que la fórmula de la puerta puede formar. Para la puerta ' + v('x') + '² + ' + v('y') + '² (se vale el 0) la página es 2, 5, 13, 17, 29, 37, 41, 53, 61. Cambia la fórmula. ¿Qué primos caen en la nueva página?' },
    base: { en: 'A porta: primos ' + v('p') + ' = ' + v('x') + '² + ' + v('y') + '² com ' + v('x') + ', ' + v('y') + ' ≥ 0.',
            es: 'La puerta: primos ' + v('p') + ' = ' + v('x') + '² + ' + v('y') + '² con ' + v('x') + ', ' + v('y') + ' ≥ 0.' },
    rules,
    reverse: { options: ['base', 'x4', 'x2', 'x3', 'xy', 'diff', 'three', 'x3pos'],
               pages: ['x4', 'x3', 'diff', 'three', 'x2'] }
  });
})();
