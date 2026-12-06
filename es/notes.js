/* Paradox notes and puzzles (Modular Worlds). Each instrument runs only if its elements are on the page. */
(function(){
const $=s=>document.querySelector(s);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const egcd=(a,b)=>{if(b===0)return[a,1,0];const[g,x,y]=egcd(b,a%b);return[g,y,x-Math.floor(a/b)*y]};
const mod=(a,n)=>((a%n)+n)%n;
const DAYS=['domingo','lunes','martes','miércoles','jueves','viernes','Saturday'];

/* guess-first buttons: <div class="guess" data-for="ID" data-right="a|b"> with buttons data-g="a"/"b" */
document.querySelectorAll('.guess').forEach(g=>{
  const rev=document.getElementById(g.dataset.for);
  g.querySelectorAll('button[data-g]').forEach(b=>b.addEventListener('click',()=>{
    g.querySelectorAll('button[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const v=rev.querySelector('.verdict');
    if(v)v.textContent=(b.dataset.g===g.dataset.right?'Tu predicción fue correcta. ':'¡Sorpresa! ')+v.dataset.msg;
    rev.hidden=false;
  }));
});

/* Ch0: odd squares on an 8-hour clock */
if($('#sq8go')){const run=()=>{const n=Math.floor(+$('#sq8n').value);
  if(!(n>=1&&n<=99999)){$('#sq8out').textContent='Escribe un número entero del 1 al 99999.';return}
  const s=n*n,q=Math.floor(s/8),r=s%8;
  $('#sq8out').textContent=`${n}² = ${s.toLocaleString('en-US')} = 8 · ${q.toLocaleString('en-US')} + ${r}\n`+(n%2?`Residuo 1, como para todo número impar.`:`${n} es par, así que su cuadrado es múltiplo de 4: residuo ${r}.`)};
  $('#sq8go').addEventListener('click',run);$('#sq8n').addEventListener('keydown',e=>{if(e.key==='Enter')run()});run()}

/* Ch0: chameleons */
if($('#chgo')){const C={r:13,g:15,b:17};const names={r:'red',g:'green',b:'blue'};
  const draw=(msg)=>{const d=(x,y)=>mod(C[x]-C[y],3);
    $('#chout').textContent=`Rojos ${C.r} · Verdes ${C.g} · Azules ${C.b}   (total ${C.r+C.g+C.b})\nResiduos de las diferencias al dividir entre 3:\n  verde − rojo → ${d('g','r')}   azul − verde → ${d('b','g')}   azul − rojo → ${d('b','r')}`+(msg?'\n'+msg:'');
    ['rg','rb','gb'].forEach(k=>{$('#ch'+k).disabled=!(C[k[0]]>0&&C[k[1]]>0)})};
  const meet=(x,y)=>{const z='rgb'.replace(x,'').replace(y,'');C[x]--;C[y]--;C[z]+=2;
    const one=[C.r,C.g,C.b].filter(v=>v>0).length===1;
    draw(`Un camaleón ${names[x]} y uno ${names[y]} se encontraron: los dos se volvieron ${names[z]}.`+(one?' ¡Todos son de un solo color!':''))};
  $('#chrg').addEventListener('click',()=>meet('r','g'));$('#chrb').addEventListener('click',()=>meet('r','b'));$('#chgb').addEventListener('click',()=>meet('g','b'));
  $('#chgo').addEventListener('click',()=>{const r=Math.floor(+$('#chR').value),g=Math.floor(+$('#chG').value),b=Math.floor(+$('#chB').value);
    if(![r,g,b].every(v=>v>=0&&v<=99)){draw('Las cantidades deben ser números enteros del 0 al 99.');return}C.r=r;C.g=g;C.b=b;draw('Isla nueva.')});
  draw()}

/* Ch1: birthday weekdays */
if($('#bdgo')){const run=()=>{const m=+$('#bdm').value,d=Math.floor(+$('#bdd').value),y=Math.floor(+$('#bdy').value);
  const dt=new Date(Date.UTC(y,m-1,d));
  if(!(y>=1900&&y<=2400)||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d){$('#bdout').textContent='Elige una fecha real entre 1900 y 2400.';return}
  if(m===2&&d===29){$('#bdout').textContent='El 29 de febrero solo existe en los años bisiestos: ese cumpleaños avanza 5 días de la semana cada 4 años (4 · 365 + 1 = 1461 días = 7 · 208 + 5). Prueba otra fecha.';return}
  const lines=[];let first=null;const w0=dt.getUTCDay();
  for(let k=0;k<12;k++){const t=new Date(Date.UTC(y+k,m-1,d));const w=t.getUTCDay();
    let note='';if(k>0){const prev=new Date(Date.UTC(y+k-1,m-1,d));const days=Math.round((t-prev)/864e5);note=`  (+${days} días = 52 semanas + ${days-364} → ${days-364} día${days-364>1?'s':''} más adelante)`}
    if(k>0&&w===w0&&first===null)first=k;lines.push(`${y+k}: ${DAYS[w]}${note}`)}
  $('#bdout').textContent=lines.join('\n')+(first?`\nEl mismo día de la semana que en ${y} otra vez después de ${first} años.`:'')};
  $('#bdgo').addEventListener('click',run);run()}

/* Ch1: Bachet's pile */
if($('#bpgo')){const B={n:20,turn:'you',over:true};
  const draw=(msg)=>{$('#bppile').textContent='●'.repeat(B.n)||'(empty)';$('#bppile').setAttribute('aria-label',B.n+' piedras quedan');
    $('#bpn').textContent=B.n;[1,2,3].forEach(k=>{$('#bp'+k).disabled=B.over||B.turn!=='you'||k>B.n});if(msg)$('#bpout').textContent=msg};
  const pesado=()=>{let k=B.n%4;let line;if(k===0){k=1;line='El Gran Pesado frunce el ceño y toma 1.'}else line=`El Gran Pesado toma ${k} con una sonrisa.`;
    B.n-=k;if(B.n===0){B.over=true;draw(line+' Tomó la última piedra: ¡gana él! ¿Quieres la revancha?');return}B.turn='you';draw(line+` Tu turno: ${B.n} en la pila.`)};
  const take=k=>{if(B.over||B.turn!=='you'||k>B.n)return;B.n-=k;if(B.n===0){B.over=true;draw(`Tomaste la última piedra. ¡Ganaste! ¿Puedes explicar por qué ${$('#bpstart').value} era ${(+$('#bpstart').value)%4?'un inicio ganador para quien mueve primero':'un inicio ganador para quien mueve segundo'}?`);return}
    B.turn='pesado';draw(`Tomaste ${k}. ${B.n} en la pila.`);setTimeout(pesado,650)};
  [1,2,3].forEach(k=>$('#bp'+k).addEventListener('click',()=>take(k)));
  $('#bpgo').addEventListener('click',()=>{B.n=Math.max(5,Math.min(40,Math.floor(+$('#bpstart').value)||20));B.over=false;
    if($('#bpwho').value==='me'){B.turn='you';draw(`Nueva pila de ${B.n}. Empiezas tú: toma 1, 2 o 3.`)}else{B.turn='pesado';draw(`Nueva pila de ${B.n}. Empieza El Gran Pesado…`);setTimeout(pesado,650)}});
  draw('Elige el tamaño de la pila y quién empieza, y luego presiona "Nuevo juego".')}

/* Ch2: Friday the 13th */
if($('#f13go')){const cnt=[0,0,0,0,0,0,0];for(let y=2000;y<2400;y++)for(let m=0;m<12;m++)cnt[new Date(Date.UTC(y,m,13)).getUTCDay()]++;
  const mx=Math.max(...cnt);
  $('#f13bars').textContent=cnt.map((c,i)=>`${DAYS[i].slice(0,3)}  ${'█'.repeat(c-680)} ${c}`).join('\n')+'\n(las barras muestran cuánto supera cada conteo a 680)';
  const run=()=>{const y=Math.floor(+$('#f13y').value);if(!(y>=1600&&y<=3000)){$('#f13out').textContent='Elige un año del 1600 al 3000.';return}
    const fr=[];for(let m=0;m<12;m++)if(new Date(Date.UTC(y,m,13)).getUTCDay()===5)fr.push(new Date(Date.UTC(y,m,13)).toLocaleString('en-US',{month:'long',timeZone:'UTC'}));
    $('#f13out').textContent=`${y} tiene ${fr.length} viernes 13. Fecha${fr.length>1?'s':''}: ${fr.join(', ')}.`};
  $('#f13go').addEventListener('click',run);run()}

/* Ch3: halves on a clock */
if($('#hfgo')){const run=()=>{const n=Math.floor(+$('#hfn').value),a=Math.floor(+$('#hfa').value);
  if(!(n>=2&&n<=999&&a>=1&&a<n)){$('#hfout').textContent='Tamaño del reloj de 2 a 999, y un número de 1 hasta uno menos que el tamaño del reloj.';return}
  const [g,x]=egcd(a,n);
  if(g!==1){$('#hfout').textContent=`gcd(${a}, ${n}) = ${g}. Todo múltiplo de ${a} cae en un múltiplo de ${g} en este reloj, nunca en 1.\nAsí que no existe "1 ÷ ${a}" en un reloj de ${n} horas.`;return}
  const inv=mod(x,n),y=(1-a*inv)/n;
  $('#hfout').textContent=`Bézout: ${a} · ${inv} ${y<0?'−':'+'} ${n} · ${Math.abs(y)} = 1\nAsí que ${a} · ${inv} = ${a*inv} cae en 1 en un reloj de ${n} horas: "1 ÷ ${a}" es ${inv}.`};
  $('#hfgo').addEventListener('click',run);run()}

/* Ch5: zero products */
if($('#zpgo')){const run=()=>{const n=Math.floor(+$('#zpn').value);if(!(n>=2&&n<=60)){$('#zpout').textContent='Elige un tamaño de reloj de 2 a 60.';return}
  const pairs=[];for(let a=1;a<n;a++)for(let b=a;b<n;b++)if((a*b)%n===0)pairs.push(`${a} × ${b}`);
  const prime=n>1&&[...Array(n).keys()].slice(2).every(d=>d*d>n||n%d);
  $('#zpout').textContent=pairs.length?`En un reloj de ${n} horas estos productos caen en 0:\n${pairs.slice(0,24).join(',  ')}${pairs.length>24?', …':''}\n${n} no es primo, así que se parte en factores más pequeños.`:`En un reloj de ${n} horas ningún par de horas distintas de cero se multiplica y da 0.\n${prime?n+' es primo: por el Lema 5.4, si '+n+' divide a a × b, divide a a o a b.':''}`};
  $('#zpgo').addEventListener('click',run);run()}
})();
