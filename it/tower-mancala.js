/* Modular Worlds, Game Room: Tower Mancala (EN/ES).
   Chips are sown DIAGONALLY on an m × n tin: one row down and one column right per chip, wrapping both ways.
   On a 3 × 4 tin the path is one ring of 12 cups (Theorem 7.2); on 4 × 6 it splits into gcd = 2 rings of lcm = 12 (Theorem 7.3).
   Capture rule from oware: last chip in an opponent's cup that now holds 2 or 3 → take them.
   Mount: <div id="tower-mancala"></div>. Needs book.css. */
(() => {
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const TINS = { '3x4': [3, 4], '4x6': [4, 6], '3x6': [3, 6] };
  const MAXMOVES = 200;
  const T = {
    en: {
      lang: 'Lingua', tin: 'Tavoliere', t3x4: 'Teglia per muffin 3 × 4 (12 buche)', t4x6: 'Teglia per muffin 4 × 6 (24 buche)', t3x6: 'Cartone delle uova 3 × 6 (18 buche)',
      chips: 'Gettoni per buca', opp: 'Avversario', cpu: 'Il computer', friend: 'Un amico su questo dispositivo', newg: 'Nuova partita',
      marks: "I segni di Lucía", rings: 'Mostra gli anelli',
      row: 'riga {r}', col: 'colonna {c}', you: 'Tu', them: 'Computer', p1: 'Giocatore 1', p2: 'Giocatore 2',
      cupYou: 'la tua buca', cupCpu: "la buca del computer", cupP: "la buca di {p}", cupLabel: 'Riga {r}, colonna {c}, {who}, {n} gettoni.', endsAt: ' Un mucchio da qui finisce in riga {r}, colonna {c}.', capNote: ' Catturerebbe {k} gettoni.',
      ringNote: ' Anello {ring}, passo {k}.',
      legend: 'Le tue buche hanno il bordo continuo e ▼; quelle dell\'altra parte hanno il bordo tratteggiato e ▲. Con gli anelli attivi, ogni buca mostra la lettera del suo anello e il suo passo lungo l\'anello.',
      turnYou: 'Tocca a te: scegli una delle tue buche con dei gettoni (lato sinistro).', turnP: '{p}: scegli una delle tue buche con dei gettoni.', thinking: 'Il computer sta pensando…',
      moved: '{p} ha seminato un mucchio di {s} dalla riga {r}, colonna {c}; l\'ultimo gettone è caduto in riga {lr}, colonna {lc}.', movedYou: 'Hai seminato un mucchio di {s} dalla riga {r}, colonna {c}; l\'ultimo gettone è caduto in riga {lr}, colonna {lc}.', captured: ' Catturati {k}!',
      score: 'Catturati: {an} {a}, {bn} {b}', boardLabel: 'Tavoliere del Mancala della Torre, {m} righe per {n} colonne',
      endEmpty: '{p} non ha più gettoni da seminare. I {k} gettoni rimasti sul tavoliere vanno a {q}.', endEmptyYou: 'Non hai più gettoni da seminare. I {k} gettoni rimasti sul tavoliere vanno a {q}.', endFew: 'Restano solo {k} gettoni; vanno a {p}.', endLong: 'Dopo {n} mosse la partita si ferma; ogni parte si tiene i gettoni nelle proprie buche.',
      win: 'Vince {p}, {a} a {b}.', winYou: 'Hai vinto, {a} a {b}!', tie: 'Pareggio, {a} a {b}.', last: 'last',
      qh: 'Prevedi, poi gioca', q1: 'Sulla teglia 4 × 6, parti dalla buca in alto a sinistra (riga 0, colonna 0) e continua a muoverti in diagonale. Quante buche visiti prima di tornare al punto di partenza?',
      q2: 'Sulla teglia 3 × 4, c\'è un mucchio in riga 0, colonna 0. Quanti gettoni (meno di 12) deve avere perché l\'ultimo cada in riga 2, colonna 1?',
      q3: 'Sulla teglia 4 × 6, quanti gettoni deve avere un mucchio in riga 0, colonna 0 per finire in riga 1, colonna 0? (un numero, oppure «no» se non succede mai)',
      q4: 'Sulla teglia 3 × 4, un mucchio di 7 gettoni è finito in riga 2, colonna 3. Da quale buca è stato seminato? (riga, colonna)',
      check: 'Verifica', ok: 'Sì.', notYet: 'Non ancora. Suggerimento: ',
      h1: 'Attiva «Mostra gli anelli» con la teglia 4 × 6 e segui la lettera A.', h2: 'Ti serve s ≡ 2 (mod 3) per la riga e s ≡ 1 (mod 4) per la colonna.', h3: 'Riga: s ≡ 1 (mod 4). Colonna: s ≡ 0 (mod 6). Guardale entrambe sull\'orologio da 2.', h4: 'Torna indietro di 7 passi: 7 ≡ 1 (mod 3) e 7 ≡ 3 (mod 4).',
      a1: '12. Le altre 12 buche formano un secondo anello che questo mucchio non può mai raggiungere.', a2: '5: 5 ≡ 2 (mod 3) e 5 ≡ 1 (mod 4), per il Teorema cinese del resto.', a3: 'Mai: la riga vuole s dispari, la colonna vuole s pari.', a4: 'Riga 1, colonna 0: 1 + 7 = 8 ≡ 2 (mod 3) e 0 + 7 ≡ 3 (mod 4).',
      whyH: 'Perché la teglia si divide', why: 'Ogni passo aggiunge 1 alla riga e 1 alla colonna, quindi la differenza colonna − riga non cambia mai sull\'orologio da MCD(<i class="v">m</i>, <i class="v">n</i>). Buche con differenze diverse stanno su anelli diversi, quindi gli anelli sono almeno MCD(<i class="v">m</i>, <i class="v">n</i>). Un mucchio torna alla sua buca dopo mcm(<i class="v">m</i>, <i class="v">n</i>) passi (Capitolo 2), quindi ogni anello ha mcm(<i class="v">m</i>, <i class="v">n</i>) buche, e MCD · mcm = <i class="v">mn</i> buche riempiono la teglia esattamente. Su una teglia 3 × 4 c\'è un solo anello di 12: il Teorema cinese del resto. Un mucchio di 12 o più gettoni salta la propria buca a ogni giro, quindi per i mucchi grandi conta un passo in più per giro.',
      print: 'Regole da stampare (EN/ES) per gettoni e una vera teglia per muffin'
    },
    es: {
      lang: 'Idioma', tin: 'Tablero', t3x4: 'Molde de 3 × 4 panquecitos (12 huecos)', t4x6: 'Molde de 4 × 6 panquecitos (24 huecos)', t3x6: 'Cartón de 3 × 6 huevos (18 huecos)',
      chips: 'Fichas por hueco', opp: 'Rival', cpu: 'La computadora', friend: 'Otra persona en este aparato', newg: 'Juego nuevo',
      marks: 'Las marcas de Lucía', rings: 'Mostrar los anillos',
      row: 'fila {r}', col: 'columna {c}', you: 'Tú', them: 'Computadora', p1: 'Jugador 1', p2: 'Jugador 2',
      cupYou: 'tu hueco', cupCpu: 'hueco de la computadora', cupP: 'hueco de {p}', cupLabel: 'Fila {r}, columna {c}, {who}, {n} fichas.', endsAt: ' Un montón de aquí termina en la fila {r}, columna {c}.', capNote: ' Capturaría {k}.',
      ringNote: ' Anillo {ring}, paso {k}.',
      legend: 'Tus huecos tienen borde continuo y ▼; los del otro lado tienen borde punteado y ▲. Con los anillos activados, cada hueco muestra la letra de su anillo y su paso en el anillo.',
      turnYou: 'Tu turno: elige uno de tus huecos con fichas (lado izquierdo).', turnP: '{p}: elige uno de tus huecos con fichas.', thinking: 'La computadora está pensando…',
      moved: '{p} sembró un montón de {s} desde la fila {r}, columna {c}; la última ficha cayó en la fila {lr}, columna {lc}.', movedYou: 'Sembraste un montón de {s} desde la fila {r}, columna {c}; la última ficha cayó en la fila {lr}, columna {lc}.', captured: ' ¡{k} capturadas!',
      score: 'Capturadas: {a} {an}, {b} {bn}', boardLabel: 'Tablero de Mancala de la Torre, {m} filas por {n} columnas',
      endEmpty: '{p} no tiene fichas para sembrar. Las {k} fichas que quedan son para: {q}.', endEmptyYou: 'No tienes fichas para sembrar. Las {k} fichas que quedan son para: {q}.', endFew: 'Solo quedan {k} fichas; son para: {p}.', endLong: 'Después de {n} jugadas el juego para; cada lado se queda con las fichas de sus huecos.',
      win: 'Gana {p}, {a} a {b}.', winYou: '¡Ganaste, {a} a {b}!', tie: 'Empate, {a} a {b}.', last: 'última',
      qh: 'Predice y luego juega', q1: 'En el molde de 4 × 6, empieza en el hueco de arriba a la izquierda (fila 0, columna 0) y avanza en diagonal. ¿Cuántos huecos visitas antes de volver?',
      q2: 'En el molde de 3 × 4, un montón está en la fila 0, columna 0. ¿Cuántas fichas (menos de 12) debe tener para que la última caiga en la fila 2, columna 1?',
      q3: 'En el molde de 4 × 6, ¿cuántas fichas debe tener un montón en la fila 0, columna 0 para terminar en la fila 1, columna 0? (un número, o nunca)',
      q4: 'En el molde de 3 × 4, un montón de 7 fichas terminó en la fila 2, columna 3. ¿Desde qué hueco se sembró? (fila, columna)',
      check: 'Revisar', ok: 'Sí.', notYet: 'Todavía no. Pista: ',
      h1: 'Activa "Mostrar los anillos" con el molde de 4 × 6 y sigue la letra A.', h2: 'Necesitas s ≡ 2 (mod 3) para la fila y s ≡ 1 (mod 4) para la columna.', h3: 'Fila: s ≡ 1 (mod 4). Columna: s ≡ 0 (mod 6). Míralas en el reloj de 2.', h4: 'Retrocede 7 pasos: 7 ≡ 1 (mod 3) y 7 ≡ 3 (mod 4).',
      a1: '12. Los otros 12 huecos forman un segundo anillo al que este montón nunca llega.', a2: '5: 5 ≡ 2 (mod 3) y 5 ≡ 1 (mod 4), por el Teorema Chino del Resto.', a3: 'Nunca: la fila pide s impar y la columna pide s par.', a4: 'Fila 1, columna 0: 1 + 7 = 8 ≡ 2 (mod 3) y 0 + 7 ≡ 3 (mod 4).',
      whyH: 'Por qué el molde se parte', why: 'Cada paso suma 1 a la fila y 1 a la columna, así que la diferencia columna − fila nunca cambia en el reloj de mcd(<i class="v">m</i>, <i class="v">n</i>). Huecos con diferencias distintas están en anillos distintos, así que hay al menos mcd(<i class="v">m</i>, <i class="v">n</i>) anillos. Un montón vuelve a su hueco después de mcm(<i class="v">m</i>, <i class="v">n</i>) pasos (Capítulo 2), así que cada anillo tiene mcm(<i class="v">m</i>, <i class="v">n</i>) huecos, y mcd · mcm = <i class="v">mn</i> huecos llenan el molde exactamente. En un molde de 3 × 4 es un solo anillo de 12: el Teorema Chino del Resto. Un montón de 12 fichas o más se salta su propio hueco en cada vuelta, así que para montones grandes cuenta un paso más por vuelta.',
      print: 'Reglas para imprimir (EN/ES), para jugar con fichas y un molde de verdad'
    }
  };
  const getLang = () => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } };
  const setLang = l => { try { localStorage.setItem('mw-lang', l); } catch (e) {} };

  // ---- pure game logic (exported for tests) ----
  function newBoard(m, n, k) { return Array.from({ length: m }, () => Array(n).fill(k)); }
  const owner = (n, c) => (c < n / 2 ? 0 : 1);
  function sow(b, r, c) {
    const m = b.length, n = b[0].length, B = b.map(x => x.slice());
    let s = B[r][c], R = r, C = c; B[r][c] = 0;
    while (s > 0) { R = (R + 1) % m; C = (C + 1) % n; if (R === r && C === c) continue; B[R][C]++; s--; }
    return { b: B, last: [R, C] };
  }
  function move(b, r, c, who) {
    const n = b[0].length, res = sow(b, r, c), [R, C] = res.last;
    let cap = 0;
    if (owner(n, C) !== who && (res.b[R][C] === 2 || res.b[R][C] === 3)) { cap = res.b[R][C]; res.b[R][C] = 0; }
    return { b: res.b, last: res.last, cap, s: b[r][c] };
  }
  function legal(b, who) { const o = []; b.forEach((row, r) => row.forEach((v, c) => { if (v > 0 && owner(b[0].length, c) === who) o.push([r, c]); })); return o; }
  function cpuPick(b, who, rnd = Math.random) {
    let best = null, bs = -1e9;
    for (const [r, c] of legal(b, who)) {
      const x = move(b, r, c, who);
      let reply = 0; for (const [r2, c2] of legal(x.b, 1 - who)) reply = Math.max(reply, move(x.b, r2, c2, 1 - who).cap);
      const sc = x.cap - 0.9 * reply + rnd() * 0.01;
      if (sc > bs) { bs = sc; best = [r, c]; }
    }
    return best;
  }
  function rings(m, n) { // ring letter index and step for each cell
    const g = gcd(m, n), L = m * n / g, out = Array.from({ length: m }, () => Array(n));
    for (let i = 0; i < g; i++) for (let k = 0; k < L; k++) out[k % m][(i + k) % n] = [i, k];
    return out;
  }
  const total = b => b.flat().reduce((a, x) => a + x, 0);

  function mount(root) {
    let lang = getLang();
    let tin = '3x4', perCup = 4, vsCpu = true, marks = false, showRings = false;
    let B, cap, turn, over, moves, last, msg, endMsg, prevMsg = '';
    const ans = {};
    const t = (k, v = {}) => { let s = T[lang][k]; for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b); return s; };
    const name = p => vsCpu ? (p === 0 ? t('you') : t('them')) : (p === 0 ? t('p1') : t('p2'));
    function reset() {
      const [m, n] = TINS[tin]; B = newBoard(m, n, perCup); cap = [0, 0]; turn = 0; over = false; moves = 0; last = null; endMsg = ''; prevMsg = '';
      msg = vsCpu ? t('turnYou') : t('turnP', { p: name(0) });
    }
    function finishCheck() {
      const left = total(B);
      if (left <= 3) { cap[turn] += left; B = B.map(r => r.map(() => 0)); endMsg = t('endFew', { k: left, p: name(turn) }); over = true; return; }
      const next = 1 - turn;
      if (!legal(B, next).length) { cap[turn] += left; endMsg = t(vsCpu && next === 0 ? 'endEmptyYou' : 'endEmpty', { p: name(next), q: name(turn), k: left }); B = B.map(r => r.map(() => 0)); over = true; return; }
      if (moves >= MAXMOVES) {
        const n = B[0].length; B.forEach(r => r.forEach((v, c) => { cap[owner(n, c)] += v; }));
        B = B.map(r => r.map(() => 0)); endMsg = t('endLong', { n: MAXMOVES }); over = true;
      }
    }
    function play(r, c) {
      const s = B[r][c], x = move(B, r, c, turn);
      B = x.b; cap[turn] += x.cap; last = x.last; moves++;
      const said = t(vsCpu && turn === 0 ? 'movedYou' : 'moved', { p: name(turn), s, r, c, lr: x.last[0], lc: x.last[1] }) + (x.cap ? t('captured', { k: x.cap }) : '');
      msg = (vsCpu && turn === 1 && prevMsg) ? prevMsg + ' ' + said : said;
      prevMsg = vsCpu && turn === 0 ? said : '';
      finishCheck();
      if (over) { const a = cap[0], b = cap[1]; msg += ' ' + endMsg + ' ' + (a === b ? t('tie', { a, b }) : t(vsCpu && a > b ? 'winYou' : 'win', { p: name(a > b ? 0 : 1), a: Math.max(a, b), b: Math.min(a, b) })); render(); return; }
      turn = 1 - turn;
      if (vsCpu && turn === 1) {
        render(); status(msg + ' ' + t('thinking'));
        setTimeout(() => { const pick = cpuPick(B, 1); play(pick[0], pick[1]); }, 600);
        return;
      }
      msg += ' ' + (vsCpu ? t('turnYou') : t('turnP', { p: name(turn) }));
      render();
    }
    function status(s) { const el = root.querySelector('#tm-stat'); if (el) el.textContent = s; }
    function render() {
      const focusId = document.activeElement && root.contains(document.activeElement) ? document.activeElement.id : null;
      const [m, n] = TINS[tin], RG = rings(m, n), g = gcd(m, n);
      let h = `<div class="wi-head"><div class="ctrl" style="margin:0">
        <div><label for="tm-tin">${t('tin')}</label><select id="tm-tin">${Object.keys(TINS).map(k => `<option value="${k}" ${k === tin ? 'selected' : ''}>${t('t' + k)}</option>`).join('')}</select></div>
        <div><label for="tm-chips">${t('chips')}</label><select id="tm-chips">${[3, 4].map(k => `<option ${k === perCup ? 'selected' : ''}>${k}</option>`).join('')}</select></div>
        <div><label for="tm-opp">${t('opp')}</label><select id="tm-opp"><option value="cpu" ${vsCpu ? 'selected' : ''}>${t('cpu')}</option><option value="friend" ${vsCpu ? '' : 'selected'}>${t('friend')}</option></select></div>
        <button class="primary" type="button" id="tm-new">${t('newg')}</button></div>
        <div class="wi-lang" role="group" aria-label="${t('lang')}"><button type="button" id="tm-en" lang="en" aria-pressed="${lang === 'en'}">Italiano</button><button type="button" id="tm-es" lang="es" aria-pressed="${lang === 'es'}">Español</button></div></div>
        <div class="ctrl" style="margin:0 0 10px"><button type="button" id="tm-marks" aria-pressed="${marks}">${t('marks')}</button><button type="button" id="tm-rings" aria-pressed="${showRings}">${t('rings')}</button></div>
        <p class="small" style="margin:0 0 8px">${t('legend')}</p>
        <div class="scroll"><table class="tmb" aria-label="${t('boardLabel', { m, n })}"><thead><tr><td></td>${Array.from({ length: n }, (_, c) => `<th scope="col">${t('col', { c })}</th>`).join('')}</tr></thead><tbody>`;
      for (let r = 0; r < m; r++) {
        h += `<tr><th scope="row">${t('row', { r })}</th>`;
        for (let c = 0; c < n; c++) {
          const o = owner(n, c), v = B[r][c];
          const canMove = !over && o === turn && v > 0 && !(vsCpu && turn === 1);
          const isLast = last && last[0] === r && last[1] === c;
          let small = (o === 0 ? '▼' : '▲');
          let lab = t('cupLabel', { r, c, n: v, who: vsCpu ? (o === 0 ? t('cupYou') : t('cupCpu')) : t('cupP', { p: name(o) }) });
          if (showRings) { const [ri, k] = RG[r][c]; small += ' ' + 'ABCDEF'[ri] + k; lab += t('ringNote', { ring: 'ABCDEF'[ri], k }); }
          if (marks && v > 0 && o === turn && !over) {
            const x = move(B, r, c, o); small += ` →${x.last[0]},${x.last[1]}`; lab += t('endsAt', { r: x.last[0], c: x.last[1] });
            if (x.cap) { small += ` ✦${x.cap}`; lab += t('capNote', { k: x.cap }); }
          }
          if (isLast) { small += ' · ' + t('last'); }
          h += `<td><button type="button" class="tmc ${o ? 'p2' : 'p1'}${isLast ? ' last' : ''}" id="tm-c${r}-${c}" data-r="${r}" data-c="${c}" ${canMove ? '' : 'aria-disabled="true"'} aria-label="${lab}"><b>${v}</b><small>${small}</small></button></td>`;
        }
        h += '</tr>';
      }
      h += `</tbody></table></div>
        <p class="score" aria-live="polite">${t('score', { a: cap[0], an: name(0), b: cap[1], bn: name(1) })}</p>
        <p class="status" id="tm-stat" aria-live="polite">${msg}</p>
        <div class="box tool" style="margin-top:14px"><h3>${t('qh')}</h3>
        ${[1, 2, 3, 4].map(i => `<div class="cyq"><label for="tm-q${i}">${t('q' + i)}</label><div class="row2" style="display:flex;gap:8px;flex-wrap:wrap"><input id="tm-q${i}" autocomplete="off" value="${(ans[i] || '').replace(/"/g, '&quot;')}"><button type="button" id="tm-k${i}">${t('check')}</button></div><div class="fb" id="tm-f${i}" aria-live="polite">${ans['f' + i] || ''}</div></div>`).join('')}
        <details style="margin-top:10px"><summary>${t('whyH')}</summary><p style="max-width:70ch">${t('why')}</p></details>
        <p style="margin:10px 0 0"><a class="btn" href="tower-mancala-print.html">${t('print')}</a></p></div>`;
      root.innerHTML = h;
      wire();
      if (focusId && root.querySelector('#' + focusId)) root.querySelector('#' + focusId).focus();
    }
    const checks = {
      1: s => /^\s*12\s*$/.test(s),
      2: s => /^\s*5\s*$/.test(s),
      3: s => /^\s*(never|nunca|no|none|ninguno)\s*$/i.test(s),
      4: s => { const d = s.match(/-?\d+/g); return !!d && d.length === 2 && +d[0] === 1 && +d[1] === 0; }
    };
    function wire() {
      const q = s => root.querySelector('#tm-' + s);
      q('en').onclick = () => { lang = 'en'; setLang('en'); for (const i of [1, 2, 3, 4]) delete ans['f' + i]; render(); };
      q('es').onclick = () => { lang = 'es'; setLang('es'); for (const i of [1, 2, 3, 4]) delete ans['f' + i]; render(); };
      q('tin').onchange = e => { tin = e.target.value; reset(); render(); };
      q('chips').onchange = e => { perCup = +e.target.value; reset(); render(); };
      q('opp').onchange = e => { vsCpu = e.target.value === 'cpu'; reset(); render(); };
      q('new').onclick = () => { reset(); render(); };
      q('marks').onclick = () => { marks = !marks; render(); };
      q('rings').onclick = () => { showRings = !showRings; render(); };
      root.querySelectorAll('.tmc').forEach(b => b.onclick = () => { if (b.getAttribute('aria-disabled') === 'true') return; play(+b.dataset.r, +b.dataset.c); });
      for (const i of [1, 2, 3, 4]) {
        q('q' + i).oninput = e => { ans[i] = e.target.value; };
        q('k' + i).onclick = () => { const v = q('q' + i).value; ans[i] = v; ans['f' + i] = checks[i](v) ? t('ok') + ' ' + t('a' + i) : t('notYet') + t('h' + i); render(); };
      }
    }
    reset(); render();
  }
  window.MW = window.MW || {};
  window.MW.towerMancala = mount;
  window.MW._tower = { newBoard, sow, move, legal, cpuPick, rings, owner, total }; // for tests
  const el = document.getElementById('tower-mancala');
  if (el) mount(el);
})();
