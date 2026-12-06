/* Game Room · The Creature Court (games.html#court), EN/ES.
   Two creatures disagree; the student bets a few play gotas on a hunch, tests both claims on
   the bench, rules (A right, B right, both right, both wrong), and picks the peace treaty:
   the repaired statement both creatures can sign. Cases live in court-cases.js.
   Progress and gotas are kept in this browser (localStorage 'mw-court'); a signed treaty
   earns a stamp in the travel journal. No timers, no scores against anyone. */
(function () {
  const root = document.getElementById('tab-court');
  if (!root || !window.MW || !MW.court) return;
  const { CASES } = MW.court;
  const $ = s => root.querySelector(s);
  const KEY = 'mw-court';
  let lang = (() => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } })();
  const T = (en, es) => (lang === 'es' ? es : en);
  const L = p => (Array.isArray(p) ? T(p[0], p[1]) : p && typeof p === 'object' ? T(p.en, p.es) : p);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const st = Object.assign({ g: 10, s: {} }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const rec = id => (st.s[id] = st.s[id] || {});

  let cur = null;          // current case
  let view = {};           // per-visit state: { bet, stake, ruled, wrong: [], treaty, stones: {A, B} }

  const VERD = c => [
    ['A', T(`${c.A.who.en.split(' ')[0]} ha ragione`, `${c.A.who.es.split(',')[0]} tiene razón`)],
    ['B', T(`${c.B.who.en.split(' ')[0]} ha ragione`, `${c.B.who.es.split(',')[0]} tiene razón`)],
    ['both', T('Hanno ragione entrambi', 'Ambos tienen razón')],
    ['neither', T('Hanno torto entrambi', 'Ambos se equivocan')]
  ];
  const ICON = { A: '◀', B: '▶', both: '⇄', neither: '✕' };
  const STAT = { ok: ['✓', 'qui vale', 'se cumple aquí'], no: ['✗', 'pietra controesempio', 'piedra contraejemplo'], na: ['–', 'qui non dice niente', 'no dice nada aquí'] };

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l; root.dataset.lang = l;
    try { localStorage.setItem('mw-lang', l); } catch (e) {}
    root.querySelectorAll('.pz-lang .lg').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    renderList(); if (cur) renderCase(false);
  }
  root.querySelectorAll('.pz-lang .lg').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  root.dataset.lang = lang;
  root.querySelectorAll('.pz-lang .lg').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

  /* ---------- the docket ---------- */
  const chName = n => T(`Capitolo ${n}`, `Capítulo ${n}`);
  function renderList() {
    const box = $('#ct-docket'); const chs = [...new Set(CASES.map(c => c.ch))];
    box.innerHTML = chs.map(ch => `<div class="ct-ch"><h4>${chName(ch)}</h4><div class="ct-cases">` +
      CASES.filter(c => c.ch === ch).map(c => {
        const done = st.s[c.id] && st.s[c.id].treaty;
        return `<a class="ct-case${cur === c ? ' cur' : ''}" id="court-${c.id}" href="#court-${c.id}" data-id="${c.id}"${cur === c ? ' aria-current="true"' : ''}>` +
          `<img src="${c.A.who.img}" alt="" width="40" height="40"><img src="${c.B.who.img}" alt="" width="40" height="40">` +
          `<span>${esc(L(c.topic))}${done ? ` <b class="ct-done">✓ ${T('risolto', 'resuelto')}</b>` : ''}</span></a>`;
      }).join('') + '</div></div>').join('');
    const n = CASES.filter(c => st.s[c.id] && st.s[c.id].treaty).length;
    $('#ct-purse').innerHTML = T(`Il tuo borsellino: <b>${st.g}</b> gotas · Trattati firmati: <b>${n}</b> su ${CASES.length}`, `Tu bolsa: <b>${st.g}</b> gotas · Tratados firmados: <b>${n}</b> de ${CASES.length}`);
  }
  $('#ct-docket').addEventListener('click', e => {
    const a = e.target.closest('.ct-case'); if (!a) return;
    e.preventDefault(); open(a.dataset.id, true);
    history.replaceState(null, '', '#court-' + a.dataset.id);
  });

  function open(id, scroll) {
    const c = CASES.find(x => x.id === id); if (!c) return;
    cur = c; view = { stones: { A: [], B: [] }, wrong: [] };
    const r = st.s[id];
    if (r && r.treaty) Object.assign(view, { bet: r.bet, stake: r.stake ?? 0, ruled: c.verdict, treaty: true, replay: true });
    renderList(); renderCase(true);
    if (scroll) setTimeout(() => $('#ct-case').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 30);
  }

  /* ---------- one case ---------- */
  const bubble = (k, c) => `<figure class="ct-bub ct-${k}"><img src="${c[k].who.img}" alt="" width="96" height="96">` +
    `<figcaption><span class="ct-who">${k === 'A' ? '◀' : '▶'} ${esc(L(c[k].who))}</span><q>${L(c[k].say)}</q><span class="ct-bc">${T('Perché', 'Porque')}: ${L(c[k].because)}</span></figcaption></figure>`;
  const verdButtons = (name, sel, dis) => `<div class="ct-verds" role="group" aria-label="${T('Sentenza', 'Veredicto')}">` +
    VERD(cur).map(([v, t]) => `<button type="button" data-${name}="${v}" aria-pressed="${sel === v}"${dis ? ' disabled' : ''}><span aria-hidden="true">${ICON[v]}</span> ${esc(t)}</button>`).join('') + '</div>';

  function renderCase(fresh) {
    const c = cur, box = $('#ct-case');
    const solid = !!view.ruled;
    const prev = fresh ? null : collectVals();
    box.hidden = false;
    box.innerHTML =
      `<h3 id="ct-title">${esc(L(c.topic))} <span class="pz-tag">${chName(c.ch)}${c.also ? ` · ${c.also}` : ''}</span></h3>` +
      `<p class="ct-step"><b>1 · ${T('Sentito sull\'isola', 'Se oyó en la isla')}</b></p>` +
      `<div class="ct-debate">${bubble('A', c)}<div class="ct-bridge${solid ? ' solid' : ''}" role="img" aria-label="${solid ? T('Ponte solido: il caso è chiuso.', 'Puente sólido: el caso está resuelto.') : T('Ponte nella nebbia: non è ancora deciso niente.', 'Puente con niebla: nada está resuelto aún.')}"><span>${solid ? T('solido', 'sólido') : T('nebbia', 'niebla')}</span></div>${bubble('B', c)}</div>` +
      // 2. bet
      `<div class="ct-panel"><p class="ct-step"><b>2 · ${T('La tua intuizione', 'Tu corazonada')}</b> ${T('Prima di provare qualsiasi cosa: chi pensi che abbia ragione? Punta qualche gota per gioco.', 'Antes de probar nada: ¿quién crees que tiene razón? Apuesta unas gotas de juego.')}</p>` +
      verdButtons('bet', view.bet, view.bet !== undefined) +
      (view.bet === undefined
        ? `<div class="row pz-ctl"><label for="ct-stake">${T('Puntata', 'Apuesta')}</label><select id="ct-stake">${[0, 1, 2, 3].map(k => `<option value="${k}"${k === 1 ? ' selected' : ''}>${k} ${T(k === 1 ? 'gota' : 'gotas', k === 1 ? 'gota' : 'gotas')}</option>`).join('')}</select><button type="button" class="primary" id="ct-place" disabled>${T('Punta', 'Apostar')}</button></div>`
        : `<p class="note">${T(`Intuizione bloccata: ${esc(VERD(c).find(v => v[0] === view.bet)[1])}, ${view.stake} gota${view.stake === 1 ? '' : 's'}.`, `Corazonada fijada: ${esc(VERD(c).find(v => v[0] === view.bet)[1])}, ${view.stake} gota${view.stake === 1 ? '' : 's'}.`)}</p>`) +
      `</div>` +
      // 3. bench
      (view.bet === undefined ? '' :
      `<div class="ct-panel"><p class="ct-step"><b>3 · ${T('Il banco di prova', 'El banco de pruebas')}</b> ${T('Prova dei numeri. Un\'affermazione che si rompe anche una sola volta lascia una pietra controesempio; gli esempi che reggono diradano soltanto la nebbia.', 'Prueba números. Una afirmación que falla aunque sea una vez deja una piedra contraejemplo; los ejemplos que se cumplen solo aclaran la niebla.')}</p>` +
      `<div class="row pz-ctl ct-vars">${c.vars.map(([k, v]) => `<label class="ct-var"><i class="v">${k}</i> <input type="number" step="1" data-k="${k}" value="${prev && prev[k] !== undefined ? prev[k] : v}"></label>`).join('')}<button type="button" id="ct-rand">${T('Esempio a caso', 'Ejemplo al azar')}</button></div>` +
      `<div id="ct-res" aria-live="polite"></div><div id="ct-stones"></div></div>`) +
      // 4. verdict
      (view.bet === undefined ? '' :
      `<div class="ct-panel"><p class="ct-step"><b>4 · ${T('La tua sentenza', 'Tu fallo')}</b> ${T('Puoi cambiare idea: il banco serve a questo.', 'Puedes cambiar de opinión: para eso está el banco.')}</p>` +
      verdButtons('rule', view.ruled, !!view.ruled) + `<div id="ct-rmsg" aria-live="polite">${ruleMsg()}</div></div>`) +
      // 5. treaty
      (!view.ruled ? '' :
      `<div class="ct-panel"><p class="ct-step"><b>5 · ${T('Il trattato di pace', 'El tratado de paz')}</b> ${T('Quale enunciato riparato possono firmare entrambe le creature?', '¿Qué enunciado reparado pueden firmar ambas criaturas?')}</p>` +
      `<div class="ct-treaty" role="group" aria-label="${T('Trattato', 'Tratado')}">${c.treaty.map((t, i) => `<button type="button" data-tr="${i}" aria-pressed="${view.treaty && t.ok ? 'true' : 'false'}"${view.treaty ? ' disabled' : ''}>${L(t.t)}</button>`).join('')}</div>` +
      `<div id="ct-tmsg" aria-live="polite">${treatyMsg()}</div>` +
      `<label class="ct-own" for="ct-mine">${T('Con parole tue (resta salvato in questo browser):', 'En tus propias palabras (se guarda en este navegador):')}</label><textarea id="ct-mine" rows="2">${esc((st.s[c.id] && st.s[c.id].mine) || '')}</textarea></div>`) +
      `<div class="row pz-ctl"><button type="button" id="ct-next">${T('Causa successiva', 'Siguiente caso')} →</button>${view.replay ? `<button type="button" id="ct-again">${T('Discutila di nuovo', 'Volver a debatirlo')}</button>` : ''}</div>`;
    wire();
    if (view.bet !== undefined) bench();
  }

  function ruleMsg() {
    const c = cur;
    let h = view.wrong.map(w => `<p class="ct-fb no">✗ ${esc(VERD(c).find(v => v[0] === w)[1])}: ${T('non proprio. Per ogni creatura chiediti: una pietra rompe mai la sua affermazione, o regge ogni volta che parla? Il pulsante a caso aiuta.', 'todavía no. Para cada criatura pregúntate: ¿alguna piedra rompe su afirmación, o se cumple cada vez que habla? El botón al azar ayuda.')}</p>`).join('');
    if (view.ruled) {
      h += `<p class="ct-fb ok">✓ ${T('Sentenza emessa', 'Fallo')}: <b>${esc(VERD(c).find(v => v[0] === c.verdict)[1])}</b>.</p><p>${L(c.why)}</p>` +
        `<p class="small">${T('Asse della dimostrazione', 'Tablón de prueba')}: <a href="${c.proof.href}">${esc(L(c.proof))}</a></p>`;
      if (view.paid) h += `<p class="note">${view.paid}</p>`;
    }
    return h;
  }
  function treatyMsg() {
    if (view.treaty) return `<p class="ct-fb ok">✓ ${T('Entrambe le creature firmano. Il ponte è solido, e il trattato è timbrato nel tuo diario di viaggio.', 'Ambas criaturas firman. El puente es sólido, y el tratado queda sellado en tu diario de viaje.')}</p>`;
    return view.tfb ? `<p class="ct-fb no">✗ ${L(view.tfb)}</p>` : '';
  }

  function collectVals() {
    const v = {}; root.querySelectorAll('.ct-vars input').forEach(i => { v[i.dataset.k] = Math.round(+i.value || 0); }); return v;
  }
  function bench() {
    const c = cur, v = collectVals(), res = $('#ct-res'); if (!res) return;
    let r; try { r = c.test(v, T); } catch (e) { res.innerHTML = `<p class="ct-fb no">${T('Questi numeri sono troppo grandi per il banco.', 'Estos números son demasiado grandes para el banco.')}</p>`; return; }
    const line = k => { const [s, txt] = r[k]; const [ic, en, es] = STAT[s];
      if (s === 'no') { const tag = c.vars.map(([x]) => `${x} = ${v[x]}`).join(', '); if (!view.stones[k].includes(tag)) view.stones[k].push(tag); }
      return `<li class="ct-r ${s}"><span class="ct-ic" aria-hidden="true">${ic}</span> <b>${esc(L(c[k].who).split(/[ ,]/)[0])}</b> <span class="ct-st">(${T(en, es)})</span>: ${L(txt)}</li>`; };
    res.innerHTML = `<ul class="ct-rl">${line('A')}${line('B')}</ul>` + (r.more ? `<p class="small">${L(r.more)}</p>` : '');
    const st2 = $('#ct-stones');
    st2.innerHTML = ['A', 'B'].filter(k => view.stones[k].length).map(k => `<p class="small ct-stone">✗ ${T('Pietre contro', 'Piedras contra')} ${esc(L(c[k].who).split(/[ ,]/)[0])}: ${view.stones[k].slice(-4).map(esc).join(' · ')}</p>`).join('');
  }

  function wire() {
    const c = cur;
    root.querySelectorAll('[data-bet]').forEach(b => b.addEventListener('click', () => {
      root.querySelectorAll('[data-bet]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      view.pick = b.dataset.bet; const p = $('#ct-place'); if (p) p.disabled = false;
    }));
    const place = $('#ct-place');
    if (place) place.addEventListener('click', () => {
      if (!view.pick) return;
      view.bet = view.pick; view.stake = Math.min(+$('#ct-stake').value, st.g);
      renderCase(true); const f = root.querySelector('.ct-vars input'); if (f) f.focus();
    });
    root.querySelectorAll('.ct-vars input').forEach(i => i.addEventListener('input', bench));
    const rb = $('#ct-rand');
    if (rb) rb.addEventListener('click', () => { const g = c.gen(); root.querySelectorAll('.ct-vars input').forEach(i => { i.value = g[i.dataset.k]; }); bench(); });
    root.querySelectorAll('[data-rule]').forEach(b => b.addEventListener('click', () => {
      const v = b.dataset.rule;
      if (v !== c.verdict) { if (!view.wrong.includes(v)) view.wrong.push(v); b.setAttribute('aria-pressed', 'false'); $('#ct-rmsg').innerHTML = ruleMsg(); return; }
      view.ruled = v;
      const won = view.bet === c.verdict, s = view.stake || 0;
      if (!(st.s[c.id] && st.s[c.id].ruled)) {
        st.g += won ? s : -s;
        if (st.g <= 0) { st.g = 3; view.loan = true; }
        view.paid = s ? (won ? T(`La tua intuizione era giusta: +${s} gota${s === 1 ? '' : 's'}.`, `Tu corazonada acertó: +${s} gota${s === 1 ? '' : 's'}.`) : T(`La tua intuizione era sbagliata: −${s} gota${s === 1 ? '' : 's'}. Cambiare idea dopo aver fatto le prove è proprio quello che deve fare un giudice.`, `Tu corazonada falló: −${s} gota${s === 1 ? '' : 's'}. Cambiar de opinión tras probar es justo lo que debe hacer un juez.`)) : '';
        if (view.loan) view.paid += ' ' + T('Il tuo borsellino era vuoto, quindi i Gotitas te ne hanno prestate 3.', 'Tu bolsa quedó vacía, así que las Gotitas te prestaron 3.');
        Object.assign(rec(c.id), { bet: view.bet, stake: s, ruled: true, hunch: won });
        save();
      }
      renderCase(false); renderList();
      const t = $('.ct-treaty button'); if (t) t.focus();
    }));
    root.querySelectorAll('[data-tr]').forEach(b => b.addEventListener('click', () => {
      const t = c.treaty[+b.dataset.tr];
      if (!t.ok) { view.tfb = t.fb; b.setAttribute('aria-pressed', 'false'); $('#ct-tmsg').innerHTML = treatyMsg(); return; }
      view.treaty = true; rec(c.id).treaty = true; save();
      try { if (MW.stamp) MW.stamp('solved', 'court-' + c.id, { en: 'Tribunale delle Creature: ' + c.topic[0], es: 'Tribunal: ' + c.topic[1], href: 'games.html#court-' + c.id }); } catch (e) {}
      renderCase(false); renderList();
    }));
    const mine = $('#ct-mine');
    if (mine) mine.addEventListener('input', () => { rec(c.id).mine = mine.value.slice(0, 600); save(); });
    $('#ct-next').addEventListener('click', () => {
      const i = CASES.indexOf(c), nx = CASES.slice(i + 1).concat(CASES.slice(0, i + 1)).find(x => !(st.s[x.id] && st.s[x.id].treaty)) || CASES[(i + 1) % CASES.length];
      open(nx.id, true); history.replaceState(null, '', '#court-' + nx.id);
    });
    const ag = $('#ct-again');
    if (ag) ag.addEventListener('click', () => { view = { stones: { A: [], B: [] }, wrong: [] }; renderCase(true); });
  }

  /* ---------- routing: games.html#court-<id> opens that case ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('court-')) { const id = h.slice(6); if (CASES.some(c => c.id === id) && (!cur || cur.id !== id)) open(id, true); }
  }
  renderList();
  window.addEventListener('hashchange', route);
  route();
  if (!cur) open(CASES[0].id, false);
})();
