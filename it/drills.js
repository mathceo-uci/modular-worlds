/* Practice Deck drills (Modular Worlds) */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const egcd=(a,b)=>{if(b===0)return[a,1,0];const[g,x,y]=egcd(b,a%b);return[g,y,x-Math.floor(a/b)*y]};
const isP=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const fac=n=>{const f=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)f.push([p,e])}if(n>1)f.push([n,1]);return f};
const sup=e=>String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const fstr=f=>f.map(([p,e])=>e>1?p+sup(e):String(p)).join(' · ');
const divs=n=>{const d=[];for(let k=1;k<=n;k++)if(n%k===0)d.push(k);return d};
const SYN={'sí':'yes',si:'yes','sì':'yes',sim:'yes','não':'no',nao:'no',par:'even',pari:'even',impar:'odd','ímpar':'odd',dispari:'odd',nunca:'never',mai:'never',jamás:'never'}; // i18n:skip (answers typed in any edition)
const norm=s=>{const t=String(s).trim().toLowerCase().replace(/[−–]/g,'-');return SYN[t]||t;};
const PW=n=>(n%2?'Dispari':'Pari').toLowerCase();
const N=s=>{const t=norm(s).replace(/,/g,'');return t===''?NaN:Number(t)};
const par=n=>n%2?'odd':'even';
const pw=(b,e,m)=>{let r=1;b%=m;while(e){if(e&1)r=r*b%m;b=b*b%m;e>>=1}return r};
const ladder=(b,e,n)=>{const S=[];let v=b%n;for(let i=0;(1<<i)<=e;i++){S.push(`${b}^${1<<i} ≡ ${v}`);v=v*v%n}return S.join(', ')+`; ${e} = `+[...Array(S.length).keys()].filter(i=>e>>i&1).map(i=>1<<i).join(' + ')};
const euclidSteps=(a,b)=>{const L=[];while(b){L.push(`${a} = ${Math.floor(a/b)} · ${b} + ${a%b}`);[a,b]=[b,a%b]}return [a,L]};

