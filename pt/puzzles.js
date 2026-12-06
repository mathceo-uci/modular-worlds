/* Game Room · Puzzles tab (EN/ES). Lamp Moduku, torus tic-tac-toe, Factor Fog,
   Progression Four, peg solitaire, the every-remainder grid, the gota dice table,
   and four map-coloring tables: the two-color map, the strip tiler, seven countries
   on a doughnut and rainbow triangles (Sperner).
   Puzzle data verified unique by two solvers (backtracking + Z3), Dec 2026. */
(function () {
  const root = document.getElementById('tab-puzzles');
  if (!root) return;
  const $ = s => root.querySelector(s);
  let lang = (() => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } })();
  const T = (en, es) => (lang === 'es' ? es : en);
  const hooks = [];
  const onLang = f => { hooks.push(f); f(); };
  function setLang(l) {
    lang = l; root.dataset.lang = l;
    try { localStorage.setItem('mw-lang', l); } catch (e) {}
    root.querySelectorAll('.pz-lang .lg').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    hooks.forEach(f => f());
  }
  root.querySelectorAll('.pz-lang .lg').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  root.dataset.lang = lang;
  root.querySelectorAll('.pz-lang .lg').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bi = (en, es) => `<span lang="en">${en}</span><span lang="es">${es ?? en}</span>`;
  /* a status line that re-renders itself when the language changes */
  function say(el, fn) { el._say = fn; el.innerHTML = fn ? fn() : ''; }
  /* a solved puzzle earns a stamp in the student's travel journal (journal.js) */
  const solved = (id, en, es) => { try { if (window.MW && MW.stamp) MW.stamp('solved', id, { en, es, href: 'games.html#puzzles' }); } catch (e) {} };
  onLang(() => root.querySelectorAll('.status').forEach(el => { if (el._say) el.innerHTML = el._say(); }));
  function seg(id, items, init, fn, label) {
    const box = $('#' + id);
    box.innerHTML = items.map(([v, en, es]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(init)}">${bi(en, es)}</button>`).join('');
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      fn(b.dataset.v);
    });
    if (label) onLang(() => box.setAttribute('aria-label', T(label[0], label[1])));
  }
  /* arrow keys move focus inside a grid of cells (data-i = index, cols = n) */
  function gridNav(box, nn, sel) {
    box.addEventListener('keydown', e => {
      const n = typeof nn === 'function' ? nn() : nn;
      const k = e.key, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[k];
      if (d === undefined) return;
      const cur = e.target.closest(sel); if (!cur) return;
      const cells = [...box.querySelectorAll(sel)];
      let i = +cur.dataset.i + d;
      while (i >= 0 && i < n * n) { const c = cells.find(x => +x.dataset.i === i); if (c) { e.preventDefault(); c.focus(); if (c.select) c.select(); return; } i += d; }
    });
  }
  const rnd = k => Math.floor(Math.random() * k);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

  /* each table runs on its own: if one fails (for example an old cached copy of this file
     meeting a newer page), it says so in its own section and the others still work */
  const broke = (name, e) => {
    console.error('[puzzles] ' + name + ':', e);
    const box = root.querySelector('.pz-broke') || root.insertAdjacentElement('afterbegin', Object.assign(document.createElement('p'), { className: 'pz-broke', role: 'status' }));
    box.innerHTML = '<span lang="en">Uma destas mesas não carregou. Recarregar a página costuma resolver.</span><span lang="es">Una de estas mesas no cargó. Volver a cargar la página suele arreglarlo.</span>';
  };

  /* =================== LAMP MODUKU =================== */
  try {
    const P = [
      { id: 'dock', en: 'Cais: 4 × 4, mod 5', es: 'Muelle: 4 × 4, mód 5', n: 4, p: 5, g: 2, bh: 2, bw: 2,
        map: ['ABBB', 'ACDD', 'ECDF', 'EGGF'], t: { A: 3, B: 1, C: 4, D: 2, E: 3, F: 3, G: 1 } },
      { id: 'sea', en: 'Mar aberto: 6 × 6, mod 7', es: 'Mar abierto: 6 × 6, mód 7', n: 6, p: 7, g: 3, bh: 2, bw: 3,
        map: ['ABBCCD', 'ABEEED', 'FFEGGH', 'FIIIJH', 'KKLLJH', 'MMLLNN'],
        t: { A: 2, B: 1, C: 3, D: 5, E: 4, F: 2, G: 1, H: 5, I: 5, J: 3, K: 6, L: 4, M: 4, N: 1 } }
    ];
    const state = {}; let cur = P[0], glass = false;
    const grid = $('#lm-grid'), stat = $('#lm-stat');
    const logOf = pz => { const L = {}; let x = 1; for (let e = 0; e < pz.p - 1; e++) { L[x] = e; x = x * pz.g % pz.p; } return L; };
    function render() {
      const pz = cur, n = pz.n, v = state[pz.id] || (state[pz.id] = Array(n * n).fill(0)), L = logOf(pz);
      const cage = (r, c) => pz.map[r][c];
      const first = {};
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!(cage(r, c) in first)) first[cage(r, c)] = r * n + c;
      grid.style.setProperty('--n', n);
      grid.setAttribute('aria-label', T(`Moduku do Farol, ${pz.en}`, `Moduku de faroles, ${pz.es}`));
      let h = '';
      for (let r = 0; r < n; r++) {
        h += '<div role="row" class="mk-row">';
        for (let c = 0; c < n; c++) {
          const i = r * n + c, k = cage(r, c), t = pz.t[k];
          const cls = ['mk-c'];
          if (r === 0 || cage(r - 1, c) !== k) cls.push('bt');
          if (r === n - 1 || cage(r + 1, c) !== k) cls.push('bb');
          if (c === 0 || cage(r, c - 1) !== k) cls.push('bl');
          if (c === n - 1 || cage(r, c + 1) !== k) cls.push('br');
          if ((Math.floor(r / pz.bh) + Math.floor(c / pz.bw)) % 2) cls.push('shade');
          const lab = first[k] === i ? `<span class="mk-k" aria-hidden="true">${k} ×≡${t}${glass ? `<br>Σ≡${L[t]}` : ''}</span>` : '';
          const aria = T(`Linha ${r + 1}, coluna ${c + 1}. Gaiola ${k}: produto ≡ ${t} mod ${pz.p}.`, `Fila ${r + 1}, columna ${c + 1}. Jaula ${k}: producto ≡ ${t} mód ${pz.p}.`);
          const pw = glass && v[i] ? `<span class="mk-pw" aria-hidden="true">${pz.g}<sup>${L[v[i]]}</sup></span>` : '';
          h += `<div role="gridcell" class="${cls.join(' ')}">${lab}<input data-i="${i}" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="${esc(aria)}" value="${v[i] || ''}">${pw}</div>`;
        }
        h += '</div>';
      }
      grid.innerHTML = h;
      const tb = $('#lm-table');
      if (glass) {
        let row1 = '', row2 = '';
        for (let e = 0, x = 1; e < pz.p - 1; e++, x = x * pz.g % pz.p) { row1 += `<td>${pz.g}<sup>${e}</sup></td>`; row2 += `<td>${x}</td>`; }
        tb.innerHTML = `<table class="pz-tbl"><caption>${T(`Potências de ${pz.g} mod ${pz.p}`, `Potencias de ${pz.g} mód ${pz.p}`)}</caption><tr><th scope="row">${T('potência', 'potencia')}</th>${row1}</tr><tr><th scope="row">${T('dígito', 'dígito')}</th>${row2}</tr></table><p class="note">${T(`As etiquetas das gaiolas agora também mostram Σ: quanto os expoentes precisam somar, mod ${pz.p - 1}.`, `Las etiquetas de las jaulas ahora muestran también Σ: cuánto deben sumar los exponentes, módulo ${pz.p - 1}.`)}</p>`;
      } else tb.innerHTML = '';
    }
    grid.addEventListener('input', e => {
      const inp = e.target.closest('input'); if (!inp) return;
      const pz = cur, ch = inp.value.slice(-1), d = +ch;
      const v = state[pz.id];
      v[+inp.dataset.i] = (d >= 1 && d <= pz.n) ? d : 0;
      inp.value = v[+inp.dataset.i] || '';
      if (glass) { const keep = +inp.dataset.i; render(); const x = grid.querySelector(`input[data-i="${keep}"]`); x && x.focus(); }
      say(stat, null);
      if (v.every(x => x)) check();
    });
    gridNav(grid, () => cur.n, 'input');
    function check() {
      const pz = cur, n = pz.n, v = state[pz.id], issues = [], bad = new Set();
      const groups = [];
      for (let r = 0; r < n; r++) groups.push([T(`Linha ${r + 1}`, `La fila ${r + 1}`), [...Array(n)].map((_, c) => r * n + c)]);
      for (let c = 0; c < n; c++) groups.push([T(`Coluna ${c + 1}`, `La columna ${c + 1}`), [...Array(n)].map((_, r) => r * n + c)]);
      for (let R = 0; R < n; R += pz.bh) for (let C = 0; C < n; C += pz.bw) {
        const cells = []; for (let r = 0; r < pz.bh; r++) for (let c = 0; c < pz.bw; c++) cells.push((R + r) * n + C + c);
        groups.push([T(`A caixa da linha ${R + 1}, coluna ${C + 1}`, `La caja de la fila ${R + 1}, columna ${C + 1}`), cells]);
      }
      for (const [name, cells] of groups) {
        const seen = {};
        for (const i of cells) if (v[i]) { if (seen[v[i]] !== undefined) { issues.push(T(`${name} tem dois ${v[i]}s.`, `${name} tiene dos ${v[i]}.`)); bad.add(i); bad.add(seen[v[i]]); } else seen[v[i]] = i; }
      }
      const cages = {};
      for (let i = 0; i < n * n; i++) (cages[pz.map[Math.floor(i / n)][i % n]] ||= []).push(i);
      for (const [k, cells] of Object.entries(cages)) {
        if (cells.every(i => v[i])) {
          const pr = cells.reduce((a, i) => a * v[i] % pz.p, 1);
          if (pr !== pz.t[k]) { issues.push(T(`Gaiola ${k} dá produto ${pr}, não ${pz.t[k]}, mod ${pz.p}.`, `La jaula ${k} da producto ${pr}, no ${pz.t[k]}, mód ${pz.p}.`)); cells.forEach(i => bad.add(i)); }
        }
      }
      grid.querySelectorAll('input').forEach(x => { const b = bad.has(+x.dataset.i); x.classList.toggle('bad', b); x.setAttribute('aria-invalid', String(b)); });
      const empty = v.filter(x => !x).length;
      say(stat, () => issues.length ? (issues.length > 4 ? issues.slice(0, 4).concat(T(`…e ${issues.length - 4} mais.`, `…y ${issues.length - 4} más.`)) : issues).join('\n')
        : empty ? T(`Nenhum conflito por enquanto. ${empty} casas faltando.`, `Sin conflictos por ahora. Faltan ${empty} casillas.`)
          : T('Resolvido! Todas as linhas, colunas, caixas e gaiolas conferem.', '¡Resuelto! Todas las filas, columnas, cajas y jaulas cumplen.'));
      stat.classList.toggle('ok', !issues.length && !empty);
      if (!issues.length && !empty) solved('lamp-' + cur.id, 'Moduku do Farol · ' + cur.en, 'Moduku de faroles · ' + cur.es);
    }
    seg('lm-pick', P.map(p => [p.id, p.en, p.es]), 'dock', id => { cur = P.find(p => p.id === id); say(stat, null); render(); }, ['Desafio', 'Acertijo']);
    $('#lm-glass').addEventListener('click', e => { glass = !glass; e.currentTarget.setAttribute('aria-pressed', String(glass)); render(); });
    $('#lm-check').addEventListener('click', check);
    $('#lm-clear').addEventListener('click', () => { state[cur.id] = Array(cur.n * cur.n).fill(0); say(stat, null); render(); });
    onLang(render);
  } catch (e) { broke('LAMP MODUKU', e); }

  /* =================== TORUS TIC-TAC-TOE =================== */
  try {
    const LINES = {
      torus: (() => { const L = []; const cells = [...Array(9).keys()];
        for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) for (let c = b + 1; c < 9; c++) {
          const rs = (Math.floor(a / 3) + Math.floor(b / 3) + Math.floor(c / 3)) % 3, cs = (a % 3 + b % 3 + c % 3) % 3;
          if (!rs && !cs) L.push([a, b, c]); }
        return L; })(),
      flat: [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
    };
    let shape = 'torus', first = 'you', B, you, cpu, over, win, turn, lastI = null;
    const score = { torus: [0, 0, 0], flat: [0, 0, 0] };
    const board = $('#tt-board'), stat = $('#tt-stat'), wall = $('#tt-wall');
    const winner = b => { for (const l of LINES[shape]) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) return l; return null; };
    const memo = new Map();
    function mm(b, me, op) { // score for player 'me' to move
      const key = shape + b.join('') + me; if (memo.has(key)) return memo.get(key);
      let best = -Infinity;
      const free = b.map((x, i) => x ? -1 : i).filter(i => i >= 0);
      if (!free.length) { memo.set(key, 0); return 0; }
      for (const i of free) {
        b[i] = me; let s;
        if (winner(b)) s = 10 + free.length; else s = -mm(b, op, me);
        b[i] = ''; if (s > best) best = s;
      }
      memo.set(key, best); return best;
    }
    const cellName = i => `(${Math.floor(i / 3) + 1}, ${i % 3 + 1})`;
    function render() {
      board.setAttribute('aria-label', T(shape === 'torus' ? 'Tabuleiro no toro' : 'Tabuleiro plano', shape === 'torus' ? 'Tablero en dona' : 'Tablero plano'));
      board.innerHTML = [0, 1, 2].map(r => `<div role="row" class="tt-row">${[0, 1, 2].map(c => { const i = r * 3 + c;
        const lab = T(`Linha ${r + 1}, coluna ${c + 1}: ${B[i] || 'empty'}`, `Fila ${r + 1}, columna ${c + 1}: ${B[i] || 'vacía'}`);
        return `<div role="gridcell"><button type="button" data-i="${i}" class="tt-c${win && win.includes(i) ? ' win' : ''}" aria-label="${lab}"${B[i] || over || turn !== you ? ' aria-disabled="true"' : ''}>${B[i]}</button></div>`; }).join('')}</div>`).join('');
      let w = '';
      for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
        const i = (r % 3) * 3 + c % 3, mid = r >= 3 && r < 6 && c >= 3 && c < 6;
        w += `<span class="${mid ? 'mid' : ''}${win && win.includes(i) ? ' win' : ''}">${B[i]}</span>`;
      }
      wall.innerHTML = shape === 'torus' ? w : '';
      wall.hidden = shape !== 'torus';
      const s = score[shape];
      $('#tt-score').textContent = T(`${shape === 'torus' ? 'Toro' : 'Plano'} — partidas: você ${s[0]}, computador ${s[1]}, empates ${s[2]}.`, `Partidas ${shape === 'torus' ? 'en dona' : 'planas'}: tú ${s[0]}, computadora ${s[1]}, empates ${s[2]}.`);
    }
    function after() {
      const l = winner(B);
      if (l) { over = true; win = l; const who = B[l[0]]; score[shape][who === you ? 0 : 1]++;
        say(stat, () => (who === you ? T('Você venceu', 'Ganas tú') : T('O computador venceu', 'Gana la computadora')) + T(' com a linha ', ' con la línea ') + l.map(cellName).join(', ') + '.'); }
      else if (B.every(x => x)) { over = true; score[shape][2]++; say(stat, () => T('Empate.', 'Empate.')); }
      else say(stat, () => turn === you ? T(`Sua vez (você é ${you}).`, `Tu turno (eres ${you}).`) : T('O computador está pensando…', 'La computadora piensa…'));
      render();
    }
    function cpuMove() {
      if (over) return;
      const free = B.map((x, i) => x ? -1 : i).filter(i => i >= 0);
      let best = -Infinity, opts = [];
      for (const i of free) { B[i] = cpu; const s = winner(B) ? 10 + free.length : -mm(B, you, cpu); B[i] = '';
        if (s > best) { best = s; opts = [i]; } else if (s === best) opts.push(i); }
      B[opts[rnd(opts.length)]] = cpu; turn = you; after();
      if (lastI != null && root.contains(document.activeElement) === false) { const f = board.querySelector(`[data-i="${lastI}"]`); f && f.focus(); }
    }
    function start() {
      B = Array(9).fill(''); over = false; win = null;
      you = first === 'you' ? 'X' : 'O'; cpu = you === 'X' ? 'O' : 'X'; turn = 'X';
      after(); if (turn === cpu) setTimeout(cpuMove, 350);
    }
    board.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || over || turn !== you) return;
      const i = +b.dataset.i; if (B[i]) return;
      B[i] = you; turn = cpu; lastI = i; after(); board.querySelector(`[data-i="${i}"]`).focus();
      if (!over) setTimeout(cpuMove, 350);
    });
    gridNav(board, 3, 'button');
    seg('tt-shape', [['torus', 'Toro (12 linhas)', 'Dona (12 líneas)'], ['flat', 'Plano (8 linhas)', 'Plano (8 líneas)']], 'torus', v => { shape = v; start(); }, ['Tabuleiro', 'Tablero']);
    seg('tt-first', [['you', 'Você começa', 'Empiezas tú'], ['cpu', 'O computador começa', 'Empieza la computadora']], 'you', v => { first = v; start(); }, ['Quem começa', 'Quién empieza']);
    $('#tt-new').addEventListener('click', start);
    start(); onLang(render);
  } catch (e) { broke('TORUS TIC-TAC-TOE', e); }

  /* =================== FACTOR FOG (gcd lens) =================== */
  try {
    const LV = { dock: { max: 100, P: 7, lamps: 6 }, sea: { max: 200, P: 13, lamps: 7 } };
    const big = n => { let m = 1; for (let d = 2; n > 1; d++) while (n % d === 0) { n /= d; m = d; } return m; };
    let lvl = 'dock', pool, N, cand, log, over;
    const stat = $('#fg-stat');
    const lamps = () => LV[lvl].lamps - log.length;
    function setPool() { pool = []; for (let n = 2; n <= LV[lvl].max; n++) if (big(n) <= LV[lvl].P) pool.push(n); }
    function best() {
      let bg = 0, bm = Infinity;
      for (let g = 2; g <= LV[lvl].max; g++) {
        const cnt = {}; let m = 0;
        for (const n of cand) { const d = n === g ? -1 : gcd(n, g); cnt[d] = (cnt[d] || 0) + 1; if (d !== -1 && cnt[d] > m) m = cnt[d]; }
        if (m < bm || (m === bm && cand.includes(g) && !cand.includes(bg))) { bm = m; bg = g; }
      }
      return [bg, bm];
    }
    function render() {
      const L = LV[lvl], left = lamps();
      $('#fg-lamps').innerHTML = [...Array(L.lamps)].map((_, k) => `<svg viewBox="0 0 30 44" width="30" height="44" aria-hidden="true" class="${k < left ? 'lit' : 'out'}"><path d="M9 6h12l3 6v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V12z" class="glass"/><path d="M12 2h6v4h-6zM10 33h10v6H10z" class="frame"/>${k < left ? '<ellipse cx="15" cy="21" rx="4" ry="6" class="flame"/>' : ''}</svg>`).join('');
      $('#fg-lamps').setAttribute('aria-label', T(`Lanternas restantes: ${left} de ${L.lamps}`, `Faroles restantes: ${left} de ${L.lamps}`));
      $('#fg-log').innerHTML = log.length ? `<table class="pz-tbl"><caption>${T('Suas lanternas', 'Tus faroles')}</caption><tr><th scope="col">${T('Chute', 'Intento')}</th><th scope="col">${T('mdc com o segredo', 'mcd con el secreto')}</th><th scope="col">${T('Ainda possíveis', 'Todavía posibles')}</th></tr>${log.map(([g, d, k]) => `<tr><td>${g}</td><td>${d === 'hit' ? T('é esse!', '¡es ese!') : d}</td><td>${k}</td></tr>`).join('')}</table>` : '';
      $('#fg-ch').textContent = T(`Segredos possíveis: ${cand.length} de ${pool.length}`, `Secretos posibles: ${cand.length} de ${pool.length}`);
      const C = new Set(cand);
      $('#fg-board').innerHTML = pool.map(n => { const on = C.has(n) && !over, sec = over && n === N;
        return `<button type="button" data-n="${n}" class="fg-n${C.has(n) ? '' : ' gone'}${sec ? ' sec' : ''}"${!C.has(n) || over ? ' aria-disabled="true"' : ''} aria-label="${n}${C.has(n) ? '' : T(', descartado', ', descartado')}${sec ? T(', o segredo', ', el secreto') : ''}">${n}</button>`; }).join('');
      $('#fg-g').max = L.max;
    }
    function guess(g) {
      if (over) return;
      const L = LV[lvl];
      if (!(Number.isInteger(g) && g >= 2 && g <= L.max)) { say(stat, () => T(`Chute um número inteiro de 2 a ${L.max}.`, `Intenta con un número entero del 2 al ${L.max}.`)); return; }
      if (g === N) { log.push([g, 'hit', 1]); cand = [N]; over = true;
        const k = log.length; say(stat, () => T(`Achou: o segredo é ${N}, com ${k} lanterna${k > 1 ? 's' : ''}.`, `¡Lo encontraste! El secreto es ${N}, con ${k} farol${k > 1 ? 'es' : ''}.`)); stat.classList.add('ok'); solved('fog-' + lvl, 'Névoa dos Fatores', 'Niebla de factores'); render(); return; }
      const d = gcd(N, g);
      cand = cand.filter(n => n !== g && gcd(n, g) === d);
      log.push([g, d, cand.length]);
      if (lamps() <= 0) { over = true; say(stat, () => T(`As lanternas acabaram. O segredo era ${N} = ${factorStr(N)}.`, `Se acabaron los faroles. El secreto era ${N} = ${factorStr(N)}.`)); }
      else say(stat, () => T(`gcd(secret, ${g}) = ${d}. ${cand.length} possibilidade${cand.length > 1 ? 's' : ''} sobrando.`, `mcd(secreto, ${g}) = ${d}. Queda${cand.length > 1 ? 'n' : ''} ${cand.length} secreto${cand.length > 1 ? 's' : ''} posible${cand.length > 1 ? 's' : ''}.`));
      render();
    }
    const factorStr = n => { const f = []; for (let d = 2; n > 1; d++) while (n % d === 0) { f.push(d); n /= d; } return f.join(' × '); };
    function start(n) { setPool(); N = n || pool[rnd(pool.length)]; cand = pool.slice(); log = []; over = false; stat.classList.remove('ok');
      say(stat, () => T(`O segredo é um destes ${pool.length} números. Acenda uma lanterna.`, `El secreto es uno de estos ${pool.length} números. Enciende un farol.`)); render(); }
    $('#fg-go').addEventListener('click', () => { guess(Math.round(+$('#fg-g').value)); $('#fg-g').select(); });
    $('#fg-g').addEventListener('keydown', e => { if (e.key === 'Enter') $('#fg-go').click(); });
    $('#fg-board').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.getAttribute('aria-disabled')) return; const n = +b.dataset.n; guess(n);
      const f = $(`#fg-board [data-n="${n}"]`); if (f && !f.getAttribute('aria-disabled')) f.focus(); else { const nx = $('#fg-board button:not([aria-disabled])'); (nx || $('#fg-g')).focus(); } });
    $('#fg-hint').addEventListener('click', () => { if (over) return; const [g, m] = best();
      say(stat, () => T(`A lente da Lucía: tente ${g}. Diga a lanterna o que disser, no máximo ${m} segredo${m > 1 ? 's' : ''} vão sobrar${cand.includes(g) ? ', e pode ser o próprio segredo' : ''}.`, `La lupa de Lucía: prueba con ${g}. Diga lo que diga el farol, quedarán a lo sumo ${m} secreto${m > 1 ? 's' : ''}${cand.includes(g) ? ', y podría ser el secreto mismo' : ''}.`));
      $('#fg-g').value = g; });
    $('#fg-new').addEventListener('click', () => start());
    $('#fg-use').addEventListener('click', () => { const n = Math.round(+$('#fg-own').value); setPool();
      if (pool.includes(n)) { $('#fg-own').value = ''; start(n); }
      else say(stat, () => T(`O segredo precisa estar entre 2 e ${LV[lvl].max} e usar só primos até ${LV[lvl].P}.`, `El secreto debe estar entre 2 y ${LV[lvl].max} y usar solo primos hasta el ${LV[lvl].P}.`)); });
    seg('fg-lvl', [['dock', 'Cais: 2–100', 'Muelle: 2–100'], ['sea', 'Mar aberto: 2–200', 'Mar abierto: 2–200']], 'dock', v => { lvl = v; start(); }, ['Mesa', 'Mesa']);
    start(); onLang(render);
  } catch (e) { broke('FACTOR FOG (gcd lens)', e); }

  /* =================== PROGRESSION FOUR: the Tile Road (straight 1..N, or a Ring Road 0..N-1 mod N) =================== */
  try {
    let N = 35, K = 4, ring = false, opp = 'cpu', own, turn, over, APs, winAP;
    const line = $('#pg-line'), rbox = $('#pg-ring'), stat = $('#pg-stat');
    const mk = p => p === 1 ? '✕' : '◯';
    const nm = p => p === 1 ? T('✕ (xis)', '✕ (cruz)') : T('◯ (círculo)', '◯ (círculo)');
    const lo = () => ring ? 0 : 1, slots = () => [...Array(N)].map((_, i) => i + lo());
    /* progressions as listed in order of hops; on the ring they wrap mod N and must hit K different slots */
    function aps() {
      const L = [];
      if (!ring) { for (let d = 1; (K - 1) * d < N; d++) for (let a = 1; a + (K - 1) * d <= N; a++) L.push([...Array(K)].map((_, i) => a + i * d)); return L; }
      const seen = new Set();
      for (let d = 1; d < N; d++) for (let a = 0; a < N; a++) {
        const ap = [...Array(K)].map((_, i) => (a + i * d) % N);
        if (new Set(ap).size < K) continue;
        const key = [...ap].sort((x, y) => x - y).join(','); if (seen.has(key)) continue;
        seen.add(key); L.push(ap);
      }
      return L;
    }
    function open() { return APs.filter(ap => { const s = new Set(ap.map(x => own[x])); s.delete(0); return s.size < 2; }).length; }
    const btn = (x, style = '') => { const o = own[x];
      const lab = `${x}${o ? T(`, ladrilho ${nm(o)}`, `, baldosa ${nm(o)}`) : ''}`;
      return `<button type="button" data-x="${x}" class="pg-n${o ? ' p' + o : ''}${winAP && winAP.includes(x) ? ' win' : ''}" aria-label="${lab}"${o || over ? ' aria-disabled="true"' : ''}${style}>${x}<small aria-hidden="true">${o ? mk(o) : ''}</small></button>`; };
    function render() {
      line.hidden = ring; rbox.hidden = !ring;
      if (!ring) { line.innerHTML = slots().map(x => btn(x)).join(''); return; }
      const D = Math.max(360, Math.min(600, N * 60 / Math.PI + 70)), bw = Math.min(52, 0.8 * Math.PI * (D - 60) / N);
      rbox.style.width = `min(100%, ${D}px)`;
      const pos = x => { const t = 2 * Math.PI * x / N - Math.PI / 2, r = 50 - 100 * (bw / 2 + 4) / D; return [50 + r * Math.cos(t), 50 + r * Math.sin(t)]; };
      const poly = winAP ? `<svg viewBox="0 0 100 100" aria-hidden="true"><polyline points="${winAP.map(x => pos(x).join(',')).join(' ')}" fill="none" stroke="var(--brass)" stroke-width="1.2" stroke-linejoin="round"/></svg>` : '';
      rbox.innerHTML = poly + `<p class="mid" aria-hidden="true">${T(`Anel de ${N}`, `Anillo de ${N}`)}</p>` +
        slots().map(x => { const [l, t] = pos(x); return btn(x, ` style="left:${l}%;top:${t}%;width:${(100 * bw / D).toFixed(2)}%"`); }).join('');
      rbox.setAttribute('aria-label', T(`Estrada do Anel de ${N} casas, de 0 a ${N - 1}`, `Camino circular de ${N} casillas, 0 a ${N - 1}`));
    }
    function hops(ap) { const d = ring ? (ap[1] - ap[0] + N) % N : ap[1] - ap[0]; return d; }
    function status() {
      say(stat, () => {
        if (winAP) return T(`${nm(own[winAP[0]])} ganha a estrada: um caranguejo-relógio salta ${winAP.join(', ')} (saltos de ${hops(winAP)}${ring ? `, mod ${N}` : ''}).`,
          `Gana ${nm(own[winAP[0]])}: un cangrejo reloj salta ${winAP.join(', ')} (saltos de ${hops(winAP)}${ring ? `, módulo ${N}` : ''}).`);
        if (over) return T(`Empate! A estrada está pavimentada e nenhum caranguejo consegue dar ${K} saltos iguais.`, `¡Empate! El camino está pavimentado y ningún cangrejo puede dar ${K} saltos iguales.`);
        const who = opp === 'cpu' ? (turn === 1 ? T('Sua vez (✕).', 'Tu turno (✕).') : T('O computador (◯) está escolhendo…', 'La computadora (◯) elige…')) : T(`${nm(turn)} joga.`, `Juega ${nm(turn)}.`);
        return `${who} ${T(`Progressões ainda abertas para alguém: ${open()}.`, `Progresiones todavía abiertas para alguien: ${open()}.`)}`;
      });
    }
    function play(x) {
      own[x] = turn;
      const w = APs.find(ap => ap.includes(x) && ap.every(y => own[y] === turn));
      if (w) { winAP = w; over = true; }
      else if (slots().every(y => own[y])) over = true;
      turn = 3 - turn; render(); status();
    }
    function cpu() {
      if (over) return;
      const me = 2, them = 1, free = slots().filter(x => !own[x]);
      let best = -1, opts = [];
      for (const x of free) {
        let s = 0;
        for (const ap of APs) if (ap.includes(x)) {
          const m = ap.filter(y => own[y] === me).length, t = ap.filter(y => own[y] === them).length;
          if (t === 0) s += m === K - 1 ? 1e6 : Math.pow(8, m);
          if (m === 0) s += t === K - 1 ? 1e5 : 0.9 * Math.pow(8, t);
        }
        if (s > best) { best = s; opts = [x]; } else if (s === best) opts.push(x);
      }
      play(opts[rnd(opts.length)]);
    }
    function start() { own = {}; slots().forEach(x => { own[x] = 0; }); turn = 1; over = false; winAP = null; APs = aps(); render(); status(); }
    const click = e => {
      const b = e.target.closest('button'); if (!b || over) return;
      const x = +b.dataset.x; if (own[x]) return;
      if (opp === 'cpu' && turn !== 1) return;
      const box = ring ? rbox : line;
      play(x); const fx = () => { const f = box.querySelector(`[data-x="${x}"]`); f && f.focus(); }; fx();
      if (opp === 'cpu' && !over) setTimeout(() => { cpu(); if (!root.contains(document.activeElement)) fx(); }, 300);
    };
    line.addEventListener('click', click); rbox.addEventListener('click', click);
    const SIZES = { line: [['8:3', '1–8 · três', '1–8 · tres'], ['9:3', '1–9 · três', '1–9 · tres'], ['34:4', '1–34 · quatro', '1–34 · cuatro'], ['35:4', '1–35 · quatro', '1–35 · cuatro']],
      ring: [['7:3', 'anel 7 · três', 'anillo 7 · tres'], ['8:3', 'anel 8 · três', 'anillo 8 · tres'], ['13:4', 'anel 13 · quatro', 'anillo 13 · cuatro'], ['14:4', 'anel 14 · quatro', 'anillo 14 · cuatro'], ['34:4', 'anel 34 · quatro', 'anillo 34 · cuatro']] };
    const DEF = { line: '35:4', ring: '13:4' };
    const sizeBox = $('#pg-size');
    seg('pg-size', [...SIZES.line.map(([v, en, es]) => ['line:' + v, en, es]), ...SIZES.ring.map(([v, en, es]) => ['ring:' + v, en, es])], 'line:35:4',
      v => { const [r, n, k] = v.split(':'); ring = r === 'ring'; N = +n; K = +k; start(); }, ['Estrada', 'Camino']);
    const showSizes = road => sizeBox.querySelectorAll('button').forEach(b => { b.hidden = !b.dataset.v.startsWith(road + ':'); });
    showSizes('line');
    seg('pg-road', [['line', 'Estrada reta', 'Camino recto'], ['ring', 'Estrada do Anel (mod n)', 'Camino circular (módulo n)']], 'line', v => {
      showSizes(v); sizeBox.querySelector(`[data-v="${v}:${DEF[v]}"]`).click();
    }, ['Formato da estrada', 'Forma del camino']);
    seg('pg-opp', [['cpu', 'contra o computador', 'contra la computadora'], ['friend', 'dois jogadores', 'dos personas']], 'cpu', v => { opp = v; start(); }, ['Adversário', 'Rival']);
    $('#pg-new').addEventListener('click', start);
    start(); onLang(() => { render(); });
  } catch (e) { broke('PROGRESSION FOUR', e); }

  /* =================== PEG SOLITAIRE =================== */
  try {
    const valid = (r, c) => r >= 0 && r < 7 && c >= 0 && c < 7 && (r >= 2 && r <= 4 || c >= 2 && c <= 4);
    let pegs, sel, hist, labels = false;
    const board = $('#pe-board'), stat = $('#pe-stat');
    const ABC = 'abc', m3 = x => ((x % 3) + 3) % 3;
    const dests = i => { const r = Math.floor(i / 7), c = i % 7, out = [];
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (valid(r2, c2) && pegs.has(r1 * 7 + c1) && !pegs.has(r2 * 7 + c2)) out.push([r2 * 7 + c2, r1 * 7 + c1]); }
      return out; };
    const anyMove = () => [...pegs].some(i => dests(i).length);
    function counts() { const a = [0, 0, 0], b = [0, 0, 0]; for (const i of pegs) { const r = Math.floor(i / 7), c = i % 7; a[m3(r + c)]++; b[m3(r - c)]++; } return [a, b]; }
    function render() {
      const ds = sel != null ? dests(sel).map(x => x[0]) : [];
      board.setAttribute('aria-label', T('Tabuleiro do resta um', 'Tablero del solitario'));
      let h = '';
      for (let r = 0; r < 7; r++) { h += '<div role="row" class="pe-row">';
        for (let c = 0; c < 7; c++) { const i = r * 7 + c;
          if (!valid(r, c)) { h += '<div role="presentation" class="pe-x"></div>'; continue; }
          const p = pegs.has(i), l = `${ABC[m3(r + c)]}${ABC[m3(r - c)]}`;
          const lab = T(`Linha ${r + 1}, coluna ${c + 1}: ${p ? 'peg' : 'buraco vazio'}${i === sel ? ', escolhido' : ''}${ds.includes(i) ? ', pode cair aqui' : ''}${labels ? `, etiquetas ${l[0]} e ${l[1]}` : ''}`,
            `Fila ${r + 1}, columna ${c + 1}: ${p ? 'ficha' : 'hueco vacío'}${i === sel ? ', elegida' : ''}${ds.includes(i) ? ', puede llegar aquí' : ''}${labels ? `, etiquetas ${l[0]} y ${l[1]}` : ''}`);
          h += `<div role="gridcell"><button type="button" data-i="${i}" class="pe-h${p ? ' peg' : ''}${i === sel ? ' sel' : ''}${ds.includes(i) ? ' dst' : ''}" aria-label="${lab}">${labels ? `<small aria-hidden="true">${l}</small>` : ''}</button></div>`; }
        h += '</div>'; }
      board.innerHTML = h;
      const [a, b] = counts(), par = x => x % 2 ? T('ímpar', 'impar') : T('par', 'par');
      $('#pe-count').innerHTML = `${T('Pinos', 'Fichas')}: ${pegs.size}` + (labels ? `\n${T('Cada buraco: primeira letra (linha + coluna), segunda (linha − coluna).', 'Cada hueco: primera letra (fila + columna), segunda (fila − columna).')}\n${T('(linha + coluna)', '(fila + columna)')}: a ${a[0]}, b ${a[1]}, c ${a[2]} (${a.map(par).join(', ')})\n${T('(linha − coluna)', '(fila − columna)')}: a ${b[0]}, b ${b[1]}, c ${b[2]} (${b.map(par).join(', ')})` : '');
    }
    function status() {
      say(stat, () => {
        if (pegs.size === 1) { const i = [...pegs][0], r = Math.floor(i / 7) + 1, c = i % 7 + 1;
          solved('peg', "Resta um: sobrou um pino", 'Solitario: queda una ficha');
          return T(`Sobrou um pino, na linha ${r}, coluna ${c}${i === 24 ? ': o centro!' : '.'}`, `Queda una ficha, en la fila ${r}, columna ${c}${i === 24 ? ': ¡el centro!' : '.'}`); }
        if (!anyMove()) return T(`Não há mais saltos. ${pegs.size} pinos sobraram.`, `No quedan saltos. Quedan ${pegs.size} fichas.`);
        if (sel != null) return T('Agora escolha o buraco de chegada (ou o mesmo pino para cancelar).', 'Ahora elige el hueco de llegada (o la misma ficha para cancelar).');
        return T('Escolha um pino que possa pular.', 'Elige una ficha que pueda saltar.');
      });
    }
    function start() { pegs = new Set(); for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (valid(r, c) && !(r === 3 && c === 3)) pegs.add(r * 7 + c); sel = null; hist = []; render(); status(); }
    board.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i;
      if (sel != null) {
        const d = dests(sel).find(x => x[0] === i);
        if (d) { hist.push(new Set(pegs)); pegs.delete(sel); pegs.delete(d[1]); pegs.add(i); sel = null; render(); status(); board.querySelector(`[data-i="${i}"]`).focus(); return; }
        if (i === sel) { sel = null; render(); status(); board.querySelector(`[data-i="${i}"]`).focus(); return; }
      }
      if (pegs.has(i) && dests(i).length) sel = i;
      else if (pegs.has(i)) say(stat, () => T('Esse pino não tem salto agora.', 'Esa ficha no puede saltar ahora.'));
      render(); if (sel === i) status(); board.querySelector(`[data-i="${i}"]`).focus();
    });
    gridNav(board, 7, 'button');
    $('#pe-undo').addEventListener('click', () => { if (hist.length) { pegs = hist.pop(); sel = null; render(); status(); } });
    $('#pe-new').addEventListener('click', start);
    $('#pe-lab').addEventListener('click', e => { labels = !labels; e.currentTarget.setAttribute('aria-pressed', String(labels)); render(); });
    start(); onLang(() => { render(); });
  } catch (e) { broke('PEG SOLITAIRE', e); }

  /* =================== EVERY-REMAINDER GRID =================== */
  try {
    let n = 3; const st = {};
    const grid = $('#sm-grid'), stat = $('#sm-stat');
    function render(focusI) {
      const v = st[n] || (st[n] = Array(n * n).fill(null));
      const rs = [...Array(n)].map((_, r) => v.slice(r * n, r * n + n)), full = a => a.every(x => x !== null);
      const sum = a => a.reduce((s, x) => s + x, 0) % n;
      const rowR = rs.map(a => full(a) ? sum(a) : null);
      const colR = [...Array(n)].map((_, c) => { const a = rs.map(r => r[c]); return full(a) ? sum(a) : null; });
      const rep = arr => arr.map((x, i) => x !== null && arr.some((y, j) => j !== i && y === x));
      const rr = rep(rowR), cr = rep(colR);
      grid.style.setProperty('--n', n + 1);
      grid.setAttribute('aria-label', T(`${n} por ${n} — grade com restos de linhas e colunas`, `Cuadrícula de ${n} por ${n} con residuos de filas y columnas`));
      let h = '';
      for (let r = 0; r < n; r++) {
        h += '<div role="row" class="sm-row">';
        for (let c = 0; c < n; c++) { const i = r * n + c;
          h += `<div role="gridcell"><input data-i="${i}" inputmode="numeric" maxlength="1" autocomplete="off" value="${v[i] ?? ''}" aria-label="${T(`Linha ${r + 1}, coluna ${c + 1}`, `Fila ${r + 1}, columna ${c + 1}`)}"></div>`; }
        h += `<div role="rowheader" class="sm-sum${rr[r] ? ' dup' : ''}">${rowR[r] === null ? '' : `≡ ${rowR[r]}${rr[r] ? ' ✱' : ''}`}<span class="sr-only">${rowR[r] === null ? '' : T(`linha ${r + 1} — resto da soma ${rowR[r]}${rr[r] ? ', repetido' : ''}`, `resto de la fila ${r + 1}: ${rowR[r]}${rr[r] ? ', repetido' : ''}`)}</span></div></div>`;
      }
      h += '<div role="row" class="sm-row">' + colR.map((x, c) => `<div role="columnheader" class="sm-sum${cr[c] ? ' dup' : ''}">${x === null ? '' : `≡ ${x}${cr[c] ? ' ✱' : ''}`}<span class="sr-only">${x === null ? '' : T(`coluna ${c + 1} — resto da soma ${x}${cr[c] ? ', repetido' : ''}`, `resto de la columna ${c + 1}: ${x}${cr[c] ? ', repetido' : ''}`)}</span></div>`).join('') + '<div></div></div>';
      grid.innerHTML = h;
      if (focusI != null) { const x = grid.querySelector(`input[data-i="${focusI}"]`); x && x.focus(); }
      const cnt = [...Array(n)].map((_, d) => v.filter(x => x === d).length);
      const allFull = v.every(x => x !== null);
      say(stat, () => {
        const counts = T('Dígitos usados: ', 'Dígitos usados: ') + cnt.map((k, d) => `${d}: ${k}/${n}`).join(', ') + '.';
        if (!allFull) return counts + '\n' + T('✱ marca um resto que se repete.', '✱ marca un residuo que se repite.');
        const okCount = cnt.every(k => k === n), okR = !rr.some(x => x), okC = !cr.some(x => x);
        if (okCount && okR && okC) return counts + '\n' + T('Funciona! Todos os restos das linhas são diferentes, e todos os restos das colunas também.', '¡Funciona! Todos los residuos de las filas son distintos, y los de las columnas también.');
        const why = [];
        if (!okCount) why.push(T(`cada dígito precisa aparecer exatamente ${n} vezes`, `cada dígito debe aparecer exactamente ${n} veces`));
        if (!okR) why.push(T('duas linhas têm o mesmo resto', 'dos filas comparten residuo'));
        if (!okC) why.push(T('duas colunas têm o mesmo resto', 'dos columnas comparten residuo'));
        return counts + '\n' + T('Ainda não: ', 'Todavía no: ') + why.join('; ') + '.' + (n % 2 === 0 ? T(' (Empacou? Talvez seja impossível. Você consegue provar?)', ' (¿Atascado? Quizá sea imposible. ¿Puedes demostrarlo?)') : '');
      });
      stat.classList.toggle('ok', false);
    }
    grid.addEventListener('input', e => { const inp = e.target.closest('input'); if (!inp) return;
      const ch = inp.value.slice(-1), d = ch === '' ? null : +ch, i = +inp.dataset.i;
      st[n][i] = d !== null && d >= 0 && d < n && ch.trim() !== '' ? d : null; render(i); });
    grid.addEventListener('keydown', e => {
      const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key]; if (d === undefined) return;
      const cur = e.target.closest('input'); if (!cur) return; const j = +cur.dataset.i + d;
      if ((d === 1 && j % n === 0) || (d === -1 && j % n === n - 1) || j < 0 || j >= n * n) return;
      e.preventDefault(); const x = grid.querySelector(`input[data-i="${j}"]`); x.focus(); x.select(); });
    seg('sm-n', [['3', '3 × 3'], ['4', '4 × 4'], ['5', '5 × 5']], '3', v => { n = +v; render(); }, ['Tamanho', 'Tamaño']);
    $('#sm-clear').addEventListener('click', () => { st[n] = Array(n * n).fill(null); render(); });
    onLang(() => render());
  } catch (e) { broke('EVERY-REMAINDER GRID', e); }

  /* =================== GOTA DICE TABLE =================== */
  try {
    let nd = 2, op = 'mul', m = 2, pickV = 0, purse = 20, rounds = 0;
    const tally = {}, pay = {};
    const stat = $('#dc-stat');
    const key = () => `${nd}${op}${m}`;
    const outcome = ds => (op === 'mul' ? ds.reduce((a, b) => a * b, 1) : ds.reduce((a, b) => a + b, 0));
    const name = r => m === 2 ? (r ? T('ímpar', 'impar') : T('par', 'par')) : T(`resto ${r}`, `residuo ${r}`);
    function exact() { const c = Array(m).fill(0); const tot = 6 ** nd;
      const rec = (k, acc) => { if (k === nd) { c[acc % m]++; return; } for (let f = 1; f <= 6; f++) rec(k + 1, op === 'mul' ? acc * f : acc + f); };
      rec(0, op === 'mul' ? 1 : 0); return c.map(x => [x, tot]); }
    const frac = (a, b) => { const g = gcd(a, b) || 1; return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
    const face = f => { const P = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [1, 3], [3, 1], [3, 3]], 5: [[1, 1], [1, 3], [2, 2], [3, 1], [3, 3]], 6: [[1, 1], [1, 2], [1, 3], [3, 1], [3, 2], [3, 3]] }[f];
      return `<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect x="3" y="3" width="58" height="58" rx="12" class="die"/>${P.map(([y, x]) => `<circle cx="${x * 16}" cy="${y * 16}" r="5.5" class="pip"/>`).join('')}</svg>`; };
    function picks() {
      const items = m === 2 ? [['0', 'Par', 'Par'], ['1', 'Ímpar', 'Impar']] : [['0', 'Resto 0', 'Residuo 0'], ['1', 'Resto 1', 'Residuo 1'], ['2', 'Resto 2', 'Residuo 2']];
      const box = $('#dc-pick'); const old = box.cloneNode(false); box.replaceWith(old);
      pickV = Math.min(pickV, m - 1);
      seg('dc-pick', items, String(pickV), v => { pickV = +v; }, ['Seu palpite', 'Tu apuesta']);
    }
    function renderTally() {
      const t = tally[key()] || (tally[key()] = Array(m).fill(0)), tot = t.reduce((a, b) => a + b, 0), ex = exact();
      const opN = op === 'mul' ? T('produto', 'producto') : T('soma', 'suma');
      let h = `<table class="pz-tbl dc-t"><caption>${T(`Placar com ${nd} dados, ${opN}, ${m === 2 ? 'par ou ímpar' : 'mod 3'}: ${tot} rodada${tot === 1 ? '' : 's'}`, `Conteo con ${nd} dados, ${opN}, ${m === 2 ? 'par o impar' : 'mód 3'}: ${tot} ronda${tot === 1 ? '' : 's'}`)}</caption><tr><th scope="col">${T('Resultado', 'Resultado')}</th><th scope="col">${T('Rodadas', 'Rondas')}</th><th scope="col">${T('Proporção', 'Parte')}</th><th scope="col">${T('Chance exata', 'Probabilidad exacta')}</th></tr>`;
      for (let r = 0; r < m; r++) { const pc = tot ? Math.round(100 * t[r] / tot) : 0;
        h += `<tr><th scope="row">${name(r)}</th><td>${t[r]}</td><td><span class="bar" style="width:${pc}%"></span> ${pc}%</td><td>${tot >= 10 ? frac(...ex[r]) : `<i>${T('jogue 10 rodadas', 'juega 10 rondas')}</i>`}</td></tr>`; }
      $('#dc-tally').innerHTML = h + '</table>';
      $('#dc-purse').textContent = T(`Bolsa: ${purse} gotas`, `Bolsa: ${purse} gotas`);
    }
    function renderFair() {
      const ex = exact(), k = key(); pay[k] ||= Array(m).fill(1);
      let h = `<table class="pz-tbl"><tr><th scope="col">${T('Apostar em', 'Apuesta a')}</th><th scope="col">${T('Chance exata', 'Probabilidad exacta')}</th><th scope="col">${T('Paga por gota', 'Paga por gota')}</th><th scope="col">${T('Ganho médio por gota apostada', 'Ganancia promedio por gota apostada')}</th></tr>`;
      for (let r = 0; r < m; r++) { const [a, b] = ex[r], p = pay[k][r];
        h += `<tr><th scope="row">${name(r)}</th><td>${frac(a, b)}</td><td><input type="number" min="0" step="0.5" value="${p}" data-r="${r}" style="width:5em" aria-label="${T(`Pagamento para ${name(r)}`, `Pago para ${name(r)}`)}"></td><td id="dc-g${r}" aria-live="polite">${gainText(r)}</td></tr>`; }
      $('#dc-fair').innerHTML = h + '</table>';
    }
    function gainText(r) {
      const [a, b] = exact()[r], p = pay[key()][r];
      const num = Math.round((a * p - (b - a)) * 100), den = b * 100, g = gcd(num, den) || 1;
      const val = num === 0 ? '0' : `${num < 0 ? '−' : '+'}${frac(Math.abs(num) / g, den / g)}`;
      const verdict = num === 0 ? T('justa', 'justa') : num > 0 ? T('favorece você', 'te favorece') : T('favorece a mesa', 'favorece a la mesa');
      return `${val} (${verdict})`;
    }
    $('#dc-fair').addEventListener('input', e => { const x = e.target.closest('input'); if (!x) return; const r = +x.dataset.r; pay[key()][r] = Math.max(0, +x.value || 0); $('#dc-g' + r).textContent = gainText(r); });
    function all() { renderTally(); renderFair(); say($('#dc-simout'), null); }
    $('#dc-roll').addEventListener('click', () => {
      const bet = Math.round(+$('#dc-bet').value);
      if (purse <= 0) { say(stat, () => T('Acabaram as gotas. Aperte Bolsa nova.', 'Sin gotas. Pulsa Bolsa nueva.')); return; }
      if (!(bet >= 1 && bet <= purse)) { say(stat, () => T(`Aposte entre 1 e ${purse} gotas.`, `Apuesta entre 1 y ${purse} gotas.`)); return; }
      const ds = [...Array(nd)].map(() => 1 + rnd(6)), v = outcome(ds), r = v % m, won = r === pickV;
      const gain = won ? Math.round(bet * pay[key()][pickV] * 2) / 2 : -bet;
      purse += gain; rounds++; tally[key()][r]++;
      $('#dc-dice').innerHTML = ds.map(face).join('') + `<span class="sr-only">${T('Dados', 'Dados')}: ${ds.join(', ')}.</span>`;
      const opS = op === 'mul' ? ' × ' : ' + ', bet0 = pickV;
      say(stat, () => `${ds.join(opS)} = ${v}: ${name(r)}. ` + (won ? T(`Você apostou em ${name(bet0)} e ganhou ${gain} gotas.`, `Apostaste a ${name(bet0)} y ganas ${gain} gotas.`) : T(`Você apostou em ${name(bet0)} e perdeu ${bet}.`, `Apostaste a ${name(bet0)} y pierdes ${bet}.`)));
      renderTally();
    });
    $('#dc-reset').addEventListener('click', () => { purse = 20; say(stat, () => T('Uma bolsa nova de 20 gotas.', 'Una bolsa nueva de 20 gotas.')); renderTally(); });
    $('#dc-sim').addEventListener('click', () => {
      const k = key(), lines = [];
      for (let r = 0; r < m; r++) { let g = 0;
        for (let t = 0; t < 1000; t++) { const ds = [...Array(nd)].map(() => 1 + rnd(6)); g += outcome(ds) % m === r ? pay[k][r] : -1; }
        lines.push([r, g]); }
      say($('#dc-simout'), () => lines.map(([r, g]) => T(`Apostando 1 gota em ${name(r)} 1.000 vezes: ${g >= 0 ? '+' : ''}${g} gotas (${(g / 1000).toFixed(3)} por gota).`, `Apostar 1 gota a ${name(r)} 1000 veces: ${g >= 0 ? '+' : ''}${g} gotas (${(g / 1000).toFixed(3)} por gota).`)).join('\n'));
    });
    seg('dc-n', [['2', '2 dados', '2 dados'], ['3', '3 dados', '3 dados']], '2', v => { nd = +v; all(); }, ['Dados', 'Dados']);
    seg('dc-op', [['mul', 'Produto', 'Producto'], ['add', 'Soma', 'Suma']], 'mul', v => { op = v; all(); }, ['Operação', 'Operación']);
    seg('dc-m', [['2', 'Par ou ímpar', 'Par o impar'], ['3', 'Mod 3', 'Mód 3']], '2', v => { m = +v; picks(); all(); }, ['Apostar em', 'Apostar a']);
    picks();
    $('#dc-dice').innerHTML = face(3) + face(4);
    say(stat, () => T('Escolha seu palpite e sua aposta, depois role os dados.', 'Elige tu apuesta y cuánto apostar, y luego lanza.'));
    onLang(all);
  } catch (e) { broke('GOTA DICE TABLE', e); }
  /* =================== MORE MODUKU (Clock, Shadow, Torus) =================== */
  try {
    const DOTS = {"0,6":"B","3,9":"W","8,9":"B","8,14":"W","13,14":"B","16,22":"W","18,19":"W","18,24":"W","20,26":"W","21,22":"B","21,27":"W","23,29":"B","25,26":"B","25,31":"W","29,35":"W","30,31":"B","32,33":"W","34,35":"B"};
    const SH = [[null,null],[null,null],[null,0],[null,0],[null,null],[null,null],[null,null],[0,null],[1,null],[null,null],[null,null],[null,null],[null,null],[null,null],[null,null],[null,null],[null,1],[0,null],[0,null],[null,null],[null,null],[null,null],[null,null],[null,2],[null,null],[0,null],[null,null],[null,null],[null,null],[0,null],[null,null],[null,0],[null,null],[null,0],[0,null],[null,null]];
    const giv = (n, list) => { const g = {}; for (const [r, c, v] of list) g[r * n + c] = v; return g; };
    const P = [
      { id: 'clock', en: 'Relógio: 6 × 6, pontos mod 7', es: 'Reloj: 6 × 6, puntos mód 7', n: 6, lo: 1, bh: 2, bw: 3, giv: { 0: 2, 28: 6 }, dots: DOTS },
      { id: 'shadow', en: 'Sombra: 6 × 6, dígitos 0–5', es: 'Sombras: 6 × 6, dígitos 0–5', n: 6, lo: 0, bh: 2, bw: 3, giv: {}, sh: SH },
      { id: 't5', en: 'Toro: 5 × 5', es: 'Dona: 5 × 5', n: 5, lo: 1, torus: true, giv: giv(5, [[1, 4, 2], [2, 2, 1], [3, 0, 4], [3, 1, 5]]) },
      { id: 't7', en: 'Toro: 7 × 7', es: 'Dona: 7 × 7', n: 7, lo: 1, torus: true, giv: giv(7, [[1, 6, 1], [2, 5, 2], [3, 1, 6], [3, 4, 4], [4, 4, 3], [5, 2, 7]]) }
    ];
    const RULES = {
      clock: () => T('Preencha com 1–6, cada um uma vez por linha, coluna e caixa sombreada 2 × 3. Um ponto preto ● liga vizinhos cujo produto é 1 mod 7 (inversos: 2 e 4, 3 e 5). Um ponto branco ○ liga vizinhos cuja soma é 0 mod 7 (opostos: 1 e 6, 2 e 5, 3 e 4). Todos os pontos aparecem: vizinhos sem ponto não são nem uma coisa nem outra.',
        'Llena con 1–6, una vez por fila, columna y caja sombreada de 2 × 3. Un punto negro ● une vecinas cuyo producto es 1 mód 7 (inversos: 2 y 4, 3 y 5). Un punto blanco ○ une vecinas cuya suma es 0 mód 7 (opuestos: 1 y 6, 2 y 5, 3 y 4). Están todos los puntos: vecinas sin punto no son ninguna de las dos cosas.'),
      shadow: () => T('Preencha com 0–5, cada um uma vez por linha, coluna e caixa sombreada 2 × 3. Nenhum dígito é dado, só sombras: E ou O diz se o dígito é par (even) ou ímpar (odd), e r0, r1 ou r2 dá seu resto mod 3.',
        'Llena con 0–5, una vez por fila, columna y caja sombreada de 2 × 3. No hay dígitos dados, solo sombras: P o I dice si el dígito es par o impar, y r0, r1 o r2 da su residuo módulo 3.'),
      torus: n => T(`Preencha com 1–${n}, cada um uma vez por linha, por coluna e por diagonal com volta nos dois sentidos. Uma diagonal que sai por uma borda volta pela borda oposta. Selecione uma casa para ver suas duas diagonais marcadas.`,
        `Llena con 1–${n}, una vez por fila, por columna y por diagonal en ambos sentidos, con vuelta. Una diagonal que sale por un borde regresa por el borde opuesto. Enfoca una casilla para ver marcadas sus dos diagonales.`)
    };
    let cur = P[0]; const state = {};
    const grid = $('#mm-grid'), stat = $('#mm-stat');
    const shText = s => [s[0] === null ? '' : (s[0] ? T('O', 'I') : T('E', 'P')), s[1] === null ? '' : 'r' + s[1]].filter(Boolean).join(' ');
    const shWords = s => [s[0] === null ? '' : (s[0] ? T('ímpar', 'impar') : T('par', 'par')), s[1] === null ? '' : T(`resto ${s[1]} mod 3`, `residuo ${s[1]} mód 3`)].filter(Boolean).join(', ');
    const dotWord = k => k === 'B' ? T('ponto preto (produto 1 mod 7)', 'punto negro (producto 1 mód 7)') : T('ponto branco (soma 0 mod 7)', 'punto blanco (suma 0 mód 7)');
    function render() {
      const pz = cur, n = pz.n, v = state[pz.id] || (state[pz.id] = Array(n * n).fill(null));
      for (const [i, d] of Object.entries(pz.giv)) v[+i] = d;
      $('#mm-rules').textContent = RULES[pz.torus ? 'torus' : pz.id](n);
      grid.style.setProperty('--n', n);
      grid.setAttribute('aria-label', T(pz.en, pz.es));
      let h = '';
      for (let r = 0; r < n; r++) {
        h += '<div role="row" class="mk-row">';
        for (let c = 0; c < n; c++) {
          const i = r * n + c, g = i in pz.giv, cls = ['mk-c'];
          if (pz.bh) {
            if ((Math.floor(r / pz.bh) + Math.floor(c / pz.bw)) % 2) cls.push('shade');
            if (r % pz.bh === 0) cls.push('bt'); if (c % pz.bw === 0) cls.push('bl');
          } else cls.push('thin');
          const words = [T(`Linha ${r + 1}, coluna ${c + 1}`, `Fila ${r + 1}, columna ${c + 1}`)];
          let extra = '';
          if (pz.sh) { const s = pz.sh[i]; if (s[0] !== null || s[1] !== null) { extra += `<span class="mk-k" aria-hidden="true">${shText(s)}</span>`; words.push(T('shadow: ', 'sombra: ') + shWords(s)); } }
          if (pz.dots) {
            const R = pz.dots[`${i},${i + 1}`], D = pz.dots[`${i},${i + n}`], L = c > 0 && pz.dots[`${i - 1},${i}`], U = r > 0 && pz.dots[`${i - n},${i}`];
            if (R && c < n - 1) { extra += `<span class="dot r ${R}" aria-hidden="true"></span>`; words.push(dotWord(R) + T(' à direita', ' a la derecha')); }
            if (D && r < n - 1) { extra += `<span class="dot d ${D}" aria-hidden="true"></span>`; words.push(dotWord(D) + T(' abaixo', ' abajo')); }
            if (L) words.push(dotWord(L) + T(' à esquerda', ' a la izquierda'));
            if (U) words.push(dotWord(U) + T(' acima', ' arriba'));
          }
          if (g) words.push(T('dado', 'dado'));
          h += `<div role="gridcell" class="${cls.join(' ')}" data-c="${i}">${extra}<input data-i="${i}" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="${esc(words.join('. ') + '.')}" value="${v[i] ?? ''}"${g ? ' readonly class="given"' : ''}></div>`;
        }
        h += '</div>';
      }
      grid.innerHTML = h;
    }
    function groups() {
      const pz = cur, n = pz.n, G = [];
      for (let r = 0; r < n; r++) G.push([T(`Linha ${r + 1}`, `La fila ${r + 1}`), [...Array(n)].map((_, c) => r * n + c)]);
      for (let c = 0; c < n; c++) G.push([T(`Coluna ${c + 1}`, `La columna ${c + 1}`), [...Array(n)].map((_, r) => r * n + c)]);
      if (pz.bh) for (let R = 0; R < n; R += pz.bh) for (let C = 0; C < n; C += pz.bw) { const cells = []; for (let r = 0; r < pz.bh; r++) for (let c = 0; c < pz.bw; c++) cells.push((R + r) * n + C + c); G.push([T(`A caixa da linha ${R + 1}, coluna ${C + 1}`, `La caja de la fila ${R + 1}, columna ${C + 1}`), cells]); }
      if (pz.torus) for (let k = 0; k < n; k++) {
        G.push([T(`A diagonal ↘ que passa pela linha 1, coluna ${k + 1}`, `La diagonal ↘ que pasa por la fila 1, columna ${k + 1}`), [...Array(n)].map((_, r) => r * n + (r + k) % n)]);
        G.push([T(`A diagonal ↙ que passa pela linha 1, coluna ${k + 1}`, `La diagonal ↙ que pasa por la fila 1, columna ${k + 1}`), [...Array(n)].map((_, r) => r * n + ((k - r) % n + n) % n)]);
      }
      return G;
    }
    function check() {
      const pz = cur, n = pz.n, v = state[pz.id], issues = [], bad = new Set();
      for (const [name, cells] of groups()) { const seen = {};
        for (const i of cells) if (v[i] !== null) { if (seen[v[i]] !== undefined) { issues.push(T(`${name} tem dois ${v[i]}s.`, `${name} tiene dos ${v[i]}.`)); bad.add(i); bad.add(seen[v[i]]); } else seen[v[i]] = i; } }
      if (pz.dots) for (let i = 0; i < n * n; i++) for (const j of [i % n < n - 1 ? i + 1 : -1, i + n < n * n ? i + n : -1]) {
        if (j < 0 || v[i] === null || v[j] === null) continue;
        const k = pz.dots[`${i},${j}`], prod = v[i] * v[j] % 7 === 1, sum = (v[i] + v[j]) % 7 === 0;
        const where = T(`casas (${Math.floor(i / n) + 1}, ${i % n + 1}) e (${Math.floor(j / n) + 1}, ${j % n + 1})`, `las casillas (${Math.floor(i / n) + 1}, ${i % n + 1}) y (${Math.floor(j / n) + 1}, ${j % n + 1})`);
        if (k === 'B' && !prod) issues.push(T(`O ponto preto entre ${where} exige produto 1 mod 7.`, `El punto negro entre ${where} pide producto 1 mód 7.`));
        else if (k === 'W' && !sum) issues.push(T(`O ponto branco entre ${where} exige soma 0 mod 7.`, `El punto blanco entre ${where} pide suma 0 mód 7.`));
        else if (!k && (prod || sum)) issues.push(T(`Não há ponto entre ${where}, então elas não podem ser ${prod ? 'inversos' : 'opostos'}.`, `No hay punto entre ${where}, así que no pueden ser ${prod ? 'inversos' : 'opuestos'}.`));
        else continue;
        bad.add(i); bad.add(j);
      }
      if (pz.sh) v.forEach((d, i) => { if (d === null) return; const s = pz.sh[i];
        if ((s[0] !== null && d % 2 !== s[0]) || (s[1] !== null && d % 3 !== s[1])) { issues.push(T(`Linha ${Math.floor(i / n) + 1}, coluna ${i % n + 1}: ${d} não bate com sua sombra (${shWords(s)}).`, `Fila ${Math.floor(i / n) + 1}, columna ${i % n + 1}: ${d} no coincide con su sombra (${shWords(s)}).`)); bad.add(i); } });
      grid.querySelectorAll('input').forEach(x => { const b = bad.has(+x.dataset.i); x.classList.toggle('bad', b); x.setAttribute('aria-invalid', String(b)); });
      const empty = v.filter(x => x === null).length;
      say(stat, () => issues.length ? (issues.length > 4 ? issues.slice(0, 4).concat(T(`…e ${issues.length - 4} mais.`, `…y ${issues.length - 4} más.`)) : issues).join('\n')
        : empty ? T(`Nenhum conflito por enquanto. ${empty} casas faltando.`, `Sin conflictos por ahora. Faltan ${empty} casillas.`)
          : T('Resolvido! Todas as regras conferem.', '¡Resuelto! Se cumplen todas las reglas.'));
      stat.classList.toggle('ok', !issues.length && !empty);
      if (!issues.length && !empty) solved('moduku-' + cur.id, 'Moduku · ' + cur.en, 'Moduku · ' + cur.es);
    }
    grid.addEventListener('input', e => {
      const inp = e.target.closest('input'); if (!inp || inp.readOnly) return;
      const pz = cur, ch = inp.value.slice(-1), d = ch.trim() === '' ? NaN : +ch, i = +inp.dataset.i;
      state[pz.id][i] = d >= pz.lo && d < pz.lo + pz.n ? d : null;
      inp.value = state[pz.id][i] ?? '';
      say(stat, null); stat.classList.remove('ok');
      if (state[pz.id].every(x => x !== null)) check();
    });
    grid.addEventListener('focusin', e => {
      grid.querySelectorAll('.diag').forEach(x => x.classList.remove('diag'));
      if (!cur.torus) return; const inp = e.target.closest('input'); if (!inp) return;
      const n = cur.n, i = +inp.dataset.i, r0 = Math.floor(i / n), c0 = i % n;
      for (let r = 0; r < n; r++) for (const c of [((c0 + r - r0) % n + n) % n, ((c0 - (r - r0)) % n + n) % n]) { const cell = grid.querySelector(`[data-c="${r * n + c}"]`); if (cell && r * n + c !== i) cell.classList.add('diag'); }
    });
    gridNav(grid, () => cur.n, 'input');
    seg('mm-pick', P.map(p => [p.id, p.en, p.es]), 'clock', id => { cur = P.find(p => p.id === id); say(stat, null); stat.classList.remove('ok'); render(); }, ['Desafio', 'Acertijo']);
    $('#mm-check').addEventListener('click', check);
    $('#mm-clear').addEventListener('click', () => { state[cur.id] = null; say(stat, null); stat.classList.remove('ok'); render(); });
    onLang(render);
  } catch (e) { broke('MORE MODUKU (Clock, Shadow, Torus)', e); }

  /* =================== QUEENS ON A DOUGHNUT =================== */
  try {
    let n = 5, Q = new Set(), show = false;
    const board = $('#qn-board'), stat = $('#qn-stat');
    const m = x => ((x % n) + n) % n;
    const attacks = (a, b) => { const ra = Math.floor(a / n), ca = a % n, rb = Math.floor(b / n), cb = b % n;
      return ra === rb || ca === cb || m(ca - ra) === m(cb - rb) || m(ca + ra) === m(cb + rb); };
    function render(focusI) {
      const qs = [...Q], hit = new Set();
      for (let i = 0; i < n * n; i++) if (qs.some(q => q !== i && attacks(q, i))) hit.add(i);
      board.style.setProperty('--n', n);
      board.setAttribute('aria-label', T(`${n} por ${n} — tabuleiro-rosquinha`, `Tablero en dona de ${n} por ${n}`));
      let h = '';
      for (let r = 0; r < n; r++) { h += '<div role="row" class="qn-row">';
        for (let c = 0; c < n; c++) { const i = r * n + c, q = Q.has(i), under = hit.has(i);
          const lab = T(`Linha ${r + 1}, coluna ${c + 1}: ${q ? 'rainha' : 'vazia'}${under ? (q ? ', atacada' : ', atacada') : ''}`, `Fila ${r + 1}, columna ${c + 1}: ${q ? 'reina' : 'vacía'}${under ? ', atacada' : ''}`);
          h += `<div role="gridcell"><button type="button" data-i="${i}" class="qn-c${(r + c) % 2 ? ' dk' : ''}${q ? ' q' : ''}${q && under ? ' bad' : ''}${show && !q && under ? ' hit' : ''}" aria-label="${lab}">${q ? '♛' : show && under ? '·' : ''}</button></div>`; }
        h += '</div>'; }
      board.innerHTML = h;
      if (focusI != null) board.querySelector(`[data-i="${focusI}"]`).focus();
      const clash = qs.filter(q => qs.some(p => p !== q && attacks(p, q))).length;
      say(stat, () => Q.size === n && !clash ? T(`Todas as ${n} rainhas estão a salvo no tabuleiro ${n} × ${n} em forma de rosquinha!`, `¡Las ${n} reinas están a salvo en la dona de ${n} × ${n}!`)
        : T(`Rainhas: ${Q.size} de ${n}. Rainhas sob ataque: ${clash}.`, `Reinas: ${Q.size} de ${n}. Reinas atacadas: ${clash}.`) + (clash ? T(' (Marcadas com um anel.)', ' (Marcadas con un aro.)') : ''));
      stat.classList.toggle('ok', Q.size === n && !clash);
      if (Q.size === n && !clash) solved('queens-' + n, `Rainhas no tabuleiro ${n} × ${n} em rosquinha`, `Reinas en la dona de ${n} × ${n}`);
    }
    board.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; Q.has(i) ? Q.delete(i) : Q.add(i); render(i); });
    gridNav(board, () => n, 'button');
    seg('qn-n', [4, 5, 6, 7, 8].map(k => [k, `${k} × ${k}`]), 5, v => { n = +v; Q = new Set(); render(); }, ['Tamanho', 'Tamaño']);
    $('#qn-show').addEventListener('click', e => { show = !show; e.currentTarget.setAttribute('aria-pressed', String(show)); render(); });
    $('#qn-clear').addEventListener('click', () => { Q = new Set(); render(); });
    onLang(() => render());
  } catch (e) { broke('QUEENS ON A DOUGHNUT', e); }

  /* =================== LEAPER LAB =================== */
  try {
    let shape = 'flat';
    const grid = $('#lp-grid'), stat = $('#lp-stat');
    const A = $('#lp-a'), Bb = $('#lp-b');
    function run() {
      const a = +A.value, b = +Bb.value; $('#lp-a-o').textContent = a; $('#lp-b-o').textContent = b;
      const tor = shape !== 'flat', n = tor ? +shape : 15, R = tor ? n : 61, off = tor ? 0 : 23;
      const mv = []; for (const [x, y] of [[a, b], [b, a]]) for (const s of [1, -1]) for (const t of [1, -1]) mv.push([s * x, t * y]);
      const dist = new Map(), start = tor ? [0, 0] : [30, 30], key = (x, y) => x * 1000 + y, q = [start]; dist.set(key(...start), 0);
      while (q.length) { const [x, y] = q.shift(), d = dist.get(key(x, y));
        for (const [dx, dy] of mv) { let X = x + dx, Y = y + dy; if (tor) { X = ((X % n) + n) % n; Y = ((Y % n) + n) % n; } else if (X < 0 || Y < 0 || X >= R || Y >= R) continue;
          if (!dist.has(key(X, Y))) { dist.set(key(X, Y), d + 1); q.push([X, Y]); } } }
      const show = tor ? n : 15, c0 = tor ? Math.floor(n / 2) : 0;
      grid.style.setProperty('--n', show);
      let h = '', reached = 0;
      for (let r = 0; r < show; r++) for (let c = 0; c < show; c++) {
        const X = tor ? ((r - c0) % n + n) % n : r + off, Y = tor ? ((c - c0) % n + n) % n : c + off, d = dist.get(key(X, Y));
        if (d !== undefined) reached++;
        const home = tor ? X === 0 && Y === 0 : X === 30 && Y === 30;
        h += `<span class="${(r + c) % 2 ? 'dk' : ''}${d !== undefined ? ' on' : ''}${home ? ' home' : ''}">${home ? '★' : d !== undefined ? d : ''}</span>`;
      }
      grid.innerHTML = h;
      const tot = show * show;
      const g = gcd(a, b), odd = (a + b) % 2 === 1;
      const msg = () => T(`O saltador (${a}, ${b}) alcança ${reached} das ${tot} casas mostradas${tor ? ` no tabuleiro ${n} × ${n} em rosquinha` : ''}.`, `El saltador (${a}, ${b}) llega a ${reached} de las ${tot} casillas que se ven${tor ? ` en la dona de ${n} × ${n}` : ''}.`)
        + ' ' + T(`gcd(${a}, ${b}) = ${g}; ${a} + ${b} é ${odd ? 'ímpar' : 'par'}.`, `mcd(${a}, ${b}) = ${g}; ${a} + ${b} es ${odd ? 'impar' : 'par'}.`);
      grid.setAttribute('aria-label', msg());
      say(stat, msg);
    }
    A.addEventListener('input', run); Bb.addEventListener('input', run);
    seg('lp-board', [['flat', 'Tabuleiro grande', 'Tablero grande'], ['7', 'Rosquinha 7 × 7', 'Dona de 7 × 7'], ['6', 'Rosquinha 6 × 6', 'Dona de 6 × 6']], 'flat', v => { shape = v; run(); }, ['Tabuleiro', 'Tablero']);
    onLang(run);
  } catch (e) { broke('LEAPER LAB', e); }
  /* =================== MAP COLORING: shared palette (Okabe–Ito colors + a shape for each) =================== */
  const PAL = [
    { c: '#E69F00', t: '#111', s: '●', en: 'círculo laranja', es: 'círculo naranja' },
    { c: '#56B4E9', t: '#111', s: '▲', en: 'triângulo azul-celeste', es: 'triángulo celeste' },
    { c: '#CC79A7', t: '#111', s: '■', en: 'quadrado rosa', es: 'cuadrado rosa' },
    { c: '#009E73', t: '#fff', s: '◆', en: 'losango verde', es: 'rombo verde' },
    { c: '#F0E442', t: '#111', s: '★', en: 'estrela amarela', es: 'estrella amarilla' },
    { c: '#0072B2', t: '#fff', s: '✚', en: 'cruz azul', es: 'cruz azul' },
    { c: '#D55E00', t: '#fff', s: '♥', en: 'coração vermelho', es: 'corazón rojo' },
    { c: '#BBBBBB', t: '#111', s: '▼', en: 'triângulo cinza invertido', es: 'triángulo gris invertido' },
    { c: '#8C6D46', t: '#fff', s: '✱', en: 'asterisco marrom', es: 'asterisco café' }
  ];
  const palName = p => T(PAL[p].en, PAL[p].es);
  /* resolve a theme color (they use light-dark(), which canvas cannot parse) to rgb() */
  const cssv = n => { const sp = document.createElement('span'); sp.style.color = `var(${n})`; sp.hidden = true; root.appendChild(sp); const c = getComputedStyle(sp).color; sp.remove(); return c; };
  const mod = (a, m) => ((a % m) + m) % m;

  /* =================== THE TWO-COLOR MAP (lines and circles, mod 2) =================== */
  try {
    const cv = $('#pc-cv'), stat = $('#pc-stat'), LW = 600, LH = 400;
    let shapes = [], tool = 'line', paint = true, drag = null, probe = null;
    const side = (L, x, y) => (L.b[0] - L.a[0]) * (y - L.a[1]) - (L.b[1] - L.a[1]) * (x - L.a[0]) > 0;
    const inside = (C, x, y) => (x - C.c[0]) ** 2 + (y - C.c[1]) ** 2 < C.r * C.r;
    function counts(x, y) {
      let c = 0, l = 0;
      for (const S of shapes) { if (S.t === 'circle' && inside(S, x, y)) c++; else if (S.t === 'line' && side(S, x, y)) l++; }
      return [c, l];
    }
    function rgb(col) { const k = document.createElement('canvas').getContext('2d'); k.fillStyle = col; k.fillRect(0, 0, 1, 1); return k.getImageData(0, 0, 1, 1).data; }
    const off = document.createElement('canvas'); off.width = LW; off.height = LH;
    function draw() {
      const W = cv.clientWidth || 600, H = W * LH / LW, dpr = window.devicePixelRatio || 1;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const g = cv.getContext('2d'), sc = cv.width / LW;
      const bg = rgb(cssv('--bg') || '#fff'), odd = rgb(cssv('--sea-soft') || '#cde'), str = rgb(cssv('--sea') || '#258');
      const o = off.getContext('2d'), img = o.createImageData(LW, LH), d = img.data;
      for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
        const [c, l] = paint ? counts(x + 0.5, y + 0.5) : [0, 0], p = (c + l) % 2, k = (y * LW + x) * 4;
        const col = p ? ((x + y) % 10 < 2 ? str : odd) : bg;
        d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
      }
      o.putImageData(img, 0, 0);
      g.imageSmoothingEnabled = false; g.drawImage(off, 0, 0, cv.width, cv.height);
      g.save(); g.scale(sc, sc); g.lineCap = 'round';
      const ink = cssv('--ink') || '#111', ember = cssv('--ember') || '#c30';
      const all = drag && drag.b ? shapes.concat([mk(drag.t, drag.a, drag.b)].filter(Boolean)) : shapes;
      for (const S of all) {
        g.setLineDash([]); g.strokeStyle = ink; g.lineWidth = 3;
        if (S.t === 'circle') { g.beginPath(); g.arc(S.c[0], S.c[1], S.r, 0, 7); g.stroke(); }
        else if (S.t === 'line') {
          const dx = S.b[0] - S.a[0], dy = S.b[1] - S.a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
          g.beginPath(); g.moveTo(S.a[0] - ux * 2000, S.a[1] - uy * 2000); g.lineTo(S.a[0] + ux * 2000, S.a[1] + uy * 2000); g.stroke();
          /* small ticks on the counted side */
          g.lineWidth = 2; const nx = -uy, ny = ux;
          for (let t = -1000; t < 1000; t += 28) { const px = S.a[0] + ux * t, py = S.a[1] + uy * t; if (px < -10 || py < -10 || px > LW + 10 || py > LH + 10) continue;
            g.beginPath(); g.moveTo(px, py); g.lineTo(px + (nx - ux) * 8, py + (ny - uy) * 8); g.stroke(); }
        } else { g.strokeStyle = ember; g.lineWidth = 4; g.setLineDash([10, 7]); g.beginPath(); g.moveTo(S.a[0], S.a[1]); g.lineTo(S.b[0], S.b[1]); g.stroke(); }
      }
      if (probe) { const [c, l] = counts(probe[0], probe[1]); g.setLineDash([]);
        g.fillStyle = ink; g.beginPath(); g.arc(probe[0], probe[1], 5, 0, 7); g.fill();
        const txt = `${c} + ${l} = ${c + l}`; g.font = '700 17px Roboto, sans-serif';
        const w = g.measureText(txt).width + 14, bx = Math.min(probe[0] + 10, LW - w - 4), by = Math.max(probe[1] - 34, 4);
        g.fillStyle = cssv('--bg') || '#fff'; g.strokeStyle = ink; g.lineWidth = 2; g.fillRect(bx, by, w, 26); g.strokeRect(bx, by, w, 26);
        g.fillStyle = ink; g.fillText(txt, bx + 7, by + 19); }
      g.restore();
      const nl = shapes.filter(s => s.t === 'line').length, nc = shapes.filter(s => s.t === 'circle').length, ns = shapes.length - nl - nc;
      const lab = () => T(`Mapa com ${nl} reta${nl === 1 ? '' : 's'}, ${nc} círculo${nc === 1 ? '' : 's'} e ${ns} segmento${ns === 1 ? '' : 's'}. ${paint ? 'Os países ímpares são listrados, os pares são lisos.' : 'A pintura está desligada.'}`,
        `Mapa con ${nl} recta${nl === 1 ? '' : 's'}, ${nc} círculo${nc === 1 ? '' : 's'} y ${ns} segmento${ns === 1 ? '' : 's'}. ${paint ? 'Los países impares están rayados y los pares, lisos.' : 'La pintura está apagada.'}`);
      cv.setAttribute('aria-label', lab());
      say(stat, () => {
        let s = '';
        if (probe) { const [c, l] = counts(probe[0], probe[1]), n = c + l;
          s += T(`Este ponto está dentro de ${c} círculo${c === 1 ? '' : 's'} e do lado marcado de ${l} reta${l === 1 ? '' : 's'}: ${n}, que é ${n % 2 ? 'ímpar (listrado)' : 'par (liso)'}. `,
            `Este punto está dentro de ${c} círculo${c === 1 ? '' : 's'} y del lado marcado de ${l} recta${l === 1 ? '' : 's'}: ${n}, que es ${n % 2 ? 'impar (rayado)' : 'par (liso)'}. `); }
        if (!shapes.length) return s + T('Mapa vazio. Arraste sobre ele, ou aperte Reta aleatória ou Círculo aleatório.', 'Mapa vacío. Arrastra sobre él, o pulsa Recta al azar o Círculo al azar.');
        s += lab() + ' ';
        s += ns ? T('A regra não enxerga os segmentos tracejados, então os países dos dois lados deles ficam com a mesma cor. Existe alguma coloração com duas cores agora? (Veja Explique.)', 'La regla no ve los segmentos punteados, así que los países a ambos lados reciben el mismo color. ¿Hay ahora alguna coloración con dos colores? (Mira Explícalo.)')
          : T('Nenhum par de vizinhos fica igual. Continue tentando quebrar a regra!', 'Ningún par de vecinos coincide. ¡Sigue intentando romperla!');
        return s;
      });
    }
    function mk(t, a, b) {
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 8) return null;
      return t === 'circle' ? { t, c: a, r: Math.hypot(b[0] - a[0], b[1] - a[1]) } : { t, a, b };
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * LW / r.width, (e.clientY - r.top) * LH / r.height]; };
    cv.addEventListener('pointerdown', e => {
      const p = pos(e);
      if (tool === 'count') { probe = p; draw(); return; }
      drag = { t: tool, a: p, b: null }; cv.setPointerCapture(e.pointerId); probe = null;
    });
    cv.addEventListener('pointermove', e => { if (!drag) return; drag.b = pos(e); draw(); });
    cv.addEventListener('pointerup', e => { if (!drag) return; const S = drag.b && mk(drag.t, drag.a, drag.b); drag = null; if (S) shapes.push(S); draw(); });
    const R = (a, b) => a + Math.random() * (b - a);
    $('#pc-rl').addEventListener('click', () => { const a = [R(60, 540), R(40, 360)], t = R(0, Math.PI); shapes.push({ t: 'line', a, b: [a[0] + Math.cos(t) * 100, a[1] + Math.sin(t) * 100] }); probe = null; draw(); });
    $('#pc-rc').addEventListener('click', () => { shapes.push({ t: 'circle', c: [R(90, 510), R(80, 320)], r: R(45, 140) }); probe = null; draw(); });
    /* a chord across a circle: both ends sit on the circle, so three countries meet at each end */
    $('#pc-rs').addEventListener('click', () => {
      let cs = shapes.filter(s => s.t === 'circle');
      if (!cs.length) { const C = { t: 'circle', c: [R(150, 450), R(130, 270)], r: R(80, 120) }; shapes.push(C); cs = [C]; }
      const C = cs[rnd(cs.length)], u = R(0, 6.28), v = u + R(1.2, 2.6);
      shapes.push({ t: 'seg', a: [C.c[0] + C.r * Math.cos(u), C.c[1] + C.r * Math.sin(u)], b: [C.c[0] + C.r * Math.cos(v), C.c[1] + C.r * Math.sin(v)] }); probe = null; draw();
    });
    $('#pc-paint').addEventListener('click', e => { paint = !paint; e.currentTarget.setAttribute('aria-pressed', String(paint)); draw(); });
    $('#pc-undo').addEventListener('click', () => { shapes.pop(); probe = null; draw(); });
    $('#pc-clear').addEventListener('click', () => { shapes = []; probe = null; draw(); });
    seg('pc-tool', [['line', 'Reta', 'Recta'], ['circle', 'Círculo', 'Círculo'], ['seg', 'Segmento', 'Segmento'], ['count', 'Contar', 'Contar']], 'line', v => { tool = v; }, ['Ferramenta', 'Herramienta']);
    shapes = [{ t: 'circle', c: [230, 200], r: 120 }, { t: 'circle', c: [380, 190], r: 100 }, { t: 'line', a: [60, 340], b: [560, 80] }];
    new ResizeObserver(() => draw()).observe(cv);
    if (window.MW && MW.onTheme) MW.onTheme(draw);
    onLang(draw);
  } catch (e) { broke('THE TWO-COLOR MAP (lines and circles, mod 2)', e); }

  /* =================== THE STRIP TILER (dominoes mod 2, strips of 3 mod 3) =================== */
  try {
    const MODES = {
      chess: { n: 2, need: 0, fixed: [0, 63], en: 'Tabuleiro de xadrez − 2 cantos', es: 'Ajedrez − 2 esquinas' },
      two: { n: 2, need: 2, en: 'Dominós: você escolhe 2 buracos', es: 'Dominós: tú eliges 2 huecos' },
      tri: { n: 3, need: 1, en: 'Tiras de 3: você escolhe 1 buraco', es: 'Tiras de 3: tú eliges 1 hueco' }
    };
    const N = 8, board = $('#st-board'), stat = $('#st-stat'), cnt = $('#st-count');
    let mode = 'chess', M = MODES.chess, holes = new Set([0, 63]), own = Array(64).fill(-1), strips = [], sel = null, glass = 'off', msg = null;
    const rc = i => [Math.floor(i / N), i % N];
    const lbl = i => { const [r, c] = rc(i); return glass === 'sum' ? mod(r + c, M.n) : glass === 'dif' ? mod(r - c, M.n) : null; };
    function reset() { holes = new Set(M.fixed || []); own.fill(-1); strips = []; sel = null; msg = null; render(); }
    function tryStrip(cells) {
      if (cells.some(i => i < 0 || i >= 64 || holes.has(i) || own[i] >= 0)) return false;
      const id = strips.length ? Math.max(...strips.map(s => s.id)) + 1 : 0;
      strips.push({ id, cells }); cells.forEach(i => { own[i] = id; }); return true;
    }
    function line(start, dir) { const [r, c] = rc(start), out = [];
      for (let k = 0; k < M.n; k++) { const R = r + (dir === 'v' ? k : 0), C = c + (dir === 'h' ? k : 0); if (R >= N || C >= N) return null; out.push(R * N + C); } return out; }
    function placeBetween(a, b) {
      const [ra, ca] = rc(a), [rb, cb] = rc(b);
      if (ra !== rb && ca !== cb) return false;
      const dir = ra === rb ? 'h' : 'v', lo = Math.min(a, b), hi = Math.max(a, b), step = dir === 'h' ? 1 : N;
      if ((hi - lo) / step > M.n - 1) return false;
      for (let s = hi - (M.n - 1) * step; s <= lo; s += step) { if (s < 0) continue; const L = line(s, dir); if (L && L.includes(a) && L.includes(b) && tryStrip(L)) return true; }
      return false;
    }
    function act(i, key) {
      msg = null;
      if (holes.size < M.need + (M.fixed || []).length && !holes.has(i)) { if (!strips.length) { holes.add(i); sel = null; } render(i); return; }
      if (holes.has(i)) { if (!strips.length && M.need) { holes.delete(i); } else msg = () => T('Essa casa é um buraco.', 'Esa casilla es un hueco.'); render(i); return; }
      if (key === 'h' || key === 'v') { const L = line(i, key); if (!L || !tryStrip(L)) msg = () => T('Não cabe uma tira aí.', 'No cabe una tira ahí.'); sel = null; render(i); return; }
      if (own[i] >= 0) { const id = own[i]; strips = strips.filter(s => s.id !== id); own = own.map(x => (x === id ? -1 : x)); sel = null; render(i); return; }
      if (sel === null) sel = i;
      else if (sel === i) sel = null;
      else { if (placeBetween(sel, i)) sel = null; else { msg = () => T('Essas duas casas não podem dividir uma tira aí.', 'Esas dos casillas no pueden compartir una tira ahí.'); sel = i; } }
      render(i);
    }
    function render(focusI) {
      board.style.setProperty('--n', N);
      board.setAttribute('aria-label', T('Tabuleiro para ladrilhar, 8 por 8', 'Tablero para embaldosar, 8 por 8'));
      const sea = 'var(--sea)';
      let h = '';
      for (let r = 0; r < N; r++) { h += '<div role="row" class="st-row">';
        for (let c = 0; c < N; c++) { const i = r * N + c, ho = holes.has(i), o = own[i], L = lbl(i);
          let sh = '';
          if (o >= 0) { const same = j => j >= 0 && j < 64 && own[j] === o;
            const e = []; if (!(r > 0 && same(i - N))) e.push(`inset 0 4px 0 ${sea}`); if (!(r < N - 1 && same(i + N))) e.push(`inset 0 -4px 0 ${sea}`);
            if (!(c > 0 && same(i - 1))) e.push(`inset 4px 0 0 ${sea}`); if (!(c < N - 1 && same(i + 1))) e.push(`inset -4px 0 0 ${sea}`); sh = e.join(','); }
          const cls = ['st-c', M.n === 2 && glass === 'off' && (r + c) % 2 ? 'dk' : '', L !== null ? 'g' + L : '', ho ? 'hole' : '', o >= 0 ? 'cov' : '', sel === i ? 'sel' : ''].join(' ');
          const state = ho ? T('hole', 'hueco') : o >= 0 ? T(`coberta pela tira ${o + 1}`, `cubierta por la tira ${o + 1}`) : sel === i ? T('selecionada', 'seleccionada') : T('livre', 'libre');
          const lab = T(`Linha ${r}, coluna ${c}: ${state}`, `Fila ${r}, columna ${c}: ${state}`) + (L !== null ? T(`, etiqueta ${L}`, `, marca ${L}`) : '');
          h += `<div role="gridcell"><button type="button" data-i="${i}" class="${cls}" style="${sh ? 'box-shadow:' + sh : ''}" aria-label="${lab}">${ho ? '✕' : L !== null ? L : ''}</button></div>`; }
        h += '</div>'; }
      board.innerHTML = h;
      if (focusI != null) board.querySelector(`[data-i="${focusI}"]`).focus();
      const open = []; for (let i = 0; i < 64; i++) if (!holes.has(i) && own[i] < 0) open.push(i);
      if (glass !== 'off') { const k = Array(M.n).fill(0); open.forEach(i => k[lbl(i)]++);
        const f = glass === 'sum' ? 'i + j' : 'i − j';
        cnt.innerHTML = T(`Casas livres por etiqueta (${f} mod ${M.n}): `, `Casillas libres por marca (${f} mód ${M.n}): `) + k.map((x, j) => `<b>${j}</b> → ${x}`).join(' · ');
      } else cnt.innerHTML = '';
      const needHoles = M.need + (M.fixed || []).length, total = (64 - needHoles) / M.n;
      say(stat, () => {
        if (msg) return msg();
        if (holes.size < needHoles) return T(`Clique em ${needHoles - holes.size} casa${needHoles - holes.size > 1 ? 's' : ''} para recortar como buraco.`, `Haz clic en ${needHoles - holes.size} casilla${needHoles - holes.size > 1 ? 's' : ''} para recortarla${needHoles - holes.size > 1 ? 's' : ''} como hueco.`);
        if (!open.length) return T(`Ladrilhado! Todas as ${total} tiras couberam.`, `¡Embaldosado! Caben las ${total} tiras.`);
        return T(`Tiras colocadas: ${strips.length} de ${total}. Casas livres: ${open.length}.`, `Tiras colocadas: ${strips.length} de ${total}. Casillas libres: ${open.length}.`) + (sel !== null ? T(' Agora clique numa casa alinhada com a selecionada.', ' Ahora haz clic en una casilla alineada con la seleccionada.') : '');
      });
      stat.classList.toggle('ok', holes.size >= needHoles && !open.length);
      $('#st-rules').innerHTML = M.n === 2
        ? bi(mode === 'chess' ? 'Dois cantos opostos de um tabuleiro de xadrez foram cortados. 31 dominós conseguem cobrir as outras 62 casas? Clique numa casa e depois numa vizinha para colocar um dominó. Clique num dominó para tirá-lo. Teclado: as setas movem, Enter seleciona, H coloca um dominó na horizontal e V coloca um na vertical.' : 'Recorte duas casas quaisquer do tabuleiro e depois tente cobrir o resto com 31 dominós. Quais pares de buracos podem ser ladrilhados? Clique numa casa e depois numa vizinha para colocar um dominó. Clique num dominó para tirá-lo. Teclado: as setas movem, Enter seleciona, H coloca na horizontal, V coloca na vertical.',
             mode === 'chess' ? 'Se recortan dos esquinas opuestas de un tablero de ajedrez. ¿Pueden 31 dominós cubrir las otras 62 casillas? Haz clic en una casilla y luego en una vecina para poner un dominó. Haz clic en un dominó para quitarlo. Teclado: las flechas mueven, Enter selecciona, H pone un dominó acostado y V uno de pie.' : 'Recorta dos casillas cualesquiera del tablero y luego intenta cubrir el resto con 31 dominós. ¿Qué pares de huecos se pueden embaldosar? Haz clic en una casilla y luego en una vecina para poner un dominó. Haz clic en un dominó para quitarlo. Teclado: las flechas mueven, Enter selecciona, H pone acostado y V de pie.')
        : bi('Recorte uma casa do tabuleiro 8 × 8 e depois cubra as outras 63 com 21 tiras retas de 3. Quais buracos funcionam? Clique em duas casas alinhadas para colocar uma tira passando por elas. Clique numa tira para tirá-la. Teclado: as setas movem, Enter seleciona, H coloca uma tira na horizontal começando aqui, V coloca uma na vertical.',
             'Recorta una casilla del tablero de 8 × 8 y luego cubre las otras 63 con 21 tiras rectas de 3. ¿Qué huecos funcionan? Haz clic en dos casillas alineadas para poner una tira que pase por ellas. Haz clic en una tira para quitarla. Teclado: las flechas mueven, Enter selecciona, H pone una tira acostada desde aquí y V una de pie.');
    }
    board.addEventListener('click', e => { const b = e.target.closest('button'); if (b) act(+b.dataset.i); });
    board.addEventListener('keydown', e => { const b = e.target.closest('button'); if (!b) return; const k = e.key.toLowerCase();
      if (k === 'h' || k === 'v') { e.preventDefault(); act(+b.dataset.i, k); } else if (k === 'escape') { sel = null; render(+b.dataset.i); } });
    gridNav(board, N, 'button');
    seg('st-mode', Object.entries(MODES).map(([k, v]) => [k, v.en, v.es]), 'chess', v => { mode = v; M = MODES[v]; reset(); }, ['Tabuleiro', 'Tablero']);
    seg('st-glass', [['off', 'Sem óculos', 'Sin gafas'], ['sum', 'Óculos i + j', 'Gafas i + j'], ['dif', 'Óculos i − j', 'Gafas i − j']], 'off', v => { glass = v; render(); }, ['Óculos', 'Gafas']);
    $('#st-clear').addEventListener('click', () => { own.fill(-1); strips = []; sel = null; msg = null; render(); });
    $('#st-reset').addEventListener('click', reset);
    onLang(() => render());
  } catch (e) { broke('THE STRIP TILER (dominoes mod 2, strips of 3 mod 3)', e); }

  /* =================== SEVEN COUNTRIES ON A DOUGHNUT (hex wallpaper, country = i + k·j mod m) =================== */
  try {
    const svg = $('#hx-svg'), stat = $('#hx-stat'), mI = $('#hx-m'), kI = $('#hx-k');
    let m = 7, k = 3, brush = 0, col = Array(9).fill(-1);
    const ROWS = 7, COLS = 10, S = 33, W3 = Math.sqrt(3) * S;
    const steps = () => [1, k, k - 1].map(x => mod(x, m));
    const selfTouch = () => steps().includes(0);
    const nbrs = x => { const s = new Set(); for (const d of steps()) { s.add(mod(x + d, m)); s.add(mod(x - d, m)); } return [...s].sort((a, b) => a - b); };
    const chi = (() => { const memo = {}; return () => { const key = m + ',' + k; if (key in memo) return memo[key]; if (selfTouch()) return (memo[key] = null);
      const adj = [...Array(m)].map((_, x) => nbrs(x));
      for (let c = 1; c <= m; c++) { const cc = Array(m).fill(-1);
        const rec = i => { if (i === m) return true; for (let v = 0; v < c; v++) if (adj[i].every(y => y >= i || cc[y] !== v)) { cc[i] = v; if (rec(i + 1)) return true; } cc[i] = -1; return false; };
        if (rec(0)) return (memo[key] = c); } return (memo[key] = m); }; })();
    function clashes() { const bad = new Set(); for (let x = 0; x < m; x++) if (col[x] >= 0) for (const y of nbrs(x)) if (col[y] === col[x]) bad.add(x); return bad; }
    function render() {
      mI.value = m; kI.max = m - 1; if (k > m - 1) k = m - 1; kI.value = k;
      $('#hx-m-o').textContent = m; $('#hx-k-o').textContent = k;
      const bad = clashes(), ink = 'var(--ink)';
      let h = `<title>${esc(T(`Papel de parede de favo de mel: ${m} países, torção ${k}`, `Panal: ${m} países, giro ${k}`))}</title>`;
      for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) {
        const cx = 14 + W3 / 2 + W3 * (q + 0.5 * (r & 1)), cy = S + 6 + 1.5 * S * r;
        const i = q - (r - (r & 1)) / 2, x = mod(i + k * r, m), p = col[x];
        const pts = [...Array(6)].map((_, t) => { const a = Math.PI / 180 * (60 * t - 30); return `${(cx + (S - 1) * Math.cos(a)).toFixed(1)},${(cy + (S - 1) * Math.sin(a)).toFixed(1)}`; }).join(' ');
        h += `<g class="hx-h" data-x="${x}"><polygon points="${pts}" fill="${p >= 0 ? PAL[p].c : 'var(--bg)'}" stroke="${ink}" stroke-width="1.5"/>`;
        if (bad.has(x)) h += `<polygon points="${pts}" fill="none" stroke="var(--ember)" stroke-width="5" stroke-dasharray="6 4" transform="translate(${cx} ${cy}) scale(.82) translate(${-cx} ${-cy})"/>`;
        h += `<text x="${cx}" y="${cy - 12}" text-anchor="middle" class="hx-n" fill="${p >= 0 ? PAL[p].t : ink}">${x}</text>`;
        if (p >= 0) h += `<text x="${cx}" y="${cy + 15}" text-anchor="middle" class="hx-s" fill="${PAL[p].t}">${PAL[p].s}</text>`;
        else if (bad.has(x)) h += `<text x="${cx}" y="${cy + 15}" text-anchor="middle" class="hx-s" fill="var(--ember)">!</text>`;
        h += '</g>';
      }
      svg.innerHTML = h;
      $('#hx-countries').innerHTML = [...Array(m)].map((_, x) => { const p = col[x];
        return `<button type="button" data-x="${x}" style="${p >= 0 ? `background:${PAL[p].c};color:${PAL[p].t}` : ''}" aria-label="${esc(T(`País ${x}: ${p >= 0 ? palName(p) : 'sem pintura'}${bad.has(x) ? ', em conflito com um vizinho' : ''}. Toca ${nbrs(x).join(', ')}.`, `País ${x}: ${p >= 0 ? palName(p) : 'sin pintar'}${bad.has(x) ? ', choca con un vecino' : ''}. Toca ${nbrs(x).join(', ')}.`))}">${x}<small>${p >= 0 ? PAL[p].s : '·'}${bad.has(x) ? ' !' : ''}</small></button>`; }).join('');
      $('#hx-brush').innerHTML = [...Array(Math.max(m, 3))].map((_, p) => `<button type="button" data-p="${p}" aria-pressed="${brush === p}" aria-label="${esc(palName(p))}" style="background:${PAL[p].c};color:${PAL[p].t}">${PAL[p].s}</button>`).join('')
        + `<button type="button" data-p="-1" aria-pressed="${brush === -1}">${bi('Borracha', 'Borrador')}</button>`;
      $('#hx-brush').setAttribute('aria-label', T('Pincel', 'Pincel'));
      $('#hx-countries').setAttribute('aria-label', T('Países', 'Países'));
      svg.setAttribute('aria-label', T(`Papel de parede de favo de mel com ${m} países e torção ${k}. Use os botões de país para pintar.`, `Panal de ${m} países con giro ${k}. Usa los botones de país para pintar.`));
      const used = new Set(col.slice(0, m).filter(p => p >= 0)), done = col.slice(0, m).every(p => p >= 0), touchAll = nbrs(0).length === m - 1;
      say(stat, () => {
        if (selfTouch()) return T(`Com m = ${m} e k = ${k}, um dos passos 1, k, k − 1 é 0 mod ${m}, então todo hexágono toca uma cópia do seu próprio país. Nenhuma coloração funciona: tente outra torção.`,
          `Con m = ${m} y k = ${k}, uno de los pasos 1, k, k − 1 es 0 módulo ${m}, así que cada hexágono toca una copia de su propio país. Ninguna coloración funciona: prueba otro giro.`);
        let s = T(`Cada país toca ${nbrs(0).length} outro${nbrs(0).length === 1 ? '' : 's'}${touchAll ? ': todos eles' : ''} (o país 0 toca ${nbrs(0).join(', ')}). `,
          `Cada país toca a ${nbrs(0).length} otro${nbrs(0).length === 1 ? '' : 's'}${touchAll ? ': a todos' : ''} (el país 0 toca a ${nbrs(0).join(', ')}). `);
        s += T(`Pintados ${col.slice(0, m).filter(p => p >= 0).length} de ${m} países com ${used.size} tinta${used.size === 1 ? '' : 's'}. Conflitos: ${bad.size}.`, `Pintados ${col.slice(0, m).filter(p => p >= 0).length} de ${m} países con ${used.size} tinta${used.size === 1 ? '' : 'es'}. Choques: ${bad.size}.`);
        if (bad.size) s += T(' Países em conflito têm um anel tracejado e um “!”.', ' Los países que chocan tienen un aro punteado y un «!».');
        if (done && !bad.size) s += used.size === chi() ? T(` Resolvido com ${used.size} cores, o mínimo possível para este mapa!`, ` ¡Resuelto con ${used.size} colores, la menor cantidad posible para este mapa!`)
          : T(` Resolvido com ${used.size} cores. Dá para fazer com menos?`, ` Resuelto con ${used.size} colores. ¿Puedes con menos?`);
        return s;
      });
      stat.classList.toggle('ok', done && !bad.size && !selfTouch());
      if (done && !bad.size && !selfTouch()) solved(`hexmap-${m}-${k}`, `Sete países numa rosquinha (m = ${m}, k = ${k})`, `Siete países en una dona (m = ${m}, k = ${k})`);
    }
    const paintX = x => { col[x] = brush; render(); };
    svg.addEventListener('click', e => { const g = e.target.closest('.hx-h'); if (g) paintX(+g.dataset.x); });
    $('#hx-countries').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const x = +b.dataset.x; paintX(x); $(`#hx-countries [data-x="${x}"]`).focus(); } });
    $('#hx-brush').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { brush = +b.dataset.p; render(); $(`#hx-brush [data-p="${brush}"]`).focus(); } });
    mI.addEventListener('input', () => { m = +mI.value; if (brush >= Math.max(m, 3)) brush = 0; col.fill(-1); render(); });
    kI.addEventListener('input', () => { k = +kI.value; col.fill(-1); render(); });
    $('#hx-clear').addEventListener('click', () => { col.fill(-1); render(); });
    onLang(render);
  } catch (e) { broke('SEVEN COUNTRIES ON A DOUGHNUT (hex wallpaper, country', e); }

  /* =================== RAINBOW TRIANGLES (Sperner's lemma) =================== */
  try {
    const svg = $('#rb-svg'), stat = $('#rb-stat');
    let n = 5, vs = 'cpu', L = {}, brush = 0, turn = 1, over = 0, loser = 0, busy = false, last = null, msg = null;
    const key = (a, b) => a + ',' + b;
    const allowed = (a, b) => { const c = n - a - b, s = []; if (c > 0) s.push(0); if (a > 0) s.push(1); if (b > 0) s.push(2); return s; };
    const verts = () => { const V = []; for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) V.push([a, b]); return V; };
    const tris = () => { const T3 = []; for (let a = 0; a < n; a++) for (let b = 0; b < n - a; b++) { T3.push([[a, b], [a + 1, b], [a, b + 1]]); if (a + b < n - 1) T3.push([[a + 1, b], [a, b + 1], [a + 1, b + 1]]); } return T3; };
    const isRain = t => new Set(t.map(([a, b]) => L[key(a, b)])).size === 3 && t.every(([a, b]) => L[key(a, b)] >= 0);
    const rainCount = () => tris().filter(isRain).length;
    const madeBy = (a, b) => tris().filter(t => t.some(([x, y]) => x === a && y === b) && isRain(t)).length;
    const xy = (a, b) => { const side = 440 / n; return [40 + side * a + side / 2 * b, 440 - side * Math.sqrt(3) / 2 * b]; };
    function start() { L = {}; for (const [a, b] of verts()) L[key(a, b)] = -1; L[key(0, 0)] = 0; L[key(n, 0)] = 1; L[key(0, n)] = 2; turn = 1; over = 0; loser = 0; busy = false; last = null; msg = null; render(); }
    const sideName = (a, b) => { const s = allowed(a, b); return s.length === 3 ? T('no interior', 'interior') : s.length === 1 ? T('num canto', 'esquina') : T(`no lado ${PAL[s[0]].s}–${PAL[s[1]].s} do triângulo`, `en el lado ${PAL[s[0]].s}–${PAL[s[1]].s}`); };
    const full = () => verts().every(([a, b]) => L[key(a, b)] >= 0);
    function move(a, b, p) {
      L[key(a, b)] = p; last = key(a, b);
      if (!over && madeBy(a, b) > 0) { over = 1; loser = turn; }
      else if (!over) turn = 3 - turn;
    }
    function play(a, b) {
      msg = null;
      if (busy) return;
      if (L[key(a, b)] >= 0) { msg = () => T('Esse ponto já está colorido.', 'Ese punto ya está coloreado.'); render(key(a, b)); return; }
      if (!allowed(a, b).includes(brush)) { const s = allowed(a, b); msg = () => T(`Este ponto está ${sideName(a, b)}: só ${s.map(p => PAL[p].s).join(' ou ')}.`, `Este punto está ${sideName(a, b)}: solo ${s.map(p => PAL[p].s).join(' o ')}.`); render(key(a, b)); return; }
      move(a, b, brush);
      if (!over && vs === 'cpu' && turn === 2 && !full()) { busy = true; setTimeout(() => { cpu(); busy = false; render(); }, 450); }
      render(key(a, b));
    }
    function cpu() {
      const opts = [];
      for (const [a, b] of verts()) if (L[key(a, b)] < 0) for (const p of allowed(a, b)) { L[key(a, b)] = p; opts.push([a, b, p, madeBy(a, b)]); L[key(a, b)] = -1; }
      const safe = opts.filter(o => !o[3]), pick = (safe.length ? safe : opts)[rnd((safe.length ? safe : opts).length)];
      if (pick) move(pick[0], pick[1], pick[2]);
    }
    function render(focusK) {
      const R = new Set(tris().filter(isRain).map(t => t.map(([a, b]) => key(a, b)).join('|')));
      let h = `<title>${esc(T('Grade triangular do jogo do arco-íris', 'Cuadrícula triangular del juego del arcoíris'))}</title>`;
      for (const t of tris()) { const P = t.map(([a, b]) => xy(a, b)), rain = R.has(t.map(([a, b]) => key(a, b)).join('|'));
        h += `<polygon points="${P.map(p => p.join(',')).join(' ')}" class="rb-t${rain ? ' rain' : ''}"/>`;
        if (rain) { const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3; h += `<text x="${cx}" y="${cy + 7}" text-anchor="middle" class="rb-star">✦</text>`; } }
      for (const [a, b] of verts()) { const [x, y] = xy(a, b), p = L[key(a, b)], fixed = (a === 0 && b === 0) || (a === n && b === 0) || (a === 0 && b === n);
        const lab = T(`Ponto ${a},${b}, ${sideName(a, b)}: ${p >= 0 ? palName(p) : 'vazia'}`, `Punto ${a},${b}, ${sideName(a, b)}: ${p >= 0 ? palName(p) : 'vacío'}`);
        h += `<g class="rb-v${last === key(a, b) ? ' last' : ''}" data-k="${key(a, b)}" ${fixed ? '' : 'tabindex="0" role="button"'} aria-label="${esc(lab)}">`
          + `<circle cx="${x}" cy="${y}" r="${n > 5 ? 14 : 16}" fill="${p >= 0 ? PAL[p].c : 'var(--bg)'}" class="${allowed(a, b).length === 2 ? 'edge' : ''}"/>`
          + (p >= 0 ? `<text x="${x}" y="${y + 6}" text-anchor="middle" fill="${PAL[p].t}" class="rb-s">${PAL[p].s}</text>` : '') + '</g>'; }
      svg.innerHTML = h;
      svg.setAttribute('aria-label', T(`Jogo do arco-íris, lado ${n}. Arco-íris até agora: ${R.size}.`, `Juego del arcoíris, lado ${n}. Arcoíris hasta ahora: ${R.size}.`));
      if (focusK) { const g = svg.querySelector(`[data-k="${focusK}"]`); if (g && g.focus) g.focus(); }
      $('#rb-brush').innerHTML = [0, 1, 2].map(p => `<button type="button" data-p="${p}" aria-pressed="${brush === p}" aria-label="${esc(palName(p))}" style="background:${PAL[p].c};color:${PAL[p].t}">${PAL[p].s}</button>`).join('');
      const nm = pl => vs === 'cpu' ? (pl === 1 ? T('Você', 'Tú') : T('O computador', 'La computadora')) : T(`Jogador ${pl}`, `Jugador ${pl}`);
      say(stat, () => {
        let s = msg ? msg() + ' ' : '';
        const rc = R.size;
        if (over) s += T(`${nm(loser)} fez um arco-íris${vs === 'cpu' ? (loser === 1 ? ': você perdeu esta.' : ': você venceu!') : ` e perde.`} `, `${nm(loser)} ${vs === 'cpu' && loser === 1 ? 'hiciste' : 'hizo'} un arcoíris${vs === 'cpu' ? (loser === 1 ? ': pierdes esta.' : ': ¡ganas!') : ' y pierde.'} `);
        else if (!full()) s += busy ? T('O computador está pensando… ', 'La computadora está pensando… ') : vs === 'cpu' ? T('Sua vez. ', 'Tu turno. ') : T(`Jogador ${turn}: sua vez. `, `Turno del jugador ${turn}. `);
        s += T(`Arco-íris no tabuleiro: ${rc}.`, `Arcoíris en el tablero: ${rc}.`);
        if (full()) s += ' ' + T(`O tabuleiro está cheio, com ${rc} arco-íris formado${rc === 1 ? '' : 's'}: um número ${rc % 2 ? 'ímpar' : 'par'} — tente de novo e preencha de outro jeito.`, `El tablero está lleno, con ${rc} arcoíris: un número ${rc % 2 ? 'impar' : 'par'}. Vuelve a jugar y llénalo de otra manera.`);
        else if (over) s += ' ' + T('Continue colorindo até encher o tabuleiro e conte os arco-íris.', 'Sigue coloreando hasta llenar el tablero y cuenta los arcoíris.');
        return s;
      });
    }
    const hit = e => { const g = e.target.closest('.rb-v'); return g && g.hasAttribute('tabindex') ? g.dataset.k.split(',').map(Number) : null; };
    svg.addEventListener('click', e => { const v = hit(e); if (v) play(...v); });
    svg.addEventListener('keydown', e => { const v = hit(e); if (!v) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(...v); }
      else if (['1', '2', '3'].includes(e.key)) { e.preventDefault(); brush = +e.key - 1; play(...v); } });
    $('#rb-brush').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { brush = +b.dataset.p; render(); $(`#rb-brush [data-p="${brush}"]`).focus(); } });
    seg('rb-size', [4, 5, 6].map(x => [x, `Lado ${x}`, `Lado ${x}`]), 5, v => { n = +v; start(); }, ['Tamanho', 'Tamaño']);
    seg('rb-who', [['cpu', 'Contra o computador', 'Contra la computadora'], ['2p', 'Dois jogadores', 'Dos jugadores']], 'cpu', v => { vs = v; start(); }, ['Adversário', 'Rival']);
    $('#rb-new').addEventListener('click', start);
    start();
    onLang(() => render());
  } catch (e) { broke("RAINBOW TRIANGLES (Sperner's lemma)", e); }
})();
