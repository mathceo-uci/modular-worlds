/* Paradox notes and puzzles (Modular Worlds). Each instrument runs only if its elements are on the page. */
(function(){
const $=s=>document.querySelector(s);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const egcd=(a,b)=>{if(b===0)return[a,1,0];const[g,x,y]=egcd(b,a%b);return[g,y,x-Math.floor(a/b)*y]};
const mod=(a,n)=>((a%n)+n)%n;
const DAYS=['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Saturday'];

/* guess-first buttons: <div class="guess" data-for="ID" data-right="a|b"> with buttons data-g="a"/"b" */
document.querySelectorAll('.guess').forEach(g=>{
  const rev=document.getElementById(g.dataset.for);
  g.querySelectorAll('button[data-g]').forEach(b=>b.addEventListener('click',()=>{
    g.querySelectorAll('button[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const v=rev.querySelector('.verdict');
    if(v)v.textContent=(b.dataset.g===g.dataset.right?'Avevi indovinato. ':'Sorpresa! ')+v.dataset.msg;
    rev.hidden=false;
  }));
});

/* Ch0: odd squares on an 8-hour clock */
if($('#sq8go')){const run=()=>{const n=Math.floor(+$('#sq8n').value);
  if(!(n>=1&&n<=99999)){$('#sq8out').textContent='Inserisci un numero intero da 1 a 99.999.';return}
  const s=n*n,q=Math.floor(s/8),r=s%8;
  $('#sq8out').textContent=`${n}² = ${s.toLocaleString('en-US')} = 8 · ${q.toLocaleString('en-US')} + ${r}\n`+(n%2?`Resto 1, come per ogni numero dispari.`:`${n} è pari, quindi il suo quadrato è un multiplo di 4: resto ${r}.`)};
  $('#sq8go').addEventListener('click',run);$('#sq8n').addEventListener('keydown',e=>{if(e.key==='Enter')run()});run()}

/* Ch0: chameleons */
if($('#chgo')){const C={r:13,g:15,b:17};const names={r:'red',g:'green',b:'blue'};
  const draw=(msg)=>{const d=(x,y)=>mod(C[x]-C[y],3);
    $('#chout').textContent=`Rossi ${C.r} · Verdi ${C.g} · Blu ${C.b}   (totale ${C.r+C.g+C.b})\nResti delle differenze nella divisione per 3:\n  verdi − rossi → ${d('g','r')}   blu − verdi → ${d('b','g')}   blu − rossi → ${d('b','r')}`+(msg?'\n'+msg:'');
    ['rg','rb','gb'].forEach(k=>{$('#ch'+k).disabled=!(C[k[0]]>0&&C[k[1]]>0)})};
  const meet=(x,y)=>{const z='rgb'.replace(x,'').replace(y,'');C[x]--;C[y]--;C[z]+=2;
    const one=[C.r,C.g,C.b].filter(v=>v>0).length===1;
    draw(`Un camaleonte ${names[x]} e uno ${names[y]} si sono incontrati: ora sono entrambi ${names[z]}.`+(one?' Sono tutti dello stesso colore!':''))};
  $('#chrg').addEventListener('click',()=>meet('r','g'));$('#chrb').addEventListener('click',()=>meet('r','b'));$('#chgb').addEventListener('click',()=>meet('g','b'));
  $('#chgo').addEventListener('click',()=>{const r=Math.floor(+$('#chR').value),g=Math.floor(+$('#chG').value),b=Math.floor(+$('#chB').value);
    if(![r,g,b].every(v=>v>=0&&v<=99)){draw('I conteggi devono essere numeri interi da 0 a 99.');return}C.r=r;C.g=g;C.b=b;draw('Nuova isola.')});
  draw()}

/* Ch1: birthday weekdays */
if($('#bdgo')){const run=()=>{const m=+$('#bdm').value,d=Math.floor(+$('#bdd').value),y=Math.floor(+$('#bdy').value);
  const dt=new Date(Date.UTC(y,m-1,d));
  if(!(y>=1900&&y<=2400)||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d){$('#bdout').textContent='Scegli una data vera tra il 1900 e il 2400.';return}
  if(m===2&&d===29){$('#bdout').textContent='Il 29 febbraio esiste solo negli anni bisestili: quel compleanno si sposta di 5 giorni della settimana ogni 4 anni (4 · 365 + 1 = 1461 giorni = 7 · 208 + 5). Prova un\'altra data.';return}
  const lines=[];let first=null;const w0=dt.getUTCDay();
  for(let k=0;k<12;k++){const t=new Date(Date.UTC(y+k,m-1,d));const w=t.getUTCDay();
    let note='';if(k>0){const prev=new Date(Date.UTC(y+k-1,m-1,d));const days=Math.round((t-prev)/864e5);note=`  (+${days} giorni = 52 settimane + ${days-364} → ${days-364} in avanti${days-364>1?'':''} nella settimana)`}
    if(k>0&&w===w0&&first===null)first=k;lines.push(`${y+k}: ${DAYS[w]}${note}`)}
  $('#bdout').textContent=lines.join('\n')+(first?`\nStesso giorno della settimana del ${y} di nuovo dopo ${first} anni.`:'')};
  $('#bdgo').addEventListener('click',run);run()}

/* Ch1: Bachet's pile */
if($('#bpgo')){const B={n:20,turn:'you',over:true};
  const draw=(msg)=>{$('#bppile').textContent='●'.repeat(B.n)||'(empty)';$('#bppile').setAttribute('aria-label',B.n+' pietre rimaste');
    $('#bpn').textContent=B.n;[1,2,3].forEach(k=>{$('#bp'+k).disabled=B.over||B.turn!=='you'||k>B.n});if(msg)$('#bpout').textContent=msg};
  const pesado=()=>{let k=B.n%4;let line;if(k===0){k=1;line='El Gran Pesado aggrotta la fronte e ne prende 1.'}else line=`El Gran Pesado ne prende ${k} con un sorrisetto.`;
    B.n-=k;if(B.n===0){B.over=true;draw(line+' Ha preso l\'ultima pietra: vince lui! La rivincita?');return}B.turn='you';draw(line+` Tocca a te: ${B.n} pietre rimaste.`)};
  const take=k=>{if(B.over||B.turn!=='you'||k>B.n)return;B.n-=k;if(B.n===0){B.over=true;draw(`Hai preso l'ultima pietra. Hai vinto! Sai spiegare perché ${$('#bpstart').value} era ${(+$('#bpstart').value)%4?'un inizio vincente per chi muove per primo':'un inizio vincente per chi muove per secondo'}?`);return}
    B.turn='pesado';draw(`Hai preso ${k}. ${B.n} pietre rimaste.`);setTimeout(pesado,650)};
  [1,2,3].forEach(k=>$('#bp'+k).addEventListener('click',()=>take(k)));
  $('#bpgo').addEventListener('click',()=>{B.n=Math.max(5,Math.min(40,Math.floor(+$('#bpstart').value)||20));B.over=false;
    if($('#bpwho').value==='me'){B.turn='you';draw(`Nuovo mucchio da ${B.n}. Inizi tu: prendi 1, 2 o 3.`)}else{B.turn='pesado';draw(`Nuovo mucchio da ${B.n}. Inizia El Gran Pesado…`);setTimeout(pesado,650)}});
  draw('Scegli la grandezza del mucchio e chi inizia, poi premi "Nuova partita".')}

/* Ch2: Friday the 13th */
if($('#f13go')){const cnt=[0,0,0,0,0,0,0];for(let y=2000;y<2400;y++)for(let m=0;m<12;m++)cnt[new Date(Date.UTC(y,m,13)).getUTCDay()]++;
  const mx=Math.max(...cnt);
  $('#f13bars').textContent=cnt.map((c,i)=>`${DAYS[i].slice(0,3)}  ${'█'.repeat(c-680)} ${c}`).join('\n')+'\n(le barre mostrano di quanto ogni conteggio supera 680)';
  const run=()=>{const y=Math.floor(+$('#f13y').value);if(!(y>=1600&&y<=3000)){$('#f13out').textContent='Scegli un anno dal 1600 al 3000.';return}
    const fr=[];for(let m=0;m<12;m++)if(new Date(Date.UTC(y,m,13)).getUTCDay()===5)fr.push(new Date(Date.UTC(y,m,13)).toLocaleString('en-US',{month:'long',timeZone:'UTC'}));
    $('#f13out').textContent=`${y} ha ${fr.length} venerdì 13${fr.length>1?'':''}: ${fr.join(', ')}.`};
  $('#f13go').addEventListener('click',run);run()}

/* Ch3: halves on a clock */
if($('#hfgo')){const run=()=>{const n=Math.floor(+$('#hfn').value),a=Math.floor(+$('#hfa').value);
  if(!(n>=2&&n<=999&&a>=1&&a<n)){$('#hfout').textContent='Ore dell\'orologio da 2 a 999, e un numero da 1 fino alle ore dell\'orologio meno uno.';return}
  const [g,x]=egcd(a,n);
  if(g!==1){$('#hfout').textContent=`gcd(${a}, ${n}) = ${g}. Ogni multiplo di ${a} cade su un multiplo di ${g} su questo orologio, mai su 1.\nQuindi non esiste "1 ÷ ${a}" su un orologio da ${n} ore.`;return}
  const inv=mod(x,n),y=(1-a*inv)/n;
  $('#hfout').textContent=`Bézout: ${a} · ${inv} ${y<0?'−':'+'} ${n} · ${Math.abs(y)} = 1\nQuindi ${a} · ${inv} = ${a*inv} cade su 1 su un orologio da ${n} ore: "1 ÷ ${a}" è ${inv}.`};
  $('#hfgo').addEventListener('click',run);run()}

/* Ch5: zero products */
if($('#zpgo')){const run=()=>{const n=Math.floor(+$('#zpn').value);if(!(n>=2&&n<=60)){$('#zpout').textContent='Scegli un orologio da 2 a 60 ore.';return}
  const pairs=[];for(let a=1;a<n;a++)for(let b=a;b<n;b++)if((a*b)%n===0)pairs.push(`${a} × ${b}`);
  const prime=n>1&&[...Array(n).keys()].slice(2).every(d=>d*d>n||n%d);
  $('#zpout').textContent=pairs.length?`Su un orologio da ${n} ore questi prodotti cadono su 0:\n${pairs.slice(0,24).join(',  ')}${pairs.length>24?', …':''}\n${n} non è primo, quindi si spezza in fattori più piccoli.`:`Su un orologio da ${n} ore nessuna coppia di ore diverse da zero dà 0 moltiplicata.\n${prime?n+' è primo: per il Lemma 5.4, se '+n+' divide a × b, divide a oppure b.':''}`};
  $('#zpgo').addEventListener('click',run);run()}
})();
