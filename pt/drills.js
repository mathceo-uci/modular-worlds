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
const PW=n=>(n%2?'Ímpar':'Par').toLowerCase();
const N=s=>{const t=norm(s).replace(/,/g,'');return t===''?NaN:Number(t)};
const par=n=>n%2?'odd':'even';
const pw=(b,e,m)=>{let r=1;b%=m;while(e){if(e&1)r=r*b%m;b=b*b%m;e>>=1}return r};
const ladder=(b,e,n)=>{const S=[];let v=b%n;for(let i=0;(1<<i)<=e;i++){S.push(`${b}^${1<<i} ≡ ${v}`);v=v*v%n}return S.join(', ')+`; ${e} = `+[...Array(S.length).keys()].filter(i=>e>>i&1).map(i=>1<<i).join(' + ')};
const euclidSteps=(a,b)=>{const L=[];while(b){L.push(`${a} = ${Math.floor(a/b)} · ${b} + ${a%b}`);[a,b]=[b,a%b]}return [a,L]};

const SK=[
{ch:'ch0',t:'Par ou ímpar?',gen(){const a=R(11,999),b=R(11,999),c=R(11,999);const v=a*b+c;
  return {q:`Diga se ${a} · ${b} + ${c} é par ou ímpar, sem multiplicar. Digite even (par) ou odd (ímpar).`,f:[['even (par) ou odd (ímpar)','',1]],ok:x=>norm(x[0])===par(v),
  sol:`${a} é ${PW(a)}, ${b} é ${PW(b)}, então o produto é ${PW(a*b)}.\n${PW(a*b)} + ${PW(c)} = ${PW(v)}.\n(Conferindo: ${v.toLocaleString('en-US')}.)`}}},
{ch:'ch0',t:'Conte os divisores',gen(){const n=pick([R(12,150),R(12,150),pick([16,25,36,49,64,81,100,121,144])]);const d=divs(n);
  return {q:`Quantos divisores positivos ${n} tem?`,f:[['divisors','']],ok:x=>N(x[0])===d.length,
  sol:`Pares d · (${n}/d): ${d.filter(k=>k*k<=n).map(k=>k*k===n?`${k} · ${k}`:`${k} · ${n/k}`).join(', ')}\n${d.length} divisores${d.length%2?`, odd: ${n} é um quadrado`:''}.`}}},
{ch:'ch1',t:'O algoritmo da divisão',gen(){const b=R(3,12),a=R(-150,150);const q=Math.floor(a/b),r=a-q*b;
  return {q:`Divida ${a} por ${b}: encontre q e r com ${a} = q · ${b} + r e 0 ≤ r < ${b}.`,f:[['q',''],['r','']],ok:x=>N(x[0])===q&&N(x[1])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${b} + ${r}${a<0?'\n(Para um número negativo, desça até o múltiplo anterior de '+b+' para que r não fique negativo.)':''}`}}},
{ch:'ch1',t:'É um peso de água?',gen(){const n=R(9,400);const yes=n%4===1;
  return {q:`Diga se ${n} é um peso de água em Mojadito (no Livro: 9, 13, 17, …). Digite yes (sim) ou no (não).`,f:[['yes (sim) ou no (não)','',1]],ok:x=>norm(x[0])===(yes?'yes':'no'),
  sol:`${n} = 4 · ${Math.floor(n/4)} + ${n%4}: resto ${n%4}.\n`+(yes?`Sim. Cada hidrogênio pesa (${n} − 5)/2 = ${(n-5)/2}.`:`Não: pesos de água deixam resto 1.`)}}},
{ch:'ch2',t:'mdc e mmc',gen(){const g=pick([1,2,3,4,6,5]);const a=g*R(2,15),b=g*R(2,15);
  return {q:`Encontre mdc(${a}, ${b}) e mmc(${a}, ${b}).`,f:[['gcd',''],['lcm','']],ok:x=>N(x[0])===gcd(a,b)&&N(x[1])===a*b/gcd(a,b),
  sol:`gcd(${a}, ${b}) = ${gcd(a,b)}\nmmc = ${a} · ${b} / ${gcd(a,b)} = ${a*b/gcd(a,b)}`}}},
{ch:'ch2',t:'Os Livros se encontram?',gen(){const d=R(2,12),e=R(2,12),s=R(1,12),t=R(1,12);const l=d*e/gcd(d,e);let first=null;
  for(let w=Math.max(s,t);w<Math.max(s,t)+l+1;w++)if(w>=s&&w>=t&&(w-s)%d===0&&(w-t)%e===0){first=w;break}
  return {q:`Livros (início ${s}, passo ${d}) e (início ${t}, passo ${e}): digite o primeiro peso em comum, ou never (nunca).`,f:[['primeiro peso em comum ou never (nunca)','',1]],ok:x=>first===null?norm(x[0])==='never':N(x[0])===first,
  sol:`gcd(${d}, ${e}) = ${gcd(d,e)} e os inícios diferem em ${Math.abs(s-t)}.\n`+(first===null?`${gcd(d,e)} não divide ${Math.abs(s-t)}: nunca (Teorema 2.3).`:`Eles se encontram em ${first}, e depois a cada mmc = ${l}: ${first}, ${first+l}, ${first+2*l}, …`)}}},
{ch:'ch3',t:"Algoritmo de Euclides",gen(){const g=pick([1,1,2,3,7,11,13]);let a=g*R(10,90),b=g*R(10,90);if(a<b)[a,b]=[b,a];if(a===b)a+=g;
  const [G,L]=euclidSteps(a,b);return {q:`Use o algoritmo de Euclides para achar mdc(${a}, ${b}).`,f:[['gcd','']],ok:x=>N(x[0])===G,sol:L.join('\n')+`\nmdc = ${G}`}}},
{ch:'ch3',t:'Coeficientes de Bézout',gen(){let a=R(20,300),b=R(20,300);if(a===b)b++;const [g,x,y]=egcd(a,b);
  return {q:`Encontre inteiros x e y com ${a}x + ${b}y = mdc(${a}, ${b}) = ${g}.`,f:[['x',''],['y','']],ok:v=>Number.isInteger(N(v[0]))&&Number.isInteger(N(v[1]))&&a*N(v[0])+b*N(v[1])===g,
  sol:euclidSteps(Math.max(a,b),Math.min(a,b))[1].join('\n')+`\nFaça o caminho de volta: ${a} · (${x}) + ${b} · (${y}) = ${g}.\nOutras respostas: x + ${b/g}t, y − ${a/g}t.`}}},
{ch:'ch4',t:'Soluções não negativas',gen(){let a=R(2,9),b=R(2,11);while(gcd(a,b)>1)b++;const c=R(a*b,4*a*b);const sols=[];for(let y=0;y*b<=c;y++)if((c-y*b)%a===0)sols.push([(c-y*b)/a,y]);
  return {q:`Quantas soluções a equação ${a}x + ${b}y = ${c} tem com x, y ≥ 0?`,f:[['quantas','']],ok:v=>N(v[0])===sols.length,
  sol:sols.length?`As soluções: ${sols.map(([x,y])=>`(${x}, ${y})`).join(', ')}.\nSoluções consecutivas diferem por (${b}, −${a}) (Teorema 4.2).`:'Nenhuma.'}}},
{ch:'ch4',t:'O maior pedágio impossível de pagar',gen(){let a=R(3,12),b=R(3,15);while(gcd(a,b)>1||a===b)b++;
  return {q:`Com moedas de ${a} e ${b} apenas, qual é o maior pedágio que você não consegue pagar?`,f:[['maior pedágio','']],ok:v=>N(v[0])===a*b-a-b,
  sol:`gcd(${a}, ${b}) = 1, então o Corolário 4.4 dá ${a} · ${b} − ${a} − ${b} = ${a*b-a-b}.\nAo todo, há (${a} − 1)(${b} − 1)/2 = ${(a-1)*(b-1)/2} pedágios impossíveis de pagar.`}}},
{ch:'ch5',t:'Menor fator primo',gen(){const n=pick([R(100,999),R(100,999)*1,pick([7,11,13,17,19,23,29,31])*pick([11,13,17,19,23,29,31,37])]);const p=fac(n)[0][0];
  return {q:`Qual é o menor fator primo de ${n}? (Se ${n} for primo, digite ${n}.)`,f:[['prime','']],ok:v=>N(v[0])===p,
  sol:`Teste os primos até √${n} ≈ ${Math.sqrt(n).toFixed(1)}.\n`+(p===n?`Nenhum deles divide: ${n} é primo.`:`${p} divide: ${n} = ${p} · ${n/p}.`)}}},
{ch:'ch5',t:'Fatore',gen(){let n=1;const ps=[2,2,2,3,3,5,7,11,13];const k=R(3,5);for(let i=0;i<k;i++)n*=pick(ps);if(n<20)n*=pick([3,5,7]);const f=fac(n);
  return {q:`Fatore ${n} em primos. Digite assim: 2^3 * 3 * 5 (ou 2 2 2 3 5).`,f:[['factorization','',1]],ok:v=>{const t=norm(v[0]).replace(/[·×x]/g,'*');let prod=1;const parts=t.split(/[*\s]+/).filter(Boolean);if(!parts.length)return false;
    for(const p of parts){const m=p.match(/^(\d+)(?:\^(\d+))?$/);if(!m)return false;const b=+m[1],e=m[2]?+m[2]:1;if(!isP(b))return false;prod*=Math.pow(b,e)}return prod===n},
  sol:`${n} = ${fstr(f)}\nEle tem ${f.reduce((a,[,e])=>a*(e+1),1)} divisores (Corolário 5.6).`}}},
{ch:'ch6',t:'Coloque no relógio',gen(){const m=R(5,13),a=pick([R(-300,-1),R(20,5000)]);const r=((a%m)+m)%m;const q=(a-r)/m;
  return {q:`Onde cai ${a} no relógio de ${m}? Dê a marca de 0 a ${m-1}.`,f:[['marca no relógio','']],ok:x=>N(x[0])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${m} + ${r}, então ${a} ≡ ${r} (mod ${m}) (Teorema 6.1).`}}},
{ch:'ch6',t:'Encontre o inverso',gen(){const m=pick([7,9,10,11,12,13,14,15,17,20,21,26]);const a=R(2,m-1);const g=gcd(a,m);const x=g===1?((egcd(a,m)[1]%m)+m)%m:null;
  return {q:`Encontre o inverso de ${a} no relógio de ${m} (uma marca x de 1 a ${m-1} com ${a}x ≡ 1), ou digite nenhum.`,f:[['x ou nenhum','',1]],ok:v=>x===null?['none','ninguno','ninguna','nessuno','nenhum','nenhuma'].includes(norm(v[0])):N(v[0])===x,
  sol:x===null?`gcd(${a}, ${m}) = ${g}, não 1, então ${a} não tem inverso mod ${m} (Teorema 6.5).`:`gcd(${a}, ${m}) = 1, então o inverso existe (Teorema 6.5).\n${a} · ${x} = ${a*x} = ${Math.floor(a*x/m)} · ${m} + 1, então ${a}⁻¹ ≡ ${x} (mod ${m}).`}}},
{ch:'ch6',t:'Abra o portão',gen(){const m=pick([8,9,10,12,14,15,18,20]);const a=R(2,m-1),b=R(0,m-1);const g=gcd(a,m);const sols=[];for(let x=0;x<m;x++)if((a*x-b)%m===0)sols.push(x);
  return {q:`Quantas marcas x do relógio de ${m} resolvem ${a}x ≡ ${b} (mod ${m})? Digite 0 se não houver nenhuma.`,f:[['número de soluções','']],ok:v=>N(v[0])===sols.length,
  sol:`gcd(${a}, ${m}) = ${g}. `+(b%g?`${g} não divide ${b}, então não há soluções (Teorema 6.7).`:`${g} divide ${b}, então há exatamente ${g} soluções (Teorema 6.7): ${sols.join(', ')}.`)}}},
{ch:'ch7',t:'Leia dois relógios',gen(){const ps=[[3,5],[4,7],[5,6],[3,8],[7,9],[4,9],[5,8],[4,6],[6,10],[6,9],[8,12]];const [m,n]=pick(ps);const a=R(0,m-1),b=R(0,n-1);const g=gcd(m,n),L=m*n/g;let x=null;for(let t=0;t<L;t++)if(t%m===a&&t%n===b){x=t;break}
  return {q:`Encontre o menor x ≥ 0 com x ≡ ${a} (mod ${m}) e x ≡ ${b} (mod ${n}), ou digite never (nunca).`,f:[['x ou never (nunca)','',1]],ok:v=>x===null?norm(v[0])==='never':N(v[0])===x,
  sol:`gcd(${m}, ${n}) = ${g}`+(x===null?`, e ${g} não divide ${a} − ${b}: nunca (Teorema 7.3).`:`, que divide ${a} − ${b}.\nListe x ≡ ${b} (mod ${n}): ${Array.from({length:Math.min(8,L/n)},(_,i)=>b+i*n).join(', ')}, …\nO primeiro ≡ ${a} (mod ${m}) é ${x}. Todas as soluções: x ≡ ${x} (mod ${L}).`)}}},
{ch:'ch7',t:'Quantos pares acontecem?',gen(){const m=pick([4,6,8,9,10,12,14,15]),n=pick([6,9,10,12,15,20,21]);const g=gcd(m,n);
  return {q:`Uma torre tem um mostrador de ${m} marcas e outro de ${n} marcas, ambos começando em 0 e avançando uma marca por dia. Quantos dos ${m*n} pares de marcas chegam a aparecer?`,f:[['pairs','']],ok:v=>N(v[0])===m*n/g,
  sol:`Só podem acontecer os pares que concordam mod mdc(${m}, ${n}) = ${g} — e todos eles acontecem (Teorema 7.3).\n${m} · ${n} / ${g} = ${m*n/g} = mmc(${m}, ${n}).`}}},
{ch:'ch8',t:'Encolha o expoente',gen(){const p=pick([5,7,11,13,17,19,23]);let a=R(2,p-1);const k=R(100,9999);const r=k%(p-1);let v=1;for(let i=0;i<r;i++)v=v*a%p;
  return {q:`Encontre ${a}^${k} mod ${p}.`,f:[['answer','']],ok:x=>N(x[0])===v,
  sol:`${p} é primo e não divide ${a}, então os expoentes vivem no relógio de ${p-1} (Corolário 8.4).\n${k} = ${Math.floor(k/(p-1))} · ${p-1} + ${r}, então ${a}^${k} ≡ ${a}^${r} ≡ ${v} (mod ${p}).`}}},
{ch:'ch8',t:'Encontre a ordem',gen(){const p=pick([7,11,13,17,19]);const a=R(2,p-1);let k=1,v=a%p;const L=[v];while(v!==1){v=v*a%p;k++;L.push(v)}
  return {q:`Encontre ord_${p}(${a}): o menor k ≥ 1 com ${a}^k ≡ 1 (mod ${p}).`,f:[['order','']],ok:x=>N(x[0])===k,
  sol:`Potências de ${a} mod ${p}: ${L.join(', ')}\nEntão a ordem é ${k}, um divisor de ${p} − 1 = ${p-1}.`}}},
{ch:'ch8',t:'Conte as unidades',gen(){const m=pick([R(10,99),pick([36,45,60,72,84,96,100,120,144])]);const f=fac(m);const ph=f.reduce((t,[p,e])=>t*(p-1)*Math.pow(p,e-1),1);
  return {q:`Calcule φ(${m}).`,f:[['φ','']],ok:x=>N(x[0])===ph,
  sol:`${m} = ${fstr(f)}\nφ(${m}) = ${f.map(([p,e])=>e>1?`(${p}${sup(e)} − ${p}${sup(e-1)})`:`(${p} − 1)`).join(' · ')} = ${ph} (Teorema 8.6)`}}},
{ch:'ch9',t:'Tranque uma mensagem',gen(){let p,q;do{p=pick([11,13,17,19,23,29,31]);q=pick([11,13,17,19,23,29,31,37,41])}while(p===q);const n=p*q,ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17])}while(gcd(e,ph)!==1);const m=R(2,n-1);const c=pw(m,e,n);
  return {q:`O cadeado público é (n, e) = (${n}, ${e}). Tranque a mensagem m = ${m}: calcule ${m}^${e} mod ${n}.`,f:[['locked','']],ok:x=>N(x[0])===c,
  sol:`Eleve ao quadrado e multiplique mod ${n}: ${ladder(m,e,n)}
Então a mensagem trancada é ${c}.`}}},
{ch:'ch9',t:'Faça a chave',gen(){let p,q;do{p=pick([5,7,11,13,17,19,23]);q=pick([5,7,11,13,17,19,23,29,31])}while(p===q);const ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17,19,23])}while(gcd(e,ph)!==1||e>=ph);const d=((egcd(e,ph)[1]%ph)+ph)%ph;
  return {q:`p = ${p}, q = ${q}, e = ${e}. Encontre a chave privada d: o número de 1 a φ(n) com e · d ≡ 1 (mod φ(n)).`,f:[['d','']],ok:x=>N(x[0])===d,
  sol:`φ(n) = (${p} − 1)(${q} − 1) = ${ph}.
Euclides de trás para frente dá d = ${d}: ${e} · ${d} = ${e*d} = ${Math.floor(e*d/ph)} · ${ph} + 1 (Proposição 9.3).`}}},
{ch:'ch9',t:'Quebre n com φ',gen(){let p,q;do{p=pick([31,37,41,43,47,53,59,61,67,71]);q=pick([73,79,83,89,97,101,103,107,109,113])}while(p===q);const n=p*q,ph=(p-1)*(q-1);
  return {q:`n = ${n} e φ(n) = ${ph}. Encontre os dois primos (o menor primeiro).`,f:[['p',''],['q','']],ok:x=>N(x[0])===p&&N(x[1])===q,
  sol:`p + q = n − φ(n) + 1 = ${n} − ${ph} + 1 = ${p+q}, e p · q = ${n}.
Então p e q são as raízes de x² − ${p+q}x + ${n}: ${p} e ${q} (Proposição 9.4).`}}},
{ch:'ch9',t:'Primo compartilhado',gen(){const P=[101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199];const s=pick(P);let a,b;do{a=pick(P);b=pick(P)}while(a===s||b===s||a===b);const n1=s*a,n2=s*b;const [g,L]=euclidSteps(Math.max(n1,n2),Math.min(n1,n2));
  return {q:`Dois cadeados afixados: n₁ = ${n1} e n₂ = ${n2}. Encontre mdc(n₁, n₂), o primo que eles compartilham.`,f:[['gcd','']],ok:x=>N(x[0])===g,
  sol:`${L.join('\n')}
Então mdc = ${g}, e os dois cadeados se quebram: ${n1} = ${g} · ${n1/g}, ${n2} = ${g} · ${n2/g} (Proposição 9.6).`}}},
{ch:'ch10',t:'Decomponha em dois quadrados',gen(){const P=[5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197];const p=pick(P);let a=1;while(Math.round(Math.sqrt(p-a*a))**2!==p-a*a)a++;const b=Math.round(Math.sqrt(p-a*a));
  return {q:`${p} é um primo do Livro. Escreva ${p} = a² + b² com 0 < a < b.`,f:[['a',''],['b','']],ok:x=>N(x[0])===a&&N(x[1])===b,
  sol:`Teste b de cima para baixo: ${p} − b² tem que ser um quadrado.
${p} = ${a*a} + ${b*b} = ${a}² + ${b}² (Teorema 10.5; a decomposição é única pela Proposição 10.6).`}}},
{ch:'ch10',t:'Raiz quadrada de −1',gen(){const p=pick([5,13,17,29,37,41,53,61,73,89,97]);let x=1;while((x*x+1)%p)x++;
  return {q:`Encontre o menor x ≥ 1 com x² ≡ −1 (mod ${p}).`,f:[['x','']],ok:x0=>N(x0[0])===x,
  sol:`${p} ≡ 1 (mod 4), então existe uma raiz quadrada de −1 (Corolário 10.3).
${x}² = ${x*x} = ${(x*x+1)/p} · ${p} − 1, então ${x}² ≡ −1. A outra raiz é ${p} − ${x} = ${p-x}.`}}},
{ch:'ch10',t:'Conte as decomposições',gen(){const n=pick([R(20,200),pick([25,50,65,85,125,130,145,169,185,200,221,325])]);const L=[];for(let a=0;2*a*a<=n;a++){const b=Math.round(Math.sqrt(n-a*a));if(b*b===n-a*a)L.push([a,b])}const f=fac(n);
  return {q:`De quantas maneiras dá para escrever ${n} = a² + b² com 0 ≤ a ≤ b? (Digite 0 se não houver nenhuma.)`,f:[['ways','']],ok:x=>N(x[0])===L.length,
  sol:`${n} = ${fstr(f)}.
`+(L.length?L.map(([a,b])=>`${n} = ${a}² + ${b}²`).join('\n'):`Um primo ≡ 3 (mod 4) aparece com expoente ímpar, então não há decomposição (Teorema 10.7).`)}}}];

