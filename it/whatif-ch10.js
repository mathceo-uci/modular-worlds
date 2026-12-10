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
      title: { en: 'La porta: x² + y²', es: 'La puerta: x² + y²' },
      desc: { en: 'Primi che sono somma di due quadrati (0 compreso).', es: 'Primos que son suma de dos cuadrados (se vale el 0).' } },

    { id: 'x4', group: 'one', make: form((x, y) => x * x + 4 * y * y, (x, y) => `${x}² + 4·${y}²`),
      title: { en: 'x² + 4y²', es: 'x² + 4y²' },
      desc: { en: 'Il secondo quadrato deve essere il quadrato di un numero pari.', es: 'El segundo cuadrado tiene que ser el cuadrado de un número par.' },
      why: {
        en: [`${v('x')}² + 4${v('y')}² = ${v('x')}² + (2${v('y')})², quindi ogni primo di questa pagina sta nella pagina della porta: 2 o un primo del Libro (Proposizione 6.4). E 2 non è ${v('x')}² + 4${v('y')}²: prova ${v('y')} = 0 e ${v('y')} = 1.`,
             `Viceversa, un primo del Libro ${v('p')} è ${v('a')}² + ${v('b')}² (Teorema 10.5). ${v('p')} è dispari, quindi uno fra ${v('a')}, ${v('b')} è pari e l'altro dispari. Quello pari chiamalo 2${v('y')}: ${v('p')} = ${v('a')}² + 4${v('y')}².`,
             `Quindi la pagina è esattamente quella dei primi del Libro dell'Acqua: 5, 13, 17, 29, … La pagina della porta senza il primo 2.`],
        es: [`${v('x')}² + 4${v('y')}² = ${v('x')}² + (2${v('y')})², así que todo primo de esta página está en la página de la puerta: el 2 o un primo del Libro (Proposición 6.4). Y 2 no es ${v('x')}² + 4${v('y')}²: prueba ${v('y')} = 0 y ${v('y')} = 1.`,
             `Al revés, un primo del Libro ${v('p')} es ${v('a')}² + ${v('b')}² (Teorema 10.5). ${v('p')} es impar, así que uno de ${v('a')}, ${v('b')} es par y el otro impar. Llama 2${v('y')} al par: ${v('p')} = ${v('a')}² + 4${v('y')}².`,
             `Así que la página es exactamente la de los primos del Libro del Agua: 5, 13, 17, 29, … La página de la puerta sin el primo 2.`] } },

    { id: 'x2', group: 'one', make: form((x, y) => x * x + 2 * y * y, (x, y) => `${x}² + 2·${y}²`),
      title: { en: 'x² + 2y²', es: 'x² + 2y²' },
      desc: { en: 'Il doppio del secondo quadrato.', es: 'El doble del segundo cuadrado.' },
      why: {
        en: [`Per un primo dispari ${v('p')} = ${v('x')}² + 2${v('y')}², ${v('x')} è dispari, quindi ${v('x')}² ≡ 1 (mod 8), e 2${v('y')}² ≡ 0 o 2 (mod 8). Quindi ${v('p')} ≡ 1 o 3 (mod 8): guarda le 8 colonne.`,
             `Il viceversa è la stessa dimostrazione della porta con −2 al posto di −1. Se ${v('x')}² ≡ −2 (mod ${v('p')}), la scatola di Thue (Lemma 10.4) dà ${v('u')} ≡ ${v('x')}${v('v')} con ${v('u')}² + 2${v('v')}² multiplo di ${v('p')} minore di 3${v('p')}. Se è 2${v('p')}, allora ${v('u')} è pari, ${v('u')} = 2${v('w')}, e ${v('v')}² + 2${v('w')}² = ${v('p')}.`,
             `Che −2 abbia una radice quadrata esattamente sugli orologi ${v('p')} ≡ 1, 3 (mod 8) lo affermò Fermat e lo dimostrarono Euler e Lagrange; è un pezzo della reciprocità quadratica di Gauss, oltre la fine di questo libro.`],
        es: [`Para un primo impar ${v('p')} = ${v('x')}² + 2${v('y')}², ${v('x')} es impar, así que ${v('x')}² ≡ 1 (mód 8), y 2${v('y')}² ≡ 0 o 2 (mód 8). Así que ${v('p')} ≡ 1 o 3 (mód 8): mira las 8 columnas.`,
             `Lo recíproco es la misma demostración de la puerta con −2 en lugar de −1. Si ${v('x')}² ≡ −2 (mód ${v('p')}), la caja de Thue (Lema 10.4) da ${v('u')} ≡ ${v('x')}${v('v')} con ${v('u')}² + 2${v('v')}² múltiplo de ${v('p')} menor que 3${v('p')}. Si es 2${v('p')}, ${v('u')} es par, ${v('u')} = 2${v('w')}, y ${v('v')}² + 2${v('w')}² = ${v('p')}.`,
             `Que −2 tiene raíz cuadrada exactamente en los relojes ${v('p')} ≡ 1, 3 (mód 8) lo afirmó Fermat y lo demostraron Euler y Lagrange; es un pedazo de la reciprocidad cuadrática de Gauss, más allá del final de este libro.`] } },

    { id: 'x3', group: 'one', make: form((x, y) => x * x + 3 * y * y, (x, y) => `${x}² + 3·${y}²`),
      title: { en: 'x² + 3y²', es: 'x² + 3y²' },
      desc: { en: 'Il triplo del secondo quadrato.', es: 'El triple del segundo cuadrado.' },
      why: {
        en: [`Sull'orologio da 3, ${v('x')}² + 3${v('y')}² ≡ ${v('x')}², che è 0 o 1. Un primo ${v('p')} ≠ 3 non è multiplo di 3, quindi ${v('p')} ≡ 1 (mod 3). Usa 3 o 6 colonne.`,
             `Viceversa, se ${v('p')} ≡ 1 (mod 3), una radice primitiva dà una tacca ${v('w')} di ordine 3, quindi ${v('w')}² + ${v('w')} + 1 ≡ 0 e (2${v('w')} + 1)² ≡ −3: una radice quadrata di −3.`,
             `La scatola di Thue dà allora ${v('u')}² + 3${v('v')}² uguale a ${v('p')}, 2${v('p')} o 3${v('p')}. Non 2${v('p')}: allora ${v('u')}, ${v('v')} hanno la stessa parità e la somma è multiplo di 4. Se è 3${v('p')}, allora 3 | ${v('u')}, e ${v('v')}² + 3(${v('u')}/3)² = ${v('p')}.`],
        es: [`En el reloj de 3, ${v('x')}² + 3${v('y')}² ≡ ${v('x')}², que es 0 o 1. Un primo ${v('p')} ≠ 3 no es múltiplo de 3, así que ${v('p')} ≡ 1 (mód 3). Usa 3 o 6 columnas.`,
             `Al revés, si ${v('p')} ≡ 1 (mód 3), una raíz primitiva da una marca ${v('w')} de orden 3, así que ${v('w')}² + ${v('w')} + 1 ≡ 0 y (2${v('w')} + 1)² ≡ −3: una raíz cuadrada de −3.`,
             `La caja de Thue da entonces ${v('u')}² + 3${v('v')}² igual a ${v('p')}, 2${v('p')} o 3${v('p')}. No 2${v('p')}: entonces ${v('u')}, ${v('v')} tienen la misma paridad y la suma es múltiplo de 4. Si es 3${v('p')}, entonces 3 | ${v('u')}, y ${v('v')}² + 3(${v('u')}/3)² = ${v('p')}.`] } },

    { id: 'xy', group: 'one', make: form((x, y) => x * x + x * y + y * y, (x, y) => `${x}² + ${x}·${y} + ${y}²`),
      title: { en: 'x² + xy + y²', es: 'x² + xy + y²' },
      desc: { en: 'Aggiungi il prodotto dei due numeri.', es: 'Suma el producto de los dos números.' },
      why: {
        en: [`${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} − ${v('y')})² + 3${v('x')}${v('y')} ≡ (${v('x')} − ${v('y')})² (mod 3), quindi di nuovo un primo diverso da 3 è ≡ 1 (mod 3).`,
             `In realtà questa pagina è la pagina di ${v('x')}² + 3${v('y')}². In un verso: ${v('x')}² + 3${v('y')}² = (${v('x')} − ${v('y')})² + (${v('x')} − ${v('y')})(2${v('y')}) + (2${v('y')})².`,
             `Nell'altro verso: se ${v('y')} è pari, ${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} + ${v('y')}/2)² + 3(${v('y')}/2)². Se ${v('x')} e ${v('y')} sono entrambi dispari, sostituisci ${v('y')} con −${v('x')} − ${v('y')}, che è pari e dà lo stesso valore. Due formule, una pagina.`],
        es: [`${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} − ${v('y')})² + 3${v('x')}${v('y')} ≡ (${v('x')} − ${v('y')})² (mód 3), así que otra vez un primo distinto de 3 es ≡ 1 (mód 3).`,
             `De hecho esta página es la de ${v('x')}² + 3${v('y')}². En un sentido: ${v('x')}² + 3${v('y')}² = (${v('x')} − ${v('y')})² + (${v('x')} − ${v('y')})(2${v('y')}) + (2${v('y')})².`,
             `En el otro: si ${v('y')} es par, ${v('x')}² + ${v('x')}${v('y')} + ${v('y')}² = (${v('x')} + ${v('y')}/2)² + 3(${v('y')}/2)². Si ${v('x')} y ${v('y')} son impares, cambia ${v('y')} por −${v('x')} − ${v('y')}, que es par y da el mismo valor. Dos fórmulas, una página.`] } },

    { id: 'diff', group: 'one', make: form((x, y) => x > y ? x * x - y * y : 0, (x, y) => `${x}² − ${y}²`, 0, 0, true),
      title: { en: 'x² − y²', es: 'x² − y²' },
      desc: { en: 'Sottrai invece di sommare (x più grande di y).', es: 'Resta en lugar de sumar (x mayor que y).' },
      why: {
        en: [`Ogni primo dispari è differenza di due quadrati consecutivi: ${v('p')} = ((${v('p')} + 1)/2)² − ((${v('p')} − 1)/2)². Per esempio 13 = 7² − 6².`,
             `2 no: ${v('x')}² − ${v('y')}² = (${v('x')} − ${v('y')})(${v('x')} + ${v('y')}), e i due fattori hanno la stessa parità, quindi il prodotto è dispari o multiplo di 4.`,
             `Quindi la pagina contiene tutti i primi dispari. Un segno meno apre la porta a tutti tranne il 2: la sottrazione non ha nessuna condizione «${v('p')} ≡ 1 (mod 4)».`],
        es: [`Todo primo impar es diferencia de dos cuadrados consecutivos: ${v('p')} = ((${v('p')} + 1)/2)² − ((${v('p')} − 1)/2)². Por ejemplo 13 = 7² − 6².`,
             `El 2 no: ${v('x')}² − ${v('y')}² = (${v('x')} − ${v('y')})(${v('x')} + ${v('y')}), y los dos factores tienen la misma paridad, así que el producto es impar o múltiplo de 4.`,
             `Así que la página es la de todos los primos impares. Un signo menos abre la puerta para todos menos el 2: la resta no tiene ninguna condición "${v('p')} ≡ 1 (mód 4)".`] } },

    { id: 'three', group: 'one', make: three,
      title: { en: 'x² + y² + z²', es: 'x² + y² + z²' },
      desc: { en: 'Tre quadrati invece di due.', es: 'Tres cuadrados en lugar de dos.' },
      why: {
        en: [`Sull'orologio da 8 i quadrati sono 0, 1 e 4 (controlla da 0² a 7²). Tre di loro sommati danno 0, 1, 2, 3, 4, 5 o 6, mai 7. Quindi nessun numero ≡ 7 (mod 8) è somma di tre quadrati: mancano 7, 23, 31, 47, 71.`,
             `Tutti gli altri primi compaiono. È un teorema di Legendre (1798) e Gauss (1801): un numero è somma di tre quadrati esattamente quando non è della forma 4${v('ᵃ')}(8${v('b')} + 7). La sua dimostrazione è più lunga di questo libro.`,
             `E con quattro quadrati, ogni numero in assoluto è una somma (Lagrange, 1770). Due quadrati hanno bisogno del Libro; quattro non hanno bisogno di niente.`],
        es: [`Los cuadrados en el reloj de 8 son 0, 1 y 4 (revisa de 0² a 7²). Tres de ellos suman 0, 1, 2, 3, 4, 5 o 6, nunca 7. Así que ningún número ≡ 7 (mód 8) es suma de tres cuadrados: faltan 7, 23, 31, 47, 71.`,
             `Todos los demás primos aparecen. Es un teorema de Legendre (1798) y Gauss (1801): un número es suma de tres cuadrados exactamente cuando no es de la forma 4${v('ᵃ')}(8${v('b')} + 7). Su demostración es más larga que este libro.`,
             `Y con cuatro cuadrados, todo número es una suma (Lagrange, 1770). Dos cuadrados necesitan el Libro; cuatro no necesitan nada.`] } },

    { id: 'x3pos', group: 'two', make: form((x, y) => x * x + 3 * y * y, (x, y) => `${x}² + 3·${y}²`, 1, 1),
      title: { en: 'x² + 3y², e niente zeri', es: 'x² + 3y², y sin ceros' },
      desc: { en: 'Due cambiamenti: il coefficiente 3, e x e y devono essere entrambi almeno 1.', es: 'Dos cambios: el coeficiente 3, y x, y tienen que ser al menos 1.' },
      why: {
        en: [`Parti dalla pagina di ${v('x')}² + 3${v('y')}²: 3 e i primi ≡ 1 (mod 3).`,
             `3 = 0² + 3 · 1² richiede ${v('x')} = 0, e ${v('x')}² + 3${v('y')}² = 3 con ${v('x')} ≥ 1 è impossibile. Quindi il 3 esce.`,
             `Qualsiasi altro primo ${v('p')} = ${v('x')}² + 3${v('y')}² ha già ${v('x')} ≥ 1 (altrimenti 3 | ${v('p')}) e ${v('y')} ≥ 1 (un primo non è un quadrato). La pagina è esattamente quella dei primi ≡ 1 (mod 3): 7, 13, 19, 31, …`],
        es: [`Parte de la página de ${v('x')}² + 3${v('y')}²: el 3 y los primos ≡ 1 (mód 3).`,
             `3 = 0² + 3 · 1² necesita ${v('x')} = 0, y ${v('x')}² + 3${v('y')}² = 3 con ${v('x')} ≥ 1 es imposible. Así que el 3 sale.`,
             `Cualquier otro primo ${v('p')} = ${v('x')}² + 3${v('y')}² ya tiene ${v('x')} ≥ 1 (si no, 3 | ${v('p')}) y ${v('y')} ≥ 1 (un primo no es un cuadrado). La página es exactamente la de los primos ≡ 1 (mód 3): 7, 13, 19, 31, …`] } }
  ];

  const el = document.getElementById('whatif-door');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'door', max: 72, cols: [2, 3, 4, 6, 8, 12], defaultCols: 4,
    setName: { en: 'pagina della porta', es: 'la página de la puerta' },
    intro: { en: 'Il custode del Caveau annota ogni primo fino a 72 che la formula della porta può produrre. Per la porta ' + v('x') + '² + ' + v('y') + '² (0 compreso) la pagina è 2, 5, 13, 17, 29, 37, 41, 53, 61. Cambia la formula. Quali primi finiscono nella nuova pagina?',
             es: 'El guardián de la Bóveda anota cada primo hasta 72 que la fórmula de la puerta puede formar. Para la puerta ' + v('x') + '² + ' + v('y') + '² (se vale el 0) la página es 2, 5, 13, 17, 29, 37, 41, 53, 61. Cambia la fórmula. ¿Qué primos caen en la nueva página?' },
    base: { en: 'La porta: primi ' + v('p') + ' = ' + v('x') + '² + ' + v('y') + '² con ' + v('x') + ', ' + v('y') + ' ≥ 0.',
            es: 'La puerta: primos ' + v('p') + ' = ' + v('x') + '² + ' + v('y') + '² con ' + v('x') + ', ' + v('y') + ' ≥ 0.' },
    rules,
    reverse: { options: ['base', 'x4', 'x2', 'x3', 'xy', 'diff', 'three', 'x3pos'],
               pages: ['x4', 'x3', 'diff', 'three', 'x2'] }
  });
})();