const SK=[
{ch:'ch0',t:'Pari o dispari?',gen(){const a=R(11,999),b=R(11,999),c=R(11,999);const v=a*b+c;
  return {q:`Il numero ${a} · ${b} + ${c} è pari o dispari? Decidi senza moltiplicare. Rispondi in inglese: even (pari) o odd (dispari).`,f:[['even (pari) o odd (dispari)','',1]],ok:x=>norm(x[0])===par(v),
  sol:`${a} è ${PW(a)}, ${b} è ${PW(b)}, quindi il prodotto è ${PW(a*b)}.\n${PW(a*b)} + ${PW(c)} = ${PW(v)}.\n(Verifica: ${v.toLocaleString('en-US')}.)`}}},
{ch:'ch0',t:'Conta i divisori',gen(){const n=pick([R(12,150),R(12,150),pick([16,25,36,49,64,81,100,121,144])]);const d=divs(n);
  return {q:`Quanti divisori positivi ha ${n} in tutto?`,f:[['divisors','']],ok:x=>N(x[0])===d.length,
  sol:`Coppie d · (${n}/d): ${d.filter(k=>k*k<=n).map(k=>k*k===n?`${k} · ${k}`:`${k} · ${n/k}`).join(', ')}\n${d.length} divisori${d.length%2?`, odd: ${n} è un quadrato`:''}.`}}},
{ch:'ch1',t:'L\'algoritmo della divisione',gen(){const b=R(3,12),a=R(-150,150);const q=Math.floor(a/b),r=a-q*b;
  return {q:`Dividi ${a} per ${b}: trova q e r con ${a} = q · ${b} + r e 0 ≤ r < ${b}.`,f:[['q',''],['r','']],ok:x=>N(x[0])===q&&N(x[1])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${b} + ${r}${a<0?'\n(Per un numero negativo, scendi al multiplo di '+b+' precedente, così r non è negativo.)':''}`}}},
{ch:'ch1',t:'È un peso d\'acqua?',gen(){const n=R(9,400);const yes=n%4===1;
  return {q:`Il numero ${n} è un peso d'acqua a Mojadito (nel Libro 9, 13, 17, …)? Rispondi in inglese: yes (sì) o no.`,f:[['yes (sì) o no','',1]],ok:x=>norm(x[0])===(yes?'yes':'no'),
  sol:`${n} = 4 · ${Math.floor(n/4)} + ${n%4}: resto ${n%4}.\n`+(yes?`Sì. Ogni idrogeno pesa (${n} − 5)/2 = ${(n-5)/2}.`:`No: i pesi d'acqua danno resto 1.`)}}},
{ch:'ch2',t:'MCD e mcm',gen(){const g=pick([1,2,3,4,6,5]);const a=g*R(2,15),b=g*R(2,15);
  return {q:`Trova MCD(${a}, ${b}) e mcm(${a}, ${b}).`,f:[['gcd',''],['lcm','']],ok:x=>N(x[0])===gcd(a,b)&&N(x[1])===a*b/gcd(a,b),
  sol:`gcd(${a}, ${b}) = ${gcd(a,b)}\nmcm = ${a} · ${b} / ${gcd(a,b)} = ${a*b/gcd(a,b)}`}}},
{ch:'ch2',t:'I Libri si incontrano?',gen(){const d=R(2,12),e=R(2,12),s=R(1,12),t=R(1,12);const l=d*e/gcd(d,e);let first=null;
  for(let w=Math.max(s,t);w<Math.max(s,t)+l+1;w++)if(w>=s&&w>=t&&(w-s)%d===0&&(w-t)%e===0){first=w;break}
  return {q:`Libri (inizio ${s}, passo ${d}) e (inizio ${t}, passo ${e}): scrivi il loro primo peso in comune, oppure never (mai).`,f:[['primo peso in comune o never (mai)','',1]],ok:x=>first===null?norm(x[0])==='never':N(x[0])===first,
  sol:`gcd(${d}, ${e}) = ${gcd(d,e)} e gli inizi differiscono di ${Math.abs(s-t)}.\n`+(first===null?`${gcd(d,e)} non divide ${Math.abs(s-t)}: never, mai (Teorema 2.3).`:`Si incontrano a ${first}, poi ogni mcm = ${l}: ${first}, ${first+l}, ${first+2*l}, …`)}}},
{ch:'ch3',t:"L'algoritmo di Euclide",gen(){const g=pick([1,1,2,3,7,11,13]);let a=g*R(10,90),b=g*R(10,90);if(a<b)[a,b]=[b,a];if(a===b)a+=g;
  const [G,L]=euclidSteps(a,b);return {q:`Usa l'algoritmo di Euclide per trovare MCD(${a}, ${b}).`,f:[['gcd','']],ok:x=>N(x[0])===G,sol:L.join('\n')+`\nMCD = ${G}`}}},
{ch:'ch3',t:'Coefficienti di Bézout',gen(){let a=R(20,300),b=R(20,300);if(a===b)b++;const [g,x,y]=egcd(a,b);
  return {q:`Trova interi x e y con ${a}x + ${b}y = MCD(${a}, ${b}) = ${g}.`,f:[['x',''],['y','']],ok:v=>Number.isInteger(N(v[0]))&&Number.isInteger(N(v[1]))&&a*N(v[0])+b*N(v[1])===g,
  sol:euclidSteps(Math.max(a,b),Math.min(a,b))[1].join('\n')+`\nPercorrilo all'indietro: ${a} · (${x}) + ${b} · (${y}) = ${g}.\nAltre risposte: x + ${b/g}t, y − ${a/g}t.`}}},
{ch:'ch4',t:'Soluzioni non negative',gen(){let a=R(2,9),b=R(2,11);while(gcd(a,b)>1)b++;const c=R(a*b,4*a*b);const sols=[];for(let y=0;y*b<=c;y++)if((c-y*b)%a===0)sols.push([(c-y*b)/a,y]);
  return {q:`Quante soluzioni ha ${a}x + ${b}y = ${c} con x, y ≥ 0?`,f:[['quante','']],ok:v=>N(v[0])===sols.length,
  sol:sols.length?`Le soluzioni: ${sols.map(([x,y])=>`(${x}, ${y})`).join(', ')}.\nQuelle consecutive differiscono di (${b}, −${a}) (Teorema 4.2).`:'Nessuna.'}}},
{ch:'ch4',t:'Il più grande pedaggio non pagabile',gen(){let a=R(3,12),b=R(3,15);while(gcd(a,b)>1||a===b)b++;
  return {q:`Con monete da ${a} e ${b} e basta, qual è il pedaggio più grande che non puoi pagare?`,f:[['pedaggio più grande','']],ok:v=>N(v[0])===a*b-a-b,
  sol:`gcd(${a}, ${b}) = 1, quindi il Corollario 4.4 dà ${a} · ${b} − ${a} − ${b} = ${a*b-a-b}.\nIn tutto ci sono (${a} − 1)(${b} − 1)/2 = ${(a-1)*(b-1)/2} pedaggi non pagabili.`}}},
{ch:'ch5',t:'Il più piccolo fattore primo',gen(){const n=pick([R(100,999),R(100,999)*1,pick([7,11,13,17,19,23,29,31])*pick([11,13,17,19,23,29,31,37])]);const p=fac(n)[0][0];
  return {q:`Qual è il più piccolo fattore primo di ${n}? (Se ${n} è primo, scrivi ${n}.)`,f:[['prime','']],ok:v=>N(v[0])===p,
  sol:`Testa i primi fino a √${n} ≈ ${Math.sqrt(n).toFixed(1)}.\n`+(p===n?`Nessuno lo divide: ${n} è primo.`:`${p} lo divide: ${n} = ${p} · ${n/p}.`)}}},
{ch:'ch5',t:'Fattorizza',gen(){let n=1;const ps=[2,2,2,3,3,5,7,11,13];const k=R(3,5);for(let i=0;i<k;i++)n*=pick(ps);if(n<20)n*=pick([3,5,7]);const f=fac(n);
  return {q:`Fattorizza ${n} in primi. Scrivilo così: 2^3 * 3 * 5 (oppure 2 2 2 3 5).`,f:[['factorization','',1]],ok:v=>{const t=norm(v[0]).replace(/[·×x]/g,'*');let prod=1;const parts=t.split(/[*\s]+/).filter(Boolean);if(!parts.length)return false;
    for(const p of parts){const m=p.match(/^(\d+)(?:\^(\d+))?$/);if(!m)return false;const b=+m[1],e=m[2]?+m[2]:1;if(!isP(b))return false;prod*=Math.pow(b,e)}return prod===n},
  sol:`${n} = ${fstr(f)}\nHa ${f.reduce((a,[,e])=>a*(e+1),1)} divisori (Corollario 5.6).`}}},
{ch:'ch6',t:'Mettilo sull\'orologio',gen(){const m=R(5,13),a=pick([R(-300,-1),R(20,5000)]);const r=((a%m)+m)%m;const q=(a-r)/m;
  return {q:`Dove cade ${a} sull'orologio da ${m}? Scrivi la tacca da 0 a ${m-1}.`,f:[['tacca sull\'orologio','']],ok:x=>N(x[0])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${m} + ${r}, quindi ${a} ≡ ${r} (mod ${m}) (Teorema 6.1).`}}},
{ch:'ch6',t:'Trova l\'inverso',gen(){const m=pick([7,9,10,11,12,13,14,15,17,20,21,26]);const a=R(2,m-1);const g=gcd(a,m);const x=g===1?((egcd(a,m)[1]%m)+m)%m:null;
  return {q:`Trova l'inverso di ${a} sull'orologio da ${m} (una tacca x da 1 a ${m-1} con ${a}x ≡ 1), oppure scrivi nessuno.`,f:[['x o nessuno','',1]],ok:v=>x===null?['none','ninguno','ninguna','nessuno','nenhum','nenhuma'].includes(norm(v[0])):N(v[0])===x,
  sol:x===null?`gcd(${a}, ${m}) = ${g}, non 1, quindi ${a} non ha inverso mod ${m} (Teorema 6.5).`:`gcd(${a}, ${m}) = 1, quindi l'inverso esiste (Teorema 6.5).\n${a} · ${x} = ${a*x} = ${Math.floor(a*x/m)} · ${m} + 1, quindi ${a}⁻¹ ≡ ${x} (mod ${m}).`}}},
{ch:'ch6',t:'Apri la porta',gen(){const m=pick([8,9,10,12,14,15,18,20]);const a=R(2,m-1),b=R(0,m-1);const g=gcd(a,m);const sols=[];for(let x=0;x<m;x++)if((a*x-b)%m===0)sols.push(x);
  return {q:`Quante tacche x dell'orologio da ${m} risolvono ${a}x ≡ ${b} (mod ${m})? Scrivi 0 se non ce ne sono.`,f:[['numero di soluzioni','']],ok:v=>N(v[0])===sols.length,
  sol:`gcd(${a}, ${m}) = ${g}. `+(b%g?`${g} non divide ${b}, quindi non ci sono soluzioni (Teorema 6.7).`:`${g} divide ${b}, quindi ci sono esattamente ${g} soluzioni (Teorema 6.7): ${sols.join(', ')}.`)}}},
{ch:'ch7',t:'Leggi due orologi',gen(){const ps=[[3,5],[4,7],[5,6],[3,8],[7,9],[4,9],[5,8],[4,6],[6,10],[6,9],[8,12]];const [m,n]=pick(ps);const a=R(0,m-1),b=R(0,n-1);const g=gcd(m,n),L=m*n/g;let x=null;for(let t=0;t<L;t++)if(t%m===a&&t%n===b){x=t;break}
  return {q:`Trova il più piccolo x ≥ 0 con x ≡ ${a} (mod ${m}) e x ≡ ${b} (mod ${n}), oppure scrivi never (mai).`,f:[['x o never (mai)','',1]],ok:v=>x===null?norm(v[0])==='never':N(v[0])===x,
  sol:`gcd(${m}, ${n}) = ${g}`+(x===null?`, e ${g} non divide ${a} − ${b}: never, mai (Teorema 7.3).`:`, che divide ${a} − ${b}.\nElenca x ≡ ${b} (mod ${n}): ${Array.from({length:Math.min(8,L/n)},(_,i)=>b+i*n).join(', ')}, …\nIl primo ≡ ${a} (mod ${m}) è ${x}. Tutte le soluzioni: x ≡ ${x} (mod ${L}).`)}}},
{ch:'ch7',t:'Quante coppie compaiono?',gen(){const m=pick([4,6,8,9,10,12,14,15]),n=pick([6,9,10,12,15,20,21]);const g=gcd(m,n);
  return {q:`Una torre ha un quadrante da ${m} e un quadrante da ${n}, entrambi partono da 0 e avanzano di una tacca al giorno. Quante delle ${m*n} coppie di tacche compaiono prima o poi?`,f:[['pairs','']],ok:v=>N(v[0])===m*n/g,
  sol:`Possono comparire solo le coppie che concordano modulo MCD(${m}, ${n}) = ${g} e compaiono tutte (Teorema 7.3).\n${m} · ${n} / ${g} = ${m*n/g} = mcm(${m}, ${n}).`}}},
{ch:'ch8',t:'Rimpicciolisci l\'esponente',gen(){const p=pick([5,7,11,13,17,19,23]);let a=R(2,p-1);const k=R(100,9999);const r=k%(p-1);let v=1;for(let i=0;i<r;i++)v=v*a%p;
  return {q:`Trova ${a}^${k} mod ${p}.`,f:[['answer','']],ok:x=>N(x[0])===v,
  sol:`${p} è primo e non divide ${a}, quindi gli esponenti vivono sull'orologio da ${p-1} (Corollario 8.4).\n${k} = ${Math.floor(k/(p-1))} · ${p-1} + ${r}, quindi ${a}^${k} ≡ ${a}^${r} ≡ ${v} (mod ${p}).`}}},
{ch:'ch8',t:'Trova l\'ordine',gen(){const p=pick([7,11,13,17,19]);const a=R(2,p-1);let k=1,v=a%p;const L=[v];while(v!==1){v=v*a%p;k++;L.push(v)}
  return {q:`Trova ord_${p}(${a}): il più piccolo k ≥ 1 con ${a}^k ≡ 1 (mod ${p}).`,f:[['order','']],ok:x=>N(x[0])===k,
  sol:`Potenze di ${a} mod ${p}: ${L.join(', ')}\nQuindi l'ordine è ${k}, un divisore di ${p} − 1 = ${p-1}.`}}},
{ch:'ch8',t:'Conta le unità',gen(){const m=pick([R(10,99),pick([36,45,60,72,84,96,100,120,144])]);const f=fac(m);const ph=f.reduce((t,[p,e])=>t*(p-1)*Math.pow(p,e-1),1);
  return {q:`Calcola φ(${m}).`,f:[['φ','']],ok:x=>N(x[0])===ph,
  sol:`${m} = ${fstr(f)}\nφ(${m}) = ${f.map(([p,e])=>e>1?`(${p}${sup(e)} − ${p}${sup(e-1)})`:`(${p} − 1)`).join(' · ')} = ${ph} (Teorema 8.6)`}}},
{ch:'ch9',t:'Chiudi un messaggio',gen(){let p,q;do{p=pick([11,13,17,19,23,29,31]);q=pick([11,13,17,19,23,29,31,37,41])}while(p===q);const n=p*q,ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17])}while(gcd(e,ph)!==1);const m=R(2,n-1);const c=pw(m,e,n);
  return {q:`Il lucchetto pubblico è (n, e) = (${n}, ${e}). Chiudi il messaggio m = ${m}: trova ${m}^${e} mod ${n}.`,f:[['locked','']],ok:x=>N(x[0])===c,
  sol:`Eleva al quadrato e moltiplica mod ${n}: ${ladder(m,e,n)}
Quindi il messaggio chiuso è ${c}.`}}},
{ch:'ch9',t:'Costruisci la chiave',gen(){let p,q;do{p=pick([5,7,11,13,17,19,23]);q=pick([5,7,11,13,17,19,23,29,31])}while(p===q);const ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17,19,23])}while(gcd(e,ph)!==1||e>=ph);const d=((egcd(e,ph)[1]%ph)+ph)%ph;
  return {q:`p = ${p}, q = ${q}, e = ${e}. Trova la chiave privata d: il numero da 1 a φ(n) con e · d ≡ 1 (mod φ(n)).`,f:[['d','']],ok:x=>N(x[0])===d,
  sol:`φ(n) = (${p} − 1)(${q} − 1) = ${ph}.
Euclide all'indietro dà d = ${d}: ${e} · ${d} = ${e*d} = ${Math.floor(e*d/ph)} · ${ph} + 1 (Proposizione 9.3).`}}},
{ch:'ch9',t:'Spezza n con φ',gen(){let p,q;do{p=pick([31,37,41,43,47,53,59,61,67,71]);q=pick([73,79,83,89,97,101,103,107,109,113])}while(p===q);const n=p*q,ph=(p-1)*(q-1);
  return {q:`n = ${n} e φ(n) = ${ph}. Trova i due primi (prima il minore).`,f:[['p',''],['q','']],ok:x=>N(x[0])===p&&N(x[1])===q,
  sol:`p + q = n − φ(n) + 1 = ${n} − ${ph} + 1 = ${p+q}, e p · q = ${n}.
Quindi p e q sono le radici di x² − ${p+q}x + ${n}: ${p} e ${q} (Proposizione 9.4).`}}},
{ch:'ch9',t:'Primo condiviso',gen(){const P=[101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199];const s=pick(P);let a,b;do{a=pick(P);b=pick(P)}while(a===s||b===s||a===b);const n1=s*a,n2=s*b;const [g,L]=euclidSteps(Math.max(n1,n2),Math.min(n1,n2));
  return {q:`Due lucchetti affissi: n₁ = ${n1} e n₂ = ${n2}. Trova MCD(n₁, n₂), il primo che hanno in comune.`,f:[['gcd','']],ok:x=>N(x[0])===g,
  sol:`${L.join('\n')}
Quindi MCD = ${g}, ed entrambi i lucchetti si spezzano: ${n1} = ${g} · ${n1/g}, ${n2} = ${g} · ${n2/g} (Proposizione 9.6).`}}},
{ch:'ch10',t:'Scomponi in due quadrati',gen(){const P=[5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197];const p=pick(P);let a=1;while(Math.round(Math.sqrt(p-a*a))**2!==p-a*a)a++;const b=Math.round(Math.sqrt(p-a*a));
  return {q:`${p} è un primo del Libro. Scrivi ${p} = a² + b² con 0 < a < b.`,f:[['a',''],['b','']],ok:x=>N(x[0])===a&&N(x[1])===b,
  sol:`Prova b partendo dall’alto: ${p} − b² deve essere un quadrato.
${p} = ${a*a} + ${b*b} = ${a}² + ${b}² (Teorema 10.5; la scomposizione è unica per la Proposizione 10.6).`}}},
{ch:'ch10',t:'Radice quadrata di −1',gen(){const p=pick([5,13,17,29,37,41,53,61,73,89,97]);let x=1;while((x*x+1)%p)x++;
  return {q:`Trova il più piccolo x ≥ 1 con x² ≡ −1 (mod ${p}).`,f:[['x','']],ok:x0=>N(x0[0])===x,
  sol:`${p} ≡ 1 (mod 4), quindi esiste una radice quadrata di −1 (Corollario 10.3).
${x}² = ${x*x} = ${(x*x+1)/p} · ${p} − 1, quindi ${x}² ≡ −1. L’altra radice è ${p} − ${x} = ${p-x}.`}}},
{ch:'ch10',t:'Conta le scomposizioni',gen(){const n=pick([R(20,200),pick([25,50,65,85,125,130,145,169,185,200,221,325])]);const L=[];for(let a=0;2*a*a<=n;a++){const b=Math.round(Math.sqrt(n-a*a));if(b*b===n-a*a)L.push([a,b])}const f=fac(n);
  return {q:`In quanti modi si può scrivere ${n} = a² + b² con 0 ≤ a ≤ b? (Scrivi 0 se nessuno.)`,f:[['ways','']],ok:x=>N(x[0])===L.length,
  sol:`${n} = ${fstr(f)}.
`+(L.length?L.map(([a,b])=>`${n} = ${a}² + ${b}²`).join('\n'):`Un primo ≡ 3 (mod 4) compare con esponente dispari, quindi non c’è scomposizione (Teorema 10.7).`)}}}];

