/* The Spinner Calculator: walk the pin by hand (EN/ES, reads the page language).
   A dial with the same n spots. Turn it: each spot you pass is one step (clockwise +, counterclockwise −).
   Each step is kept on a strip, and the walk is checked against the calculation set above. */
(function () {
  if (!window.HANDS) return;
  const $ = s => document.querySelector(s);
  const host = $('#hand-dial'); if (!host) return;
  const lang = () => (document.body.dataset.lang || document.documentElement.lang || 'en').slice(0, 2) === 'es' ? 'es' : 'en';
  const T = (en, es) => (lang() === 'es' ? es : en);
  const mod = (x, m) => ((x % m) + m) % m;
  const minus = s => String(s).replace(/-/g, '−');
  const H = { n: 6, steps: 0, trail: [] };
  const val = (id, d) => { const v = parseInt($(id).value, 10); return Number.isFinite(v) ? v : d; };
  const op = () => { const b = document.querySelector('#seg-op button[aria-pressed="true"]'); return b ? b.dataset.v : 'add'; };
  /* the walk the calculation asks for: legs of signed steps */
  function legs() {
    const a = val('#in-a', 8), b = val('#in-b', 9), o = op();
    if (o === 'add') return { legs: [a, b], total: a + b, text: `${minus(a)} + ${minus(b)}` };
    if (o === 'sub') return { legs: [a, -b], total: a - b, text: `${minus(a)} − ${b < 0 ? '(' + minus(b) + ')' : b}` };
    if (o === 'mul') return { legs: Array(Math.min(Math.abs(b), 40)).fill(b < 0 ? -a : a), total: a * b, text: `${minus(a)} × ${minus(b)}` };
    return { legs: [a], total: a, text: minus(a) };
  }
  const d = HANDS.dial(host, {
    n: H.n, size: 260, title: 'Ponteiro', labels: k => k,
    mark: k => (H.trail.includes(k) ? 'seen' : ''),
    turn(one) { H.steps += one; H.trail.push(mod(H.steps, H.n)); },
    text: v => T(`casa ${v}, ${H.steps} passos andados`, `casilla ${v}, ${H.steps} pasos caminados`)
  });
  d.el.addEventListener('keydown', () => setTimeout(report, 0));
  ['pointermove', 'pointerup'].forEach(ev => d.el.addEventListener(ev, () => report()));
  function report() {
    const L = legs(), n = H.n, s = H.steps, at = mod(s, n);
    /* how far along the legs the walk is */
    let acc = 0, done = 0;
    for (const x of L.legs) { if ((x >= 0 && s >= acc + x) || (x < 0 && s <= acc + x)) { acc += x; done++; } else break; }
    const strip = H.trail.slice(-60).map((k, i, a) => `<span class="hs-step${i === a.length - 1 ? ' now' : ''}">${k}</span>`).join('');
    $('#hand-strip').innerHTML = (H.trail.length > 60 ? '<span class="hs-more">…</span>' : '') + strip;
    $('#hand-strip').setAttribute('aria-label', T(`Casas que o ponteiro visitou, em ordem: ${H.trail.slice(-60).join(', ') || 'nenhuma ainda'}`, `Casillas que visitó la aguja, en orden: ${H.trail.slice(-60).join(', ') || 'ninguna todavía'}`));
    const laps = Math.floor(s / n), r = at;
    let t = T(`Você andou ${minus(s)}${Math.abs(s) === 1 ? ' passo ao todo: ' : ' passos ao todo: '}${minus(s)} = ${minus(laps)} · ${n} + ${r}, então o ponteiro está na ${r}.`,
      `Caminaste ${minus(s)}${Math.abs(s) === 1 ? ' paso en total: ' : ' pasos en total: '}${minus(s)} = ${minus(laps)} · ${n} + ${r}, así que la aguja está en ${r}.`);
    if (s === L.total && done === L.legs.length) t += '\n' + T(`Essa é a caminhada inteira de ${L.text}. A roleta também cai ali: ${mod(L.total, n)}.`, `Esa es la caminata completa de ${L.text}. La ruleta también cae ahí: ${mod(L.total, n)}.`);
    else if (mod(s, n) === mod(L.total, n)) t += '\n' + T(`Mesma casa que ${L.text} = ${minus(L.total)}: a diferença são voltas completas.`, `Misma casilla que ${L.text} = ${minus(L.total)}: la diferencia son vueltas completas.`);
    else {
      const next = L.legs[done], goal = L.legs.slice(0, done + 1).reduce((x, y) => x + y, 0);
      if (next !== undefined) t += '\n' + T(`Próximo passo para ${L.text}: ande até o passo ${minus(goal)} (${next >= 0 ? 'no sentido horário' : 'no sentido anti-horário'}).`, `Lo siguiente para ${L.text}: camina hasta el paso ${minus(goal)} (${next >= 0 ? 'en el sentido del reloj' : 'contra el reloj'}).`);
    }
    HANDS.say($('#hand-say'), t);
    d.el.setAttribute('aria-label', T('Ponteiro: gire-o com a mão, ou use as setas, uma casa por passo', 'Aguja: gírala con la mano, o usa las flechas, una casilla por paso'));
  }
  function reset() { H.n = Math.max(2, Math.min(36, val('#in-n', 6))); H.steps = 0; H.trail = []; d.setN(H.n); d.set(0); report(); }
  $('#hand-reset').addEventListener('click', reset);
  ['#in-n'].forEach(id => $(id).addEventListener('input', reset));
  ['#n-down', '#n-up'].forEach(id => $(id) && $(id).addEventListener('click', () => setTimeout(reset, 0)));
  ['#in-a', '#in-b'].forEach(id => $(id).addEventListener('input', report));
  $('#seg-op') && $('#seg-op').addEventListener('click', () => setTimeout(report, 0));
  document.querySelectorAll('.sp-lang .lg').forEach(b => b.addEventListener('click', () => setTimeout(report, 0)));
  reset();
})();
