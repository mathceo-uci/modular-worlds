/* Modular Worlds, Chapter 7: the Cicada Forest, a "what if" lab (EN/ES).
   A brood of Calendar cicadas sleeps c years; predators boom every p = 2..9 years.
   Change one condition (the sleep length c), conjecture, flood the table, revise, explain.
   Second condition (Navigator): predators start their cycles in any year.
   Reverse mode: read a forest log and find the sleep length that wrote it.
   Needs whatif.css (for .wi classes) and book.css. Mount: <div class="wi" id="cicada-lab"></div> */
(() => {
  const P = [2, 3, 4, 5, 6, 7, 8, 9];          // predator cycles
  const CS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const BASE = 12, EMERGE = 8, LOGLEN = 5;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const factor = n => { const f = []; for (let d = 2; n > 1; d++) while (n % d === 0) { f.push(d); n /= d; } return f; };
  // predators waiting at emergence k (year k·c), all predators boom in year 0
  const waiting = (c, k) => P.filter(p => (k * c) % p === 0);
  // average number of predators waiting per emergence, exact over 2520 emergences (2520 = lcm(2..9))
  const avg = c => { let s = 0; for (let k = 1; k <= 2520; k++) s += waiting(c, k).length; return s / 2520; };
  // same, averaged over every start year r of each predator (boom years ≡ r mod p)
  const avgAnyStart = c => { let s = 0; for (const p of P) { let hits = 0; for (let r = 0; r < p; r++) for (let k = 1; k <= 2520; k++) if ((k * c - r) % p === 0) hits++; s += hits / (p * 2520); } return s; };
  const AV = Object.fromEntries(CS.map(c => [c, avg(c)]));
  const AV2 = Object.fromEntries(CS.map(c => [c, avgAnyStart(c)]));
  const best = Math.min(...CS.map(c => AV[c]));
  const safest = CS.filter(c => Math.abs(AV[c] - best) < 1e-9);
  const logOf = c => Array.from({ length: LOGLEN }, (_, i) => waiting(c, i + 1).join(','));
  const sameLog = (a, b) => logOf(a).join('|') === logOf(b).join('|');
  const f2 = x => x.toFixed(2);

  const T = {
    en: {
      lang: 'Idioma', modeF: 'Mude uma condição', modeR: 'Qual ninhada escreveu este registro?', modes: 'Modo de atividade',
      intro: 'Na floresta atrás do porto, as Cigarras do calendário dormem debaixo da terra por <i class="v">c</i> anos e depois a ninhada inteira sai de uma vez. Oito tipos de predadores têm explosões de população: um tipo a cada 2 anos, outro a cada 3 anos, e assim por diante até a cada 9 anos. Neste laboratório, todo predador tem uma explosão no ano 0, o ano em que a ninhada vai para debaixo da terra. Quando a ninhada sai num ano de explosão de um predador, esse predador está esperando.',
      s1: 'Antes da mudança: uma ninhada de 12 anos', s1p: 'Cada coluna é uma saída da ninhada; cada linha é um predador. ● significa que o predador está esperando.',
      pred: 'Predador', every: 'a cada {p} anos', emerg: 'Ano', yes: 'waiting', no: 'não está esperando',
      s1sum: 'Os predadores de {list} anos estão esperando em todas as saídas de uma ninhada de 12 anos.',
      s2: 'Mude uma condição: o tempo de sono', s2p: 'A ninhada pode dormir qualquer número de anos de 10 a 20. Qual tempo de sono a deixa mais segura, com menos predadores esperando? Decida antes de olhar.',
      conj: 'Minha conjectura: o tempo de sono mais seguro', words: 'Por que eu acho isso (opcional)', lock: 'Registrar', needNum: 'Digite primeiro um número inteiro de 10 a 20: o seu palpite sincero.',
      locked: 'Registrado: {c} anos. Agora olhe todos os tempos de sono.',
      s3: 'Uma enxurrada de exemplos', s3p: 'Para cada tempo de sono, o computador conta os predadores que esperam em cada saída e tira a média de 2.520 saídas (depois disso, todo padrão se repete).',
      th1: 'Tempo de sono c', th2: 'Predadores esperando, em média por saída', th3: 'Esperando em todas as saídas', th4: 'Fatores de c', showF: 'mostrar os fatores de c', none: 'none', mine: 'sua conjectura', bestMark: 'safest',
      s3sum: 'Sua conjectura, {c} anos: {v} predadores esperando em média. Os tempos mais seguros da tabela: {best} anos, com {bv} cada.',
      s4: 'Revise sua conjectura', s4p: 'Qual regra combina com todas as linhas da tabela?',
      r_a: 'Quanto mais longo o sono, mais seguro.', r_b: 'Tempos de sono primos são os mais seguros.', r_c: 'Tempos de sono ímpares são os mais seguros.', r_d: 'O tempo de sono não faz diferença.',
      test: 'Testar minha regra na tabela', pick: 'Escolha uma regra primeiro.',
      f_a: 'Não exatamente: {a} anos é mais longo que {b} anos, mas {av} predadores esperam por ele em média, contra {bv}.',
      f_b: 'Combina com todas as linhas: 11, 13, 17 e 19 empatam como os mais seguros, e todos os outros tempos se saem pior. Agora veja por quê.',
      f_c: 'Não exatamente: 15 é ímpar, mas {av} predadores esperam por ele em média, contra {bv} para o 13.',
      f_d: 'Não exatamente: as médias vão de {lo} a {hi}.',
      s5: 'Por quê', next: 'Mostrar o próximo passo', all: 'Mostrar todos os passos',
      why: [
        'Uma ninhada que dorme <i class="v">c</i> anos sai nos anos <i class="v">c</i>, 2<i class="v">c</i>, 3<i class="v">c</i>, … Um predador com ciclo <i class="v">p</i> tem explosões nos anos <i class="v">p</i>, 2<i class="v">p</i>, 3<i class="v">p</i>, … Eles se encontram nos múltiplos comuns de <i class="v">c</i> e <i class="v">p</i>: a cada mmc(<i class="v">c</i>, <i class="v">p</i>) anos (Capítulo 2).',
        'Então o predador está esperando em uma saída a cada mmc(<i class="v">c</i>, <i class="v">p</i>)/<i class="v">c</i> = <i class="v">p</i>/mdc(<i class="v">c</i>, <i class="v">p</i>). Se mdc(<i class="v">c</i>, <i class="v">p</i>) = 1, isso é uma saída a cada <i class="v">p</i>, o mais raro possível. Se <i class="v">p</i> divide <i class="v">c</i>, é em todas as saídas.',
        'Some sobre os predadores: em média, mdc(<i class="v">c</i>, 2)/2 + mdc(<i class="v">c</i>, 3)/3 + … + mdc(<i class="v">c</i>, 9)/9 predadores estão esperando. Cada termo é pelo menos 1/<i class="v">p</i>, então o total é pelo menos 1/2 + 1/3 + … + 1/9 ≈ 1,83.',
        'Um primo <i class="v">c</i> acima de 9 não tem fator em comum com 2, …, 9, então atinge esse total mínimo. Um <i class="v">c</i> composto de 10 a 20 tem um fator primo no máximo √20 < 5, então 2 ou 3 o divide, e esse predador espera com mais frequência. É por isso que os primos empatam como os mais seguros.'
      ],
      s6: 'Mude uma segunda condição (Navegador)', s6p: 'Predadores de verdade não têm todos a explosão no ano 0. Suponha que cada tipo de predador comece o seu ciclo num ano próprio. Os tempos de sono primos ainda vencem?',
      c6a: 'Sim, os primos ainda vencem.', c6b: 'Todos os tempos de sono empatam.', c6c: 'Agora os primos se saem pior.', run6: 'Média sobre todos os anos de início possíveis',
      th5: 'Predadores esperando, qualquer ano de início',
      s6sum: 'Todos os tempos de sono empatam em {v}. ',
      s6ok: 'Sua conjectura bate.', s6no: 'Não foi o que você previu, e vale a pena explicar.',
      why6: 'Fixe um ano de saída. Dos <i class="v">p</i> anos de início possíveis de um predador com ciclo <i class="v">p</i>, exatamente um coloca uma explosão nesse ano. Então, na média sobre os anos de início, cada predador espera em 1/<i class="v">p</i> das saídas, seja qual for <i class="v">c</i>. Ciclos primos só ajudam contra predadores cujas explosões se alinham com a ninhada, por exemplo predadores que explodem porque a última ninhada os alimentou. Os biólogos ainda debatem por que as cigarras periódicas têm ciclos primos; esta é uma hipótese entre outras (outra é que ciclos primos evitam que ninhadas com ciclos diferentes se encontrem e se cruzem).',
      rIntro: 'Um guarda florestal anotou quais predadores estavam esperando nas primeiras {n} saídas de uma ninhada, mas não os anos. Qual tempo de sono escreveu este registro?',
      rEm: 'Saída {k}', rNone: 'nenhum predador', rPick: 'Tempo de sono', rCheck: 'Conferir', rNext: 'Outro registro', rChoose: 'Escolha um tempo de sono primeiro.',
      rYes: 'Isso: uma ninhada de {c} anos escreve exatamente este registro.', rMore: 'Outro tempo de sono escreve exatamente o mesmo registro. Você consegue encontrá-lo?',
      rSame: 'Tempos de sono diferentes, mesmo registro: {list}. Para predadores de 2 a 9 anos, esses tempos parecem iguais: nenhum deles tem fator em comum com 2, …, 9.',
      rNo: 'Uma ninhada de {c} anos escreve um registro diferente. Na primeira saída, estes predadores esperam: {w}.',
      yrs: 'years', prime: 'prime', and: 'and', fieldGuide: 'As ninhadas reais, de 13 e 17 anos, estão no guia de campo no fim do capítulo.'
    },
    es: {
      lang: 'Idioma', modeF: 'Cambia una condición', modeR: '¿Qué camada escribió esta bitácora?', modes: 'Modo de la actividad',
      intro: 'En el bosque detrás del puerto, las cigarras del calendario duermen bajo tierra <i class="v">c</i> años y luego toda la camada sale a la vez. Ocho clases de depredadores tienen años de abundancia: una clase cada 2 años, otra cada 3 años, y así hasta cada 9 años. En este laboratorio todos los depredadores abundan en el año 0, el año en que la camada se entierra. Cuando la camada sale en un año de abundancia de un depredador, ese depredador la está esperando.',
      s1: 'Antes del cambio: una camada de 12 años', s1p: 'Cada columna es una salida de la camada; cada fila es un depredador. ● quiere decir que el depredador la espera.',
      pred: 'Depredador', every: 'cada {p} años', emerg: 'Año', yes: 'esperando', no: 'no espera',
      s1sum: 'Los depredadores de {list} años esperan en cada salida de una camada de 12 años.',
      s2: 'Cambia una condición: cuántos años duerme', s2p: 'La camada puede dormir cualquier número de años del 10 al 20. ¿Con cuántos años está más segura, con menos depredadores esperando? Decide antes de mirar.',
      conj: 'Mi conjetura: los años más seguros', words: 'Por qué lo creo (opcional)', lock: 'Fijar', needNum: 'Primero escribe un número entero del 10 al 20: tu conjetura honesta.',
      locked: 'Fijada: {c} años. Ahora mira todas las duraciones.',
      s3: 'Una avalancha de ejemplos', s3p: 'Para cada duración, la computadora cuenta los depredadores que esperan en cada salida y promedia sobre 2,520 salidas (después todo se repite).',
      th1: 'Años de sueño c', th2: 'Depredadores esperando, en promedio por salida', th3: 'Esperan en cada salida', th4: 'Factores de c', showF: 'mostrar los factores de c', none: 'ninguno', mine: 'tu conjetura', bestMark: 'la más segura',
      s3sum: 'Tu conjetura, {c} años: {v} depredadores esperando en promedio. Las duraciones más seguras de la tabla: {best} años, con {bv} cada una.',
      s4: 'Revisa tu conjetura', s4p: '¿Qué regla coincide con todas las filas de la tabla?',
      r_a: 'Cuanto más largo el sueño, más segura.', r_b: 'Las duraciones primas son las más seguras.', r_c: 'Las duraciones impares son las más seguras.', r_d: 'La duración no importa.',
      test: 'Probar mi regla con la tabla', pick: 'Primero elige una regla.',
      f_a: 'No del todo: {a} años es más que {b} años, pero en promedio la esperan {av} depredadores, contra {bv}.',
      f_b: 'Coincide con todas las filas: 11, 13, 17 y 19 empatan como las más seguras, y todas las demás están peor. Ahora mira por qué.',
      f_c: 'No del todo: 15 es impar, pero en promedio la esperan {av} depredadores, contra {bv} para 13.',
      f_d: 'No del todo: los promedios van de {lo} a {hi}.',
      s5: 'Por qué', next: 'Mostrar el siguiente paso', all: 'Mostrar todos los pasos',
      why: [
        'Una camada que duerme <i class="v">c</i> años sale en los años <i class="v">c</i>, 2<i class="v">c</i>, 3<i class="v">c</i>, … Un depredador de ciclo <i class="v">p</i> abunda en los años <i class="v">p</i>, 2<i class="v">p</i>, 3<i class="v">p</i>, … Se encuentran en los múltiplos comunes de <i class="v">c</i> y <i class="v">p</i>: cada mcm(<i class="v">c</i>, <i class="v">p</i>) años (Capítulo 2).',
        'Así que el depredador espera en una de cada mcm(<i class="v">c</i>, <i class="v">p</i>)/<i class="v">c</i> = <i class="v">p</i>/mcd(<i class="v">c</i>, <i class="v">p</i>) salidas. Si mcd(<i class="v">c</i>, <i class="v">p</i>) = 1, es una de cada <i class="v">p</i>, lo más raro posible. Si <i class="v">p</i> divide a <i class="v">c</i>, es en todas.',
        'Suma sobre los depredadores: en promedio esperan mcd(<i class="v">c</i>, 2)/2 + mcd(<i class="v">c</i>, 3)/3 + … + mcd(<i class="v">c</i>, 9)/9 depredadores. Cada término es al menos 1/<i class="v">p</i>, así que el total es al menos 1/2 + 1/3 + … + 1/9 ≈ 1.83.',
        'Un primo <i class="v">c</i> mayor que 9 no comparte factores con 2, …, 9, así que alcanza ese total mínimo. Un compuesto <i class="v">c</i> del 10 al 20 tiene un factor primo a lo más √20 < 5, así que 2 o 3 lo divide, y ese depredador espera más seguido. Por eso los primos empatan como los más seguros.'
      ],
      s6: 'Cambia una segunda condición (Navegante)', s6p: 'Los depredadores reales no abundan todos en el año 0. Supón que cada clase empieza su ciclo en su propio año. ¿Siguen ganando las duraciones primas?',
      c6a: 'Sí, los primos siguen ganando.', c6b: 'Todas las duraciones empatan.', c6c: 'Ahora los primos son los peores.', run6: 'Promediar sobre todos los años de inicio',
      th5: 'Depredadores esperando, cualquier año de inicio',
      s6sum: 'Todas las duraciones empatan en {v}. ',
      s6ok: 'Coincide con tu conjetura.', s6no: 'No es lo que predijiste, y vale la pena explicarlo.',
      why6: 'Fija un año de salida. De los <i class="v">p</i> años de inicio posibles de un depredador de ciclo <i class="v">p</i>, exactamente uno pone una abundancia en ese año. Así que, en promedio sobre los años de inicio, cada depredador espera en 1/<i class="v">p</i> de las salidas, sea cual sea <i class="v">c</i>. Los ciclos primos solo ayudan contra depredadores cuyas abundancias se alinean con la camada, por ejemplo depredadores que abundan porque la camada anterior los alimentó. Los biólogos todavía discuten por qué las cigarras periódicas tienen ciclos primos; esta es una hipótesis entre otras (otra es que los ciclos primos evitan que camadas de ciclos distintos se encuentren y se crucen).',
      rIntro: 'Una guardabosques anotó qué depredadores esperaban en las primeras {n} salidas de una camada, pero no los años. ¿Qué duración escribió esta bitácora?',
      rEm: 'Salida {k}', rNone: 'ningún depredador', rPick: 'Años de sueño', rCheck: 'Revisar', rNext: 'Otra bitácora', rChoose: 'Primero elige una duración.',
      rYes: 'Sí: una camada de {c} años escribe exactamente esta bitácora.', rMore: 'Otra duración escribe exactamente la misma bitácora. ¿Puedes encontrarla?',
      rSame: 'Duraciones distintas, la misma bitácora: {list}. Para depredadores de 2 a 9 años estas duraciones se ven iguales: ninguna comparte un factor con 2, …, 9.',
      rNo: 'Una camada de {c} años escribe otra bitácora. En su primera salida esperan estos depredadores: {w}.',
      yrs: 'años', prime: 'primo', and: 'y', fieldGuide: 'Las camadas reales, de 13 y 17 años, están en la guía de campo al final del capítulo.'
    }
  };
  const getLang = () => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } };
  const setLang = l => { try { localStorage.setItem('mw-lang', l); } catch (e) {} };
  const PAGES = [12, 15, 13, 20, 16, 10, 18, 14];

  function mount(root) {
    let lang = getLang(), mode = 'f';
    const st = { conj: null, words: '', locked: false, factors: false, rule: null, fb4: '', why: 0, c6: null, ran6: false, page: 0, found: new Set(), rsel: null, rfb: '' };
    const t = (k, v = {}) => { let s = T[lang][k]; for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b); return s; };
    const joinAnd = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + t('and') + ' ' + a[a.length - 1];
    const dot = on => on ? `<span aria-hidden="true">●</span><span class="sr">${t('yes')}</span>` : `<span aria-hidden="true">·</span><span class="sr">${t('no')}</span>`;

    function baseTable() {
      let h = `<table class="tbl"><caption class="sr">${t('s1')}</caption><thead><tr><th scope="col">${t('pred')}</th>`;
      for (let k = 1; k <= EMERGE; k++) h += `<th scope="col">${t('emerg')} ${k * BASE}</th>`;
      h += '</tr></thead><tbody>';
      for (const p of P) {
        h += `<tr><th scope="row">${t('every', { p })}</th>`;
        for (let k = 1; k <= EMERGE; k++) h += `<td>${dot((k * BASE) % p === 0)}</td>`;
        h += '</tr>';
      }
      return h + '</tbody></table>';
    }
    function floodTable(any) {
      let h = `<table class="tbl"><thead><tr><th scope="col">${t('th1')}</th><th scope="col">${t(any ? 'th5' : 'th2')}</th>`;
      if (!any) h += `<th scope="col">${t('th3')}</th>`;
      if (st.factors && !any) h += `<th scope="col">${t('th4')}</th>`;
      h += '</tr></thead><tbody>';
      for (const c of CS) {
        const v = any ? AV2[c] : AV[c];
        const bar = '▮'.repeat(Math.round(v * 4));
        const always = P.filter(p => c % p === 0);
        const marks = [];
        if (!any && c === st.conj) marks.push(t('mine'));
        if (!any && safest.includes(c)) marks.push(t('bestMark'));
        h += `<tr><th scope="row">${c}${marks.length ? ' <span class="mark">(' + marks.join(', ') + ')</span>' : ''}</th><td style="text-align:left"><b>${f2(v)}</b> <span aria-hidden="true" style="color:var(--sea)">${bar}</span></td>`;
        if (!any) h += `<td>${always.length ? always.join(', ') : t('none')}</td>`;
        if (st.factors && !any) h += `<td>${factor(c).join(' · ')}${isPrime(c) ? ' (' + t('prime') + ')' : ''}</td>`;
        h += '</tr>';
      }
      return h + '</tbody></table>';
    }
    function feedback4(r) {
      if (r === 'b') return t('f_b');
      if (r === 'a') { // longer: find a longer length with a larger average
        for (const a of CS) for (const b of CS) if (a > b && AV[a] > AV[b] + 1e-9 && b === 13) return t('f_a', { a, b, av: f2(AV[a]), bv: f2(AV[b]) });
      }
      if (r === 'c') return t('f_c', { av: f2(AV[15]), bv: f2(AV[13]) });
      const vs = CS.map(c => AV[c]);
      return t('f_d', { lo: f2(Math.min(...vs)), hi: f2(Math.max(...vs)) });
    }

    function render() {
      const focusId = document.activeElement && root.contains(document.activeElement) ? document.activeElement.id : null;
      const id = s => 'ck-' + s;
      let h = `<div class="wi-head"><div class="wi-modes" role="group" aria-label="${t('modes')}">
        <button type="button" id="${id('mf')}" aria-pressed="${mode === 'f'}">${t('modeF')}</button>
        <button type="button" id="${id('mr')}" aria-pressed="${mode === 'r'}">${t('modeR')}</button></div>
        <div class="wi-lang" role="group" aria-label="${t('lang')}">
        <button type="button" id="${id('en')}" lang="en" aria-pressed="${lang === 'en'}">Português</button>
        <button type="button" id="${id('es')}" lang="es" aria-pressed="${lang === 'es'}">Español</button></div></div>
        <p class="wi-intro">${t('intro')}</p>`;
      if (mode === 'f') {
        h += `<ol class="wsteps">
        <li><h4>${t('s1')}</h4><p style="margin:0 0 6px">${t('s1p')}</p><div class="scroll">${baseTable()}</div>
          <p class="wi-sum">${t('s1sum', { list: joinAnd(P.filter(p => BASE % p === 0).map(String)) })}</p></li>
        <li><h4>${t('s2')}</h4><p style="margin:0 0 6px">${t('s2p')}</p>
          <div class="ctrl" style="margin:0"><div><label for="${id('conj')}">${t('conj')}</label><input id="${id('conj')}" type="number" min="10" max="20" value="${st.conj ?? ''}"></div>
          <div style="flex:1 1 240px"><label for="${id('words')}">${t('words')}</label><input id="${id('words')}" type="text" value="${(st.words || '').replace(/"/g, '&quot;')}"></div>
          <button class="primary" type="button" id="${id('lock')}">${t('lock')}</button></div>
          <div class="nout" id="${id('o2')}" aria-live="polite" ${st.msg2 ? '' : 'hidden'}>${st.msg2 || ''}</div></li>`;
        if (st.locked) {
          h += `<li><h4>${t('s3')}</h4><p style="margin:0 0 6px">${t('s3p')}</p>
            <label style="display:flex;gap:6px;align-items:center;font-weight:400"><input type="checkbox" id="${id('fac')}" ${st.factors ? 'checked' : ''}> ${t('showF')}</label>
            <div class="scroll">${floodTable(false)}</div>
            <p class="wi-sum">${t('s3sum', { c: st.conj, v: f2(AV[st.conj]), best: joinAnd(safest.map(String)), bv: f2(best) })}</p></li>
          <li><h4>${t('s4')}</h4><p style="margin:0">${t('s4p')}</p>
            <div class="wchoice" role="radiogroup" aria-label="${t('s4')}">
            ${['a', 'b', 'c', 'd'].map(r => `<label><input type="radio" name="ck-rule" value="${r}" ${st.rule === r ? 'checked' : ''}> <span>${t('r_' + r)}</span></label>`).join('')}</div>
            <button class="primary" type="button" id="${id('test')}">${t('test')}</button>
            <div class="nout" id="${id('o4')}" aria-live="polite" ${st.fb4 ? '' : 'hidden'}>${st.fb4}</div></li>`;
          if (st.rule === 'b' && st.tested) {
            h += `<li><h4>${t('s5')}</h4><ol class="wi-why">${T[lang].why.slice(0, Math.max(1, st.why)).map((s, i) => `<li tabindex="-1" id="${id('w' + i)}">${s}</li>`).join('')}</ol>
              ${st.why < T[lang].why.length ? `<div class="ctrl" style="margin:0"><button type="button" id="${id('next')}">${t('next')}</button><button type="button" id="${id('all')}">${t('all')}</button></div>` : ''}</li>`;
            if (st.why >= T[lang].why.length) {
              h += `<li><h4>${t('s6')}</h4><p style="margin:0">${t('s6p')}</p>
                <div class="wchoice" role="radiogroup" aria-label="${t('s6')}">
                ${['a', 'b', 'c'].map(r => `<label><input type="radio" name="ck-c6" value="${r}" ${st.c6 === r ? 'checked' : ''}> <span>${t('c6' + r)}</span></label>`).join('')}</div>
                <button class="primary" type="button" id="${id('run6')}">${t('run6')}</button>`;
              if (st.ran6) h += `<div class="scroll">${floodTable(true)}</div>
                <p class="wi-sum" aria-live="polite">${t('s6sum', { v: f2(AV2[13]) })}${st.c6 ? (st.c6 === 'b' ? t('s6ok') : t('s6no')) : ''}</p><p style="max-width:70ch">${t('why6')}</p>`;
              h += `</li>`;
            }
          }
        }
        h += `</ol><p class="small">${t('fieldGuide')}</p>`;
      } else {
        const c = PAGES[st.page % PAGES.length], log = logOf(c);
        h += `<p>${t('rIntro', { n: LOGLEN })}</p><table class="tbl wi-page"><tbody>${log.map((w, i) => `<tr><th scope="row">${t('rEm', { k: i + 1 })}</th><td style="text-align:left">${w ? w.split(',').map(p => t('every', { p })).join(', ') : '<i>' + t('rNone') + '</i>'}</td></tr>`).join('')}</tbody></table>
          <fieldset class="wi-step" style="border-top:0;padding-top:0"><legend style="font-size:16px">${t('rPick')}</legend><div class="wi-modes">
          ${CS.map(k => `<label style="display:inline-flex;gap:4px;align-items:center;margin-right:10px;font-weight:400"><input type="radio" name="ck-r" value="${k}" ${st.rsel === k ? 'checked' : ''}> ${k}</label>`).join('')}</div></fieldset>
          <div class="ctrl" style="margin:0"><button class="primary" type="button" id="${id('rck')}">${t('rCheck')}</button><button type="button" id="${id('rnext')}">${t('rNext')}</button></div>
          <div class="nout" id="${id('ro')}" aria-live="polite" ${st.rfb ? '' : 'hidden'}>${st.rfb}</div>`;
      }
      root.innerHTML = h;
      wire();
      if (focusId && root.querySelector('#' + focusId)) root.querySelector('#' + focusId).focus();
    }
    const q = s => root.querySelector('#ck-' + s);
    function wire() {
      q('mf').onclick = () => { mode = 'f'; render(); q('mf').focus(); };
      q('mr').onclick = () => { mode = 'r'; render(); q('mr').focus(); };
      q('en').onclick = () => { lang = 'en'; setLang('en'); render(); };
      q('es').onclick = () => { lang = 'es'; setLang('es'); render(); };
      if (mode === 'f') {
        q('words').oninput = e => { st.words = e.target.value; };
        q('lock').onclick = () => {
          const v = parseInt(q('conj').value, 10);
          if (!Number.isFinite(v) || v < 10 || v > 20) { st.msg2 = t('needNum'); render(); return; }
          st.conj = v; st.locked = true; st.msg2 = t('locked', { c: v }); render();
        };
        if (st.locked) {
          q('fac').onchange = e => { st.factors = e.target.checked; render(); };
          root.querySelectorAll('input[name="ck-rule"]').forEach(r => r.onchange = () => { st.rule = r.value; });
          q('test').onclick = () => {
            const r = root.querySelector('input[name="ck-rule"]:checked');
            if (!r) { st.fb4 = t('pick'); render(); return; }
            st.rule = r.value; st.tested = true; st.fb4 = feedback4(st.rule); if (st.rule === 'b' && !st.why) st.why = 1; render();
          };
          if (q('next')) q('next').onclick = () => { st.why++; render(); const li = q('w' + (st.why - 1)); if (li) li.focus(); };
          if (q('all')) q('all').onclick = () => { st.why = T[lang].why.length; render(); };
          root.querySelectorAll('input[name="ck-c6"]').forEach(r => r.onchange = () => { st.c6 = r.value; });
          if (q('run6')) q('run6').onclick = () => { const r = root.querySelector('input[name="ck-c6"]:checked'); st.c6 = r ? r.value : null; st.ran6 = true; render(); };
        }
      } else {
        root.querySelectorAll('input[name="ck-r"]').forEach(r => r.onchange = () => { st.rsel = +r.value; });
        q('rck').onclick = () => {
          const c = PAGES[st.page % PAGES.length];
          if (st.rsel == null) { st.rfb = t('rChoose'); render(); return; }
          const all = CS.filter(k => sameLog(k, c));
          if (sameLog(st.rsel, c)) {
            st.found.add(st.rsel);
            st.rfb = t('rYes', { c: st.rsel }) + '\n' + (all.length > 1 ? (st.found.size >= all.length ? t('rSame', { list: joinAnd(all.map(String)) }) : t('rMore')) : '');
          } else {
            const w = waiting(st.rsel, 1);
            st.rfb = t('rNo', { c: st.rsel, w: w.length ? w.map(p => t('every', { p })).join(', ') : t('rNone') });
          }
          render();
        };
        q('rnext').onclick = () => { st.page++; st.found = new Set(); st.rsel = null; st.rfb = ''; render(); q('rnext').focus(); };
      }
    }
    render();
  }
  window.MW = window.MW || {};
  window.MW.cicadaLab = mount;
  window.MW._cicada = { AV, AV2, safest, logOf, sameLog, waiting }; // for tests
  const el = document.getElementById('cicada-lab');
  if (el) mount(el);
})();