document.querySelectorAll('.skills').forEach(box=>{
  SK.filter(s=>s.ch===box.dataset.ch).forEach((s,si)=>{
    const id=s.ch+'-'+si,card=document.createElement('article');card.className='skill';card.setAttribute('aria-labelledby',id+'-h');
    card.innerHTML=`<h3 id="${id}-h">${s.t}</h3><p class="pq" aria-live="polite"></p><div class="flds"></div><div class="btns"><button class="primary ck">Verifica</button><button class="nw">Nuovo problema</button><button class="sh">Mostra la soluzione</button></div><div class="fb" aria-live="polite"></div><div class="sol" hidden></div><div class="streak"></div>`;
    box.appendChild(card);let P=null,streak=0,shown=false;
    const $=sel=>card.querySelector(sel);
    const fresh=()=>{P=s.gen();shown=false;$('.pq').textContent=P.q;$('.flds').innerHTML=P.f.map(([l,,w],i)=>`<label>${l}<input class="${w?'wide':''}" id="${id}-i${i}" autocomplete="off"></label>`).join('');
      $('.fb').textContent='';$('.fb').className='fb';$('.sol').hidden=true;$('.sol').textContent='';
      card.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')check()}))};
    const check=()=>{const vals=[...card.querySelectorAll('.flds input')].map(i=>i.value);if(vals.some(v=>v.trim()==='')){$('.fb').className='fb';$('.fb').textContent='Prima riempi tutte le caselle.';return}
      if(P.ok(vals)){if(!shown)streak++;$('.fb').className='fb ok';$('.fb').textContent='✓ Giusto! Premi Nuovo problema per un altro.'}
      else{streak=0;$('.fb').className='fb no';$('.fb').textContent='✗ Non ancora. Riprova, oppure mostra la soluzione.'}
      $('.streak').textContent=streak?`Serie: ${streak}`+(streak>=5?' · pronto per la prossima carta':''):''};
    $('.ck').onclick=check;$('.nw').onclick=fresh;$('.sh').onclick=()=>{shown=true;$('.sol').hidden=false;$('.sol').textContent=P.sol};
    fresh()})});
})();
