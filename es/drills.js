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
const PW=n=>(n%2?'Impar':'Par').toLowerCase();
const N=s=>{const t=norm(s).replace(/,/g,'');return t===''?NaN:Number(t)};
const par=n=>n%2?'odd':'even';
const pw=(b,e,m)=>{let r=1;b%=m;while(e){if(e&1)r=r*b%m;b=b*b%m;e>>=1}return r};
const ladder=(b,e,n)=>{const S=[];let v=b%n;for(let i=0;(1<<i)<=e;i++){S.push(`${b}^${1<<i} ≡ ${v}`);v=v*v%n}return S.join(', ')+`; ${e} = `+[...Array(S.length).keys()].filter(i=>e>>i&1).map(i=>1<<i).join(' + ')};
const euclidSteps=(a,b)=>{const L=[];while(b){L.push(`${a} = ${Math.floor(a/b)} · ${b} + ${a%b}`);[a,b]=[b,a%b]}return [a,L]};

const SK=[
{ch:'ch0',t:'¿Par o impar?',gen(){const a=R(11,999),b=R(11,999),c=R(11,999);const v=a*b+c;
  return {q:`¿Es ${a} · ${b} + ${c} par o impar? Decide sin multiplicar. Responde en inglés: even (par) u odd (impar).`,f:[['even (par) u odd (impar)','',1]],ok:x=>norm(x[0])===par(v),
  sol:`${a} es ${PW(a)}, ${b} es ${PW(b)}, así que el producto es ${PW(a*b)}.\n${PW(a*b)} + ${PW(c)} = ${PW(v)}.\n(Comprobación: ${v.toLocaleString('en-US')}.)`}}},
{ch:'ch0',t:'Cuenta los divisores',gen(){const n=pick([R(12,150),R(12,150),pick([16,25,36,49,64,81,100,121,144])]);const d=divs(n);
  return {q:`¿Cuántos divisores positivos tiene ${n} en total?`,f:[['divisors','']],ok:x=>N(x[0])===d.length,
  sol:`Parejas d · (${n}/d): ${d.filter(k=>k*k<=n).map(k=>k*k===n?`${k} · ${k}`:`${k} · ${n/k}`).join(', ')}\n${d.length} divisores${d.length%2?`, odd: ${n} es un cuadrado`:''}.`}}},
{ch:'ch1',t:'El algoritmo de la división',gen(){const b=R(3,12),a=R(-150,150);const q=Math.floor(a/b),r=a-q*b;
  return {q:`Divide ${a} entre ${b}: encuentra q y r con ${a} = q · ${b} + r y 0 ≤ r < ${b}.`,f:[['q',''],['r','']],ok:x=>N(x[0])===q&&N(x[1])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${b} + ${r}${a<0?'\n(Para un número negativo, baja hasta el siguiente múltiplo de '+b+' para que r no sea negativo.)':''}`}}},
{ch:'ch1',t:'¿Es un peso de agua?',gen(){const n=R(9,400);const yes=n%4===1;
  return {q:`¿Es ${n} un peso de agua en Mojadito (en el Libro 9, 13, 17, …)? Escribe sí o no.`,f:[['sí o no','',1]],ok:x=>norm(x[0])===(yes?'yes':'no'),
  sol:`${n} = 4 · ${Math.floor(n/4)} + ${n%4}: residuo ${n%4}.\n`+(yes?`Sí. Cada hidrógeno pesa (${n} − 5)/2 = ${(n-5)/2}.`:`No: los pesos de agua dejan residuo 1.`)}}},
{ch:'ch2',t:'mcd y mcm',gen(){const g=pick([1,2,3,4,6,5]);const a=g*R(2,15),b=g*R(2,15);
  return {q:`Encuentra mcd(${a}, ${b}) y mcm(${a}, ${b}).`,f:[['gcd',''],['lcm','']],ok:x=>N(x[0])===gcd(a,b)&&N(x[1])===a*b/gcd(a,b),
  sol:`gcd(${a}, ${b}) = ${gcd(a,b)}\nmcm = ${a} · ${b} / ${gcd(a,b)} = ${a*b/gcd(a,b)}`}}},
{ch:'ch2',t:'¿Se encuentran los Libros?',gen(){const d=R(2,12),e=R(2,12),s=R(1,12),t=R(1,12);const l=d*e/gcd(d,e);let first=null;
  for(let w=Math.max(s,t);w<Math.max(s,t)+l+1;w++)if(w>=s&&w>=t&&(w-s)%d===0&&(w-t)%e===0){first=w;break}
  return {q:`Libros (inicio ${s}, paso ${d}) y (inicio ${t}, paso ${e}): escribe su primer peso en común, o nunca.`,f:[['primer peso en común o nunca','',1]],ok:x=>first===null?norm(x[0])==='never':N(x[0])===first,
  sol:`gcd(${d}, ${e}) = ${gcd(d,e)} y los inicios difieren en ${Math.abs(s-t)}.\n`+(first===null?`${gcd(d,e)} no divide a ${Math.abs(s-t)}: nunca (Teorema 2.3).`:`Se encuentran en ${first}, y luego cada mcm = ${l}: ${first}, ${first+l}, ${first+2*l}, …`)}}},
{ch:'ch3',t:"El algoritmo de Euclides",gen(){const g=pick([1,1,2,3,7,11,13]);let a=g*R(10,90),b=g*R(10,90);if(a<b)[a,b]=[b,a];if(a===b)a+=g;
  const [G,L]=euclidSteps(a,b);return {q:`Usa el algoritmo de Euclides para encontrar mcd(${a}, ${b}).`,f:[['gcd','']],ok:x=>N(x[0])===G,sol:L.join('\n')+`\nmcd = ${G}`}}},
{ch:'ch3',t:'Coeficientes de Bézout',gen(){let a=R(20,300),b=R(20,300);if(a===b)b++;const [g,x,y]=egcd(a,b);
  return {q:`Encuentra enteros x e y con ${a}x + ${b}y = mcd(${a}, ${b}) = ${g}.`,f:[['x',''],['y','']],ok:v=>Number.isInteger(N(v[0]))&&Number.isInteger(N(v[1]))&&a*N(v[0])+b*N(v[1])===g,
  sol:euclidSteps(Math.max(a,b),Math.min(a,b))[1].join('\n')+`\nRecórrelo al revés: ${a} · (${x}) + ${b} · (${y}) = ${g}.\nOtras respuestas: x + ${b/g}t, y − ${a/g}t.`}}},
{ch:'ch4',t:'Soluciones no negativas',gen(){let a=R(2,9),b=R(2,11);while(gcd(a,b)>1)b++;const c=R(a*b,4*a*b);const sols=[];for(let y=0;y*b<=c;y++)if((c-y*b)%a===0)sols.push([(c-y*b)/a,y]);
  return {q:`¿Cuántas soluciones tiene ${a}x + ${b}y = ${c} con x, y ≥ 0?`,f:[['cuántas','']],ok:v=>N(v[0])===sols.length,
  sol:sols.length?`Las soluciones: ${sols.map(([x,y])=>`(${x}, ${y})`).join(', ')}.\nLas consecutivas difieren en (${b}, −${a}) (Teorema 4.2).`:'Ninguna.'}}},
{ch:'ch4',t:'El mayor peaje impagable',gen(){let a=R(3,12),b=R(3,15);while(gcd(a,b)>1||a===b)b++;
  return {q:`Con monedas de ${a} y ${b} solamente, ¿cuál es el mayor peaje que no puedes pagar?`,f:[['mayor peaje','']],ok:v=>N(v[0])===a*b-a-b,
  sol:`gcd(${a}, ${b}) = 1, así que el Corolario 4.4 da ${a} · ${b} − ${a} − ${b} = ${a*b-a-b}.\nHay (${a} − 1)(${b} − 1)/2 = ${(a-1)*(b-1)/2} peajes impagables en total.`}}},
{ch:'ch5',t:'Menor factor primo',gen(){const n=pick([R(100,999),R(100,999)*1,pick([7,11,13,17,19,23,29,31])*pick([11,13,17,19,23,29,31,37])]);const p=fac(n)[0][0];
  return {q:`¿Cuál es el menor factor primo de ${n}? (Si ${n} es primo, escribe ${n}.)`,f:[['prime','']],ok:v=>N(v[0])===p,
  sol:`Prueba los primos hasta √${n} ≈ ${Math.sqrt(n).toFixed(1)}.\n`+(p===n?`Ninguno lo divide: ${n} es primo.`:`${p} lo divide: ${n} = ${p} · ${n/p}.`)}}},
{ch:'ch5',t:'Factorízalo',gen(){let n=1;const ps=[2,2,2,3,3,5,7,11,13];const k=R(3,5);for(let i=0;i<k;i++)n*=pick(ps);if(n<20)n*=pick([3,5,7]);const f=fac(n);
  return {q:`Factoriza ${n} en primos. Escríbelo como 2^3 * 3 * 5 (o 2 2 2 3 5).`,f:[['factorization','',1]],ok:v=>{const t=norm(v[0]).replace(/[·×x]/g,'*');let prod=1;const parts=t.split(/[*\s]+/).filter(Boolean);if(!parts.length)return false;
    for(const p of parts){const m=p.match(/^(\d+)(?:\^(\d+))?$/);if(!m)return false;const b=+m[1],e=m[2]?+m[2]:1;if(!isP(b))return false;prod*=Math.pow(b,e)}return prod===n},
  sol:`${n} = ${fstr(f)}\nTiene ${f.reduce((a,[,e])=>a*(e+1),1)} divisores (Corolario 5.6).`}}},
{ch:'ch6',t:'Ubícalo en el reloj',gen(){const m=R(5,13),a=pick([R(-300,-1),R(20,5000)]);const r=((a%m)+m)%m;const q=(a-r)/m;
  return {q:`¿Dónde cae ${a} en el reloj de ${m}? Da la marca de 0 a ${m-1}.`,f:[['marca en el reloj','']],ok:x=>N(x[0])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${m} + ${r}, así que ${a} ≡ ${r} (mod ${m}) (Teorema 6.1).`}}},
{ch:'ch6',t:'Encuentra el inverso',gen(){const m=pick([7,9,10,11,12,13,14,15,17,20,21,26]);const a=R(2,m-1);const g=gcd(a,m);const x=g===1?((egcd(a,m)[1]%m)+m)%m:null;
  return {q:`Encuentra el inverso de ${a} en el reloj de ${m} (una marca x de 1 a ${m-1} con ${a}x ≡ 1), o escribe ninguno.`,f:[['x o ninguno','',1]],ok:v=>x===null?['none','ninguno','ninguna','nessuno','nenhum','nenhuma'].includes(norm(v[0])):N(v[0])===x,
  sol:x===null?`gcd(${a}, ${m}) = ${g}, no 1, así que ${a} no tiene inverso mód ${m} (Teorema 6.5).`:`gcd(${a}, ${m}) = 1, así que el inverso existe (Teorema 6.5).\n${a} · ${x} = ${a*x} = ${Math.floor(a*x/m)} · ${m} + 1, así que ${a}⁻¹ ≡ ${x} (mod ${m}).`}}},
{ch:'ch6',t:'Abre la puerta',gen(){const m=pick([8,9,10,12,14,15,18,20]);const a=R(2,m-1),b=R(0,m-1);const g=gcd(a,m);const sols=[];for(let x=0;x<m;x++)if((a*x-b)%m===0)sols.push(x);
  return {q:`¿Cuántas marcas x del reloj de ${m} resuelven ${a}x ≡ ${b} (mod ${m})? Escribe 0 si no hay ninguna.`,f:[['número de soluciones','']],ok:v=>N(v[0])===sols.length,
  sol:`gcd(${a}, ${m}) = ${g}. `+(b%g?`${g} no divide a ${b}, así que no hay soluciones (Teorema 6.7).`:`${g} divide a ${b}, así que hay exactamente ${g} soluciones (Teorema 6.7): ${sols.join(', ')}.`)}}},
{ch:'ch7',t:'Lee dos relojes',gen(){const ps=[[3,5],[4,7],[5,6],[3,8],[7,9],[4,9],[5,8],[4,6],[6,10],[6,9],[8,12]];const [m,n]=pick(ps);const a=R(0,m-1),b=R(0,n-1);const g=gcd(m,n),L=m*n/g;let x=null;for(let t=0;t<L;t++)if(t%m===a&&t%n===b){x=t;break}
  return {q:`Encuentra el menor x ≥ 0 con x ≡ ${a} (mod ${m}) y x ≡ ${b} (mod ${n}), o escribe nunca.`,f:[['x o nunca','',1]],ok:v=>x===null?norm(v[0])==='never':N(v[0])===x,
  sol:`gcd(${m}, ${n}) = ${g}`+(x===null?`, y ${g} no divide a ${a} − ${b}: nunca (Teorema 7.3).`:`, que divide a ${a} − ${b}.\nLista de x ≡ ${b} (mod ${n}): ${Array.from({length:Math.min(8,L/n)},(_,i)=>b+i*n).join(', ')}, …\nEl primero ≡ ${a} (mod ${m}) es ${x}. Todas las soluciones: x ≡ ${x} (mod ${L}).`)}}},
{ch:'ch7',t:'¿Cuántos pares aparecen?',gen(){const m=pick([4,6,8,9,10,12,14,15]),n=pick([6,9,10,12,15,20,21]);const g=gcd(m,n);
  return {q:`Una torre tiene una esfera de ${m} y una esfera de ${n}, las dos empiezan en 0 y avanzan una marca por día. ¿Cuántos de los ${m*n} pares de marcas llegan a aparecer?`,f:[['pairs','']],ok:v=>N(v[0])===m*n/g,
  sol:`Solo los pares que coinciden módulo mcd(${m}, ${n}) = ${g} pueden aparecer, y aparecen todos (Teorema 7.3).\n${m} · ${n} / ${g} = ${m*n/g} = mcm(${m}, ${n}).`}}},
{ch:'ch8',t:'Achica el exponente',gen(){const p=pick([5,7,11,13,17,19,23]);let a=R(2,p-1);const k=R(100,9999);const r=k%(p-1);let v=1;for(let i=0;i<r;i++)v=v*a%p;
  return {q:`Encuentra ${a}^${k} mod ${p}.`,f:[['answer','']],ok:x=>N(x[0])===v,
  sol:`${p} es primo y no divide a ${a}, así que los exponentes viven en el reloj de ${p-1} (Corolario 8.4).\n${k} = ${Math.floor(k/(p-1))} · ${p-1} + ${r}, así que ${a}^${k} ≡ ${a}^${r} ≡ ${v} (mod ${p}).`}}},
{ch:'ch8',t:'Encuentra el orden',gen(){const p=pick([7,11,13,17,19]);const a=R(2,p-1);let k=1,v=a%p;const L=[v];while(v!==1){v=v*a%p;k++;L.push(v)}
  return {q:`Encuentra ord_${p}(${a}): el menor k ≥ 1 con ${a}^k ≡ 1 (mod ${p}).`,f:[['order','']],ok:x=>N(x[0])===k,
  sol:`Potencias de ${a} mod ${p}: ${L.join(', ')}\nAsí que el orden es ${k}, un divisor de ${p} − 1 = ${p-1}.`}}},
{ch:'ch8',t:'Cuenta las unidades',gen(){const m=pick([R(10,99),pick([36,45,60,72,84,96,100,120,144])]);const f=fac(m);const ph=f.reduce((t,[p,e])=>t*(p-1)*Math.pow(p,e-1),1);
  return {q:`Calcula φ(${m}).`,f:[['φ','']],ok:x=>N(x[0])===ph,
  sol:`${m} = ${fstr(f)}\nφ(${m}) = ${f.map(([p,e])=>e>1?`(${p}${sup(e)} − ${p}${sup(e-1)})`:`(${p} − 1)`).join(' · ')} = ${ph} (Teorema 8.6)`}}},
{ch:'ch9',t:'Cierra un mensaje',gen(){let p,q;do{p=pick([11,13,17,19,23,29,31]);q=pick([11,13,17,19,23,29,31,37,41])}while(p===q);const n=p*q,ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17])}while(gcd(e,ph)!==1);const m=R(2,n-1);const c=pw(m,e,n);
  return {q:`El candado público es (n, e) = (${n}, ${e}). Cierra el mensaje m = ${m}: halla ${m}^${e} mod ${n}.`,f:[['locked','']],ok:x=>N(x[0])===c,
  sol:`Eleva al cuadrado y multiplica mód ${n}: ${ladder(m,e,n)}
Así que el mensaje cerrado es ${c}.`}}},
{ch:'ch9',t:'Fabrica la llave',gen(){let p,q;do{p=pick([5,7,11,13,17,19,23]);q=pick([5,7,11,13,17,19,23,29,31])}while(p===q);const ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17,19,23])}while(gcd(e,ph)!==1||e>=ph);const d=((egcd(e,ph)[1]%ph)+ph)%ph;
  return {q:`p = ${p}, q = ${q}, e = ${e}. Halla la llave privada d: el número del 1 a φ(n) con e · d ≡ 1 (mod φ(n)).`,f:[['d','']],ok:x=>N(x[0])===d,
  sol:`φ(n) = (${p} − 1)(${q} − 1) = ${ph}.
Euclides hacia atrás da d = ${d}: ${e} · ${d} = ${e*d} = ${Math.floor(e*d/ph)} · ${ph} + 1 (Proposición 9.3).`}}},
{ch:'ch9',t:'Parte n con φ',gen(){let p,q;do{p=pick([31,37,41,43,47,53,59,61,67,71]);q=pick([73,79,83,89,97,101,103,107,109,113])}while(p===q);const n=p*q,ph=(p-1)*(q-1);
  return {q:`n = ${n} y φ(n) = ${ph}. Halla los dos primos (el menor primero).`,f:[['p',''],['q','']],ok:x=>N(x[0])===p&&N(x[1])===q,
  sol:`p + q = n − φ(n) + 1 = ${n} − ${ph} + 1 = ${p+q}, y p · q = ${n}.
Así que p y q son las raíces de x² − ${p+q}x + ${n}: ${p} y ${q} (Proposición 9.4).`}}},
{ch:'ch9',t:'Primo compartido',gen(){const P=[101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199];const s=pick(P);let a,b;do{a=pick(P);b=pick(P)}while(a===s||b===s||a===b);const n1=s*a,n2=s*b;const [g,L]=euclidSteps(Math.max(n1,n2),Math.min(n1,n2));
  return {q:`Dos candados publicados: n₁ = ${n1} y n₂ = ${n2}. Halla mcd(n₁, n₂), el primo que comparten.`,f:[['gcd','']],ok:x=>N(x[0])===g,
  sol:`${L.join('\n')}
Así que mcd = ${g}, y los dos candados se parten: ${n1} = ${g} · ${n1/g}, ${n2} = ${g} · ${n2/g} (Proposición 9.6).`}}},
{ch:'ch10',t:'Parte en dos cuadrados',gen(){const P=[5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197];const p=pick(P);let a=1;while(Math.round(Math.sqrt(p-a*a))**2!==p-a*a)a++;const b=Math.round(Math.sqrt(p-a*a));
  return {q:`${p} es un primo del Libro. Escribe ${p} = a² + b² con 0 < a < b.`,f:[['a',''],['b','']],ok:x=>N(x[0])===a&&N(x[1])===b,
  sol:`Prueba b desde arriba: ${p} − b² tiene que ser un cuadrado.
${p} = ${a*a} + ${b*b} = ${a}² + ${b}² (Teorema 10.5; la descomposición es única por la Proposición 10.6).`}}},
{ch:'ch10',t:'Raíz cuadrada de −1',gen(){const p=pick([5,13,17,29,37,41,53,61,73,89,97]);let x=1;while((x*x+1)%p)x++;
  return {q:`Halla el menor x ≥ 1 con x² ≡ −1 (mod ${p}).`,f:[['x','']],ok:x0=>N(x0[0])===x,
  sol:`${p} ≡ 1 (mod 4), así que existe una raíz cuadrada de −1 (Corolario 10.3).
${x}² = ${x*x} = ${(x*x+1)/p} · ${p} − 1, así que ${x}² ≡ −1. La otra raíz es ${p} − ${x} = ${p-x}.`}}},
{ch:'ch10',t:'Cuenta las descomposiciones',gen(){const n=pick([R(20,200),pick([25,50,65,85,125,130,145,169,185,200,221,325])]);const L=[];for(let a=0;2*a*a<=n;a++){const b=Math.round(Math.sqrt(n-a*a));if(b*b===n-a*a)L.push([a,b])}const f=fac(n);
  return {q:`¿De cuántas maneras se puede escribir ${n} = a² + b² con 0 ≤ a ≤ b? (Escribe 0 si no hay ninguna).`,f:[['ways','']],ok:x=>N(x[0])===L.length,
  sol:`${n} = ${fstr(f)}.
`+(L.length?L.map(([a,b])=>`${n} = ${a}² + ${b}²`).join('\n'):`Un primo ≡ 3 (mod 4) aparece con exponente impar, así que no hay descomposición (Teorema 10.7).`)}}}];

