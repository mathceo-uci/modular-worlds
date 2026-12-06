/* Chapter 8 "What if?" lab: change the lighthouse lamp and watch when it comes home. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  // exponents k = 1..max with a^k ≡ t (mod m)
  const lamp = (a, m, t = 1) => max => {
    const out = []; let p = 1;
    for (let k = 1; k <= max; k++) { p = (p * a) % m; if (p === t % m) out.push({ w: k, show: `${a}${sup(k)} ≡ ${t} (mod ${m}), quindi k` }); }
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: lamp(2, 7),
      title: { en: 'La lampada originale', es: 'La lámpara original' },
      desc: { en: 'Moltiplica per 2 sull\'orologio da 7; la pagina elenca i k con 2ᵏ ≡ 1.', es: 'Multiplica por 2 en el reloj de 7; la página anota los k con 2ᵏ ≡ 1.' } },

    { id: 'm9', group: 'one', make: lamp(2, 9),
      title: { en: 'Un orologio da 9', es: 'Un reloj de 9' },
      desc: { en: 'Si moltiplica sempre per 2, ma sull\'orologio da 9.', es: 'Sigue multiplicando por 2, pero en el reloj de 9.' },
      why: {
        en: [`Potenze di 2 sull'orologio da 9: 2, 4, 8, 7, 5, 1. La lampada torna a casa dopo 6 passi, quindi ord₉(2) = 6.`,
             `Per il Teorema 8.2, 2${v('ᵏ')} ≡ 1 esattamente quando 6 | ${v('k')}: la pagina è 6, 12, 18, …`,
             `Perché 6? L'orologio da 9 ha φ(9) = 6 unità, e l'ordine divide φ(9) (Euler, Teorema 8.6). Qui le usa tutte: 2 è una radice primitiva mod 9.`],
        es: [`Potencias de 2 en el reloj de 9: 2, 4, 8, 7, 5, 1. La lámpara vuelve a casa en 6 pasos: ord₉(2) = 6.`,
             `Por el Teorema 8.2, 2${v('ᵏ')} ≡ 1 exactamente cuando 6 | ${v('k')}: la página es 6, 12, 18, …`,
             `¿Por qué 6? El reloj de 9 tiene φ(9) = 6 unidades, y el orden divide a φ(9) (Euler, Teorema 8.6). Aquí las usa todas: 2 es raíz primitiva módulo 9.`] } },

    { id: 'm11', group: 'one', make: lamp(2, 11),
      title: { en: 'Un orologio da 11', es: 'Un reloj de 11' },
      desc: { en: 'Si moltiplica sempre per 2, ma sull\'orologio da 11.', es: 'Sigue multiplicando por 2, pero en el reloj de 11.' },
      why: {
        en: [`Fermat (Teorema 8.3): 2¹⁰ ≡ 1 (mod 11), quindi l'ordine divide 10: è 1, 2, 5 o 10.`,
             `2² = 4 e 2⁵ = 32 ≡ 10, nessuno dei due è 1. Quindi ord₁₁(2) = 10, e la pagina è fatta di tutti i multipli di 10.`,
             `Prova a immaginare 10 colonne: ogni numero della pagina finisce con 0.`],
        es: [`Fermat (Teorema 8.3): 2¹⁰ ≡ 1 (mód 11), así que el orden divide a 10: es 1, 2, 5 o 10.`,
             `2² = 4 y 2⁵ = 32 ≡ 10; ninguno es 1. Así que ord₁₁(2) = 10, y la página son los múltiplos de 10.`,
             `Imagina 10 columnas: todo número de la página termina en 0.`] } },

    { id: 'm15', group: 'one', make: lamp(2, 15),
      title: { en: 'Un orologio da 15', es: 'Un reloj de 15' },
      desc: { en: 'Si moltiplica sempre per 2, ma sull\'orologio da 15, che non è primo.', es: 'Sigue multiplicando por 2, pero en el reloj de 15, que no es primo.' },
      why: {
        en: [`Potenze di 2 sull'orologio da 15: 2, 4, 8, 1. Quindi ord₁₅(2) = 4 e la pagina è 4, 8, 12, …`,
             `Nota che 4 ∤ 14 = 15 − 1: su un orologio composto, «${v('m')} − 1» è l'esponente sbagliato. Però 4 | φ(15) = 8 (Teorema 8.6).`,
             `Dividi l'orologio (Capitolo 7): ord₃(2) = 2 e ord₅(2) = 4, e la lampada è a casa sull'orologio da 15 esattamente quando è a casa su entrambi: mcm(2, 4) = 4.`],
        es: [`Potencias de 2 en el reloj de 15: 2, 4, 8, 1. Así que ord₁₅(2) = 4 y la página es 4, 8, 12, …`,
             `Fíjate: 4 ∤ 14 = 15 − 1. En un reloj compuesto, “${v('m')} − 1” no es el exponente correcto. Pero 4 | φ(15) = 8 (Teorema 8.6).`,
             `Divide el reloj (Capítulo 7): ord₃(2) = 2 y ord₅(2) = 4, y la lámpara está en casa en el reloj de 15 cuando lo está en los dos: mcm(2, 4) = 4.`] } },

    { id: 'a3', group: 'one', make: lamp(3, 7),
      title: { en: 'Moltiplica per 3', es: 'Multiplica por 3' },
      desc: { en: 'Di nuovo sull\'orologio da 7, ma la lampada moltiplica per 3.', es: 'De vuelta en el reloj de 7, pero la lámpara multiplica por 3.' },
      why: {
        en: [`Potenze di 3 sull'orologio da 7: 3, 2, 6, 4, 5, 1. Tutte le tacche non nulle, poi a casa: ord₇(3) = 6.`,
             `La pagina è fatta dei multipli di 6. Fermat aveva promesso 3⁶ ≡ 1; qui 6 è anche la prima volta.`,
             `Una lampada che visita tutte le tacche non nulle è una <b>radice primitiva</b>. 2 non lo è mod 7 (visita solo 2, 4, 1); 3 sì.`],
        es: [`Potencias de 3 en el reloj de 7: 3, 2, 6, 4, 5, 1. Todas las marcas no nulas, y a casa: ord₇(3) = 6.`,
             `La página son los múltiplos de 6. Fermat prometía 3⁶ ≡ 1; aquí 6 es además la primera vez.`,
             `Una lámpara que visita todas las marcas no nulas es una <b>raíz primitiva</b>. 2 no lo es módulo 7 (solo visita 2, 4, 1); 3 sí.`] } },

    { id: 'a6', group: 'one', make: lamp(6, 7),
      title: { en: 'Moltiplica per 6', es: 'Multiplica por 6' },
      desc: { en: 'Sull\'orologio da 7, moltiplica per 6.', es: 'En el reloj de 7, multiplica por 6.' },
      why: {
        en: [`6 ≡ −1 (mod 7), quindi 6${v('ᵏ')} ≡ (−1)${v('ᵏ')}: 1 quando ${v('k')} è pari, 6 quando ${v('k')} è dispari.`,
             `La pagina è fatta di tutti i numeri pari: ord₇(6) = 2.`,
             `Su qualsiasi orologio, −1 ha ordine 2. Su un orologio primo è l'unica tacca di ordine 2 (Capitolo 6, problema da Navigatore 3).`],
        es: [`6 ≡ −1 (mód 7), así que 6${v('ᵏ')} ≡ (−1)${v('ᵏ')}: 1 si ${v('k')} es par, 6 si ${v('k')} es impar.`,
             `La página son todos los pares: ord₇(6) = 2.`,
             `En cualquier reloj, −1 tiene orden 2. En un reloj primo es la única marca de orden 2 (Capítulo 6, problema Navegante 3).`] } },

    { id: 't2', group: 'one', make: lamp(2, 7, 2),
      title: { en: 'Aspetta il 2 invece dell\'1', es: 'Espera el 2 en lugar del 1' },
      desc: { en: '2 sull\'orologio da 7, ma la pagina elenca i k con 2ᵏ ≡ 2.', es: '2 en el reloj de 7, pero la página anota los k con 2ᵏ ≡ 2.' },
      why: {
        en: [`2${v('ᵏ')} ≡ 2 vuol dire 2${v('ᵏ')}⁻¹ ≡ 1 (si cancella un 2, ed è permesso perché MCD(2, 7) = 1, Corollario 6.6).`,
             `Quindi ${v('k')} − 1 è un multiplo di 3: la pagina è 1, 4, 7, …, resto 1 nella divisione per 3.`,
             `Aspettare una tacca diversa sposta la pagina, ma il passo è sempre l'ordine.`],
        es: [`2${v('ᵏ')} ≡ 2 quiere decir 2${v('ᵏ')}⁻¹ ≡ 1 (cancela un 2, permitido porque mcd(2, 7) = 1, Corolario 6.6).`,
             `Así que ${v('k')} − 1 es múltiplo de 3: la página es 1, 4, 7, …, residuo 1 al dividir entre 3.`,
             `Esperar otra marca desplaza la página, pero el salto sigue siendo el orden.`] } },

    { id: 't3', group: 'one', make: lamp(2, 7, 3),
      title: { en: 'Aspetta il 3', es: 'Espera el 3' },
      desc: { en: '2 sull\'orologio da 7, e la pagina elenca i k con 2ᵏ ≡ 3.', es: '2 en el reloj de 7, y la página anota los k con 2ᵏ ≡ 3.' },
      why: {
        en: [`La lampada visita solo 2, 4, 1, 2, 4, 1, …: si ripete con periodo 3.`,
             `3 non è in quella lista, quindi la pagina è vuota, per ogni ${v('k')}, non solo fino a 72.`,
             `Una lampada che non è una radice primitiva lascia alcune tacche al buio. Quali tacche accende una lampada è una domanda per il Capitolo 9: lì, una lampada difficile da invertire custodisce segreti.`],
        es: [`La lámpara solo visita 2, 4, 1, 2, 4, 1, …: se repite con periodo 3.`,
             `El 3 no está en la lista, así que la página está vacía para todo ${v('k')}, no solo hasta 72.`,
             `Una lámpara que no es raíz primitiva deja marcas a oscuras. Qué marcas ilumina una lámpara es una pregunta del Capítulo 9: allí, una lámpara difícil de deshacer guarda secretos.`] } },

    { id: 'a3m11', group: 'two', make: lamp(3, 11),
      title: { en: 'Moltiplica per 3 sull\'orologio da 11', es: 'Multiplica por 3 en el reloj de 11' },
      desc: { en: 'Cambia sia il moltiplicatore sia l\'orologio.', es: 'Cambia el multiplicador y el reloj.' },
      why: {
        en: [`L'ordine divide 10 (Fermat), quindi è 1, 2, 5 o 10.`,
             `3² = 9, e 3⁵ = 243 = 22·11 + 1. Quindi ord₁₁(3) = 5: la pagina è fatta dei multipli di 5.`,
             `Stesso orologio di «Un orologio da 11», lampada diversa, ordine diverso: l'ordine appartiene alla coppia (${v('a')}, ${v('m')}).`],
        es: [`El orden divide a 10 (Fermat), así que es 1, 2, 5 o 10.`,
             `3² = 9, y 3⁵ = 243 = 22·11 + 1. Así que ord₁₁(3) = 5: la página son los múltiplos de 5.`,
             `El mismo reloj que «Un reloj de 11», otra lámpara, otro orden: el orden es del par (${v('a')}, ${v('m')}).`] } },

    { id: 'm21', group: 'two', make: lamp(2, 21),
      title: { en: 'Un orologio da 21', es: 'Un reloj de 21' },
      desc: { en: '2 sull\'orologio da 21 = 3 · 7.', es: '2 en el reloj de 21 = 3 · 7.' },
      why: {
        en: [`Dividi l'orologio (Capitolo 7): 2${v('ᵏ')} ≡ 1 (mod 21) esattamente quando vale mod 3 e mod 7.`,
             `ord₃(2) = 2 e ord₇(2) = 3, quindi ${v('k')} deve essere multiplo di 2 e di 3: di mcm(2, 3) = 6.`,
             `L'esponente di Euler è φ(21) = 12, ma la lampada è già a casa a 6. L'ordine divide φ(${v('m')}); non è detto che sia uguale.`],
        es: [`Divide el reloj (Capítulo 7): 2${v('ᵏ')} ≡ 1 (mód 21) exactamente cuando se cumple módulo 3 y módulo 7.`,
             `ord₃(2) = 2 y ord₇(2) = 3, así que ${v('k')} debe ser múltiplo de 2 y de 3: de mcm(2, 3) = 6.`,
             `El exponente de Euler es φ(21) = 12, pero la lámpara ya está en casa en 6. El orden divide a φ(${v('m')}); no tiene por qué ser igual.`] } },

    { id: 'dec13', group: 'two', make: lamp(10, 13),
      title: { en: 'Moltiplica per 10 sull\'orologio da 13', es: 'Multiplica por 10 en el reloj de 13' },
      desc: { en: 'La lampada della divisione in colonna: 1/13 scritto come numero decimale.', es: 'La lámpara de la división larga: 1/13 escrito en decimal.' },
      why: {
        en: [`Potenze di 10 sull'orologio da 13: 10, 9, 12, 3, 4, 1. Quindi ord₁₃(10) = 6, e la pagina è fatta dei multipli di 6.`,
             `La divisione in colonna di 1 per 13 moltiplica il resto per 10 a ogni passo, quindi le cifre si ripetono quando il resto torna a 1: 1/13 = 0,076923 076923 …, periodo 6.`,
             `In generale, per un primo ${v('p')} diverso da 2 e 5, il periodo di 1/${v('p')} è ord${v('ₚ')}(10), e divide ${v('p')} − 1.`],
        es: [`Potencias de 10 en el reloj de 13: 10, 9, 12, 3, 4, 1. Así que ord₁₃(10) = 6, y la página son los múltiplos de 6.`,
             `La división larga de 1 entre 13 multiplica el resto por 10 en cada paso, así que las cifras se repiten cuando el resto vuelve a 1: 1/13 = 0,076923 076923 …, periodo 6.`,
             `En general, para un primo ${v('p')} distinto de 2 y 5, el periodo de 1/${v('p')} es ord${v('ₚ')}(10), y divide a ${v('p')} − 1.`] } }
  ];

  const el = document.getElementById('whatif-lamp');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'lamp', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 6,
    setName: { en: 'la nuova pagina del diario di bordo', es: 'la página de la bitácora' },
    intro: { en: 'Il guardiano del faro annota ogni passo ' + v('k') + ', da 1 a 72, in cui la lampada torna alla tacca 1. La lampada originale moltiplica per 2 sull\'orologio da 7: 2, 4, 1, 2, 4, 1, … quindi la pagina è 3, 6, 9, … Cambia una cosa della lampada. Che cosa succede alla pagina?',
             es: 'El farero anota cada paso ' + v('k') + ', del 1 al 72, en que la lámpara vuelve a la marca 1. La lámpara original multiplica por 2 en el reloj de 7: 2, 4, 1, 2, 4, 1, … así que la página es 3, 6, 9, … Cambia una cosa de la lámpara. ¿Qué le pasa a la página?' },
    base: { en: 'La lampada parte dalla tacca 1 dell\'orologio da 7 e moltiplica per 2 a ogni passo. La pagina elenca i passi ' + v('k') + ' con 2' + '<sup>' + v('k') + '</sup> ≡ 1 (mod 7).',
            es: 'La lámpara empieza en la marca 1 del reloj de 7 y multiplica por 2 en cada paso. La página anota los pasos ' + v('k') + ' con 2' + '<sup>' + v('k') + '</sup> ≡ 1 (mód 7).' },
    rules,
    reverse: { options: ['base', 'm9', 'm11', 'm15', 'a3', 'a6', 't2', 't3', 'm21', 'dec13'],
               pages: ['m15', 'a6', 't2', 'm11', 'm21', 'a3', 'base'] }
  });
})();
