/* Chapter 8 "What if?" lab: change the lighthouse lamp and watch when it comes home. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  // exponents k = 1..max with a^k ≡ t (mod m)
  const lamp = (a, m, t = 1) => max => {
    const out = []; let p = 1;
    for (let k = 1; k <= max; k++) { p = (p * a) % m; if (p === t % m) out.push({ w: k, show: `${a}${sup(k)} ≡ ${t} (mod ${m}), então k` }); }
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: lamp(2, 7),
      title: { en: 'A lâmpada original', es: 'La lámpara original' },
      desc: { en: 'Multiplique por 2 no relógio de 7; a página lista os k com 2ᵏ ≡ 1.', es: 'Multiplica por 2 en el reloj de 7; la página anota los k con 2ᵏ ≡ 1.' } },

    { id: 'm9', group: 'one', make: lamp(2, 9),
      title: { en: 'Um relógio de 9', es: 'Un reloj de 9' },
      desc: { en: 'Continue multiplicando por 2, mas no relógio de 9.', es: 'Sigue multiplicando por 2, pero en el reloj de 9.' },
      why: {
        en: [`Potências de 2 no relógio de 9: 2, 4, 8, 7, 5, 1. A lâmpada volta para casa depois de 6 passos, então ord₉(2) = 6.`,
             `Pelo Teorema 8.2, 2${v('ᵏ')} ≡ 1 exatamente quando 6 | ${v('k')}: a página é 6, 12, 18, …`,
             `Por que 6? O relógio de 9 tem φ(9) = 6 unidades, e a ordem divide φ(9) (Euler, Teorema 8.6). Aqui ela usa todas: 2 é uma raiz primitiva mod 9.`],
        es: [`Potencias de 2 en el reloj de 9: 2, 4, 8, 7, 5, 1. La lámpara vuelve a casa en 6 pasos: ord₉(2) = 6.`,
             `Por el Teorema 8.2, 2${v('ᵏ')} ≡ 1 exactamente cuando 6 | ${v('k')}: la página es 6, 12, 18, …`,
             `¿Por qué 6? El reloj de 9 tiene φ(9) = 6 unidades, y el orden divide a φ(9) (Euler, Teorema 8.6). Aquí las usa todas: 2 es raíz primitiva módulo 9.`] } },

    { id: 'm11', group: 'one', make: lamp(2, 11),
      title: { en: 'Um relógio de 11', es: 'Un reloj de 11' },
      desc: { en: 'Continue multiplicando por 2, mas no relógio de 11.', es: 'Sigue multiplicando por 2, pero en el reloj de 11.' },
      why: {
        en: [`Fermat (Teorema 8.3): 2¹⁰ ≡ 1 (mod 11), então a ordem divide 10: é 1, 2, 5 ou 10.`,
             `2² = 4 e 2⁵ = 32 ≡ 10, nenhum dos dois é 1. Então ord₁₁(2) = 10, e a página é formada por todos os múltiplos de 10.`,
             `Imagine 10 colunas: todo número da página termina em 0.`],
        es: [`Fermat (Teorema 8.3): 2¹⁰ ≡ 1 (mód 11), así que el orden divide a 10: es 1, 2, 5 o 10.`,
             `2² = 4 y 2⁵ = 32 ≡ 10; ninguno es 1. Así que ord₁₁(2) = 10, y la página son los múltiplos de 10.`,
             `Imagina 10 columnas: todo número de la página termina en 0.`] } },

    { id: 'm15', group: 'one', make: lamp(2, 15),
      title: { en: 'Um relógio de 15', es: 'Un reloj de 15' },
      desc: { en: 'Continue multiplicando por 2, mas no relógio de 15, que não é primo.', es: 'Sigue multiplicando por 2, pero en el reloj de 15, que no es primo.' },
      why: {
        en: [`Potências de 2 no relógio de 15: 2, 4, 8, 1. Então ord₁₅(2) = 4 e a página é 4, 8, 12, …`,
             `Repare que 4 ∤ 14 = 15 − 1: num relógio composto, “${v('m')} − 1” é o expoente errado. Mas 4 | φ(15) = 8 (Teorema 8.6).`,
             `Divida o relógio (Capítulo 7): ord₃(2) = 2 e ord₅(2) = 4, e a lâmpada está em casa no relógio de 15 exatamente quando está em casa nos dois: mmc(2, 4) = 4.`],
        es: [`Potencias de 2 en el reloj de 15: 2, 4, 8, 1. Así que ord₁₅(2) = 4 y la página es 4, 8, 12, …`,
             `Fíjate: 4 ∤ 14 = 15 − 1. En un reloj compuesto, “${v('m')} − 1” no es el exponente correcto. Pero 4 | φ(15) = 8 (Teorema 8.6).`,
             `Divide el reloj (Capítulo 7): ord₃(2) = 2 y ord₅(2) = 4, y la lámpara está en casa en el reloj de 15 cuando lo está en los dos: mcm(2, 4) = 4.`] } },

    { id: 'a3', group: 'one', make: lamp(3, 7),
      title: { en: 'Multiplicar por 3', es: 'Multiplica por 3' },
      desc: { en: 'De volta ao relógio de 7, mas a lâmpada multiplica por 3.', es: 'De vuelta en el reloj de 7, pero la lámpara multiplica por 3.' },
      why: {
        en: [`Potências de 3 no relógio de 7: 3, 2, 6, 4, 5, 1. Todas as marcas não nulas, e depois casa: ord₇(3) = 6.`,
             `A página é formada pelos múltiplos de 6. Fermat prometeu 3⁶ ≡ 1; aqui 6 também é a primeira vez.`,
             `Uma lâmpada que visita todas as marcas não nulas é uma <b>raiz primitiva</b>. O 2 não é uma mod 7 (ele visita só 2, 4, 1); o 3 é.`],
        es: [`Potencias de 3 en el reloj de 7: 3, 2, 6, 4, 5, 1. Todas las marcas no nulas, y a casa: ord₇(3) = 6.`,
             `La página son los múltiplos de 6. Fermat prometía 3⁶ ≡ 1; aquí 6 es además la primera vez.`,
             `Una lámpara que visita todas las marcas no nulas es una <b>raíz primitiva</b>. 2 no lo es módulo 7 (solo visita 2, 4, 1); 3 sí.`] } },

    { id: 'a6', group: 'one', make: lamp(6, 7),
      title: { en: 'Multiplicar por 6', es: 'Multiplica por 6' },
      desc: { en: 'No relógio de 7, multiplique por 6.', es: 'En el reloj de 7, multiplica por 6.' },
      why: {
        en: [`6 ≡ −1 (mod 7), então 6${v('ᵏ')} ≡ (−1)${v('ᵏ')}: 1 quando ${v('k')} é par, 6 quando ${v('k')} é ímpar.`,
             `A página é formada por todos os números pares: ord₇(6) = 2.`,
             `Em qualquer relógio, −1 tem ordem 2. Num relógio primo, é a única marca de ordem 2 (Capítulo 6, problema de Navegador 3).`],
        es: [`6 ≡ −1 (mód 7), así que 6${v('ᵏ')} ≡ (−1)${v('ᵏ')}: 1 si ${v('k')} es par, 6 si ${v('k')} es impar.`,
             `La página son todos los pares: ord₇(6) = 2.`,
             `En cualquier reloj, −1 tiene orden 2. En un reloj primo es la única marca de orden 2 (Capítulo 6, problema Navegante 3).`] } },

    { id: 't2', group: 'one', make: lamp(2, 7, 2),
      title: { en: 'Esperar o 2 em vez do 1', es: 'Espera el 2 en lugar del 1' },
      desc: { en: '2 no relógio de 7, mas a página lista os k com 2ᵏ ≡ 2.', es: '2 en el reloj de 7, pero la página anota los k con 2ᵏ ≡ 2.' },
      why: {
        en: [`2${v('ᵏ')} ≡ 2 significa 2${v('ᵏ')}⁻¹ ≡ 1 (cancele um 2, o que pode porque mdc(2, 7) = 1, Corolário 6.6).`,
             `Então ${v('k')} − 1 é múltiplo de 3: a página é 1, 4, 7, …, resto 1 na divisão por 3.`,
             `Esperar uma marca diferente desloca a página, mas o passo continua sendo a ordem.`],
        es: [`2${v('ᵏ')} ≡ 2 quiere decir 2${v('ᵏ')}⁻¹ ≡ 1 (cancela un 2, permitido porque mcd(2, 7) = 1, Corolario 6.6).`,
             `Así que ${v('k')} − 1 es múltiplo de 3: la página es 1, 4, 7, …, residuo 1 al dividir entre 3.`,
             `Esperar otra marca desplaza la página, pero el salto sigue siendo el orden.`] } },

    { id: 't3', group: 'one', make: lamp(2, 7, 3),
      title: { en: 'Esperar o 3', es: 'Espera el 3' },
      desc: { en: '2 no relógio de 7, e a página lista os k com 2ᵏ ≡ 3.', es: '2 en el reloj de 7, y la página anota los k con 2ᵏ ≡ 3.' },
      why: {
        en: [`A lâmpada só visita 2, 4, 1, 2, 4, 1, …: ela se repete com período 3.`,
             `O 3 não está nessa lista, então a página fica vazia, para todo ${v('k')}, não só até 72.`,
             `Uma lâmpada que não é raiz primitiva deixa algumas marcas no escuro. Quais marcas uma lâmpada acende é uma pergunta para o Capítulo 9: lá, uma lâmpada difícil de desfazer guarda segredos.`],
        es: [`La lámpara solo visita 2, 4, 1, 2, 4, 1, …: se repite con periodo 3.`,
             `El 3 no está en la lista, así que la página está vacía para todo ${v('k')}, no solo hasta 72.`,
             `Una lámpara que no es raíz primitiva deja marcas a oscuras. Qué marcas ilumina una lámpara es una pregunta del Capítulo 9: allí, una lámpara difícil de deshacer guarda secretos.`] } },

    { id: 'a3m11', group: 'two', make: lamp(3, 11),
      title: { en: 'Multiplicar por 3 no relógio de 11', es: 'Multiplica por 3 en el reloj de 11' },
      desc: { en: 'Mude o multiplicador e o relógio ao mesmo tempo.', es: 'Cambia el multiplicador y el reloj.' },
      why: {
        en: [`A ordem divide 10 (Fermat), então é 1, 2, 5 ou 10.`,
             `3² = 9, e 3⁵ = 243 = 22·11 + 1. Então ord₁₁(3) = 5: a página é formada pelos múltiplos de 5.`,
             `O mesmo relógio de “Um relógio de 11”, outra lâmpada, outra ordem: a ordem pertence ao par (${v('a')}, ${v('m')}).`],
        es: [`El orden divide a 10 (Fermat), así que es 1, 2, 5 o 10.`,
             `3² = 9, y 3⁵ = 243 = 22·11 + 1. Así que ord₁₁(3) = 5: la página son los múltiplos de 5.`,
             `El mismo reloj que «Un reloj de 11», otra lámpara, otro orden: el orden es del par (${v('a')}, ${v('m')}).`] } },

    { id: 'm21', group: 'two', make: lamp(2, 21),
      title: { en: 'Um relógio de 21', es: 'Un reloj de 21' },
      desc: { en: '2 no relógio de 21 = 3 · 7.', es: '2 en el reloj de 21 = 3 · 7.' },
      why: {
        en: [`Divida o relógio (Capítulo 7): 2${v('ᵏ')} ≡ 1 (mod 21) exatamente quando vale mod 3 e mod 7.`,
             `ord₃(2) = 2 e ord₇(2) = 3, então ${v('k')} precisa ser múltiplo de 2 e de 3: de mmc(2, 3) = 6.`,
             `O expoente de Euler é φ(21) = 12, mas a lâmpada já está em casa no 6. A ordem divide φ(${v('m')}); não precisa ser igual a ele.`],
        es: [`Divide el reloj (Capítulo 7): 2${v('ᵏ')} ≡ 1 (mód 21) exactamente cuando se cumple módulo 3 y módulo 7.`,
             `ord₃(2) = 2 y ord₇(2) = 3, así que ${v('k')} debe ser múltiplo de 2 y de 3: de mcm(2, 3) = 6.`,
             `El exponente de Euler es φ(21) = 12, pero la lámpara ya está en casa en 6. El orden divide a φ(${v('m')}); no tiene por qué ser igual.`] } },

    { id: 'dec13', group: 'two', make: lamp(10, 13),
      title: { en: 'Multiplicar por 10 no relógio de 13', es: 'Multiplica por 10 en el reloj de 13' },
      desc: { en: 'A lâmpada da divisão longa: 1/13 escrito como decimal.', es: 'La lámpara de la división larga: 1/13 escrito en decimal.' },
      why: {
        en: [`Potências de 10 no relógio de 13: 10, 9, 12, 3, 4, 1. Então ord₁₃(10) = 6, e a página é formada pelos múltiplos de 6.`,
             `A divisão longa de 1 por 13 multiplica o resto por 10 a cada passo, então os dígitos se repetem quando o resto volta a ser 1: 1/13 = 0,076923 076923 …, período 6.`,
             `Em geral, para um primo ${v('p')} diferente de 2 e 5, o período de 1/${v('p')} é ord${v('ₚ')}(10), e ele divide ${v('p')} − 1.`],
        es: [`Potencias de 10 en el reloj de 13: 10, 9, 12, 3, 4, 1. Así que ord₁₃(10) = 6, y la página son los múltiplos de 6.`,
             `La división larga de 1 entre 13 multiplica el resto por 10 en cada paso, así que las cifras se repiten cuando el resto vuelve a 1: 1/13 = 0,076923 076923 …, periodo 6.`,
             `En general, para un primo ${v('p')} distinto de 2 y 5, el periodo de 1/${v('p')} es ord${v('ₚ')}(10), y divide a ${v('p')} − 1.`] } }
  ];

  const el = document.getElementById('whatif-lamp');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'lamp', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 6,
    setName: { en: 'a nova página do diário de bordo', es: 'la página de la bitácora' },
    intro: { en: 'O faroleiro anota cada passo ' + v('k') + ', de 1 a 72, em que a lâmpada volta à marca 1. A lâmpada original multiplica por 2 no relógio de 7: 2, 4, 1, 2, 4, 1, … então a página é 3, 6, 9, … Mude uma coisa na lâmpada. O que acontece com a página?',
             es: 'El farero anota cada paso ' + v('k') + ', del 1 al 72, en que la lámpara vuelve a la marca 1. La lámpara original multiplica por 2 en el reloj de 7: 2, 4, 1, 2, 4, 1, … así que la página es 3, 6, 9, … Cambia una cosa de la lámpara. ¿Qué le pasa a la página?' },
    base: { en: 'A lâmpada começa na marca 1 do relógio de 7 e multiplica por 2 a cada passo. A página lista os passos ' + v('k') + ' com 2' + '<sup>' + v('k') + '</sup> ≡ 1 (mod 7).',
            es: 'La lámpara empieza en la marca 1 del reloj de 7 y multiplica por 2 en cada paso. La página anota los pasos ' + v('k') + ' con 2' + '<sup>' + v('k') + '</sup> ≡ 1 (mód 7).' },
    rules,
    reverse: { options: ['base', 'm9', 'm11', 'm15', 'a3', 'a6', 't2', 't3', 'm21', 'dec13'],
               pages: ['m15', 'a6', 't2', 'm11', 'm21', 'a3', 'base'] }
  });
})();