document.querySelectorAll('.skills').forEach(box=>{
  SK.filter(s=>s.ch===box.dataset.ch).forEach((s,si)=>{
    const id=s.ch+'-'+si,card=document.createElement('article');card.className='skill';card.setAttribute('aria-labelledby',id+'-h');
    card.innerHTML=`<h3 id="${id}-h">${s.t}</h3><p class="pq" aria-live="polite"></p><div class="flds"></div><div class="btns"><button class="primary ck">Comprobar</button><button class="nw">Problema nuevo</button><button class="sh">Mostrar solución</button></div><div class="fb" aria-live="polite"></div><div class="sol" hidden></div><div class="streak"></div>`;
    box.appendChild(card);let P=null,streak=0,shown=false;
    const $=sel=>card.querySelector(sel);
    const fresh=()=>{P=s.gen();shown=false;$('.pq').textContent=P.q;$('.flds').innerHTML=P.f.map(([l,,w],i)=>`<label>${l}<input class="${w?'wide':''}" id="${id}-i${i}" autocomplete="off"></label>`).join('');
      $('.fb').textContent='';$('.fb').className='fb';$('.sol').hidden=true;$('.sol').textContent='';
      card.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')check()}))};
    const check=()=>{const vals=[...card.querySelectorAll('.flds input')].map(i=>i.value);if(vals.some(v=>v.trim()==='')){$('.fb').className='fb';$('.fb').textContent='Primero llena todas las casillas.';return}
      if(P.ok(vals)){if(!shown)streak++;$('.fb').className='fb ok';$('.fb').textContent='✓ ¡Correcto! Presiona Problema nuevo para otro.'}
      else{streak=0;$('.fb').className='fb no';$('.fb').textContent='✗ Todavía no. Inténtalo de nuevo o mira la solución.'}
      $('.streak').textContent=streak?`Racha: ${streak}`+(streak>=5?' · lista para la siguiente carta':''):''};
    $('.ck').onclick=check;$('.nw').onclick=fresh;$('.sh').onclick=()=>{shown=true;$('.sol').hidden=false;$('.sol').textContent=P.sol};
    fresh()})});
})();
