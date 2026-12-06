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
      title: { en: 'O registro original', es: 'El registro original' },
      desc: { en: 'Mostradores de 4 e 6 marcas, os dois mostrando 1.', es: 'Diales de 4 y 6 marcas, los dos en 1.' } },

    { id: 'b3', group: 'one', make: days([[1, 4], [3, 6]]),
      title: { en: 'O mostrador de 6 mostra 3', es: 'El dial de 6 marca 3' },
      desc: { en: 'Os mesmos mostradores. O de 4 continua mostrando 1, mas o de 6 mostra 3.', es: 'Los mismos diales. El de 4 sigue en 1, pero el de 6 marca 3.' },
      why: {
        en: [`mdc(4, 6) = 2 divide 1 − 3 = −2, então pelo Teorema 7.3 existem dias assim, e eles formam uma classe mod mmc(4, 6) = 12.`,
             `Encontre um: os dias ≡ 3 (mod 6) são 3, 9, 15, … e 9 = 4·2 + 1. Então ${v('x')} ≡ 9 (mod 12): 9, 21, 33, …`,
             `O passo não mudou (continua 12): mudar uma marca só desliza a classe ao longo do relógio de 12.`],
        es: [`mcd(4, 6) = 2 divide a 1 − 3 = −2, así que por el Teorema 7.3 hay días, y forman una clase módulo mcm(4, 6) = 12.`,
             `Busca uno: los días ≡ 3 (mód 6) son 3, 9, 15, … y 9 = 4·2 + 1. Entonces ${v('x')} ≡ 9 (mód 12): 9, 21, 33, …`,
             `El salto no cambió (sigue siendo 12): cambiar una marca solo desliza la clase en el reloj de 12.`] } },

    { id: 'b2', group: 'one', make: days([[1, 4], [2, 6]]),
      title: { en: 'O mostrador de 6 mostra 2', es: 'El dial de 6 marca 2' },
      desc: { en: 'Os mesmos mostradores. O de 4 mostra 1, o de 6 mostra 2.', es: 'Los mismos diales. El de 4 marca 1 y el de 6 marca 2.' },
      why: {
        en: [`Um dia com 1 no mostrador de 4 é ímpar. Um dia com 2 no mostrador de 6 é par.`,
             `Nenhum dia é as duas coisas: a página fica vazia para sempre, não só até 72.`,
             `O Teorema 7.3 diz a mesma coisa: mdc(4, 6) = 2 não divide 1 − 2.`],
        es: [`Un día con 1 en el dial de 4 es impar. Un día con 2 en el dial de 6 es par.`,
             `Ningún día es las dos cosas: la página está vacía para siempre, no solo hasta 72.`,
             `El Teorema 7.3 dice lo mismo: mcd(4, 6) = 2 no divide a 1 − 2.`] } },

    { id: 'n5', group: 'one', make: days([[1, 4], [1, 5]]),
      title: { en: 'Um mostrador de 5 no lugar do de 6', es: 'Un dial de 5 en lugar del de 6' },
      desc: { en: 'Mostradores de 4 e 5 marcas, os dois mostrando 1.', es: 'Diales de 4 y 5 marcas, los dos en 1.' },
      why: {
        en: [`mdc(4, 5) = 1, então pelo Teorema Chinês do Resto (7.2) há exatamente um dia a cada 20.`,
             `${v('x')} = 1 funciona, então os dias são ${v('x')} ≡ 1 (mod 20): 1, 21, 41, 61.`,
             `Trocar o 6 pelo 5 fez os mostradores não terem nada em comum, e o passo cresceu de 12 para 20 = 4 · 5.`],
        es: [`mcd(4, 5) = 1, así que por el Teorema Chino del Resto (7.2) hay exactamente un día de cada 20.`,
             `${v('x')} = 1 funciona, así que los días son ${v('x')} ≡ 1 (mód 20): 1, 21, 41, 61.`,
             `Al cambiar 6 por 5 los diales ya no comparten nada, y el salto creció de 12 a 20 = 4 · 5.`] } },

    { id: 'n8', group: 'one', make: days([[1, 4], [1, 8]]),
      title: { en: 'Um mostrador de 8 no lugar do de 6', es: 'Un dial de 8 en lugar del de 6' },
      desc: { en: 'Mostradores de 4 e 8 marcas, os dois mostrando 1.', es: 'Diales de 4 y 8 marcas, los dos en 1.' },
      why: {
        en: [`Se ${v('x')} ≡ 1 (mod 8), então ${v('x')} − 1 é múltiplo de 8, e portanto de 4: o mostrador de 4 mostra 1 automaticamente.`,
             `Então o mostrador de 4 não acrescenta nada, e os dias são ${v('x')} ≡ 1 (mod 8): 1, 9, 17, …`,
             `No Teorema 7.3: mmc(4, 8) = 8. Quando um mostrador divide o outro, o maior decide tudo.`],
        es: [`Si ${v('x')} ≡ 1 (mód 8), entonces ${v('x')} − 1 es múltiplo de 8, y también de 4: el dial de 4 marca 1 solo.`,
             `El dial de 4 no añade nada, y los días son ${v('x')} ≡ 1 (mód 8): 1, 9, 17, …`,
             `En el Teorema 7.3: mcm(4, 8) = 8. Cuando un dial divide al otro, el dial grande lo decide todo.`] } },

    { id: 'n9', group: 'one', make: days([[1, 4], [1, 9]]),
      title: { en: 'Um mostrador de 9 no lugar do de 6', es: 'Un dial de 9 en lugar del de 6' },
      desc: { en: 'Mostradores de 4 e 9 marcas, os dois mostrando 1.', es: 'Diales de 4 y 9 marcas, los dos en 1.' },
      why: {
        en: [`mdc(4, 9) = 1, então há um dia a cada 36 (Teorema 7.2).`,
             `${v('x')} = 1 funciona, então os dias até 72 são 1 e 37: ${v('x')} ≡ 1 (mod 36).`,
             `A página ficou rala: uma grade de 72 mostra só dois dias. Uma conjectura construída sobre dois exemplos é frágil; é o teorema que a deixa segura.`],
        es: [`mcd(4, 9) = 1, así que hay un día de cada 36 (Teorema 7.2).`,
             `${v('x')} = 1 funciona, así que los días hasta 72 son 1 y 37: ${v('x')} ≡ 1 (mód 36).`,
             `La página quedó casi vacía: una cuadrícula de 72 muestra solo dos días. Una conjetura con dos ejemplos es frágil; el teorema es lo que la hace segura.`] } },

    { id: 'n5b3', group: 'two', make: days([[1, 4], [3, 5]]),
      title: { en: 'Um mostrador de 5 mostrando 3', es: 'Un dial de 5 que marca 3' },
      desc: { en: 'Mostradores de 4 e 5. O de 4 mostra 1, o de 5 mostra 3.', es: 'Diales de 4 y 5. El de 4 marca 1 y el de 5 marca 3.' },
      why: {
        en: [`mdc(4, 5) = 1: um dia a cada 20.`,
             `Bézout: 4·(−1) + 5·1 = 1. The piece 5 is ≡ 1 (mod 4) and ≡ 0 (mod 5); the piece −4 is ≡ 0 (mod 4) and ≡ 1 (mod 5).`,
             `${v('x')} = 1·5 + 3·(−4) = −7 ≡ 13 (mod 20). Confira: 13 = 4·3 + 1 = 5·2 + 3. Os dias são 13, 33, 53.`],
        es: [`mcd(4, 5) = 1: un día de cada 20.`,
             `Bézout: 4·(−1) + 5·1 = 1. La pieza 5 es ≡ 1 (mód 4) y ≡ 0 (mód 5); la pieza −4 es ≡ 0 (mód 4) y ≡ 1 (mód 5).`,
             `${v('x')} = 1·5 + 3·(−4) = −7 ≡ 13 (mód 20). Comprueba: 13 = 4·3 + 1 = 5·2 + 3. Los días son 13, 33, 53.`] } },

    { id: 'three', group: 'two', make: days([[1, 4], [1, 6], [1, 3]]),
      title: { en: 'Acrescente um mostrador de 3 mostrando 1', es: 'Añade un dial de 3 en 1' },
      desc: { en: 'Mantenha os mostradores de 4 e de 6 em 1, e acrescente um terceiro mostrador de 3 marcas, também em 1.', es: 'Deja los diales de 4 y 6 en 1, y añade un tercer dial de 3 marcas, también en 1.' },
      why: {
        en: [`Um dia com 1 no mostrador de 6 já mostra 1 no mostrador de 3, porque 3 | 6.`,
             `Então o terceiro mostrador não muda nada: os dias continuam sendo ${v('x')} ≡ 1 (mod 12).`,
             `Um terceiro relógio só ajuda se trouxer um fator novo. É por isso que o Corolário 7.4 pede relógios coprimos dois a dois.`],
        es: [`Un día con 1 en el dial de 6 ya marca 1 en el dial de 3, porque 3 | 6.`,
             `El tercer dial no cambia nada: los días siguen siendo ${v('x')} ≡ 1 (mód 12).`,
             `Un tercer reloj solo ayuda si trae un factor nuevo. Por eso el Corolario 7.4 pide relojes coprimos dos a dos.`] } },

    { id: 'n10b4', group: 'two', make: days([[1, 4], [4, 10]]),
      title: { en: 'Um mostrador de 10 mostrando 4', es: 'Un dial de 10 que marca 4' },
      desc: { en: 'Mostradores de 4 e 10. O de 4 mostra 1, o de 10 mostra 4.', es: 'Diales de 4 y 10. El de 4 marca 1 y el de 10 marca 4.' },
      why: {
        en: [`Ímpar no mostrador de 4, par no mostrador de 10 (4 é par e 10 é par).`,
             `mdc(4, 10) = 2 não divide 1 − 4 = −3: nenhum dia, nunca, pelo Teorema 7.3.`,
             `A mesma página vazia de “O mostrador de 6 mostra 2”, vinda de uma regra diferente.`],
        es: [`Impar en el dial de 4, par en el dial de 10 (4 es par y 10 es par).`,
             `mcd(4, 10) = 2 no divide a 1 − 4 = −3: ningún día, por el Teorema 7.3.`,
             `La misma página vacía que «El dial de 6 marca 2», con otra regla.`] } }
  ];

  const el = document.getElementById('whatif-ledger');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'ledger', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 12,
    setName: { en: 'a nova página do registro', es: 'la página del registro' },
    intro: { en: 'O registro do porto lista os dias, de 1 a 72, em que uma torre mostra um certo par de marcas. Na página original, o mostrador de 4 e o de 6 mostram 1: os dias ' + v('x') + ' ≡ 1 (mod 12), onde o Livro da Água encontra o Livro da Amônia. Reescreva uma entrada do registro. O que acontece com a página?',
             es: 'El registro del puerto anota los días, del 1 al 72, en que una torre marca un par dado. En la página original el dial de 4 y el de 6 marcan 1: los días ' + v('x') + ' ≡ 1 (mód 12), donde el Libro del Agua se encuentra con el Libro del Amoníaco. Reescribe una entrada del registro. ¿Qué le pasa a la página?' },
    base: { en: 'Uma torre com um mostrador de 4 e um de 6. O dia 0 mostra (0, 0) e a cada dia os dois mostradores avançam uma marca. A página lista os dias que mostram 1 nos dois mostradores.',
            es: 'Una torre con un dial de 4 y otro de 6. El día 0 marca (0, 0) y cada día los dos diales avanzan una marca. La página anota los días que marcan 1 en los dos diales.' },
    rules,
    reverse: { options: ['base', 'b3', 'b2', 'n5', 'n8', 'n9', 'three', 'n10b4'],
               pages: ['n5', 'b3', 'n8', 'three', 'b2', 'n9'] }
  });
})();
