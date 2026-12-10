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
      if (ok) out.push({ w: e, show: `m${sup(e)} ≡ m (mod ${n}) per ogni m, quindi e` });
    }
    return out;
  };
  const rules = [
    { id: 'base', group: 'base', make: tides(15),
      title: { en: 'La baia originale: 15 pali', es: 'La bahía original: 15 postes' },
      desc: { en: 'L\'orologio da 15 = 3 · 5. La pagina elenca le maree che riportano a casa ogni perlina.', es: 'El reloj de 15 = 3 · 5. La página anota las mareas que devuelven cada cuenta a casa.' } },

    { id: 'n21', group: 'one', make: tides(21),
      title: { en: 'Un orologio da 21', es: 'Un reloj de 21' },
      desc: { en: '21 = 3 · 7 pali.', es: '21 = 3 · 7 postes.' },
      why: {
        en: [`Lemma 9.1: sull'orologio da 3 ogni perlina è a casa quando ${v('e')} ≡ 1 (mod 2); sull'orologio da 7, quando ${v('e')} ≡ 1 (mod 6).`,
             `Incolla i due orologi (Lemma 7.1): ogni perlina è a casa sull'orologio da 21 quando ${v('e')} − 1 è multiplo di 2 e di 6, quindi di mcm(2, 6) = 6. La pagina è 1, 7, 13, 19, …`,
             `Non può essere più piccolo: 3 è una radice primitiva mod 7, quindi 3${v('ᵉ')} ≡ 3 (mod 7) richiede 6 | ${v('e')} − 1.`],
        es: [`Lema 9.1: en el reloj de 3 toda cuenta está en casa cuando ${v('e')} ≡ 1 (mód 2); en el reloj de 7, cuando ${v('e')} ≡ 1 (mód 6).`,
             `Pega los dos relojes (Lema 7.1): toda cuenta está en casa en el reloj de 21 cuando ${v('e')} − 1 es múltiplo de 2 y de 6, o sea de mcm(2, 6) = 6. La página es 1, 7, 13, 19, …`,
             `No puede ser menor: 3 es raíz primitiva módulo 7, así que 3${v('ᵉ')} ≡ 3 (mód 7) exige 6 | ${v('e')} − 1.`] } },

    { id: 'n33', group: 'one', make: tides(33),
      title: { en: 'Un orologio da 33', es: 'Un reloj de 33' },
      desc: { en: 'La baia di questo capitolo: 33 = 3 · 11 pali.', es: 'La bahía de este capítulo: 33 = 3 · 11 postes.' },
      why: {
        en: [`Sull'orologio da 3 gli esponenti vivono sull'orologio da 2; su quello da 11, sull'orologio da 10 (Fermat).`,
             `Ogni perlina è a casa quando ${v('e')} ≡ 1 modulo 2 e modulo 10, quindi modulo mcm(2, 10) = 10: la pagina è 1, 11, 21, 31, …`,
             `Ecco perché le maree 3 e 7 si annullano a vicenda: 3 · 7 = 21 è sulla pagina. Anche φ(33) = 20 funziona, ma alla pagina basta 10.`],
        es: [`En el reloj de 3 los exponentes viven en el reloj de 2; en el de 11, en el reloj de 10 (Fermat).`,
             `Toda cuenta está en casa cuando ${v('e')} ≡ 1 módulo 2 y módulo 10, o sea módulo mcm(2, 10) = 10: la página es 1, 11, 21, 31, …`,
             `Por eso las mareas 3 y 7 se deshacen: 3 · 7 = 21 está en la página. φ(33) = 20 también sirve, pero a la página le basta 10.`] } },

    { id: 'n35', group: 'one', make: tides(35),
      title: { en: 'Un orologio da 35', es: 'Un reloj de 35' },
      desc: { en: '35 = 5 · 7 pali.', es: '35 = 5 · 7 postes.' },
      why: {
        en: [`Sull'orologio da 5 gli esponenti vivono sull'orologio da 4, su quello da 7 sull'orologio da 6.`,
             `Quindi ogni perlina è a casa esattamente quando ${v('e')} ≡ 1 (mod mcm(4, 6) = 12): la pagina è 1, 13, 25, 37, 49, 61.`,
             `Con dodici colonne la pagina diventerebbe una colonna sola. Anche con 6 colonne è una colonna sola: 13 ≡ 1 (mod 6).`],
        es: [`En el reloj de 5 los exponentes viven en el reloj de 4, en el de 7 en el reloj de 6.`,
             `Así que toda cuenta está en casa exactamente cuando ${v('e')} ≡ 1 (mód mcm(4, 6) = 12): la página es 1, 13, 25, 37, 49, 61.`,
             `Con doce columnas la página sería una sola columna. Con 6 columnas también: 13 ≡ 1 (mód 6).`] } },

    { id: 'n7', group: 'one', make: tides(7),
      title: { en: 'Un orologio primo: 7', es: 'Un reloj primo: 7' },
      desc: { en: 'Solo 7 pali, e 7 è primo.', es: 'Solo 7 postes, y 7 es primo.' },
      why: {
        en: [`Lemma 9.1 con ${v('p')} = 7: ogni perlina è a casa quando ${v('e')} ≡ 1 (mod 6). La pagina è 1, 7, 13, …`,
             `Un lucchetto primo non è affatto un lucchetto: ${v('p')} − 1 = 6 è pubblico, quindi chiunque può trovare ${v('d')}.`,
             `La stessa pagina dell'orologio da 21. La pagina vede solo il mcm dei (${v('p')} − 1), non l'orologio in sé.`],
        es: [`Lema 9.1 con ${v('p')} = 7: toda cuenta está en casa cuando ${v('e')} ≡ 1 (mód 6). La página es 1, 7, 13, …`,
             `Un candado primo no es candado: ${v('p')} − 1 = 6 es público, así que cualquiera halla ${v('d')}.`,
             `La misma página que el reloj de 21. La página solo ve el mcm de los (${v('p')} − 1), no el reloj.`] } },

    { id: 'n9', group: 'one', make: tides(9),
      title: { en: 'Un primo ripetuto: 9', es: 'Un primo repetido: 9' },
      desc: { en: '9 = 3 · 3 pali.', es: '9 = 3 · 3 postes.' },
      why: {
        en: [`Segui la perlina 3: 3² = 9 ≡ 0, e una volta su 0 resta su 0. Quindi 3${v('ᵉ')} ≡ 0 ≠ 3 per ogni ${v('e')} ≥ 2.`,
             `Solo ${v('e')} = 1 riporta a casa ogni perlina: la pagina è soltanto {1}.`,
             `Ecco perché RSA ha bisogno di due primi diversi (problema da Navigatore 2): con ${v('p')}², le perline multiple di ${v('p')} affondano.`],
        es: [`Sigue la cuenta 3: 3² = 9 ≡ 0, y una vez en 0 se queda en 0. Así que 3${v('ᵉ')} ≡ 0 ≠ 3 para todo ${v('e')} ≥ 2.`,
             `Solo ${v('e')} = 1 devuelve toda cuenta a casa: la página es solo {1}.`,
             `Por eso RSA necesita dos primos distintos (problema Navegante 2): con ${v('p')}², las cuentas múltiplos de ${v('p')} se hunden.`] } },

    { id: 'n10', group: 'one', make: tides(10),
      title: { en: 'Un orologio da 10', es: 'Un reloj de 10' },
      desc: { en: '10 = 2 · 5 pali: l\'ultima cifra di un numero.', es: '10 = 2 · 5 postes: la última cifra de un número.' },
      why: {
        en: [`Sull'orologio da 2 ogni marea riporta a casa ogni perlina (0 e 1 restano fermi): la condizione è ${v('e')} ≡ 1 (mod 1), cioè nessuna condizione.`,
             `Sull'orologio da 5 serve ${v('e')} ≡ 1 (mod 4). La pagina è 1, 5, 9, 13, …: di nuovo il Libro dell'Acqua.`,
             `Quindi ${v('m')}⁵ finisce sempre con la stessa cifra di ${v('m')}. Verifica: 7⁵ = 16807, 3⁵ = 243.`],
        es: [`En el reloj de 2 toda marea devuelve cada cuenta (0 y 1 se quedan): la condición es ${v('e')} ≡ 1 (mód 1), ninguna.`,
             `En el reloj de 5 hace falta ${v('e')} ≡ 1 (mód 4). La página es 1, 5, 9, 13, …: otra vez el Libro del Agua.`,
             `Así que ${v('m')}⁵ siempre termina en la misma cifra que ${v('m')}. Comprueba: 7⁵ = 16807, 3⁵ = 243.`] } },

    { id: 'n105', group: 'two', make: tides(105),
      title: { en: 'Tre primi: 105', es: 'Tres primos: 105' },
      desc: { en: '105 = 3 · 5 · 7 pali.', es: '105 = 3 · 5 · 7 postes.' },
      why: {
        en: [`Lemma 9.1 su ciascuno dei tre orologi primi: ${v('e')} ≡ 1 modulo 2, 4 e 6.`,
             `Incollali (Corollario 7.4): ${v('e')} ≡ 1 (mod mcm(2, 4, 6) = 12). La pagina è 1, 13, 25, …, la stessa dell'orologio da 35.`,
             `RSA funziona anche con tre primi. Qui il 3 non aggiunge nulla perché 2 divide già 4.`],
        es: [`Lema 9.1 en cada uno de los tres relojes primos: ${v('e')} ≡ 1 módulo 2, 4 y 6.`,
             `Pégalos (Corolario 7.4): ${v('e')} ≡ 1 (mód mcm(2, 4, 6) = 12). La página es 1, 13, 25, …, la misma que el reloj de 35.`,
             `RSA también funciona con tres primos. El 3 no añade nada aquí porque 2 ya divide a 4.`] } },

    { id: 'n45', group: 'two', make: tides(45),
      title: { en: 'Un orologio da 45', es: 'Un reloj de 45' },
      desc: { en: '45 = 3 · 3 · 5 pali.', es: '45 = 3 · 3 · 5 postes.' },
      why: {
        en: [`Perlina 15: 15² = 225 = 5 · 45 ≡ 0. Quando una perlina arriva a 0 ci resta, quindi 15${v('ᵉ')} ≢ 15 per ${v('e')} ≥ 2.`,
             `La pagina è {1}, come per l'orologio da 9: basta un primo ripetuto per far affondare una perlina.`,
             `Il primo 5 permetterebbe 1, 5, 9, …, ma l'orologio ha bisogno che ogni perlina torni a casa in ogni sua parte.`],
        es: [`Cuenta 15: 15² = 225 = 5 · 45 ≡ 0. Una vez en 0 se queda, así que 15${v('ᵉ')} ≢ 15 para ${v('e')} ≥ 2.`,
             `La página es {1}, como el reloj de 9: basta un primo repetido para hundir una cuenta.`,
             `El primo 5 permitiría 1, 5, 9, …, pero el reloj necesita toda cuenta en casa en cada parte.`] } }
  ];

  const el = document.getElementById('whatif-tide');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'tide', max: 72, cols: [2, 3, 4, 6, 12], defaultCols: 4,
    setName: { en: 'pagina delle maree', es: 'la página de las mareas' },
    intro: { en: 'Il capitano del porto annota ogni marea ' + v('e') + ', da 1 a 72, che riporta ogni perlina ' + v('m') + ' a casa: ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' per ogni ' + v('m') + '. Nella baia originale di 15 pali la pagina è 1, 5, 9, 13, … Cambia la baia. Che cosa succede alla pagina?',
             es: 'El capitán del puerto anota cada marea ' + v('e') + ', del 1 al 72, que devuelve toda cuenta ' + v('m') + ' a casa: ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' para todo ' + v('m') + '. En la bahía original de 15 postes la página es 1, 5, 9, 13, … Cambia la bahía. ¿Qué le pasa a la página?' },
    base: { en: 'Un anello di 15 pali (l\'orologio da 15). La pagina elenca le maree ' + v('e') + ' con ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' (mod 15) per ogni ' + v('m') + ' da 0 a 14.',
            es: 'Un anillo de 15 postes (el reloj de 15). La página anota las mareas ' + v('e') + ' con ' + v('m') + '<sup>' + v('e') + '</sup> ≡ ' + v('m') + ' (mód 15) para toda ' + v('m') + ' del 0 al 14.' },
    rules,
    reverse: { options: ['base', 'n21', 'n33', 'n35', 'n7', 'n9', 'n10', 'n105', 'n45'],
               pages: ['n21', 'n10', 'n35', 'n9', 'n33'] }
  });
})();
