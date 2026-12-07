/* Modular Worlds: reusable "What if?" lab.
   Students change one rule, conjecture, watch the new set fill a number grid,
   revise, then read why. Reverse mode: see a page, pick the rule that wrote it.
   Usage (any chapter):  MW.whatIf(element, config)   — see WHATIF.md for the config format.
   Needs book.js (MW) loaded first, and whatif.css. */
(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const T = {
    en: {
      lang: 'Idioma', modeF: 'Mude uma regra', modeR: 'Qual regra escreveu esta página?', modes: 'Modo de atividade',
      original: 'A regra original', s1: '1. Mude uma regra', s1two: 'Desafio: mude duas regras ao mesmo tempo',
      s2: '2. Conjectura: como vai ficar {set}?', s2hint: 'Decida antes de olhar. Uma conjectura que quebra também faz parte do trabalho.',
      fAll: 'Todos os números inteiros', fOdd: 'Todos os números ímpares', fEven: 'Todos os números pares', fRem: 'Números com resto', fRemB: 'na divisão por',
      fOther: 'Outra coisa (descreva com palavras)', fMin: 'A partir de (o menor número)', words: 'Com palavras (opcional)',
      open: 'Abrir {set}', s3: '3. Preenchendo {set}', cols: 'Colunas', skip: 'Mostrar tudo agora',
      colsNote: 'Cada coluna tem os números com o mesmo resto na divisão por {c}.', rem: 'rem', inBook: '{set} inclui este número',
      summary: 'Até {max}, {set} tem {n} números: {list}.', summary1: 'Até {max}, {set} tem 1 número: {list}.', summary0: 'Até {max}, {set} não tem nenhum número.', fNone: 'Nenhum número', none: 'nenhum número', made: 'Exemplos se formando',
      s4: '4. Compare e revise', recheck: 'Conferir minha conjectura revisada', your: 'Sua conjectura: {c}.',
      fit: 'Sua conjectura bate com todos os números da grade, de 1 a {max}. Uma grade não consegue mostrar que isso continua para sempre, então veja por quê.',
      extra: 'Sua conjectura inclui {list}, mas {set} não {they}.', miss: 'Na grade, {set} tem {list}, que a sua conjectura deixa de fora.',
      is: 'o inclui', are: 'os inclui', other: 'Compare suas palavras com a grade. Depois abra a explicação.', pick: 'Escolha primeiro uma forma para a sua conjectura.',
      s5: '5. Por quê?', next: 'Mostrar o próximo passo', all: 'Mostrar todos os passos',
      rPage: 'Veja {set}, numa versão reescrita:', rPick: 'Qual regra a escreveu?', rCheck: 'Conferir', rNext: 'Outra página',
      rYes: 'Isso. “{r}” escreve exatamente esta página.', rMore: 'Outra regra escreve exatamente a mesma página. Você consegue encontrá-la?',
      rSame: 'Regras diferentes, a mesma página: {list}. Um conjunto nem sempre diz qual regra o fez.',
      rNo: '“{r}” escreve {list}. Compare com esta página: onde ela começa e de quanto em quanto avança?', rChoose: 'Escolha uma regra primeiro.',
      sHead: 'Primeiro organize: arraste cada número para a caixa onde você acha que ele vai (ou aperte um número e depois uma caixa). A página diz se você acertou.',
      sIn: 'Dentro ({set})', sOut: 'Fora', sNum: 'Número {n}', sYesIn: 'Certo: {set} inclui o {n}.', sYesOut: 'Certo: {set} não inclui o {n}.',
      sNoIn: 'Ainda não: {set} inclui o {n}. Isso muda o seu palpite?', sNoOut: 'Ainda não: {set} não inclui o {n}. Isso muda o seu palpite?', sDone: 'Tudo organizado. Agora escolha a regra que escreve esta página.',
      and: 'and', ruleWord: 'Regra'
    },
    es: {
      lang: 'Idioma', modeF: 'Cambia una regla', modeR: '¿Qué regla escribió esta página?', modes: 'Modo de la actividad',
      original: 'La regla original', s1: '1. Cambia una regla', s1two: 'Desafío: cambia dos reglas a la vez',
      s2: '2. Conjetura: ¿cómo será {set}?', s2hint: 'Decide antes de mirar. Una conjetura que se rompe también es parte del trabajo.',
      fAll: 'Todos los números enteros', fOdd: 'Todos los números impares', fEven: 'Todos los números pares', fRem: 'Números con residuo', fRemB: 'al dividir entre',
      fOther: 'Otra cosa (descríbela con palabras)', fMin: 'A partir de (el número más pequeño)', words: 'Con palabras (opcional)',
      open: 'Abrir {set}', s3: '3. {Set} se llena', cols: 'Columnas', skip: 'Mostrar todo ya',
      colsNote: 'Cada columna tiene los números con el mismo residuo al dividir entre {c}.', rem: 'res', inBook: 'en {set}',
      summary: 'Hasta {max}, {set} tiene {n} números: {list}.', summary1: 'Hasta {max}, {set} tiene 1 número: {list}.', summary0: 'Hasta {max}, {set} no tiene ningún número.', fNone: 'Ningún número', none: 'ningún número', made: 'Ejemplos que se van formando',
      s4: '4. Compara y revisa', recheck: 'Revisar mi nueva conjetura', your: 'Tu conjetura: {c}.',
      fit: 'Tu conjetura coincide con todos los números de la cuadrícula, del 1 al {max}. Una cuadrícula no puede mostrar que sigue para siempre: mira por qué.',
      extra: 'Tu conjetura incluye {list}, pero {they} en {set}.', miss: '{Set} tiene {list}, y tu conjetura no {lo}.',
      is: 'no está', are: 'no están', other: 'Compara tus palabras con la cuadrícula. Después abre la explicación.', pick: 'Primero elige una forma para tu conjetura.',
      s5: '5. ¿Por qué?', next: 'Mostrar el siguiente paso', all: 'Mostrar todos los pasos',
      rPage: 'Esta es una página reescrita:', rPick: '¿Qué regla la escribió?', rCheck: 'Revisar', rNext: 'Otra página',
      rYes: 'Sí. «{r}» escribe exactamente esta página.', rMore: 'Otra regla escribe exactamente la misma página. ¿Puedes encontrarla?',
      rSame: 'Reglas distintas, la misma página: {list}. Un conjunto no siempre dice qué regla lo hizo.',
      rNo: '«{r}» escribe {list}. Compárala con esta página: ¿dónde empieza y de cuánto en cuánto avanza?', rChoose: 'Primero elige una regla.',
      sHead: 'Primero ordena: arrastra cada número a la caja donde crees que va (o pulsa un número y luego una caja). La página te dice si aciertas.',
      sIn: 'En {set}', sOut: 'Fuera', sNum: 'Número {n}', sYesIn: 'Bien: {n} está en {set}.', sYesOut: 'Bien: {n} no está en {set}.',
      sNoIn: 'Todavía no: {n} sí está en {set}. ¿Cambia eso tu idea?', sNoOut: 'Todavía no: {n} no está en {set}. ¿Cambia eso tu idea?', sDone: 'Todo ordenado. Ahora elige la regla que escribe esta página.',
      and: 'y', ruleWord: 'Regla'
    }
  };
  const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const getLang = () => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } };
  const setLangPref = l => { try { localStorage.setItem('mw-lang', l); } catch (e) {} };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function whatIf(root, cfg) {
    const P = 'wi-' + cfg.id;
    const max = cfg.max || 72, colChoices = cfg.cols || [2, 3, 4, 6];
    let lang = getLang(), cols = cfg.defaultCols || 4;
    const rules = cfg.rules, byId = Object.fromEntries(rules.map(r => [r.id, r]));
    const setOf = r => { const s = new Set(); for (const x of r.make(max)) if (x.w >= 1 && x.w <= max) s.add(x.w); return [...s].sort((a, b) => a - b); };
    const sets = Object.fromEntries(rules.map(r => [r.id, setOf(r)]));
    const L = o => typeof o === 'function' ? o(lang) : (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.en) : o;
    const t = (k, v = {}) => {
      const setName = L(cfg.setName) || (lang === 'es' ? 'el nuevo conjunto' : 'conjunto');
      let s = T[lang][k];
      s = s.replace('{Set}', cap(setName)).replace(/\{set\}/g, setName);
      for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b);
      return s.replace(/…\./g, '…');
    };
    const listText = (a, n = 12) => a.slice(0, n).join(', ') + (a.length > n ? ', …' : '');
    const joinAnd = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + t('and') + ' ' + a[a.length - 1];

    // state
    let ruleId = null, mode = 'f', timer = null, stepShown = 0, lit = new Set();
    let rPage = 0, rFound = new Set(), sortWired = false;
    const rPages = (cfg.reverse && cfg.reverse.pages) || [];
    const rOpts = (cfg.reverse && cfg.reverse.options) || rules.filter(r => r.group !== 'two').map(r => r.id);
    const keep = {}; // conjecture inputs survive language switches

    function render() {
      const one = rules.filter(r => r.group === 'one'), two = rules.filter(r => r.group === 'two');
      const card = r => `<label class="wi-rule"><input type="radio" name="${P}-rule" value="${r.id}" ${ruleId === r.id ? 'checked' : ''}><span><b>${L(r.title)}</b><span class="wi-d">${L(r.desc)}</span>${r.pic ? `<span class="wi-pic" aria-hidden="true">${L(r.pic)}</span>` : ''}</span></label>`;
      root.setAttribute('lang', lang);
      root.innerHTML = `
<div class="wi-head"><div class="wi-modes" role="group" aria-label="${esc(t('modes'))}">
  <button type="button" data-mode="f" aria-pressed="${mode === 'f'}">${t('modeF')}</button>
  <button type="button" data-mode="r" aria-pressed="${mode === 'r'}">${t('modeR')}</button></div>
  <div class="wi-lang" role="group" aria-label="${esc(t('lang'))}">
  <button type="button" data-lang="en" aria-pressed="${lang === 'en'}" lang="en">PT</button><button type="button" data-lang="es" aria-pressed="${lang === 'es'}" lang="es">ES</button></div></div>
${cfg.intro ? `<p class="wi-intro">${L(cfg.intro)}</p>` : ''}
<div class="box wi-base"><b>${t('original')}:</b> ${L(cfg.base)}</div>
<div class="wi-panel" ${mode === 'f' ? '' : 'hidden'}>
  <fieldset class="wi-step"><legend>${t('s1')}</legend><div class="wi-rules">${one.map(card).join('')}</div>
  ${two.length ? `<h4 class="wi-sub">${t('s1two')}</h4><div class="wi-rules">${two.map(card).join('')}</div>` : ''}</fieldset>
  <fieldset class="wi-step" id="${P}-s2" ${ruleId ? '' : 'disabled'}><legend>${t('s2')}</legend>
   <p class="small">${t('s2hint')}</p>
   <div class="wi-forms">
    ${['all', 'odd', 'even', 'none'].map(f => `<label><input type="radio" name="${P}-form" value="${f}"> ${t('f' + cap(f))}</label>`).join('')}
    <label class="wi-remrow"><input type="radio" name="${P}-form" value="rem"> ${t('fRem')}
      <input type="number" id="${P}-r" min="0" max="20" aria-label="${esc(t('fRem'))}"> ${t('fRemB')}
      <input type="number" id="${P}-d" min="2" max="20" aria-label="${esc(t('fRemB'))}"></label>
    <label><input type="radio" name="${P}-form" value="other"> ${t('fOther')}</label>
   </div>
   <div class="ctrl"><div><label for="${P}-min">${t('fMin')}</label><input type="number" id="${P}-min" min="-100" max="${max}"></div>
   <div class="wi-words"><label for="${P}-words">${t('words')}</label><textarea id="${P}-words" rows="2"></textarea></div></div>
   <div class="row" style="margin-top:10px"><button type="button" class="primary" id="${P}-open">${t('open')}</button></div>
   <p class="wi-msg" id="${P}-msg" role="status"></p>
  </fieldset>
  <section class="wi-step" id="${P}-s3" hidden aria-labelledby="${P}-h3"><h4 id="${P}-h3">${t('s3')}</h4>
   <div class="row wi-gridctrl"><label for="${P}-cols">${t('cols')}</label><select id="${P}-cols">${colChoices.map(c => `<option ${c === cols ? 'selected' : ''}>${c}</option>`).join('')}</select>
   <button type="button" id="${P}-skip">${t('skip')}</button></div>
   <div class="wi-ticker" aria-hidden="true"><span class="small">${t('made')}:</span> <span id="${P}-tick"></span></div>
   <p class="small" id="${P}-colnote"></p>
   <div class="wi-grid" id="${P}-grid" role="list"></div>
   <p class="wi-sum" id="${P}-sum" aria-live="polite"></p>
  </section>
  <section class="wi-step" id="${P}-s4" hidden aria-labelledby="${P}-h4"><h4 id="${P}-h4">${t('s4')}</h4>
   <div id="${P}-fb" aria-live="polite"></div>
   <div class="row"><button type="button" id="${P}-recheck">${t('recheck')}</button></div>
  </section>
  <section class="wi-step" id="${P}-s5" hidden aria-labelledby="${P}-h5"><h4 id="${P}-h5">${t('s5')}</h4>
   <ol class="wi-why" id="${P}-why"></ol>
   <div class="row"><button type="button" class="n" id="${P}-next">${t('next')}</button><button type="button" id="${P}-all">${t('all')}</button></div>
  </section>
</div>
<div class="wi-panel" ${mode === 'r' ? '' : 'hidden'}>
  <p>${t('rPage')}</p><div class="strip wi-page" id="${P}-page"></div>
  ${window.HANDS ? `<div class="wi-sort" id="${P}-sort"><p class="small">${t('sHead')}</p><div class="hands-tray" id="${P}-tray"></div>
   <div class="wi-bins"><div class="wi-bin" data-bin="in" tabindex="0" role="button"><b>${t('sIn')}</b><div></div></div><div class="wi-bin" data-bin="out" tabindex="0" role="button"><b>${t('sOut')}</b><div></div></div></div>
   <p class="wi-msg" id="${P}-sfb" aria-live="polite"></p></div>` : ''}
  <fieldset class="wi-step"><legend>${t('rPick')}</legend><div class="wi-rules">${rOpts.map(id => byId[id]).map(r => `<label class="wi-rule"><input type="radio" name="${P}-ropt" value="${r.id}"><span><b>${L(r.title)}</b><span class="wi-d">${L(r.desc)}</span>${r.pic ? `<span class="wi-pic" aria-hidden="true">${L(r.pic)}</span>` : ''}</span></label>`).join('')}</div></fieldset>
  <div class="row"><button type="button" class="primary" id="${P}-rcheck">${t('rCheck')}</button><button type="button" id="${P}-rnext">${t('rNext')}</button></div>
  <p class="wi-msg" id="${P}-rfb" aria-live="polite"></p>
</div>`;
      wire();
      restore();
    }

    const q = s => root.querySelector(s), id = s => root.querySelector('#' + P + '-' + s);
    function save() {
      if (!id('min')) return;
      keep.form = (root.querySelector(`input[name="${P}-form"]:checked`) || {}).value;
      keep.r = id('r').value; keep.d = id('d').value; keep.min = id('min').value; keep.words = id('words').value;
    }
    function restore() {
      if (keep.form) { const el = root.querySelector(`input[name="${P}-form"][value="${keep.form}"]`); if (el) el.checked = true; }
      if (keep.r != null) { id('r').value = keep.r; id('d').value = keep.d; id('min').value = keep.min; id('words').value = keep.words; }
      if (mode === 'r') showPage();
      if (ruleId && stage >= 3) { showGrid(true); if (stage >= 4) feedback(); if (stage >= 5) showWhy(stepShown); }
    }
    let stage = 0;

    function wire() {
      root.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { save(); lang = b.dataset.lang; setLangPref(lang); render(); }));
      root.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { save(); mode = b.dataset.mode; render(); }));
      root.querySelectorAll(`input[name="${P}-rule"]`).forEach(r => r.addEventListener('change', () => {
        save(); stop(); ruleId = r.value; stage = 0; lit = new Set(); stepShown = 0; render();
        const s2 = id('s2'); if (s2) s2.querySelector('input').focus();
      }));
      root.querySelectorAll(`input[name="${P}-form"]`).forEach(r => r.addEventListener('change', () => { id('msg').textContent = ''; }));
      ['r', 'd'].forEach(k => id(k).addEventListener('focus', () => { root.querySelector(`input[name="${P}-form"][value="rem"]`).checked = true; }));
      id('open').addEventListener('click', () => {
        if (!conj()) { id('msg').textContent = t('pick'); return; }
        id('msg').textContent = ''; save(); stage = 3; explode();
      });
      id('cols').addEventListener('change', e => { cols = +e.target.value; drawGrid(); });
      id('skip').addEventListener('click', finish);
      id('recheck').addEventListener('click', () => { if (!conj()) { id('fb').textContent = t('pick'); return; } save(); feedback(); });
      id('next').addEventListener('click', () => showWhy(stepShown + 1, true));
      id('all').addEventListener('click', () => showWhy(99, true));
      id('rcheck').addEventListener('click', checkPage);
      id('rnext').addEventListener('click', () => { rPage = (rPage + 1) % rPages.length; rFound = new Set(); showPage(); id('rfb').textContent = ''; root.querySelectorAll(`input[name="${P}-ropt"]`).forEach(x => x.checked = false); });
    }

    /* conjecture → predicate */
    function conj() {
      const f = (root.querySelector(`input[name="${P}-form"]:checked`) || {}).value;
      if (!f) return null;
      const mn = id('min').value === '' ? -Infinity : +id('min').value;
      const r = +id('r').value, d = +id('d').value;
      if (f === 'rem' && !(d >= 2 && Number.isInteger(r))) return null;
      const test = { all: n => true, odd: n => n % 2 !== 0, even: n => n % 2 === 0, rem: n => ((n % d) + d) % d === ((r % d) + d) % d, none: n => false, other: null }[f];
      let text = f === 'rem' ? `${t('fRem').toLowerCase()} ${r} ${t('fRemB')} ${d}` : t('f' + cap(f)).toLowerCase();
      if (f === 'other') text = id('words').value.trim() || t('fOther').toLowerCase();
      if (mn > -Infinity && f !== 'other' && f !== 'none') text += `, ${t('fMin').split('(')[0].trim().toLowerCase()} ${mn}`;
      return { f, text, pred: test && (n => n >= mn && test(n)) };
    }

    /* the explosion */
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function drawGrid() {
      const g = id('grid'); if (!g) return;
      g.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      const head = Array.from({ length: cols }, (_, j) => `<div class="wi-ch" aria-hidden="true">${t('rem')} ${(j + 1) % cols}</div>`).join('');
      let cells = '';
      for (let n = 1; n <= max; n++) cells += `<div role="listitem" class="wi-c${lit.has(n) ? ' on' : ''}" data-n="${n}">${n}${lit.has(n) ? `<span class="wi-star" aria-hidden="true">★</span><span class="sr">, ${esc(t('inBook'))}</span>` : ''}</div>`;
      g.innerHTML = head + cells;
      id('colnote').textContent = t('colsNote', { c: cols });
    }
    function light(n, pop) {
      if (lit.has(n)) return; lit.add(n);
      const c = id('grid').querySelector(`[data-n="${n}"]`);
      if (c) { c.classList.add('on'); if (pop && !reduce()) c.classList.add('pop'); c.innerHTML = `${n}<span class="wi-star" aria-hidden="true">★</span><span class="sr">, ${esc(t('inBook'))}</span>`; }
    }
    function showGrid(silent) {
      id('s3').hidden = false; drawGrid();
      if (silent) summary();
    }
    function explode() {
      stop(); lit = new Set(); stepShown = 0;
      ['s4', 's5'].forEach(k => id(k).hidden = true);
      showGrid(); id('tick').textContent = '';
      const r = byId[ruleId], all = r.make(max).filter(x => x.w >= 1 && x.w <= max);
      const seen = new Map(); for (const x of all) if (!seen.has(x.w)) seen.set(x.w, x);
      let queue = [...seen.values()], extra = all.filter(x => seen.get(x.w) !== x);
      extra.sort(() => Math.random() - .5); queue = queue.concat(extra.slice(0, Math.max(0, 60 - queue.length)));
      queue.sort(() => Math.random() - .5);
      if (reduce()) { finish(); return; }
      const shown = [];
      id('s3').scrollIntoView({ block: 'nearest' });
      timer = setInterval(() => {
        const x = queue.shift();
        if (!x) { finish(); return; }
        shown.unshift(`${x.show} = ${x.w}`); id('tick').textContent = shown.slice(0, 4).join('   ·   ');
        light(x.w, true);
      }, Math.max(45, Math.min(180, 3500 / queue.length)));
    }
    function finish() {
      stop();
      for (const n of sets[ruleId]) light(n, false);
      summary(); stage = Math.max(stage, 4); feedback();
    }
    function summary() { const s = sets[ruleId]; id('sum').textContent = t(s.length === 0 ? 'summary0' : s.length === 1 ? 'summary1' : 'summary', { max, n: s.length, list: listText(s, 10) }).replace('….', '…'); }

    /* compare + revise */
    function feedback() {
      id('s4').hidden = false; id('s5').hidden = false; if (!stepShown) showWhy(0);
      const c = conj(), A = sets[ruleId], fb = id('fb');
      if (!c) { fb.textContent = t('pick'); return; }
      let html = `<p>${esc(t('your', { c: c.text }))}</p>`;
      if (!c.pred) html += `<p class="wi-msg">${esc(t('other'))}</p>`;
      else {
        const P2 = []; for (let n = 1; n <= max; n++) if (c.pred(n)) P2.push(n);
        const As = new Set(A), Ps = new Set(P2);
        const ex = P2.filter(n => !As.has(n)), mi = A.filter(n => !Ps.has(n));
        if (!ex.length && !mi.length) html += `<p class="wi-msg ok"><span aria-hidden="true">✓ </span>${esc(t('fit', { max }))}</p>`;
        else {
          if (ex.length) html += `<p class="wi-msg">${esc(t('extra', { list: listText(ex, 6), they: ex.length === 1 ? t('is') : t('are') }))}</p>`;
          if (mi.length) html += `<p class="wi-msg">${esc(t('miss', { list: listText(mi, 6), lo: mi.length === 1 ? 'lo incluye' : 'los incluye' }))}</p>`;
        }
      }
      fb.innerHTML = html;
    }
    function showWhy(k, focus) {
      const steps = L(byId[ruleId].why) || [];
      stepShown = Math.min(Math.max(k, 0), steps.length); stage = 5;
      id('why').innerHTML = steps.slice(0, stepShown).map(s => `<li>${s}</li>`).join('');
      const done = stepShown >= steps.length; id('next').hidden = done; id('all').hidden = done;
      if (focus && stepShown) { const li = id('why').lastElementChild; li.tabIndex = -1; li.focus(); }
    }

    /* reverse mode */
    function showPage() {
      if (!rPages.length) return;
      const s = sets[rPages[rPage]];
      id('page').innerHTML = !s.length ? `<span class="wi-empty">${esc(t('none'))}</span>` : s.slice(0, 10).map(n => `<span>${n}</span>`).join('') + (s.length > 10 ? '<span aria-label="and so on">…</span>' : '');
      if (id('tray')) {
        /* sample numbers past the shown page: some in the set, some not (seeded by the page, so a language switch keeps them) */
        const inS = new Set(s), lo = s.length > 10 ? s[9] + 1 : 1, pool = [];
        for (let n = lo; n <= max; n++) pool.push(n);
        let seed = 7 + rPage * 31; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
        const ins = pool.filter(n => inS.has(n)), outs = pool.filter(n => !inS.has(n)), pick = (a, k) => { const c = a.slice(), o = []; while (c.length && o.length < k) o.push(c.splice(Math.floor(rnd() * c.length), 1)[0]); return o; };
        const sample = pick(ins, 4).concat(pick(outs, 8 - Math.min(4, ins.length))).sort((a, b) => a - b);
        id('tray').innerHTML = sample.map(n => `<button type="button" class="hands-card" data-n="${n}" aria-label="${esc(t('sNum', { n }))}">${n}</button>`).join('');
        root.querySelectorAll('.wi-bin > div').forEach(b => b.innerHTML = ''); id('sfb').textContent = '';
        if (!sortWired) { sortWired = true;
          root.addEventListener('keydown', e => { const b = e.target.closest('.wi-bin'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); b.click(); } });
          HANDS.dnd({ root, chip: '.wi-sort .hands-tray .hands-card', slot: '.wi-bin', slots: () => [...root.querySelectorAll('.wi-bin')], status: id('sfb'),
            drop(c, bin) {
              const n = +c.dataset.n, isIn = sets[rPages[rPage]].includes(n), want = bin.dataset.bin === 'in', fb = id('sfb');
              if (isIn === want) { bin.querySelector('div').appendChild(c); c.classList.add('placed'); c.setAttribute('aria-label', t('sNum', { n }) + ' ✓'); fb.textContent = t(isIn ? 'sYesIn' : 'sYesOut', { n }); fb.className = 'wi-msg ok'; }
              else { fb.textContent = t(isIn ? 'sNoIn' : 'sNoOut', { n }); fb.className = 'wi-msg'; }
              if (!id('tray').children.length) fb.textContent += ' ' + t('sDone');
            } });
        }
      }
    }
    function checkPage() {
      const pick = (root.querySelector(`input[name="${P}-ropt"]:checked`) || {}).value, fb = id('rfb');
      if (!pick) { fb.textContent = t('rChoose'); return; }
      const target = sets[rPages[rPage]].join(), ok = rOpts.filter(o => sets[o].join() === target);
      const name = o => String(L(byId[o].title)).replace(/<[^>]+>/g, '');
      if (ok.includes(pick)) {
        rFound.add(pick);
        let s = t('rYes', { r: name(pick) });
        if (ok.length > 1) s += ' ' + (rFound.size < ok.length ? t('rMore') : t('rSame', { list: joinAnd(ok.map(name)) }));
        fb.innerHTML = `<span aria-hidden="true">✓ </span>${esc(s)}`; fb.className = 'wi-msg ok';
      } else {
        fb.textContent = t('rNo', { r: name(pick), list: sets[pick].length ? listText(sets[pick], 6) : t('none') }); fb.className = 'wi-msg';
      }
    }

    render();
  }
  window.MW = Object.assign(window.MW || {}, { whatIf });
})();
