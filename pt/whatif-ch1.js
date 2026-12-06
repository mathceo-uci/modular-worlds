/* Chapter 1 "What if?" lab: rewrite one rule of the Book of Water. Uses whatif.js. */
(() => {
  const v = x => `<i class="v">${x}</i>`;
  const range = (a, b, step = 1) => { const r = []; for (let x = a; x <= b; x += step) r.push(x); return r; };
  // equal hydrogens: n copies of weight h around oxygens
  const equal = (hs, nH, oxy) => max => hs(max).map(h => ({ w: nH * h + oxy.reduce((s, o) => s + o, 0), show: nH === 2 && oxy.length === 1 ? `${h} + ${oxy[0]} + ${h}` : nH === 2 ? `${h} + ${oxy.join(' + ')} + ${h}` : `${Array(nH).fill(h).join(' + ')} + ${oxy[0]}` }));
  const pair = hs => max => { const H = hs(max), out = []; for (const a of H) for (const b of H) if (a <= b) out.push({ w: a + 5 + b, show: `${a} + 5 + ${b}` }); return out; };
  const even = max => range(2, max, 2), pos = max => range(1, max), odd = max => range(1, max, 2);


  /* Diagrams: atoms as labeled circles (letter inside, weight below); a changed part gets a dashed ring and ✱. */
  const HC = '#f6b8d6', OC = '#e5484d';
  function mol(spec, note, noteChanged) {
    const n = spec.length, Y = 56, gap = n === 4 ? 52 : 60, x0 = 110 - gap * (n - 1) / 2;
    const at = spec.map((a, i) => ({ ...a, x: x0 + gap * i, y: Y }));
    if (spec.top) at.push({ ...spec.top, x: 110, y: 18, side: true });
    let g = '';
    for (let i = 0; i + 1 < n; i++) g += `<line x1="${at[i].x}" y1="${Y}" x2="${at[i + 1].x}" y2="${Y}" stroke="currentColor" stroke-width="3" opacity=".45"/>`;
    if (spec.top) g += `<line x1="110" y1="18" x2="110" y2="${Y}" stroke="currentColor" stroke-width="3" opacity=".45"/>`;
    for (const a of at) {
      const fill = a.el === 'H' ? HC : OC, ink = a.el === 'H' ? '#3b1028' : '#fff';
      if (a.ch) g += `<circle cx="${a.x}" cy="${a.y}" r="22" fill="none" stroke="var(--ember)" stroke-width="2.5" stroke-dasharray="4 3"/>`;
      g += `<circle cx="${a.x}" cy="${a.y}" r="16" fill="${fill}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`;
      g += `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" font-family="Roboto,sans-serif" font-weight="700" font-size="17" fill="${ink}">${a.el}</text>`;
      const lx = a.side ? a.x + 26 : a.x, ly = a.side ? a.y + 5 : a.y + 38, anchor = a.side ? 'start' : 'middle';
      g += `<text x="${lx}" y="${ly}" text-anchor="${anchor}" font-family="Roboto,sans-serif" font-size="15" font-style="${/^[a-z]$/.test(a.w) ? 'italic' : 'normal'}" font-weight="${a.ch ? 700 : 400}" fill="${a.ch ? 'var(--ember)' : 'currentColor'}">${a.ch ? '✱' : ''}${a.w}</text>`;
    }
    const nt = lang => typeof note === 'object' ? note[lang] : note;
    return lang => `<svg viewBox="0 0 220 124" role="presentation">${g}<text x="110" y="118" text-anchor="middle" font-family="Roboto,sans-serif" font-size="14" font-weight="${noteChanged ? 700 : 400}" fill="${noteChanged ? 'var(--ember)' : 'currentColor'}">${noteChanged ? '✱ ' : ''}${nt(lang)}</text></svg>`;
  };
  const H = (w, ch) => ({ el: 'H', w, ch }), O = (w, ch) => ({ el: 'O', w: String(w), ch });
  const withTop = (arr, top) => Object.assign(arr, { top });
  const PICS = {
    base: mol([H('h'), O(5), H('h')], 'h = 2, 4, 6, …'),
    unequal: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 2, 4, 6, … (podem ser diferentes)', es: 'a, b = 2, 4, 6, … (pueden diferir)' }),
    anyh: mol([H('h'), O(5), H('h')], 'h = 1, 2, 3, …', true),
    oddh: mol([H('h'), O(5), H('h')], 'h = 1, 3, 5, …', true),
    o7: mol([H('h'), O(7, 1), H('h')], 'h = 2, 4, 6, …'),
    h3: mol(withTop([H('h'), O(5), H('h')], H('h', 1)), 'h = 2, 4, 6, …'),
    h2o2: mol([H('h'), O(5), O(5, 1), H('h')], 'h = 2, 4, 6, …'),
    h3k: mol([H('h'), O(5), H('h')], 'h = 3, 6, 9, …', true),
    h0: mol([H('h'), O(5), H('h')], 'h = 0, 2, 4, …', true),
    free: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 1, 2, 3, … (podem ser diferentes)', es: 'a, b = 1, 2, 3, … (pueden diferir)' }, true),
    unodd: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 1, 3, 5, … (podem ser diferentes)', es: 'a, b = 1, 3, 5, … (pueden diferir)' }, true),
    o7odd: mol([H('h'), O(7, 1), H('h')], 'h = 1, 3, 5, …', true),
    h3odd: mol(withTop([H('h'), O(5), H('h')], H('h', 1)), 'h = 1, 3, 5, …', true)
  };

  const rules = [
    { id: 'base', group: 'base', make: equal(even, 2, [5]),
      title: { en: 'O Livro original', es: 'El Libro original' },
      desc: { en: 'H–O–H, hidrogênios iguais, cada um com um número par positivo.', es: 'H–O–H, hidrógenos iguales, cada uno un número par positivo.' } },

    { id: 'unequal', group: 'one', make: pair(even),
      title: { en: 'Os dois hidrogênios podem ser diferentes', es: 'Los dos hidrógenos pueden ser distintos' },
      desc: { en: 'Cada H continua sendo um número par positivo, mas os dois não precisam mais ser iguais.', es: 'Cada H sigue siendo un número par positivo, pero ya no tienen que ser iguales.' },
      why: {
        en: [`Escreva os hidrogênios como 2${v('a')} e 2${v('b')} with ${v('a')}, ${v('b')} ≥ 1.`,
             `${v('W')} = 2${v('a')} + 5 + 2${v('b')} = 2(${v('a')} + ${v('b')} + 2) + 1, então todo peso é ímpar.`,
             `${v('a')} + ${v('b')} pode ser qualquer número inteiro a partir de 2, então o menor peso é 2·4 + 1 = 9.`,
             `Todo ímpar ${v('W')} ≥ 9 aparece de verdade: tome ${v('a')} = 1 e ${v('b')} = (${v('W')} − 7)/2. Então o novo Livro é formado por todos os números ímpares a partir de 9.`,
             `Comparado com o Livro original, as páginas novas são 11, 15, 19, … (resto 3 na divisão por 4). Cada uma precisa de dois hidrogênios diferentes, como 2 + 5 + 4 = 11.`],
        es: [`Escribe los hidrógenos como 2${v('a')} y 2${v('b')}, con ${v('a')}, ${v('b')} ≥ 1.`,
             `${v('W')} = 2${v('a')} + 5 + 2${v('b')} = 2(${v('a')} + ${v('b')} + 2) + 1, así que todo peso es impar.`,
             `${v('a')} + ${v('b')} puede ser cualquier entero desde 2, así que el peso más pequeño es 2·4 + 1 = 9.`,
             `Todo ${v('W')} impar ≥ 9 aparece de verdad: toma ${v('a')} = 1 y ${v('b')} = (${v('W')} − 7)/2. El nuevo Libro es todos los impares desde 9.`,
             `Comparado con el Libro original, las páginas nuevas son 11, 15, 19, … (residuo 3 al dividir entre 4). Cada una necesita dos hidrógenos distintos, como 2 + 5 + 4 = 11.`] } },

    { id: 'anyh', group: 'one', make: equal(pos, 2, [5]),
      title: { en: 'Qualquer peso positivo para o hidrogênio', es: 'Cualquier peso positivo para el hidrógeno' },
      desc: { en: 'Os dois H continuam iguais, mas H pode ser qualquer número inteiro positivo: 1, 2, 3, …', es: 'Los dos H siguen siendo iguales, pero H puede ser cualquier entero positivo: 1, 2, 3, …' },
      why: {
        en: [`${v('W')} = ${v('h')} + 5 + ${v('h')} = 2${v('h')} + 5 = 2(${v('h')} + 2) + 1, então todo peso é ímpar.`,
             `${v('h')} = 1 dá o menor peso, 7.`,
             `Todo ímpar ${v('W')} ≥ 7 aparece, com ${v('h')} = (${v('W')} − 5)/2. Então o novo Livro é formado por todos os números ímpares a partir de 7.`,
             `Olhe por dentro: valores pares de ${v('h')} dão o Livro original (resto 1 mod 4, a partir de 9), e valores ímpares de ${v('h')} dão resto 3 mod 4, a partir de 7. As duas metades juntas preenchem todos os números ímpares.`],
        es: [`${v('W')} = ${v('h')} + 5 + ${v('h')} = 2${v('h')} + 5 = 2(${v('h')} + 2) + 1, así que todo peso es impar.`,
             `${v('h')} = 1 da el peso más pequeño, 7.`,
             `Todo ${v('W')} impar ≥ 7 aparece, con ${v('h')} = (${v('W')} − 5)/2. El nuevo Libro es todos los impares desde 7.`,
             `Mira por dentro: los ${v('h')} pares dan el Libro original (residuo 1 módulo 4, desde 9) y los ${v('h')} impares dan residuo 3 módulo 4, desde 7. Las dos mitades juntas llenan todos los impares.`] } },

    { id: 'oddh', group: 'one', make: equal(odd, 2, [5]),
      title: { en: 'Hidrogênios ímpares', es: 'Hidrógenos impares' },
      desc: { en: 'Os dois H continuam iguais, mas H precisa ser ímpar: 1, 3, 5, …', es: 'Los dos H siguen siendo iguales, pero H debe ser impar: 1, 3, 5, …' },
      why: {
        en: [`Escreva ${v('h')} = 2${v('k')} + 1 com ${v('k')} ≥ 0.`,
             `${v('W')} = 2(2${v('k')} + 1) + 5 = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3: resto 3 na divisão por 4.`,
             `${v('k')} = 0 dá 7, e todo 4${v('m')} + 3 com ${v('m')} ≥ 1 aparece (tome ${v('k')} = ${v('m')} − 1). O novo Livro é 7, 11, 15, …`,
             `Por que o resto passou de 1 para 3? O dobro de um número par deixa resto 0 mod 4, mas o dobro de um ímpar deixa resto 2.`],
        es: [`Escribe ${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0.`,
             `${v('W')} = 2(2${v('k')} + 1) + 5 = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3: residuo 3 al dividir entre 4.`,
             `${v('k')} = 0 da 7, y todo 4${v('m')} + 3 con ${v('m')} ≥ 1 aparece (toma ${v('k')} = ${v('m')} − 1). El nuevo Libro es 7, 11, 15, …`,
             `¿Por qué el residuo pasó de 1 a 3? El doble de un par deja residuo 0 módulo 4, pero el doble de un impar deja residuo 2.`] } },

    { id: 'o7', group: 'one', make: equal(even, 2, [7]),
      title: { en: 'Oxigênio mais pesado', es: 'Oxígeno más pesado' },
      desc: { en: 'O oxigênio pesa 7 em vez de 5. Os hidrogênios como antes: iguais, positivos e pares.', es: 'El oxígeno pesa 7 en vez de 5. Los hidrógenos como antes: iguales, positivos y pares.' },
      why: {
        en: [`Com ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1: ${v('W')} = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3.`,
             `Resto 3 na divisão por 4, menor peso 11: o novo Livro é todo 4${v('m')} + 3 com ${v('m')} ≥ 2.`,
             `Compare com “Hidrogênios ímpares”: o mesmo resto, mas falta o 7. Mesmo padrão, outro ponto de partida.`],
        es: [`Con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1: ${v('W')} = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3.`,
             `Residuo 3 al dividir entre 4, peso más pequeño 11: el nuevo Libro es todo 4${v('m')} + 3 con ${v('m')} ≥ 2.`,
             `Compara con «Hidrógenos impares»: el mismo residuo, pero falta el 7. El mismo patrón, otro punto de partida.`] } },

    { id: 'h3', group: 'one', make: equal(even, 3, [5]),
      title: { en: 'Três hidrogênios', es: 'Tres hidrógenos' },
      desc: { en: 'A molécula é H₃O: três hidrogênios iguais, cada um positivo e par, com oxigênio 5.', es: 'La molécula es H₃O: tres hidrógenos iguales, cada uno positivo y par, con oxígeno 5.' },
      why: {
        en: [`${v('W')} = 3${v('h')} + 5 com ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, então ${v('W')} = 6${v('k')} + 5.`,
             `Resto 5 na divisão por 6, menor peso 11: todo 6${v('m')} + 5 com ${v('m')} ≥ 1.`,
             `O salto entre as páginas virou 6 = 3 · 2: o número de hidrogênios vezes o salto entre os pesos de hidrogênio permitidos.`],
        es: [`${v('W')} = 3${v('h')} + 5 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, así que ${v('W')} = 6${v('k')} + 5.`,
             `Residuo 5 al dividir entre 6, peso más pequeño 11: todo 6${v('m')} + 5 con ${v('m')} ≥ 1.`,
             `El salto entre páginas ahora es 6 = 3 · 2: el número de hidrógenos por el salto entre los pesos permitidos del hidrógeno.`] } },

    { id: 'h2o2', group: 'one', make: equal(even, 2, [5, 5]),
      title: { en: 'Dois oxigênios', es: 'Dos oxígenos' },
      desc: { en: 'A molécula é H–O–O–H (água oxigenada, no nosso mundo). Os hidrogênios como antes.', es: 'La molécula es H–O–O–H (agua oxigenada, en nuestro mundo). Los hidrógenos como antes.' },
      why: {
        en: [`${v('W')} = 2${v('h')} + 10 com ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, então ${v('W')} = 4${v('k')} + 10 = 4(${v('k')} + 2) + 2.`,
             `Todo peso é par, com resto 2 na divisão por 4; o menor é 14.`,
             `O oxigênio extra somou 5, um número ímpar, então todo peso passou de ímpar para par.`],
        es: [`${v('W')} = 2${v('h')} + 10 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, así que ${v('W')} = 4${v('k')} + 10 = 4(${v('k')} + 2) + 2.`,
             `Todo peso es par, con residuo 2 al dividir entre 4; el más pequeño es 14.`,
             `El oxígeno extra sumó 5, un número impar, así que todos los pesos pasaron de impares a pares.`] } },

    { id: 'h3k', group: 'one', make: equal(max => range(3, max, 3), 2, [5]),
      title: { en: 'Hidrogênios divisíveis por 3', es: 'Hidrógenos divisibles entre 3' },
      desc: { en: 'Os dois H continuam iguais, mas H precisa ser um múltiplo positivo de 3 (3, 6, 9, …) em vez de par.', es: 'Los dos H siguen siendo iguales, pero H debe ser un múltiplo positivo de 3 (3, 6, 9, …) en vez de par.' },
      why: {
        en: [`${v('h')} = 3${v('k')} with ${v('k')} ≥ 1, então ${v('W')} = 6${v('k')} + 5: 11, 17, 23, …`,
             `É exatamente o Livro de “Três hidrogênios”. Moléculas diferentes, a mesma página.`,
             `As duas regras dão 6${v('k')} + 5 porque 3 · (2${v('k')}) = 2 · (3${v('k')}). Um Livro nem sempre diz qual regra o escreveu.`],
        es: [`${v('h')} = 3${v('k')} con ${v('k')} ≥ 1, así que ${v('W')} = 6${v('k')} + 5: 11, 17, 23, …`,
             `Es exactamente el Libro de «Tres hidrógenos». Moléculas distintas, la misma página.`,
             `Las dos reglas dan 6${v('k')} + 5 porque 3 · (2${v('k')}) = 2 · (3${v('k')}). Un Libro no siempre dice qué regla lo escribió.`] } },

    { id: 'h0', group: 'one', make: equal(max => range(0, max, 2), 2, [5]),
      title: { en: 'Hidrogênios fantasmas', es: 'Hidrógenos fantasma' },
      desc: { en: 'Agora H pode pesar 0: H = 0, 2, 4, 6, … (um hidrogênio sem peso continua contando como átomo).', es: 'Ahora H puede pesar 0: H = 0, 2, 4, 6, … (un hidrógeno sin peso sigue siendo un átomo).' },
      why: {
        en: [`${v('h')} = 2${v('k')} with ${v('k')} ≥ 0, então ${v('W')} = 4${v('k')} + 5 = 4(${v('k')} + 1) + 1.`,
             `O mesmo resto do Livro original, 1 mod 4, mas agora o Livro começa em 5 (0 + 5 + 0).`,
             `Então a condição ${v('m')} ≥ 2 no Teorema 1.2 está lá justamente porque os hidrogênios precisam ser positivos.`],
        es: [`${v('h')} = 2${v('k')} con ${v('k')} ≥ 0, así que ${v('W')} = 4${v('k')} + 5 = 4(${v('k')} + 1) + 1.`,
             `El mismo residuo que el Libro original, 1 módulo 4, pero ahora el Libro empieza en 5 (0 + 5 + 0).`,
             `Así que la condición ${v('m')} ≥ 2 del Teorema 1.2 está ahí justamente porque los hidrógenos deben ser positivos.`] } },

    /* challenge: two changes at once */
    { id: 'free', group: 'two', make: pair(pos),
      title: { en: 'Diferentes e de qualquer peso', es: 'Distintos y de cualquier peso' },
      desc: { en: 'Os dois H podem ser diferentes, e cada um pode ser qualquer número inteiro positivo.', es: 'Los dos H pueden ser distintos, y cada uno puede ser cualquier entero positivo.' },
      why: {
        en: [`${v('W')} = ${v('a')} + 5 + ${v('b')} with ${v('a')}, ${v('b')} ≥ 1, e ${v('a')} + ${v('b')} pode ser qualquer número inteiro a partir de 2.`,
             `Então o novo Livro é formado por todos os números inteiros a partir de 7, pares e ímpares.`,
             `Cada mudança sozinha mantinha todo peso ímpar. Juntas elas quebram a paridade: 1 + 5 + 2 = 8.`],
        es: [`${v('W')} = ${v('a')} + 5 + ${v('b')} con ${v('a')}, ${v('b')} ≥ 1, y ${v('a')} + ${v('b')} puede ser cualquier entero desde 2.`,
             `El nuevo Libro es todos los enteros desde 7, pares e impares.`,
             `Cada cambio por separado dejaba todos los pesos impares. Juntos rompen la paridad: 1 + 5 + 2 = 8.`] } },

    { id: 'unodd', group: 'two', make: pair(odd),
      title: { en: 'Diferentes e ímpares', es: 'Distintos e impares' },
      desc: { en: 'Os dois H podem ser diferentes, e cada um precisa ser ímpar.', es: 'Los dos H pueden ser distintos, y cada uno debe ser impar.' },
      why: {
        en: [`${v('a')} = 2${v('s')} + 1, ${v('b')} = 2${v('t')} + 1 com ${v('s')}, ${v('t')} ≥ 0: ${v('W')} = 2(${v('s')} + ${v('t')} + 3) + 1, ímpar, a partir de 7.`,
             `${v('s')} + ${v('t')} assume todos os valores 0, 1, 2, …, então todo número ímpar a partir de 7 aparece.`,
             `Hidrogênios ímpares iguais davam só resto 3 mod 4. Deixar que sejam diferentes preenche também o resto 1: 1 + 5 + 3 = 9.`],
        es: [`${v('a')} = 2${v('s')} + 1, ${v('b')} = 2${v('t')} + 1 con ${v('s')}, ${v('t')} ≥ 0: ${v('W')} = 2(${v('s')} + ${v('t')} + 3) + 1, impar, desde 7.`,
             `${v('s')} + ${v('t')} toma todos los valores 0, 1, 2, …, así que aparece todo impar desde 7.`,
             `Con hidrógenos impares iguales solo salía residuo 3 módulo 4. Al dejarlos ser distintos aparece también el residuo 1: 1 + 5 + 3 = 9.`] } },

    { id: 'o7odd', group: 'two', make: equal(odd, 2, [7]),
      title: { en: 'Oxigênio mais pesado e hidrogênios ímpares', es: 'Oxígeno más pesado e hidrógenos impares' },
      desc: { en: 'O oxigênio pesa 7, e os H iguais são ímpares.', es: 'El oxígeno pesa 7, y los H iguales son impares.' },
      why: {
        en: [`${v('h')} = 2${v('k')} + 1 com ${v('k')} ≥ 0: ${v('W')} = 4${v('k')} + 2 + 7 = 4(${v('k')} + 2) + 1.`,
             `Resto 1 mod 4, menor peso 9: exatamente o Livro original!`,
             `Cada mudança sozinha levava o Livro para resto 3. Juntas elas se cancelam: hidrogênios ímpares somam 2 mod 4, e o oxigênio mais pesado soma mais 2.`],
        es: [`${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0: ${v('W')} = 4${v('k')} + 2 + 7 = 4(${v('k')} + 2) + 1.`,
             `Residuo 1 módulo 4, peso más pequeño 9: ¡exactamente el Libro original!`,
             `Cada cambio por separado llevaba el Libro a residuo 3. Juntos se cancelan: los hidrógenos impares suman 2 módulo 4 y el oxígeno más pesado suma otros 2.`] } },

    { id: 'h3odd', group: 'two', make: equal(odd, 3, [5]),
      title: { en: 'Três hidrogênios ímpares', es: 'Tres hidrógenos impares' },
      desc: { en: 'H₃O com três hidrogênios ímpares iguais.', es: 'H₃O con tres hidrógenos impares iguales.' },
      why: {
        en: [`${v('h')} = 2${v('k')} + 1: ${v('W')} = 3(2${v('k')} + 1) + 5 = 6${v('k')} + 8 = 6(${v('k')} + 1) + 2.`,
             `Todo peso é par, resto 2 na divisão por 6: 8, 14, 20, …`,
             `Três números ímpares somam um número ímpar, e ímpar + 5 é par.`],
        es: [`${v('h')} = 2${v('k')} + 1: ${v('W')} = 3(2${v('k')} + 1) + 5 = 6${v('k')} + 8 = 6(${v('k')} + 1) + 2.`,
             `Todo peso es par, con residuo 2 al dividir entre 6: 8, 14, 20, …`,
             `Tres impares suman un impar, e impar + 5 es par.`] } }
  ];

  rules.forEach(r => { r.pic = PICS[r.id]; });
  const el = document.getElementById('whatif-water');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'water', max: 72, cols: [2, 3, 4, 6], defaultCols: 4,
    setName: { en: 'o novo Livro', es: 'el nuevo Libro' },
    intro: { en: 'O Livro da Água tem 9, 13, 17, …, todo 4' + v('m') + ' + 1 a partir de 9 (Teorema 1.2). El Gran Pesado deixa você reescrever uma lei de Mojadito. O que acontece com o Livro?',
             es: 'El Libro del Agua tiene 9, 13, 17, …, todo 4' + v('m') + ' + 1 desde 9 (Teorema 1.2). El Gran Pesado te deja reescribir una ley de Mojadito. ¿Qué le pasa al Libro?' },
    base: { en: 'H–O–H. O oxigênio pesa 5. Os dois hidrogênios são iguais, e cada um pesa um número par positivo. As moléculas aparecem como hidrogênio + oxigênio + hidrogênio. Nos desenhos, ✱ e um anel tracejado marcam o que cada regra muda.',
            es: 'H–O–H. El oxígeno pesa 5. Los dos hidrógenos son iguales, y cada uno pesa un número par positivo. Las moléculas se muestran como hidrógeno + oxígeno + hidrógeno. En los dibujos, ✱ y un anillo punteado marcan lo que cambia cada regla.' },
    rules,
    reverse: { options: ['base', 'unequal', 'anyh', 'oddh', 'o7', 'h3', 'h2o2', 'h3k', 'h0'],
               pages: ['oddh', 'h3', 'o7', 'h0', 'unequal', 'h2o2', 'anyh', 'base'] }
  });
})();
