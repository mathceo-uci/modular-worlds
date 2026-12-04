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
    unequal: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 2, 4, 6, … (may differ)', es: 'a, b = 2, 4, 6, … (pueden diferir)' }),
    anyh: mol([H('h'), O(5), H('h')], 'h = 1, 2, 3, …', true),
    oddh: mol([H('h'), O(5), H('h')], 'h = 1, 3, 5, …', true),
    o7: mol([H('h'), O(7, 1), H('h')], 'h = 2, 4, 6, …'),
    h3: mol(withTop([H('h'), O(5), H('h')], H('h', 1)), 'h = 2, 4, 6, …'),
    h2o2: mol([H('h'), O(5), O(5, 1), H('h')], 'h = 2, 4, 6, …'),
    h3k: mol([H('h'), O(5), H('h')], 'h = 3, 6, 9, …', true),
    h0: mol([H('h'), O(5), H('h')], 'h = 0, 2, 4, …', true),
    free: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 1, 2, 3, … (may differ)', es: 'a, b = 1, 2, 3, … (pueden diferir)' }, true),
    unodd: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 1, 3, 5, … (may differ)', es: 'a, b = 1, 3, 5, … (pueden diferir)' }, true),
    o7odd: mol([H('h'), O(7, 1), H('h')], 'h = 1, 3, 5, …', true),
    h3odd: mol(withTop([H('h'), O(5), H('h')], H('h', 1)), 'h = 1, 3, 5, …', true)
  };

  const rules = [
    { id: 'base', group: 'base', make: equal(even, 2, [5]),
      title: { en: 'The original Book', es: 'El Libro original' },
      desc: { en: 'H–O–H, matching hydrogens, each a positive even number.', es: 'H–O–H, hidrógenos iguales, cada uno un número par positivo.' } },

    { id: 'unequal', group: 'one', make: pair(even),
      title: { en: 'The two hydrogens may differ', es: 'Los dos hidrógenos pueden ser distintos' },
      desc: { en: 'Each H is still a positive even number, but the two no longer have to match.', es: 'Cada H sigue siendo un número par positivo, pero ya no tienen que ser iguales.' },
      why: {
        en: [`Write the hydrogens as 2${v('a')} and 2${v('b')} with ${v('a')}, ${v('b')} ≥ 1.`,
             `${v('W')} = 2${v('a')} + 5 + 2${v('b')} = 2(${v('a')} + ${v('b')} + 2) + 1, so every weight is odd.`,
             `${v('a')} + ${v('b')} can be any whole number from 2 up, so the smallest weight is 2·4 + 1 = 9.`,
             `Every odd ${v('W')} ≥ 9 really appears: take ${v('a')} = 1 and ${v('b')} = (${v('W')} − 7)/2. So the new Book is every odd number from 9 on.`,
             `Compared with the original Book, the new pages are 11, 15, 19, … (remainder 3 when divided by 4). Each one needs two different hydrogens, like 2 + 5 + 4 = 11.`],
        es: [`Escribe los hidrógenos como 2${v('a')} y 2${v('b')}, con ${v('a')}, ${v('b')} ≥ 1.`,
             `${v('W')} = 2${v('a')} + 5 + 2${v('b')} = 2(${v('a')} + ${v('b')} + 2) + 1, así que todo peso es impar.`,
             `${v('a')} + ${v('b')} puede ser cualquier entero desde 2, así que el peso más pequeño es 2·4 + 1 = 9.`,
             `Todo ${v('W')} impar ≥ 9 aparece de verdad: toma ${v('a')} = 1 y ${v('b')} = (${v('W')} − 7)/2. El nuevo Libro es todos los impares desde 9.`,
             `Comparado con el Libro original, las páginas nuevas son 11, 15, 19, … (residuo 3 al dividir entre 4). Cada una necesita dos hidrógenos distintos, como 2 + 5 + 4 = 11.`] } },

    { id: 'anyh', group: 'one', make: equal(pos, 2, [5]),
      title: { en: 'Any positive hydrogen weight', es: 'Cualquier peso positivo para el hidrógeno' },
      desc: { en: 'The two H’s still match, but H can be any positive whole number: 1, 2, 3, …', es: 'Los dos H siguen siendo iguales, pero H puede ser cualquier entero positivo: 1, 2, 3, …' },
      why: {
        en: [`${v('W')} = ${v('h')} + 5 + ${v('h')} = 2${v('h')} + 5 = 2(${v('h')} + 2) + 1, so every weight is odd.`,
             `${v('h')} = 1 gives the smallest weight, 7.`,
             `Every odd ${v('W')} ≥ 7 appears, with ${v('h')} = (${v('W')} − 5)/2. So the new Book is every odd number from 7 on.`,
             `Look inside: even ${v('h')} give the original Book (remainder 1 mod 4, from 9), and odd ${v('h')} give remainder 3 mod 4, from 7. The two halves together fill every odd number.`],
        es: [`${v('W')} = ${v('h')} + 5 + ${v('h')} = 2${v('h')} + 5 = 2(${v('h')} + 2) + 1, así que todo peso es impar.`,
             `${v('h')} = 1 da el peso más pequeño, 7.`,
             `Todo ${v('W')} impar ≥ 7 aparece, con ${v('h')} = (${v('W')} − 5)/2. El nuevo Libro es todos los impares desde 7.`,
             `Mira por dentro: los ${v('h')} pares dan el Libro original (residuo 1 módulo 4, desde 9) y los ${v('h')} impares dan residuo 3 módulo 4, desde 7. Las dos mitades juntas llenan todos los impares.`] } },

    { id: 'oddh', group: 'one', make: equal(odd, 2, [5]),
      title: { en: 'Odd hydrogens', es: 'Hidrógenos impares' },
      desc: { en: 'The two H’s still match, but H must be odd: 1, 3, 5, …', es: 'Los dos H siguen siendo iguales, pero H debe ser impar: 1, 3, 5, …' },
      why: {
        en: [`Write ${v('h')} = 2${v('k')} + 1 with ${v('k')} ≥ 0.`,
             `${v('W')} = 2(2${v('k')} + 1) + 5 = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3: remainder 3 when divided by 4.`,
             `${v('k')} = 0 gives 7, and every 4${v('m')} + 3 with ${v('m')} ≥ 1 appears (take ${v('k')} = ${v('m')} − 1). The new Book is 7, 11, 15, …`,
             `Why did the remainder move from 1 to 3? Twice an even number leaves remainder 0 mod 4, but twice an odd number leaves remainder 2.`],
        es: [`Escribe ${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0.`,
             `${v('W')} = 2(2${v('k')} + 1) + 5 = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3: residuo 3 al dividir entre 4.`,
             `${v('k')} = 0 da 7, y todo 4${v('m')} + 3 con ${v('m')} ≥ 1 aparece (toma ${v('k')} = ${v('m')} − 1). El nuevo Libro es 7, 11, 15, …`,
             `¿Por qué el residuo pasó de 1 a 3? El doble de un par deja residuo 0 módulo 4, pero el doble de un impar deja residuo 2.`] } },

    { id: 'o7', group: 'one', make: equal(even, 2, [7]),
      title: { en: 'Heavier oxygen', es: 'Oxígeno más pesado' },
      desc: { en: 'Oxygen weighs 7 instead of 5. Hydrogens as before: matching, positive, even.', es: 'El oxígeno pesa 7 en vez de 5. Los hidrógenos como antes: iguales, positivos y pares.' },
      why: {
        en: [`With ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1: ${v('W')} = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3.`,
             `Remainder 3 when divided by 4, smallest weight 11: the new Book is every 4${v('m')} + 3 with ${v('m')} ≥ 2.`,
             `Compare with “Odd hydrogens”: the same remainder, but 7 is missing. Same pattern, different starting point.`],
        es: [`Con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1: ${v('W')} = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3.`,
             `Residuo 3 al dividir entre 4, peso más pequeño 11: el nuevo Libro es todo 4${v('m')} + 3 con ${v('m')} ≥ 2.`,
             `Compara con «Hidrógenos impares»: el mismo residuo, pero falta el 7. El mismo patrón, otro punto de partida.`] } },

    { id: 'h3', group: 'one', make: equal(even, 3, [5]),
      title: { en: 'Three hydrogens', es: 'Tres hidrógenos' },
      desc: { en: 'The molecule is H₃O: three matching hydrogens, each positive and even, with oxygen 5.', es: 'La molécula es H₃O: tres hidrógenos iguales, cada uno positivo y par, con oxígeno 5.' },
      why: {
        en: [`${v('W')} = 3${v('h')} + 5 with ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, so ${v('W')} = 6${v('k')} + 5.`,
             `Remainder 5 when divided by 6, smallest weight 11: every 6${v('m')} + 5 with ${v('m')} ≥ 1.`,
             `The step between pages became 6 = 3 · 2: the number of hydrogens times the step between allowed hydrogen weights.`],
        es: [`${v('W')} = 3${v('h')} + 5 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, así que ${v('W')} = 6${v('k')} + 5.`,
             `Residuo 5 al dividir entre 6, peso más pequeño 11: todo 6${v('m')} + 5 con ${v('m')} ≥ 1.`,
             `El salto entre páginas ahora es 6 = 3 · 2: el número de hidrógenos por el salto entre los pesos permitidos del hidrógeno.`] } },

    { id: 'h2o2', group: 'one', make: equal(even, 2, [5, 5]),
      title: { en: 'Two oxygens', es: 'Dos oxígenos' },
      desc: { en: 'The molecule is H–O–O–H (hydrogen peroxide, in our world). Hydrogens as before.', es: 'La molécula es H–O–O–H (agua oxigenada, en nuestro mundo). Los hidrógenos como antes.' },
      why: {
        en: [`${v('W')} = 2${v('h')} + 10 with ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, so ${v('W')} = 4${v('k')} + 10 = 4(${v('k')} + 2) + 2.`,
             `Every weight is even, with remainder 2 when divided by 4; the smallest is 14.`,
             `The extra oxygen added 5, an odd number, so every weight flipped from odd to even.`],
        es: [`${v('W')} = 2${v('h')} + 10 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, así que ${v('W')} = 4${v('k')} + 10 = 4(${v('k')} + 2) + 2.`,
             `Todo peso es par, con residuo 2 al dividir entre 4; el más pequeño es 14.`,
             `El oxígeno extra sumó 5, un número impar, así que todos los pesos pasaron de impares a pares.`] } },

    { id: 'h3k', group: 'one', make: equal(max => range(3, max, 3), 2, [5]),
      title: { en: 'Hydrogens divisible by 3', es: 'Hidrógenos divisibles entre 3' },
      desc: { en: 'The two H’s still match, but H must be a positive multiple of 3 (3, 6, 9, …) instead of even.', es: 'Los dos H siguen siendo iguales, pero H debe ser un múltiplo positivo de 3 (3, 6, 9, …) en vez de par.' },
      why: {
        en: [`${v('h')} = 3${v('k')} with ${v('k')} ≥ 1, so ${v('W')} = 6${v('k')} + 5: 11, 17, 23, …`,
             `That is exactly the “Three hydrogens” Book. Different molecules, same page.`,
             `Both rules give 6${v('k')} + 5 because 3 · (2${v('k')}) = 2 · (3${v('k')}). A Book does not always tell you which rule wrote it.`],
        es: [`${v('h')} = 3${v('k')} con ${v('k')} ≥ 1, así que ${v('W')} = 6${v('k')} + 5: 11, 17, 23, …`,
             `Es exactamente el Libro de «Tres hidrógenos». Moléculas distintas, la misma página.`,
             `Las dos reglas dan 6${v('k')} + 5 porque 3 · (2${v('k')}) = 2 · (3${v('k')}). Un Libro no siempre dice qué regla lo escribió.`] } },

    { id: 'h0', group: 'one', make: equal(max => range(0, max, 2), 2, [5]),
      title: { en: 'Ghost hydrogens', es: 'Hidrógenos fantasma' },
      desc: { en: 'H may now weigh 0: H = 0, 2, 4, 6, … (a weightless hydrogen still counts as an atom).', es: 'Ahora H puede pesar 0: H = 0, 2, 4, 6, … (un hidrógeno sin peso sigue siendo un átomo).' },
      why: {
        en: [`${v('h')} = 2${v('k')} with ${v('k')} ≥ 0, so ${v('W')} = 4${v('k')} + 5 = 4(${v('k')} + 1) + 1.`,
             `Same remainder as the original Book, 1 mod 4, but the Book now starts at 5 (0 + 5 + 0).`,
             `So the condition ${v('m')} ≥ 2 in Theorem 1.2 is there exactly because hydrogens must be positive.`],
        es: [`${v('h')} = 2${v('k')} con ${v('k')} ≥ 0, así que ${v('W')} = 4${v('k')} + 5 = 4(${v('k')} + 1) + 1.`,
             `El mismo residuo que el Libro original, 1 módulo 4, pero ahora el Libro empieza en 5 (0 + 5 + 0).`,
             `Así que la condición ${v('m')} ≥ 2 del Teorema 1.2 está ahí justamente porque los hidrógenos deben ser positivos.`] } },

    /* challenge: two changes at once */
    { id: 'free', group: 'two', make: pair(pos),
      title: { en: 'Unequal and any weight', es: 'Distintos y de cualquier peso' },
      desc: { en: 'The two H’s may differ, and each can be any positive whole number.', es: 'Los dos H pueden ser distintos, y cada uno puede ser cualquier entero positivo.' },
      why: {
        en: [`${v('W')} = ${v('a')} + 5 + ${v('b')} with ${v('a')}, ${v('b')} ≥ 1, and ${v('a')} + ${v('b')} can be any whole number from 2 up.`,
             `So the new Book is every whole number from 7 on, odd and even.`,
             `Each change alone kept every weight odd. Together they break parity: 1 + 5 + 2 = 8.`],
        es: [`${v('W')} = ${v('a')} + 5 + ${v('b')} con ${v('a')}, ${v('b')} ≥ 1, y ${v('a')} + ${v('b')} puede ser cualquier entero desde 2.`,
             `El nuevo Libro es todos los enteros desde 7, pares e impares.`,
             `Cada cambio por separado dejaba todos los pesos impares. Juntos rompen la paridad: 1 + 5 + 2 = 8.`] } },

    { id: 'unodd', group: 'two', make: pair(odd),
      title: { en: 'Unequal and odd', es: 'Distintos e impares' },
      desc: { en: 'The two H’s may differ, and each must be odd.', es: 'Los dos H pueden ser distintos, y cada uno debe ser impar.' },
      why: {
        en: [`${v('a')} = 2${v('s')} + 1, ${v('b')} = 2${v('t')} + 1 with ${v('s')}, ${v('t')} ≥ 0: ${v('W')} = 2(${v('s')} + ${v('t')} + 3) + 1, odd, from 7 on.`,
             `${v('s')} + ${v('t')} takes every value 0, 1, 2, …, so every odd number from 7 appears.`,
             `Matching odd hydrogens gave only remainder 3 mod 4. Letting them differ fills in remainder 1 too: 1 + 5 + 3 = 9.`],
        es: [`${v('a')} = 2${v('s')} + 1, ${v('b')} = 2${v('t')} + 1 con ${v('s')}, ${v('t')} ≥ 0: ${v('W')} = 2(${v('s')} + ${v('t')} + 3) + 1, impar, desde 7.`,
             `${v('s')} + ${v('t')} toma todos los valores 0, 1, 2, …, así que aparece todo impar desde 7.`,
             `Con hidrógenos impares iguales solo salía residuo 3 módulo 4. Al dejarlos ser distintos aparece también el residuo 1: 1 + 5 + 3 = 9.`] } },

    { id: 'o7odd', group: 'two', make: equal(odd, 2, [7]),
      title: { en: 'Heavier oxygen and odd hydrogens', es: 'Oxígeno más pesado e hidrógenos impares' },
      desc: { en: 'Oxygen weighs 7, and the matching H’s are odd.', es: 'El oxígeno pesa 7, y los H iguales son impares.' },
      why: {
        en: [`${v('h')} = 2${v('k')} + 1 with ${v('k')} ≥ 0: ${v('W')} = 4${v('k')} + 2 + 7 = 4(${v('k')} + 2) + 1.`,
             `Remainder 1 mod 4, smallest weight 9: exactly the original Book!`,
             `Each change alone moved the Book to remainder 3. Together they cancel: odd hydrogens add 2 mod 4, and the heavier oxygen adds 2 more.`],
        es: [`${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0: ${v('W')} = 4${v('k')} + 2 + 7 = 4(${v('k')} + 2) + 1.`,
             `Residuo 1 módulo 4, peso más pequeño 9: ¡exactamente el Libro original!`,
             `Cada cambio por separado llevaba el Libro a residuo 3. Juntos se cancelan: los hidrógenos impares suman 2 módulo 4 y el oxígeno más pesado suma otros 2.`] } },

    { id: 'h3odd', group: 'two', make: equal(odd, 3, [5]),
      title: { en: 'Three odd hydrogens', es: 'Tres hidrógenos impares' },
      desc: { en: 'H₃O with three matching odd hydrogens.', es: 'H₃O con tres hidrógenos impares iguales.' },
      why: {
        en: [`${v('h')} = 2${v('k')} + 1: ${v('W')} = 3(2${v('k')} + 1) + 5 = 6${v('k')} + 8 = 6(${v('k')} + 1) + 2.`,
             `Every weight is even, remainder 2 when divided by 6: 8, 14, 20, …`,
             `Three odd numbers add to an odd number, and odd + 5 is even.`],
        es: [`${v('h')} = 2${v('k')} + 1: ${v('W')} = 3(2${v('k')} + 1) + 5 = 6${v('k')} + 8 = 6(${v('k')} + 1) + 2.`,
             `Todo peso es par, con residuo 2 al dividir entre 6: 8, 14, 20, …`,
             `Tres impares suman un impar, e impar + 5 es par.`] } }
  ];

  rules.forEach(r => { r.pic = PICS[r.id]; });
  const el = document.getElementById('whatif-water');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'water', max: 72, cols: [2, 3, 4, 6], defaultCols: 4,
    setName: { en: 'Book', es: 'el nuevo Libro' },
    intro: { en: 'The Book of Water holds 9, 13, 17, …, every 4' + v('m') + ' + 1 from 9 on (Theorem 1.2). El Gran Pesado lets you rewrite one law of Mojadito. What happens to the Book?',
             es: 'El Libro del Agua tiene 9, 13, 17, …, todo 4' + v('m') + ' + 1 desde 9 (Teorema 1.2). El Gran Pesado te deja reescribir una ley de Mojadito. ¿Qué le pasa al Libro?' },
    base: { en: 'H–O–H. Oxygen weighs 5. The two hydrogens match, and each weighs a positive even number. Molecules are shown as hydrogen + oxygen + hydrogen. In the pictures, ✱ and a dashed ring mark what each rule changes.',
            es: 'H–O–H. El oxígeno pesa 5. Los dos hidrógenos son iguales, y cada uno pesa un número par positivo. Las moléculas se muestran como hidrógeno + oxígeno + hidrógeno. En los dibujos, ✱ y un anillo punteado marcan lo que cambia cada regla.' },
    rules,
    reverse: { options: ['base', 'unequal', 'anyh', 'oddh', 'o7', 'h3', 'h2o2', 'h3k', 'h0'],
               pages: ['oddh', 'h3', 'o7', 'h0', 'unequal', 'h2o2', 'anyh', 'base'] }
  });
})();
