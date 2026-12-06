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
    unequal: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 2, 4, 6, … (possono essere diversi)', es: 'a, b = 2, 4, 6, … (pueden diferir)' }),
    anyh: mol([H('h'), O(5), H('h')], 'h = 1, 2, 3, …', true),
    oddh: mol([H('h'), O(5), H('h')], 'h = 1, 3, 5, …', true),
    o7: mol([H('h'), O(7, 1), H('h')], 'h = 2, 4, 6, …'),
    h3: mol(withTop([H('h'), O(5), H('h')], H('h', 1)), 'h = 2, 4, 6, …'),
    h2o2: mol([H('h'), O(5), O(5, 1), H('h')], 'h = 2, 4, 6, …'),
    h3k: mol([H('h'), O(5), H('h')], 'h = 3, 6, 9, …', true),
    h0: mol([H('h'), O(5), H('h')], 'h = 0, 2, 4, …', true),
    free: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 1, 2, 3, … (possono essere diversi)', es: 'a, b = 1, 2, 3, … (pueden diferir)' }, true),
    unodd: mol([H('a', 1), O(5), H('b', 1)], { en: 'a, b = 1, 3, 5, … (possono essere diversi)', es: 'a, b = 1, 3, 5, … (pueden diferir)' }, true),
    o7odd: mol([H('h'), O(7, 1), H('h')], 'h = 1, 3, 5, …', true),
    h3odd: mol(withTop([H('h'), O(5), H('h')], H('h', 1)), 'h = 1, 3, 5, …', true)
  };

  const rules = [
    { id: 'base', group: 'base', make: equal(even, 2, [5]),
      title: { en: 'Il Libro originale', es: 'El Libro original' },
      desc: { en: 'H–O–H, idrogeni uguali, ciascuno un numero pari positivo.', es: 'H–O–H, hidrógenos iguales, cada uno un número par positivo.' } },

    { id: 'unequal', group: 'one', make: pair(even),
      title: { en: 'I due idrogeni possono essere diversi', es: 'Los dos hidrógenos pueden ser distintos' },
      desc: { en: 'Ogni H è ancora un numero pari positivo, ma i due non devono più essere uguali.', es: 'Cada H sigue siendo un número par positivo, pero ya no tienen que ser iguales.' },
      why: {
        en: [`Scrivi gli idrogeni come 2${v('a')} e 2${v('b')} with ${v('a')}, ${v('b')} ≥ 1.`,
             `${v('W')} = 2${v('a')} + 5 + 2${v('b')} = 2(${v('a')} + ${v('b')} + 2) + 1, quindi ogni peso è dispari.`,
             `${v('a')} + ${v('b')} può essere qualsiasi numero intero da 2 in su, quindi il peso minimo è 2·4 + 1 = 9.`,
             `Ogni valore dispari ${v('W')} ≥ 9 compare davvero: prendi ${v('a')} = 1 e ${v('b')} = (${v('W')} − 7)/2. Quindi il nuovo Libro è fatto di tutti i numeri dispari da 9 in poi.`,
             `Rispetto al Libro originale, le pagine nuove sono 11, 15, 19, … (resto 3 nella divisione per 4). Ognuna ha bisogno di due idrogeni diversi, come 2 + 5 + 4 = 11.`],
        es: [`Escribe los hidrógenos como 2${v('a')} y 2${v('b')}, con ${v('a')}, ${v('b')} ≥ 1.`,
             `${v('W')} = 2${v('a')} + 5 + 2${v('b')} = 2(${v('a')} + ${v('b')} + 2) + 1, así que todo peso es impar.`,
             `${v('a')} + ${v('b')} puede ser cualquier entero desde 2, así que el peso más pequeño es 2·4 + 1 = 9.`,
             `Todo ${v('W')} impar ≥ 9 aparece de verdad: toma ${v('a')} = 1 y ${v('b')} = (${v('W')} − 7)/2. El nuevo Libro es todos los impares desde 9.`,
             `Comparado con el Libro original, las páginas nuevas son 11, 15, 19, … (residuo 3 al dividir entre 4). Cada una necesita dos hidrógenos distintos, como 2 + 5 + 4 = 11.`] } },

    { id: 'anyh', group: 'one', make: equal(pos, 2, [5]),
      title: { en: 'Qualsiasi peso positivo per l\'idrogeno', es: 'Cualquier peso positivo para el hidrógeno' },
      desc: { en: 'I due H sono ancora uguali, ma H può essere qualsiasi numero intero positivo: 1, 2, 3, …', es: 'Los dos H siguen siendo iguales, pero H puede ser cualquier entero positivo: 1, 2, 3, …' },
      why: {
        en: [`${v('W')} = ${v('h')} + 5 + ${v('h')} = 2${v('h')} + 5 = 2(${v('h')} + 2) + 1, quindi ogni peso è dispari.`,
             `${v('h')} = 1 dà il peso minimo, 7.`,
             `Ogni valore dispari ${v('W')} ≥ 7 compare, con ${v('h')} = (${v('W')} − 5)/2. Quindi il nuovo Libro è fatto di tutti i numeri dispari da 7 in poi.`,
             `Guarda dentro: i valori pari di ${v('h')} danno il Libro originale (resto 1 mod 4, da 9), e i valori dispari di ${v('h')} danno resto 3 mod 4, da 7. Le due metà insieme riempiono tutti i numeri dispari.`],
        es: [`${v('W')} = ${v('h')} + 5 + ${v('h')} = 2${v('h')} + 5 = 2(${v('h')} + 2) + 1, así que todo peso es impar.`,
             `${v('h')} = 1 da el peso más pequeño, 7.`,
             `Todo ${v('W')} impar ≥ 7 aparece, con ${v('h')} = (${v('W')} − 5)/2. El nuevo Libro es todos los impares desde 7.`,
             `Mira por dentro: los ${v('h')} pares dan el Libro original (residuo 1 módulo 4, desde 9) y los ${v('h')} impares dan residuo 3 módulo 4, desde 7. Las dos mitades juntas llenan todos los impares.`] } },

    { id: 'oddh', group: 'one', make: equal(odd, 2, [5]),
      title: { en: 'Idrogeni dispari', es: 'Hidrógenos impares' },
      desc: { en: 'I due H sono ancora uguali, ma H deve essere dispari: 1, 3, 5, …', es: 'Los dos H siguen siendo iguales, pero H debe ser impar: 1, 3, 5, …' },
      why: {
        en: [`Scrivi ${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0.`,
             `${v('W')} = 2(2${v('k')} + 1) + 5 = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3: resto 3 nella divisione per 4.`,
             `${v('k')} = 0 dà 7, e ogni 4${v('m')} + 3 con ${v('m')} ≥ 1 compare (prendi ${v('k')} = ${v('m')} − 1). Il nuovo Libro è 7, 11, 15, …`,
             `Perché il resto è passato da 1 a 3? Il doppio di un numero pari lascia resto 0 mod 4, ma il doppio di un dispari lascia resto 2.`],
        es: [`Escribe ${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0.`,
             `${v('W')} = 2(2${v('k')} + 1) + 5 = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3: residuo 3 al dividir entre 4.`,
             `${v('k')} = 0 da 7, y todo 4${v('m')} + 3 con ${v('m')} ≥ 1 aparece (toma ${v('k')} = ${v('m')} − 1). El nuevo Libro es 7, 11, 15, …`,
             `¿Por qué el residuo pasó de 1 a 3? El doble de un par deja residuo 0 módulo 4, pero el doble de un impar deja residuo 2.`] } },

    { id: 'o7', group: 'one', make: equal(even, 2, [7]),
      title: { en: 'Ossigeno più pesante', es: 'Oxígeno más pesado' },
      desc: { en: 'L\'ossigeno pesa 7 invece di 5. Gli idrogeni come prima: uguali, positivi, pari.', es: 'El oxígeno pesa 7 en vez de 5. Los hidrógenos como antes: iguales, positivos y pares.' },
      why: {
        en: [`Con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1: ${v('W')} = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3.`,
             `Resto 3 nella divisione per 4, peso minimo 11: il nuovo Libro è fatto di tutti i 4${v('m')} + 3 con ${v('m')} ≥ 2.`,
             `Confronta con «Idrogeni dispari»: stesso resto, ma manca il 7. Stesso schema, punto di partenza diverso.`],
        es: [`Con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1: ${v('W')} = 4${v('k')} + 7 = 4(${v('k')} + 1) + 3.`,
             `Residuo 3 al dividir entre 4, peso más pequeño 11: el nuevo Libro es todo 4${v('m')} + 3 con ${v('m')} ≥ 2.`,
             `Compara con «Hidrógenos impares»: el mismo residuo, pero falta el 7. El mismo patrón, otro punto de partida.`] } },

    { id: 'h3', group: 'one', make: equal(even, 3, [5]),
      title: { en: 'Tre idrogeni', es: 'Tres hidrógenos' },
      desc: { en: 'La molecola è H₃O: tre idrogeni uguali, ciascuno positivo e pari, con l\'ossigeno 5.', es: 'La molécula es H₃O: tres hidrógenos iguales, cada uno positivo y par, con oxígeno 5.' },
      why: {
        en: [`${v('W')} = 3${v('h')} + 5 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, quindi ${v('W')} = 6${v('k')} + 5.`,
             `Resto 5 nella divisione per 6, peso minimo 11: tutti i 6${v('m')} + 5 con ${v('m')} ≥ 1.`,
             `Il passo tra le pagine è diventato 6 = 3 · 2: il numero di idrogeni per il passo tra i pesi permessi dell'idrogeno.`],
        es: [`${v('W')} = 3${v('h')} + 5 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, así que ${v('W')} = 6${v('k')} + 5.`,
             `Residuo 5 al dividir entre 6, peso más pequeño 11: todo 6${v('m')} + 5 con ${v('m')} ≥ 1.`,
             `El salto entre páginas ahora es 6 = 3 · 2: el número de hidrógenos por el salto entre los pesos permitidos del hidrógeno.`] } },

    { id: 'h2o2', group: 'one', make: equal(even, 2, [5, 5]),
      title: { en: 'Due ossigeni', es: 'Dos oxígenos' },
      desc: { en: 'La molecola è H–O–O–H (l\'acqua ossigenata, nel nostro mondo). Gli idrogeni come prima.', es: 'La molécula es H–O–O–H (agua oxigenada, en nuestro mundo). Los hidrógenos como antes.' },
      why: {
        en: [`${v('W')} = 2${v('h')} + 10 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, quindi ${v('W')} = 4${v('k')} + 10 = 4(${v('k')} + 2) + 2.`,
             `Ogni peso è pari, con resto 2 nella divisione per 4; il più piccolo è 14.`,
             `L'ossigeno in più ha aggiunto 5, un numero dispari, quindi ogni peso è passato da dispari a pari.`],
        es: [`${v('W')} = 2${v('h')} + 10 con ${v('h')} = 2${v('k')}, ${v('k')} ≥ 1, así que ${v('W')} = 4${v('k')} + 10 = 4(${v('k')} + 2) + 2.`,
             `Todo peso es par, con residuo 2 al dividir entre 4; el más pequeño es 14.`,
             `El oxígeno extra sumó 5, un número impar, así que todos los pesos pasaron de impares a pares.`] } },

    { id: 'h3k', group: 'one', make: equal(max => range(3, max, 3), 2, [5]),
      title: { en: 'Idrogeni divisibili per 3', es: 'Hidrógenos divisibles entre 3' },
      desc: { en: 'I due H sono ancora uguali, ma H deve essere un multiplo positivo di 3 (3, 6, 9, …) invece che pari.', es: 'Los dos H siguen siendo iguales, pero H debe ser un múltiplo positivo de 3 (3, 6, 9, …) en vez de par.' },
      why: {
        en: [`${v('h')} = 3${v('k')} with ${v('k')} ≥ 1, quindi ${v('W')} = 6${v('k')} + 5: 11, 17, 23, …`,
             `È esattamente il Libro di «Tre idrogeni». Molecole diverse, stessa pagina.`,
             `Entrambe le regole danno 6${v('k')} + 5 perché 3 · (2${v('k')}) = 2 · (3${v('k')}). Un Libro non ti dice sempre quale regola l'ha scritto.`],
        es: [`${v('h')} = 3${v('k')} con ${v('k')} ≥ 1, así que ${v('W')} = 6${v('k')} + 5: 11, 17, 23, …`,
             `Es exactamente el Libro de «Tres hidrógenos». Moléculas distintas, la misma página.`,
             `Las dos reglas dan 6${v('k')} + 5 porque 3 · (2${v('k')}) = 2 · (3${v('k')}). Un Libro no siempre dice qué regla lo escribió.`] } },

    { id: 'h0', group: 'one', make: equal(max => range(0, max, 2), 2, [5]),
      title: { en: 'Idrogeni fantasma', es: 'Hidrógenos fantasma' },
      desc: { en: 'Ora H può pesare 0: H = 0, 2, 4, 6, … (un idrogeno senza peso conta comunque come atomo).', es: 'Ahora H puede pesar 0: H = 0, 2, 4, 6, … (un hidrógeno sin peso sigue siendo un átomo).' },
      why: {
        en: [`${v('h')} = 2${v('k')} with ${v('k')} ≥ 0, quindi ${v('W')} = 4${v('k')} + 5 = 4(${v('k')} + 1) + 1.`,
             `Stesso resto del Libro originale, 1 mod 4, ma ora il Libro parte da 5 (0 + 5 + 0).`,
             `Quindi la condizione ${v('m')} ≥ 2 nel Teorema 1.2 c'è proprio perché gli idrogeni devono essere positivi.`],
        es: [`${v('h')} = 2${v('k')} con ${v('k')} ≥ 0, así que ${v('W')} = 4${v('k')} + 5 = 4(${v('k')} + 1) + 1.`,
             `El mismo residuo que el Libro original, 1 módulo 4, pero ahora el Libro empieza en 5 (0 + 5 + 0).`,
             `Así que la condición ${v('m')} ≥ 2 del Teorema 1.2 está ahí justamente porque los hidrógenos deben ser positivos.`] } },

    /* challenge: two changes at once */
    { id: 'free', group: 'two', make: pair(pos),
      title: { en: 'Diversi e di peso qualsiasi', es: 'Distintos y de cualquier peso' },
      desc: { en: 'I due H possono essere diversi, e ciascuno può essere qualsiasi numero intero positivo.', es: 'Los dos H pueden ser distintos, y cada uno puede ser cualquier entero positivo.' },
      why: {
        en: [`${v('W')} = ${v('a')} + 5 + ${v('b')} with ${v('a')}, ${v('b')} ≥ 1, e ${v('a')} + ${v('b')} può essere qualsiasi numero intero da 2 in su.`,
             `Quindi il nuovo Libro è fatto di tutti i numeri interi da 7 in poi, pari e dispari.`,
             `Ogni cambiamento da solo lasciava ogni peso dispari. Insieme rompono la parità: 1 + 5 + 2 = 8.`],
        es: [`${v('W')} = ${v('a')} + 5 + ${v('b')} con ${v('a')}, ${v('b')} ≥ 1, y ${v('a')} + ${v('b')} puede ser cualquier entero desde 2.`,
             `El nuevo Libro es todos los enteros desde 7, pares e impares.`,
             `Cada cambio por separado dejaba todos los pesos impares. Juntos rompen la paridad: 1 + 5 + 2 = 8.`] } },

    { id: 'unodd', group: 'two', make: pair(odd),
      title: { en: 'Diversi e dispari', es: 'Distintos e impares' },
      desc: { en: 'I due H possono essere diversi, e ciascuno deve essere dispari.', es: 'Los dos H pueden ser distintos, y cada uno debe ser impar.' },
      why: {
        en: [`${v('a')} = 2${v('s')} + 1, ${v('b')} = 2${v('t')} + 1 con ${v('s')}, ${v('t')} ≥ 0: ${v('W')} = 2(${v('s')} + ${v('t')} + 3) + 1, dispari, da 7 in poi.`,
             `${v('s')} + ${v('t')} assume tutti i valori 0, 1, 2, …, quindi compare ogni numero dispari da 7 in poi.`,
             `Gli idrogeni dispari uguali davano solo resto 3 mod 4. Se possono essere diversi, si riempie anche il resto 1: 1 + 5 + 3 = 9.`],
        es: [`${v('a')} = 2${v('s')} + 1, ${v('b')} = 2${v('t')} + 1 con ${v('s')}, ${v('t')} ≥ 0: ${v('W')} = 2(${v('s')} + ${v('t')} + 3) + 1, impar, desde 7.`,
             `${v('s')} + ${v('t')} toma todos los valores 0, 1, 2, …, así que aparece todo impar desde 7.`,
             `Con hidrógenos impares iguales solo salía residuo 3 módulo 4. Al dejarlos ser distintos aparece también el residuo 1: 1 + 5 + 3 = 9.`] } },

    { id: 'o7odd', group: 'two', make: equal(odd, 2, [7]),
      title: { en: 'Ossigeno più pesante e idrogeni dispari', es: 'Oxígeno más pesado e hidrógenos impares' },
      desc: { en: 'L\'ossigeno pesa 7, e gli H uguali sono dispari.', es: 'El oxígeno pesa 7, y los H iguales son impares.' },
      why: {
        en: [`${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0: ${v('W')} = 4${v('k')} + 2 + 7 = 4(${v('k')} + 2) + 1.`,
             `Resto 1 mod 4, peso minimo 9: esattamente il Libro originale!`,
             `Ogni cambiamento da solo spostava il Libro al resto 3. Insieme si annullano: gli idrogeni dispari aggiungono 2 mod 4, e l'ossigeno più pesante ne aggiunge altri 2.`],
        es: [`${v('h')} = 2${v('k')} + 1 con ${v('k')} ≥ 0: ${v('W')} = 4${v('k')} + 2 + 7 = 4(${v('k')} + 2) + 1.`,
             `Residuo 1 módulo 4, peso más pequeño 9: ¡exactamente el Libro original!`,
             `Cada cambio por separado llevaba el Libro a residuo 3. Juntos se cancelan: los hidrógenos impares suman 2 módulo 4 y el oxígeno más pesado suma otros 2.`] } },

    { id: 'h3odd', group: 'two', make: equal(odd, 3, [5]),
      title: { en: 'Tre idrogeni dispari', es: 'Tres hidrógenos impares' },
      desc: { en: 'H₃O con tre idrogeni dispari uguali.', es: 'H₃O con tres hidrógenos impares iguales.' },
      why: {
        en: [`${v('h')} = 2${v('k')} + 1: ${v('W')} = 3(2${v('k')} + 1) + 5 = 6${v('k')} + 8 = 6(${v('k')} + 1) + 2.`,
             `Ogni peso è pari, resto 2 nella divisione per 6: 8, 14, 20, …`,
             `Tre numeri dispari sommati danno un numero dispari, e dispari + 5 è pari.`],
        es: [`${v('h')} = 2${v('k')} + 1: ${v('W')} = 3(2${v('k')} + 1) + 5 = 6${v('k')} + 8 = 6(${v('k')} + 1) + 2.`,
             `Todo peso es par, con residuo 2 al dividir entre 6: 8, 14, 20, …`,
             `Tres impares suman un impar, e impar + 5 es par.`] } }
  ];

  rules.forEach(r => { r.pic = PICS[r.id]; });
  const el = document.getElementById('whatif-water');
  if (!el || !window.MW || !window.MW.whatIf) return;
  window.MW.whatIf(el, {
    id: 'water', max: 72, cols: [2, 3, 4, 6], defaultCols: 4,
    setName: { en: 'il nuovo Libro', es: 'el nuevo Libro' },
    intro: { en: 'Il Libro dell\'Acqua contiene 9, 13, 17, …, ogni 4' + v('m') + ' + 1 da 9 in poi (Teorema 1.2). El Gran Pesado ti lascia riscrivere una legge di Mojadito. Che cosa succede al Libro?',
             es: 'El Libro del Agua tiene 9, 13, 17, …, todo 4' + v('m') + ' + 1 desde 9 (Teorema 1.2). El Gran Pesado te deja reescribir una ley de Mojadito. ¿Qué le pasa al Libro?' },
    base: { en: 'H–O–H. L\'ossigeno pesa 5. I due idrogeni sono uguali, e ciascuno pesa un numero pari positivo. Le molecole sono mostrate come idrogeno + ossigeno + idrogeno. Nei disegni, ✱ e un anello tratteggiato segnano che cosa cambia ogni regola.',
            es: 'H–O–H. El oxígeno pesa 5. Los dos hidrógenos son iguales, y cada uno pesa un número par positivo. Las moléculas se muestran como hidrógeno + oxígeno + hidrógeno. En los dibujos, ✱ y un anillo punteado marcan lo que cambia cada regla.' },
    rules,
    reverse: { options: ['base', 'unequal', 'anyh', 'oddh', 'o7', 'h3', 'h2o2', 'h3k', 'h0'],
               pages: ['oddh', 'h3', 'o7', 'h0', 'unequal', 'h2o2', 'anyh', 'base'] }
  });
})();