document.querySelectorAll('.skills').forEach(box=>{
  SK.filter(s=>s.ch===box.dataset.ch).forEach((s,si)=>{
    const id=s.ch+'-'+si,card=document.createElement('article');card.className='skill';card.setAttribute('aria-labelledby',id+'-h');
    card.innerHTML=`<h3 id="${id}-h">${s.t}</h3><p class="pq" aria-live="polite"></p><div class="flds"></div><div class="btns"><button class="primary ck">Conferir</button><button class="nw">Novo problema</button><button class="sh">Mostrar solução</button></div><div class="fb" aria-live="polite"></div><div class="sol" hidden></div><div class="streak"></div>`;
    box.appendChild(card);let P=null,streak=0,shown=false;
    const $=sel=>card.querySelector(sel);
    const fresh=()=>{P=s.gen();shown=false;$('.pq').textContent=P.q;$('.flds').innerHTML=P.f.map(([l,,w],i)=>`<label>${l}<input class="${w?'wide':''}" id="${id}-i${i}" autocomplete="off"></label>`).join('');
      $('.fb').textContent='';$('.fb').className='fb';$('.sol').hidden=true;$('.sol').textContent='';
      card.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')check()}))};
    const check=()=>{const vals=[...card.querySelectorAll('.flds input')].map(i=>i.value);if(vals.some(v=>v.trim()==='')){$('.fb').className='fb';$('.fb').textContent='Preencha todas as caixas primeiro.';return}
      if(P.ok(vals)){if(!shown)streak++;$('.fb').className='fb ok';$('.fb').textContent='✓ Correto! Aperte Novo problema para ganhar outro.'}
      else{streak=0;$('.fb').className='fb no';$('.fb').textContent='✗ Ainda não. Tente de novo ou mostre a solução.'}
      $('.streak').textContent=streak?`Sequência: ${streak}`+(streak>=5?' · pronto para a próxima carta':''):''};
    $('.ck').onclick=check;$('.nw').onclick=fresh;$('.sh').onclick=()=>{shown=true;$('.sol').hidden=false;$('.sol').textContent=P.sol};
    fresh()})});
})();
