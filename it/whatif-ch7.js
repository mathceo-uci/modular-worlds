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
      title: { en: 'Il registro originale', es: 'El registro original' },
      desc: { en: 'Quadranti da 4 e da 6 tacche, entrambi su 1.', es: 'Diales de 4 y 6 marcas, los dos en 1.' } },

    { id: 'b3', group: 'one', make: days([[1, 4], [3, 6]]),
      title: { en: 'Il quadrante da 6 segna 3', es: 'El dial de 6 marca 3' },
      desc: { en: 'Stessi quadranti. Quello da 4 segna ancora 1, ma quello da 6 segna 3.', es: 'Los mismos diales. El de 4 sigue en 1, pero el de 6 marca 3.' },
      why: {
        en: [`MCD(4, 6) = 2 divide 1 − 3 = −2, quindi per il Teorema 7.3 i giorni esistono, e formano una sola classe mod mcm(4, 6) = 12.`,
             `Trovane uno: i giorni ≡ 3 (mod 6) sono 3, 9, 15, … e 9 = 4·2 + 1. Quindi ${v('x')} ≡ 9 (mod 12): 9, 21, 33, …`,
             `Il passo non è cambiato (sempre 12): cambiare una tacca fa solo scorrere la classe lungo l'orologio da 12.`],
        es: [`mcd(4, 6) = 2 divide a 1 − 3 = −2, así que por el Teorema 7.3 hay días, y forman una clase módulo mcm(4, 6) = 12.`,
             `Busca uno: los días ≡ 3 (mód 6) son 3, 9, 15, … y 9 = 4·2 + 1. Entonces ${v('x')} ≡ 9 (mód 12): 9, 21, 33, …`,
             `El salto no cambió (sigue siendo 12): cambiar una marca solo desliza la clase en el reloj de 12.`] } },

    { id: 'b2', group: 'one', make: days([[1, 4], [2, 6]]),
      title: { en: 'Il quadrante da 6 segna 2', es: 'El dial de 6 marca 2' },
      desc: { en: 'Stessi quadranti. Quello da 4 segna 1, quello da 6 segna 2.', es: 'Los mismos diales. El de 4 marca 1 y el de 6 marca 2.' },
      why: {
        en: [`Un giorno con 1 sul quadrante da 4 è dispari. Un giorno con 2 sul quadrante da 6 è pari.`,
             `Nessun giorno è entrambe le cose: la pagina è vuota, per sempre, non solo fino a 72.`,
             `Il Teorema 7.3 dice la stessa cosa: MCD(4, 6) = 2 non divide 1 − 2.`],
        es: [`Un día con 1 en el dial de 4 es impar. Un día con 2 en el dial de 6 es par.`,
             `Ningún día es las dos cosas: la página está vacía para siempre, no solo hasta 72.`,
             `El Teorema 7.3 dice lo mismo: mcd(4, 6) = 2 no divide a 1 − 2.`] } },

    { id: 'n5', group: 'one', make: days([[1, 4], [1, 5]]),
      title: { en: 'Un quadrante da 5 al posto di quello da 6', es: 'Un dial de 5 en lugar del de 6' },
      desc: { en: 'Quadranti da 4 e da 5 tacche, entrambi su 1.', es: 'Diales de 4 y 5 marcas, los dos en 1.' },
      why: {
        en: [`MCD(4, 5) = 1, quindi per il Teorema cinese del resto (7.2) c'è esattamente un giorno ogni 20.`,
             `${v('x')} = 1 funziona, quindi i giorni sono ${v('x')} ≡ 1 (mod 20): 1, 21, 41, 61.`,
             `Sostituire il 6 con il 5 ha reso i quadranti senza fattori in comune, e il passo è cresciuto da 12 a 20 = 4 · 5.`],
        es: [`mcd(4, 5) = 1, así que por el Teorema Chino del Resto (7.2) hay exactamente un día de cada 20.`,
             `${v('x')} = 1 funciona, así que los días son ${v('x')} ≡ 1 (mód 20): 1, 21, 41, 61.`,
             `Al cambiar 6 por 5 los diales ya no comparten nada, y el salto creció de 12 a 20 = 4 · 5.`] } },

    { id: 'n8', group: 'one', make: days([[1, 4], [1, 8]]),
      title: { en: 'Un quadrante da 8 al posto di quello da 6', es: 'Un dial de 8 en lugar del de 6' },
      desc: { en: 'Quadranti da 4 e da 8 tacche, entrambi su 1.', es: 'Diales de 4 y 8 marcas, los dos en 1.' },
      why: {
        en: [`Se ${v('x')} ≡ 1 (mod 8), allora ${v('x')} − 1 è un multiplo di 8, quindi anche di 4: il quadrante da 4 segna 1 automaticamente.`,
             `Quindi il quadrante da 4 non aggiunge niente, e i giorni sono ${v('x')} ≡ 1 (mod 8): 1, 9, 17, …`,
             `Nel Teorema 7.3: mcm(4, 8) = 8. Quando un quadrante divide l'altro, decide tutto il quadrante più grande.`],
        es: [`Si ${v('x')} ≡ 1 (mód 8), entonces ${v('x')} − 1 es múltiplo de 8, y también de 4: el dial de 4 marca 1 solo.`,
             `El dial de 4 no añade nada, y los días son ${v('x')} ≡ 1 (mód 8): 1, 9, 17, …`,
             `En el Teorema 7.3: mcm(4, 8) = 8. Cuando un dial divide al otro, el dial grande lo decide todo.`] } },

    { id: 'n9', group: 'one', make: days([[1, 4], [1, 9]]),
      title: { en: 'Un quadrante da 9 al posto di quello da 6', es: 'Un dial de 9 en lugar del de 6' },
      desc: { en: 'Quadranti da 4 e da 9 tacche, entrambi su 1.', es: 'Diales de 4 y 9 marcas, los dos en 1.' },
      why: {
        en: [`MCD(4, 9) = 1, quindi c'è un giorno ogni 36 (Teorema 7.2).`,
             `${v('x')} = 1 funziona, quindi fino a 72 i giorni sono 1 e 37: ${v('x')} ≡ 1 (mod 36).`,
             `La pagina si è svuotata: una griglia di 72 mostra solo due giorni. Una congettura costruita su due esempi è fragile; è il teorema che la rende sicura.`],
        es: [`mcd(4, 9) = 1, así que hay un día de cada 36 (Teorema 7.2).`,
             `${v('x')} = 1 funciona, así que los días hasta 72 son 1 y 37: ${v('x')} ≡ 1 (mód 36).`,
             `La página quedó casi vacía: una cuadrícula de 72 muestra solo dos días. Una conjetura con dos ejemplos es frágil; el teorema es lo que la hace segura.`] } },

    { id: 'n5b3', group: 'two', make: days([[1, 4], [3, 5]]),
      title: { en: 'Un quadrante da 5 che segna 3', es: 'Un dial de 5 que marca 3' },
      desc: { en: 'Quadranti da 4 e da 5. Quello da 4 segna 1, quello da 5 segna 3.', es: 'Diales de 4 y 5. El de 4 marca 1 y el de 5 marca 3.' },
      why: {
        en: [`MCD(4, 5) = 1: un giorno ogni 20.`,
             `Bézout: 4·(−1) + 5·1 = 1. The piece 5 is ≡ 1 (mod 4) and ≡ 0 (mod 5); the piece −4 is ≡ 0 (mod 4) and ≡ 1 (mod 5).`,
             `${v('x')} = 1·5 + 3·(−4) = −7 ≡ 13 (mod 20). Verifica: 13 = 4·3 + 1 = 5·2 + 3. I giorni sono 13, 33, 53.`],
        es: [`mcd(4, 5) = 1: un día de cada 20.`,
             `Bézout: 4·(−1) + 5·1 = 1. La pieza 5 es ≡ 1 (mód 4) y ≡ 0 (mód 5); la pieza −4 es ≡ 0 (mód 4) y ≡ 1 (mód 5).`,
             `${v('x')} = 1·5 + 3·(−4) = −7 ≡ 13 (mód 20). Comprueba: 13 = 4·3 + 1 = 5·2 + 3. Los días son 13, 33, 53.`] } },

    { id: 'three', group: 'two', make: days([[1, 4], [1, 6], [1, 3]]),
      title: { en: 'Aggiungi un quadrante da 3 che segna 1', es: 'Añade un dial de 3 en 1' },
      desc: { en: 'Lascia i quadranti da 4 e da 6 su 1, e aggiungi un terzo quadrante da 3 tacche, anche lui su 1.', es: 'Deja los diales de 4 y 6 en 1, y añade un tercer dial de 3 marcas, también en 1.' },
      why: {
        en: [`Un giorno con 1 sul quadrante da 6 segna già 1 su quello da 3, perché 3 | 6.`,
             `Quindi il terzo quadrante non cambia niente: i giorni sono ancora ${v('x')} ≡ 1 (mod 12).`,
             `Un terzo orologio aiuta solo se porta un fattore nuovo. Ecco perché il Corollario 7.4 chiede orologi a due a due coprimi.`],
        es: [`Un día con 1 en el dial de 6 ya marca 1 en el dial de 3, porque 3 | 6.`,
             `El tercer dial no cambia nada: los días siguen siendo ${v('x')} ≡ 1 (mód 12).`,
             `Un tercer reloj solo ayuda si trae un factor nuevo. Por eso el Corolario 7.4 pide relojes coprimos dos a dos.`] } },

    { id: 'n10b4', group: 'two', make: days([[1, 4], [4, 10]]),
      title: { en: 'Un quadrante da 10 che segna 4', es: 'Un dial de 10 que marca 4' },
      desc: { en: 'Quadranti da 4 e da 10. Quello da 4 segna 1, quello da 10 segna 4.', es: 'Diales de 4 y 10. El de 4 marca 1 y el de 10 marca 4.' },
      why: {
        en: [`Dispari sul quadrante da 4, pari su quello da 10 (4 è pari e 10 è pari).`,
             `MCD(4, 10) = 2 non divide 1 − 4 = −3: nessun giorno, mai, per il Teorema 7.3.`,
             `La stessa pagina vuota di «Il quadrante da 6 segna 2», da una regola diversa.`],
        es: [`Impar en el dial de 4, par en el dial de 10 (4 es par y 10 es par).`,
             `mcd(4, 10) = 2 no divide a 1 − 4 = −3: ningún día, por el Teorema 7.3.`,
             `La misma página vacía que «El dial de 6 marca 2», con otra regla.`] } }
  ];

  const el = document.getElementById('whatif-ledger');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'ledger', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 12,
    setName: { en: 'la nuova pagina del registro', es: 'la página del registro' },
    intro: { en: 'Il registro del porto elenca i giorni, da 1 a 72, in cui una torre mostra una certa coppia di tacche. Sulla pagina originale il quadrante da 4 e quello da 6 segnano entrambi 1: i giorni ' + v('x') + ' ≡ 1 (mod 12), dove il Libro dell\'Acqua incontra il Libro dell\'Ammoniaca. Riscrivi una voce del registro. Che cosa succede alla pagina?',
             es: 'El registro del puerto anota los días, del 1 al 72, en que una torre marca un par dado. En la página original el dial de 4 y el de 6 marcan 1: los días ' + v('x') + ' ≡ 1 (mód 12), donde el Libro del Agua se encuentra con el Libro del Amoníaco. Reescribe una entrada del registro. ¿Qué le pasa a la página?' },
    base: { en: 'Una torre con un quadrante da 4 e uno da 6. Il giorno 0 mostra (0, 0) e ogni giorno entrambi i quadranti avanzano di una tacca. La pagina elenca i giorni che mostrano 1 su entrambi i quadranti.',
            es: 'Una torre con un dial de 4 y otro de 6. El día 0 marca (0, 0) y cada día los dos diales avanzan una marca. La página anota los días que marcan 1 en los dos diales.' },
    rules,
    reverse: { options: ['base', 'b3', 'b2', 'n5', 'n8', 'n9', 'three', 'n10b4'],
               pages: ['n5', 'b3', 'n8', 'three', 'b2', 'n9'] }
  });
})();
