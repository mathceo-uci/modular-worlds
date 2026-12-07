/* Modular Worlds, Chapter 8: hands-on layer. Load after the chapter's own script and hands.js.
   Turn the lamp's multiplier by hand, flip the bits of the exponent, spin a necklace, throw bases at liar ships. */
(() => {
  if (!window.HANDS) return;
  const q = s => document.querySelector(s);
  const { LH, lhReset, lhFlash, lhReport, powm, chain, gcd, mod } = window.CH8 || {};

  /* ---------- the lighthouse lamp: drag around the ring to choose the multiplier ---------- */
  const ring = q('#ring');
  if (ring && LH) {
    const L = { slider: 'Anillo de lámparas. Arrastra alrededor de él, o usa las flechas, para elegir el multiplicador a.', now: 'multiplicador ' };
    ring.setAttribute('tabindex', '0'); ring.setAttribute('role', 'slider'); ring.setAttribute('aria-label', L.slider);
    ring.style.touchAction = 'none'; ring.classList.add('hands-ring');
    const tip = document.createElement('p'); tip.className = 'small'; tip.style.margin = '6px 0 0';
    tip.textContent = 'O gira la lámpara a mano: arrastra alrededor del anillo hasta una lámpara para hacerla el multiplicador. El haz destella hasta repetirse, así que todo el camino se redibuja mientras avanzas.';
    ring.parentNode.insertBefore(tip, ring);
    const pick = a => {
      const m = LH.m; a = ((a % m) + m) % m;
      q('#la').value = a; lhReset();
      let rep = false, g = 0; while (!rep && g++ < 60) rep = lhFlash(); lhReport(rep);
      ring.setAttribute('aria-valuemin', '0'); ring.setAttribute('aria-valuemax', String(m - 1));
      ring.setAttribute('aria-valuenow', String(a)); ring.setAttribute('aria-valuetext', L.now + a);
    };
    const at = e => { const p = HANDS.pt(ring, e), m = LH.m; let k = Math.round((Math.atan2(p.y - 200, p.x - 200) + Math.PI / 2) / (2 * Math.PI) * m); return ((k % m) + m) % m; };
    let last = null;
    HANDS.drag(ring, {
      down(e) { const p = HANDS.pt(ring, e); if (Math.hypot(p.x - 200, p.y - 200) < 60) return false; last = at(e); pick(last); ring.classList.add('turning'); },
      move(e) { const k = at(e); if (k !== last) { last = k; pick(k); } },
      up() { ring.classList.remove('turning'); }
    });
    ring.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return;
      e.preventDefault(); pick(mod(+q('#la').value || 0, LH.m) + d);
    });
  }

  /* ---------- the squaring ladder: flip the binary digits of k ---------- */
  const fk = q('#fk'), frun = q('#frun');
  if (fk && frun) {
    const box = document.createElement('div'); box.className = 'hands-bits'; box.id = 'fbits';
    const tip = document.createElement('p'); tip.className = 'small'; tip.style.margin = '6px 0 2px';
    tip.textContent = 'Cambia los dígitos binarios de k: cada interruptor es una fila de la escalera. Enciende uno y su fila entra en el producto.';
    const lad = q('#flad').closest('.scroll'); lad.parentNode.insertBefore(tip, lad); lad.parentNode.insertBefore(box, lad);
    const L = { bit: 'Dígito binario de 2 elevado a ', on: ', encendido', off: ', apagado' };
    function draw() {
      const s = fk.value.replace(/[\s,]/g, '');
      if (!/^\d{1,12}$/.test(s) || +s < 1 || +s >= 2 ** 30) { box.innerHTML = ''; tip.hidden = true; return; }
      tip.hidden = false;
      const b = (+s).toString(2), n = b.length;
      box.innerHTML = [...b].map((d, j) => { const i = n - 1 - j; return `<button type="button" class="hands-bit${d === '1' ? ' on' : ''}" data-i="${i}" aria-pressed="${d === '1'}" aria-label="${L.bit}${i}${d === '1' ? L.on : L.off}"><b>${d}</b><small>2<sup>${i}</sup></small></button>`; }).join('')
        + `<button type="button" class="hands-bit add" data-i="${n}" aria-pressed="false" aria-label="${L.bit}${n}${L.off}"><b>+</b><small>2<sup>${n}</sup></small></button>`;
    }
    box.addEventListener('click', e => {
      const t = e.target.closest('.hands-bit'); if (!t) return; const i = +t.dataset.i;
      let k = (+fk.value.replace(/[\s,]/g, '')) ^ (2 ** i); if (i >= 30) return; if (k < 1) k = 1;
      fk.value = k; frun.click(); const nb = box.querySelector(`[data-i="${i}"]`); if (nb) nb.focus();
    });
    frun.addEventListener('click', draw); fk.addEventListener('change', () => frun.click()); draw();
  }

  /* ---------- proof by necklaces: colour the beads, spin the necklace ---------- */
  const nh = q('#hands-neck');
  if (nh) {
    const COL = 'R A D'.split(' '), NAME = 'rojo azul dorado'.split(' ');
    const N = { n: 5, c: 2, beads: [0, 1, 0, 0, 1], rot: 0 };
    const svg = q('#nk-svg'), list = q('#nk-rows'), say = q('#nk-say');
    const word = arr => arr.map(x => COL[x]).join('');
    const turn = (arr, r) => arr.map((_, i) => arr[(i + r) % arr.length]);
    function orbit(arr) { const seen = []; for (let r = 0; r < arr.length; r++) { const w = word(turn(arr, r)); if (!seen.includes(w)) seen.push(w); } return seen; }
    function sizes() {
      const n = N.n, c = N.c, tot = c ** n, done = new Set(), cnt = {};
      for (let x = 0; x < tot; x++) {
        const a = []; let y = x; for (let i = 0; i < n; i++) { a.push(y % c); y = Math.floor(y / c); }
        const w = word(a); if (done.has(w)) continue; const o = orbit(a); o.forEach(z => done.add(z)); cnt[o.length] = (cnt[o.length] || 0) + 1;
      }
      return cnt;
    }
    function draw() {
      const n = N.n, c = 110, R = 72, cur = turn(N.beads, N.rot);
      let s = `<circle class="nk-string" cx="${c}" cy="${c}" r="${R}"/>`;
      cur.forEach((x, i) => {
        const a = -Math.PI / 2 + 2 * Math.PI * i / n, bx = c + R * Math.cos(a), by = c + R * Math.sin(a);
        s += `<g class="nk-bead" data-i="${i}"><circle class="nk-c${x}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="19"/><text x="${bx.toFixed(1)}" y="${(by + 5).toFixed(1)}" text-anchor="middle">${COL[x]}</text></g>`;
      });
      s += `<text class="nk-mid" x="${c}" y="${c + 5}" text-anchor="middle">${N.rot ? '↻ ' + N.rot : ''}</text>`;
      svg.innerHTML = s;
      svg.setAttribute('aria-label', `Collar de ${n} cuentas, leído desde arriba: ${cur.map(x => NAME[x]).join(', ')}. Girado ${N.rot} pasos.`);
      const o = orbit(N.beads), w = word(cur);
      list.innerHTML = o.map(z => `<li class="${z === w ? 'now' : ''}">${z}${z === w ? ' ◀' : ''}</li>`).join('');
      const one = o.length === 1, pr = MW.isPrime ? MW.isPrime(n) : [2, 3, 5, 7].includes(n);
      let t = one ? `Un solo color: cada giro da la misma fila, así que este collar es un grupo de 1.`
        : o.length === n ? `Sus ${n} giros dan ${n} filas distintas: un grupo de ${n}.`
        : `Sus ${n} giros dan solo ${o.length} filas distintas: el patrón se repite cada ${o.length} cuentas, y ${o.length} divide a ${n}.`;
      const cnt = sizes(), parts = Object.keys(cnt).sort((a, b) => a - b).map(k => `${cnt[k]} de tamaño ${k}`);
      t += `\nLas ${N.c}^${n} = ${N.c ** n} filas se reparten en grupos: ${parts.join(', ')}.`;
      t += pr ? `\n${n} es primo, así que aparte de las ${N.c} filas de un solo color, cada grupo tiene exactamente ${n} rows: ${n} divide a ${N.c}^${n} − ${N.c} = ${N.c ** n - N.c}.`
        : `\n${n} no es primo, así que aparecen grupos más pequeños, y ${N.c}^${n} − ${N.c} = ${N.c ** n - N.c} ${(N.c ** n - N.c) % n ? 'no es' : 'resulta ser'} múltiplo de ${n}.`;
      HANDS.say(say, t);
    }
    function setN() { N.n = +q('#nk-n').value; N.c = +q('#nk-c').value; N.rot = 0; N.beads = Array.from({ length: N.n }, (_, i) => (i === 0 || i === 2 ? 1 : 0) % N.c); draw(); }
    let acc = 0, last = null, moved = 0, start = null;
    HANDS.drag(svg, {
      down(e) { const p = HANDS.pt(svg, e); last = Math.atan2(p.y - 110, p.x - 110); acc = 0; moved = 0; start = e.target.closest('.nk-bead'); svg.classList.add('turning'); },
      move(e) {
        const p = HANDS.pt(svg, e), a = Math.atan2(p.y - 110, p.x - 110); let d = a - last; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
        last = a; acc += d * N.n / (2 * Math.PI); moved += Math.abs(d);
        const k = acc > 0 ? Math.floor(acc + 0.5) : Math.ceil(acc - 0.5);
        if (k) { acc -= k; N.rot = ((N.rot - k) % N.n + N.n) % N.n; draw(); }
      },
      up() {
        svg.classList.remove('turning');
        if (moved < 0.15 && start) { const i = (+start.dataset.i + N.rot) % N.n; N.beads[i] = (N.beads[i] + 1) % N.c; draw(); }
      }
    });
    svg.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); N.rot = ((N.rot + (e.key === 'ArrowRight' ? -1 : 1)) % N.n + N.n) % N.n; draw(); }
      else if (/^[1-8]$/.test(e.key) && +e.key <= N.n) { e.preventDefault(); const i = (+e.key - 1 + N.rot) % N.n; N.beads[i] = (N.beads[i] + 1) % N.c; draw(); }
    });
    q('#nk-n').addEventListener('change', setN); q('#nk-c').addEventListener('change', setN);
    setN();
  }

  /* ---------- catching liars: throw a base at a ship ---------- */
  const lh = q('#hands-liars');
  if (lh && typeof powm === 'function') {
    const BASES = [2, 3, 5, 7, 11, 17, 50, 101], SH = [341, 561, 1105];
    const tray = q('#lr-tray'), ships = q('#lr-ships'), say = q('#lr-say');
    const L = { base: 'Base ', ship: 'Barco ' };
    tray.innerHTML = BASES.map(a => `<button type="button" class="hands-card" data-a="${a}" aria-label="${L.base}${a}">${a}</button>`).join('');
    ships.innerHTML = SH.map(n => `<div class="lr-ship" tabindex="0" role="button" data-n="${n}" aria-label="${L.ship}${n}"><b>${n}</b><ul></ul></div>`).join('');
    function test(a, n) {
      const g = gcd(a, n), r = powm(a, n - 1, n);
      let t = `${a}^${n - 1} ≡ ${r} (mód ${n}).`, tag;
      if (g > 1) { t += `\n${a} comparte el factor ${g} con ${n}: atrapado, y además un factor.`; tag = `${a}: factor ${g}`; }
      else if (r !== 1) { t += `\nNo es 1: ${a} es un testigo, ${n} es compuesto (Teorema 8.3).`; tag = `${a}: testigo`; }
      else {
        const { d, s, L: Lst } = chain(a, n); const i1 = Lst.indexOf(1);
        t += `\nLa prueba de Fermat dice 1: ${a} es un mentiroso para ${n}.\nPrueba de la raíz cuadrada: ${n - 1} = 2^${s} · ${d}; la lista es ${Lst.join(', ')}.`;
        if (i1 > 0 && Lst[i1 - 1] !== n - 1) { const x = Lst[i1 - 1]; t += `\n${x}² ≡ 1 pero ${x} no es ±1: ¡atrapado! mcd(${x} − 1, ${n}) = ${gcd(x - 1, n)}, mcd(${x} + 1, ${n}) = ${gcd(x + 1, n)}.`; tag = `${a}: mentiroso, atrapado por la raíz cuadrada ${x}`; }
        else { t += `\nLa lista también pasa la prueba (${Lst[0] === 1 ? 'empieza con 1' : '−1 aparece antes del primer 1'}): ${a} engaña a las dos pruebas.`; tag = `${a}: engaña a las dos pruebas`; }
      }
      const ul = ships.querySelector(`[data-n="${n}"] ul`), li = document.createElement('li'); li.textContent = tag; ul.prepend(li);
      HANDS.say(say, t);
    }
    ships.addEventListener('keydown', e => { const sh = e.target.closest('.lr-ship'); if (sh && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sh.click(); } });
    HANDS.dnd({ root: lh, chip: '.hands-card', slot: '.lr-ship', slots: () => [...ships.children], status: say, drop(c, sh) { test(+c.dataset.a, +sh.dataset.n); } });
  }
})();
