/* Chapter 9 "What if?" lab: change the tide's clock and see which tides bring every bead home. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  const pw = (a, k, m) => { let r = 1, b = a % m; while (k > 0) { if (k & 1) r = (r * b) % m; b = (b * b) % m; k >>= 1; } return r % m; };
  // tides e = 1..max with m^e ≡ m (mod n) for every bead m
  const tides = n => max => {
    const out = [];
    for (let e = 1; e <= max; e++) {
      let ok = true;
      for (let m = 0; m < n && ok; m++) if (pw(m, e, n) !== m) ok = false;
      if (ok) out.push({ w: e, show: `m${sup(e)} ≡ m (mod ${n}) para todo m, então e` });
    }
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: tides(15),
      title: { en: 'A baía original: 15 estacas', es: 'La bahía original: 15 postes' },
      desc: { en: 'O relógio de 15 = 3 · 5. A página lista as marés que trazem toda conta de volta para casa.', es: 'El reloj de 15 = 3 · 5. La página anota las mareas que devuelven cada cuenta a casa.' } },

    { id: 'n21', group: 'one', make: tides(21),
      title: { en: 'Um relógio de 21', es: 'Un reloj de 21' },
      desc: { en: '21 = 3 · 7 estacas.', es: '21 = 3 · 7 postes.' },
      why: {
        en: [`Lema 9.1: no relógio de 3, toda conta está em casa quando ${v('e')} ≡ 1 (mod 2); no relógio de 7, quando ${v('e')} ≡ 1 (mod 6).`,
             `Cole os dois relógios (Lema 7.1): toda conta está em casa no relógio de 21 quando ${v('e')} − 1 é múltiplo de 2 e de 6, ou seja, de mmc(2, 6) = 6. A página é 1, 7, 13, 19, …`,
             `Não dá para ser menor: 3 é raiz primitiva mod 7, então 3${v('ᵉ')} ≡ 3 (mod 7) exige 6 | ${v('e')} − 1.`],
        es: [`Lema 9.1: en el reloj de 3 toda cuenta está en casa cuando ${v('e')} ≡ 1 (mód 2); en el reloj de 7, cuando ${v('e')} ≡ 1 (mód 6).`,
             `Pega los dos relojes (Lema 7.1): toda cuenta está en casa en el reloj de 21 cuando ${v('e')} − 1 es múltiplo de 2 y de 6, o sea de mcm(2, 6) = 6. La página es 1, 7, 13, 19, …`,
             `No puede ser menor: 3 es raíz primitiva módulo 7, así que 3${v('ᵉ')} ≡ 3 (mód 7) exige 6 | ${v('e')} − 1.`] } },

    { id: 'n33', group: 'one', make: tides(33),
      title: { en: 'Um relógio de 33', es: 'Un reloj de 33' },
      desc: { en: 'A baía deste capítulo: 33 = 3 · 11 estacas.', es: 'La bahía de este capítulo: 33 = 3 · 11 postes.' },
      why: {
        en: [`No relógio de 3, os expoentes vivem no relógio de 2; no relógio de 11, no relógio de 10 (Fermat).`,
             `Toda conta está em casa quando ${v('e')} ≡ 1 módulo 2 e módulo 10, ou seja, módulo mmc(2, 10) = 10: a página é 1, 11, 21, 31, …`,
             `É por isso que as marés 3 e 7 se desfazem uma à outra: 3 · 7 = 21 está na página. φ(33) = 20 também funciona, mas a página só precisa de 10.`],
        es: [`En el reloj de 3 los exponentes viven en el reloj de 2; en el de 11, en el reloj de 10 (Fermat).`,
             `Toda cuenta está en casa cuando ${v('e')} ≡ 1 módulo 2 y módulo 10, o sea módulo mcm(2, 10) = 10: la página es 1, 11, 21, 31, …`,
             `Por eso las mareas 3 y 7 se deshacen: 3 · 7 = 21 está en la página. φ(33) = 20 también sirve, pero a la página le basta 10.`] } },

    { id: 'n35', group: 'one', make: tides(35),
      title: { en: 'Um relógio de 35', es: 'Un reloj de 35' },
      desc: { en: '35 = 5 · 7 estacas.', es: '35 = 5 · 7 postes.' },
      why: {
        en: [`No relógio de 5, os expoentes vivem no relógio de 4; no relógio de 7, no relógio de 6.`,
             `Então toda conta está em casa exatamente quando ${v('e')} ≡ 1 (mod mmc(4, 6) = 12): a página é 1, 13, 25, 37, 49, 61.`,
             `Com doze colunas, a página viraria uma coluna só. Com 6 colunas também é uma coluna só: 13 ≡ 1 (mod 6).`],
        es: [`En el reloj de 5 los exponentes viven en el reloj de 4, en el de 7 en el reloj de 6.`,
             `Así que toda cuenta está en casa exactamente cuando ${v('e')} ≡ 1 (mód mcm(4, 6) = 12): la página es 1, 13, 25, 37, 49, 61.`,
             `Con doce columnas la página sería una sola columna. Con 6 columnas también: 13 ≡ 1 (mód 6).`] } },

    { id: 'n7', group: 'one', make: tides(7),
      title: { en: 'Um relógio primo: 7', es: 'Un reloj primo: 7' },
      desc: { en: 'Só 7 estacas, e 7 é primo.', es: 'Solo 7 postes, y 7 es primo.' },
      why: {
        en: [`Lema 9.1 com ${v('p')} = 7: toda conta está em casa quando ${v('e')} ≡ 1 (mod 6). A página é 1, 7, 13, …`,
             `Um cadeado primo não é cadeado nenhum: ${v('p')} − 1 = 6 é público, então qualquer um consegue achar ${v('d')}.`,
             `A mesma página do relógio de 21. A página só enxerga o mmc dos (${v('p')} − 1), não o próprio relógio.`],
        es: [`Lema 9.1 con ${v('p')} = 7: toda cuenta está en casa cuando ${v('e')} ≡ 1 (mód 6). La página es 1, 7, 13, …`,
             `Un candado primo no es candado: ${v('p')} − 1 = 6 es público, así que cualquiera halla ${v('d')}.`,
             `La misma página que el reloj de 21. La página solo ve el mcm de los (${v('p')} − 1), no el reloj.`] } },

    { id: 'n9', group: 'one', make: tides(9),
      title: { en: 'Um primo repetido: 9', es: 'Un primo repetido: 9' },
      desc: { en: '9 = 3 · 3 estacas.', es: '9 = 3 · 3 postes.' },
      why: {
        en: [`Siga a conta 3: 3² = 9 ≡ 0, e uma vez no 0 ela fica no 0. Então 3${v('ᵉ')} ≡ 0 ≠ 3 para todo ${v('e')} ≥ 2.`,
             `Só ${v('e')} = 1 traz toda conta de volta para casa: a página é só {1}.`,
             `É por isso que o RSA precisa de dois primos diferentes (problema de Navegador 2): com ${v('p')}², as contas que são múltiplos de ${v('p')} afundam.`],
        es: [`Sigue la cuenta 3: 3² = 9 ≡ 0, y una vez en 0 se queda en 0. Así que 3${v('ᵉ')} ≡ 0 ≠ 3 para todo ${v('e')} ≥ 2.`,
             `Solo ${v('e')} = 1 devuelve toda cuenta a casa: la página es solo {1}.`,
             `Por eso RSA necesita dos primos distintos (problema Navegante 2): con ${v('p')}², las cuentas múltiplos de ${v('p')} se hunden.`] } },

    { id: 'n10', group: 'one', make: tides(10),
      title: { en: 'Um relógio de 10', es: 'Un reloj de 10' },
      desc: { en: '10 = 2 · 5 estacas: o último algarismo de um número.', es: '10 = 2 · 5 postes: la última cifra de un número.' },
      why: {
        en: [`No relógio de 2, toda maré traz toda conta de volta para casa (0 e 1 ficam parados): a condição é ${v('e')} ≡ 1 (mod 1), ou seja, nenhuma condição.`,
             `No relógio de 5, é preciso ${v('e')} ≡ 1 (mod 4). A página é 1, 5, 9, 13, …: o Livro da Água de novo.`,
             `Então ${v('m')}⁵ sempre termina no mesmo algarismo que ${v('m')}. Confira: 7⁵ = 16807, 3⁵ = 243.`],
        es: [`En el reloj de 2 toda marea devuelve cada cuenta (0 y 1 se quedan): la condición es ${v('e')} ≡ 1 (mód 1), ninguna.`,
             `En el reloj de 5 hace falta ${v('e')} ≡ 1 (mód 4). La página es 1, 5, 9, 13, …: otra vez el Libro del Agua.`,
             `Así que ${v('m')}⁵ siempre termina en la misma cifra que ${v('m')}. Comprueba: 7⁵ = 16807, 3⁵ = 243.`] } },

    { id: 'n105', group: 'two', make: tides(105),
      title: { en: 'Três primos: 105', es: 'Tres primos: 105' },
      desc: { en: '105 = 3 · 5 · 7 estacas.', es: '105 = 3 · 5 · 7 postes.' },
      why: {
        en: [`Lema 9.1 em cada um dos três relógios primos: ${v('e')} ≡ 1 módulo 2, 4 e 6.`,
             `Cole tudo (Corolário 7.4): ${v('e')} ≡ 1 (mod mmc(2, 4, 6) = 12). A página é 1, 13, 25, …, a mesma do relógio de 35.`,
             `O RSA também funciona com três primos. O 3 não acrescenta nada aqui porque 2 já divide 4.`],
        es: [`Lema 9.1 en cada uno de los tres relojes primos: ${v('e')} ≡ 1 módulo 2, 4 y 6.`,
             `Pégalos (Corolario 7.4): ${v('e')} ≡ 1 (mód mcm(2, 4, 6) = 12). La página es 1, 13, 25, …, la misma que el reloj de 35.`,
             `RSA también funciona con tres primos. El 3 no añade nada aquí porque 2 ya divide a 4.`] } },

    { id: 'n45', group: 'two', make: tides(45),
      title: { en: 'Um relógio de 45', es: 'Un reloj de 45' },
      desc: { en: '45 = 3 · 3 · 5 estacas.', es: '45 = 3 · 3 · 5 postes.' },
      why: {
        en: [`Conta 15: 15² = 225 = 5 · 45 ≡ 0. Quando uma conta chega ao 0, ela fica lá, então 15${v('ᵉ')} ≢ 15 para ${v('e')} ≥ 2.`,
             `A página é {1}, como no relógio de 9: um primo repetido basta para afundar uma conta.`,
             `O primo 5 permitiria 1, 5, 9, …, mas o relógio precisa de toda conta em casa em cada parte.`],
        es: [`Cuenta 15: 15² = 225 = 5 · 45 ≡ 0. Una vez en 0 se queda, así que 15${v('ᵉ')} ≢ 15 para ${v('e')} ≥ 2.`,
             `La página es {1}, como el reloj de 9: basta un primo repetido para hundir una cuenta.`,
             `El primo 5 permitiría 1, 5, 9, …, pero el reloj necesita toda cuenta en casa en cada parte.`] } }
  ];

  const el = document.getElementById('whatif-tide');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'tide', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 4,
    setName: { en: 'a nova página das marés', es: 'la página de las mareas' },
    intro: { en: 'O capitão do porto anota cada maré ' + v('e') + ', de 1 a 72, que traz toda conta ' + v('m') + ' de volta para casa: ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' para todo ' + v('m') + '. Na baía original de 15 estacas, a página é 1, 5, 9, 13, … Mude a baía. O que acontece com a página?',
             es: 'El capitán del puerto anota cada marea ' + v('e') + ', del 1 al 72, que devuelve toda cuenta ' + v('m') + ' a casa: ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' para todo ' + v('m') + '. En la bahía original de 15 postes la página es 1, 5, 9, 13, … Cambia la bahía. ¿Qué le pasa a la página?' },
    base: { en: 'Um anel de 15 estacas (o relógio de 15). A página lista as marés ' + v('e') + ' com ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' (mod 15) para todo ' + v('m') + ' de 0 a 14.',
            es: 'Un anillo de 15 postes (el reloj de 15). La página anota las mareas ' + v('e') + ' con ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' (mód 15) para toda ' + v('m') + ' del 0 al 14.' },
    rules,
    reverse: { options: ['base', 'n21', 'n33', 'n35', 'n7', 'n9', 'n10', 'n105', 'n45'],
               pages: ['n21', 'n10', 'n35', 'n9', 'n33'] }
  });
})();
