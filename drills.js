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
const PW=n=>(n%2?'Odd':'Even').toLowerCase();
const N=s=>{const t=norm(s).replace(/,/g,'');return t===''?NaN:Number(t)};
const par=n=>n%2?'odd':'even';
const pw=(b,e,m)=>{let r=1;b%=m;while(e){if(e&1)r=r*b%m;b=b*b%m;e>>=1}return r};
const ladder=(b,e,n)=>{const S=[];let v=b%n;for(let i=0;(1<<i)<=e;i++){S.push(`${b}^${1<<i} ≡ ${v}`);v=v*v%n}return S.join(', ')+`; ${e} = `+[...Array(S.length).keys()].filter(i=>e>>i&1).map(i=>1<<i).join(' + ')};
const euclidSteps=(a,b)=>{const L=[];while(b){L.push(`${a} = ${Math.floor(a/b)} · ${b} + ${a%b}`);[a,b]=[b,a%b]}return [a,L]};

const SK=[
{ch:'ch0',t:'Even or odd?',gen(){const a=R(11,999),b=R(11,999),c=R(11,999);const v=a*b+c;
  return {q:`Is ${a} · ${b} + ${c} even or odd? Decide without multiplying.`,f:[['even or odd','',1]],ok:x=>norm(x[0])===par(v),
  sol:`${a} is ${PW(a)}, ${b} is ${PW(b)}, so the product is ${PW(a*b)}.\n${PW(a*b)} + ${PW(c)} = ${PW(v)}.\n(Check: ${v.toLocaleString('en-US')}.)`}}},
{ch:'ch0',t:'Count the divisors',gen(){const n=pick([R(12,150),R(12,150),pick([16,25,36,49,64,81,100,121,144])]);const d=divs(n);
  return {q:`How many positive divisors does ${n} have?`,f:[['divisors','']],ok:x=>N(x[0])===d.length,
  sol:`Pairs d · (${n}/d): ${d.filter(k=>k*k<=n).map(k=>k*k===n?`${k} · ${k}`:`${k} · ${n/k}`).join(', ')}\n${d.length} divisors${d.length%2?`, odd: ${n} is a square`:''}.`}}},
{ch:'ch1',t:'The division algorithm',gen(){const b=R(3,12),a=R(-150,150);const q=Math.floor(a/b),r=a-q*b;
  return {q:`Divide ${a} by ${b}: find q and r with ${a} = q · ${b} + r and 0 ≤ r < ${b}.`,f:[['q',''],['r','']],ok:x=>N(x[0])===q&&N(x[1])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${b} + ${r}${a<0?'\n(For a negative number, go down to the next multiple of '+b+' so that r is not negative.)':''}`}}},
{ch:'ch1',t:'Is it a water weight?',gen(){const n=R(9,400);const yes=n%4===1;
  return {q:`Is ${n} a water weight in Mojadito (in the Book 9, 13, 17, …)? Type yes or no.`,f:[['yes or no','',1]],ok:x=>norm(x[0])===(yes?'yes':'no'),
  sol:`${n} = 4 · ${Math.floor(n/4)} + ${n%4}: remainder ${n%4}.\n`+(yes?`Yes. Each hydrogen weighs (${n} − 5)/2 = ${(n-5)/2}.`:`No: water weights leave remainder 1.`)}}},
{ch:'ch2',t:'gcd and lcm',gen(){const g=pick([1,2,3,4,6,5]);const a=g*R(2,15),b=g*R(2,15);
  return {q:`Find gcd(${a}, ${b}) and lcm(${a}, ${b}).`,f:[['gcd',''],['lcm','']],ok:x=>N(x[0])===gcd(a,b)&&N(x[1])===a*b/gcd(a,b),
  sol:`gcd(${a}, ${b}) = ${gcd(a,b)}\nlcm = ${a} · ${b} / ${gcd(a,b)} = ${a*b/gcd(a,b)}`}}},
{ch:'ch2',t:'Do the Books meet?',gen(){const d=R(2,12),e=R(2,12),s=R(1,12),t=R(1,12);const l=d*e/gcd(d,e);let first=null;
  for(let w=Math.max(s,t);w<Math.max(s,t)+l+1;w++)if(w>=s&&w>=t&&(w-s)%d===0&&(w-t)%e===0){first=w;break}
  return {q:`Books (start ${s}, step ${d}) and (start ${t}, step ${e}): type their first shared weight, or never.`,f:[['first shared weight or never','',1]],ok:x=>first===null?norm(x[0])==='never':N(x[0])===first,
  sol:`gcd(${d}, ${e}) = ${gcd(d,e)} and the starts differ by ${Math.abs(s-t)}.\n`+(first===null?`${gcd(d,e)} does not divide ${Math.abs(s-t)}: never (Theorem 2.3).`:`They meet at ${first}, then every lcm = ${l}: ${first}, ${first+l}, ${first+2*l}, …`)}}},
{ch:'ch3',t:"Euclid's algorithm",gen(){const g=pick([1,1,2,3,7,11,13]);let a=g*R(10,90),b=g*R(10,90);if(a<b)[a,b]=[b,a];if(a===b)a+=g;
  const [G,L]=euclidSteps(a,b);return {q:`Use Euclid's algorithm to find gcd(${a}, ${b}).`,f:[['gcd','']],ok:x=>N(x[0])===G,sol:L.join('\n')+`\ngcd = ${G}`}}},
{ch:'ch3',t:'Bézout coefficients',gen(){let a=R(20,300),b=R(20,300);if(a===b)b++;const [g,x,y]=egcd(a,b);
  return {q:`Find integers x and y with ${a}x + ${b}y = gcd(${a}, ${b}) = ${g}.`,f:[['x',''],['y','']],ok:v=>Number.isInteger(N(v[0]))&&Number.isInteger(N(v[1]))&&a*N(v[0])+b*N(v[1])===g,
  sol:euclidSteps(Math.max(a,b),Math.min(a,b))[1].join('\n')+`\nRun it backwards: ${a} · (${x}) + ${b} · (${y}) = ${g}.\nOther answers: x + ${b/g}t, y − ${a/g}t.`}}},
{ch:'ch4',t:'Nonnegative solutions',gen(){let a=R(2,9),b=R(2,11);while(gcd(a,b)>1)b++;const c=R(a*b,4*a*b);const sols=[];for(let y=0;y*b<=c;y++)if((c-y*b)%a===0)sols.push([(c-y*b)/a,y]);
  return {q:`How many solutions does ${a}x + ${b}y = ${c} have with x, y ≥ 0?`,f:[['how many','']],ok:v=>N(v[0])===sols.length,
  sol:sols.length?`The solutions: ${sols.map(([x,y])=>`(${x}, ${y})`).join(', ')}.\nConsecutive ones differ by (${b}, −${a}) (Theorem 4.2).`:'None.'}}},
{ch:'ch4',t:'The largest unpayable toll',gen(){let a=R(3,12),b=R(3,15);while(gcd(a,b)>1||a===b)b++;
  return {q:`With coins of ${a} and ${b} only, what is the largest toll you cannot pay?`,f:[['largest toll','']],ok:v=>N(v[0])===a*b-a-b,
  sol:`gcd(${a}, ${b}) = 1, so Corollary 4.4 gives ${a} · ${b} − ${a} − ${b} = ${a*b-a-b}.\nThere are (${a} − 1)(${b} − 1)/2 = ${(a-1)*(b-1)/2} unpayable tolls in all.`}}},
{ch:'ch5',t:'Smallest prime factor',gen(){const n=pick([R(100,999),R(100,999)*1,pick([7,11,13,17,19,23,29,31])*pick([11,13,17,19,23,29,31,37])]);const p=fac(n)[0][0];
  return {q:`What is the smallest prime factor of ${n}? (If ${n} is prime, type ${n}.)`,f:[['prime','']],ok:v=>N(v[0])===p,
  sol:`Test primes up to √${n} ≈ ${Math.sqrt(n).toFixed(1)}.\n`+(p===n?`None divides it: ${n} is prime.`:`${p} divides it: ${n} = ${p} · ${n/p}.`)}}},
{ch:'ch5',t:'Factor it',gen(){let n=1;const ps=[2,2,2,3,3,5,7,11,13];const k=R(3,5);for(let i=0;i<k;i++)n*=pick(ps);if(n<20)n*=pick([3,5,7]);const f=fac(n);
  return {q:`Factor ${n} into primes. Type it like 2^3 * 3 * 5 (or 2 2 2 3 5).`,f:[['factorization','',1]],ok:v=>{const t=norm(v[0]).replace(/[·×x]/g,'*');let prod=1;const parts=t.split(/[*\s]+/).filter(Boolean);if(!parts.length)return false;
    for(const p of parts){const m=p.match(/^(\d+)(?:\^(\d+))?$/);if(!m)return false;const b=+m[1],e=m[2]?+m[2]:1;if(!isP(b))return false;prod*=Math.pow(b,e)}return prod===n},
  sol:`${n} = ${fstr(f)}\nIt has ${f.reduce((a,[,e])=>a*(e+1),1)} divisors (Corollary 5.6).`}}},
{ch:'ch6',t:'Land it on the clock',gen(){const m=R(5,13),a=pick([R(-300,-1),R(20,5000)]);const r=((a%m)+m)%m;const q=(a-r)/m;
  return {q:`Where does ${a} land on the ${m}-clock? Give the mark from 0 to ${m-1}.`,f:[['mark on the clock','']],ok:x=>N(x[0])===r,
  sol:`${a} = ${q<0?'('+q+')':q} · ${m} + ${r}, so ${a} ≡ ${r} (mod ${m}) (Theorem 6.1).`}}},
{ch:'ch6',t:'Find the inverse',gen(){const m=pick([7,9,10,11,12,13,14,15,17,20,21,26]);const a=R(2,m-1);const g=gcd(a,m);const x=g===1?((egcd(a,m)[1]%m)+m)%m:null;
  return {q:`Find the inverse of ${a} on the ${m}-clock (a mark x from 1 to ${m-1} with ${a}x ≡ 1), or type none.`,f:[['x or none','',1]],ok:v=>x===null?['none','ninguno','ninguna','nessuno','nenhum','nenhuma'].includes(norm(v[0])):N(v[0])===x,
  sol:x===null?`gcd(${a}, ${m}) = ${g}, not 1, so ${a} has no inverse mod ${m} (Theorem 6.5).`:`gcd(${a}, ${m}) = 1, so the inverse exists (Theorem 6.5).\n${a} · ${x} = ${a*x} = ${Math.floor(a*x/m)} · ${m} + 1, so ${a}⁻¹ ≡ ${x} (mod ${m}).`}}},
{ch:'ch6',t:'Open the gate',gen(){const m=pick([8,9,10,12,14,15,18,20]);const a=R(2,m-1),b=R(0,m-1);const g=gcd(a,m);const sols=[];for(let x=0;x<m;x++)if((a*x-b)%m===0)sols.push(x);
  return {q:`How many marks x on the ${m}-clock solve ${a}x ≡ ${b} (mod ${m})? Type 0 if none.`,f:[['number of solutions','']],ok:v=>N(v[0])===sols.length,
  sol:`gcd(${a}, ${m}) = ${g}. `+(b%g?`${g} does not divide ${b}, so there are no solutions (Theorem 6.7).`:`${g} divides ${b}, so there are exactly ${g} solutions (Theorem 6.7): ${sols.join(', ')}.`)}}},
{ch:'ch7',t:'Read two clocks',gen(){const ps=[[3,5],[4,7],[5,6],[3,8],[7,9],[4,9],[5,8],[4,6],[6,10],[6,9],[8,12]];const [m,n]=pick(ps);const a=R(0,m-1),b=R(0,n-1);const g=gcd(m,n),L=m*n/g;let x=null;for(let t=0;t<L;t++)if(t%m===a&&t%n===b){x=t;break}
  return {q:`Find the smallest x ≥ 0 with x ≡ ${a} (mod ${m}) and x ≡ ${b} (mod ${n}), or type never.`,f:[['x or never','',1]],ok:v=>x===null?norm(v[0])==='never':N(v[0])===x,
  sol:`gcd(${m}, ${n}) = ${g}`+(x===null?`, and ${g} does not divide ${a} − ${b}: never (Theorem 7.3).`:`, which divides ${a} − ${b}.\nList x ≡ ${b} (mod ${n}): ${Array.from({length:Math.min(8,L/n)},(_,i)=>b+i*n).join(', ')}, …\nThe first one ≡ ${a} (mod ${m}) is ${x}. All solutions: x ≡ ${x} (mod ${L}).`)}}},
{ch:'ch7',t:'How many pairs happen?',gen(){const m=pick([4,6,8,9,10,12,14,15]),n=pick([6,9,10,12,15,20,21]);const g=gcd(m,n);
  return {q:`A tower has a ${m}-dial and a ${n}-dial, both starting at 0 and moving one mark a day. How many of the ${m*n} pairs of marks ever show?`,f:[['pairs','']],ok:v=>N(v[0])===m*n/g,
  sol:`Only pairs that agree mod gcd(${m}, ${n}) = ${g} can happen, and all of them do (Theorem 7.3).\n${m} · ${n} / ${g} = ${m*n/g} = lcm(${m}, ${n}).`}}},
{ch:'ch8',t:'Shrink the exponent',gen(){const p=pick([5,7,11,13,17,19,23]);let a=R(2,p-1);const k=R(100,9999);const r=k%(p-1);let v=1;for(let i=0;i<r;i++)v=v*a%p;
  return {q:`Find ${a}^${k} mod ${p}.`,f:[['answer','']],ok:x=>N(x[0])===v,
  sol:`${p} is prime and does not divide ${a}, so exponents live on the ${p-1}-clock (Corollary 8.4).\n${k} = ${Math.floor(k/(p-1))} · ${p-1} + ${r}, so ${a}^${k} ≡ ${a}^${r} ≡ ${v} (mod ${p}).`}}},
{ch:'ch8',t:'Find the order',gen(){const p=pick([7,11,13,17,19]);const a=R(2,p-1);let k=1,v=a%p;const L=[v];while(v!==1){v=v*a%p;k++;L.push(v)}
  return {q:`Find ord_${p}(${a}): the smallest k ≥ 1 with ${a}^k ≡ 1 (mod ${p}).`,f:[['order','']],ok:x=>N(x[0])===k,
  sol:`Powers of ${a} mod ${p}: ${L.join(', ')}\nSo the order is ${k}, a divisor of ${p} − 1 = ${p-1}.`}}},
{ch:'ch8',t:'Count the units',gen(){const m=pick([R(10,99),pick([36,45,60,72,84,96,100,120,144])]);const f=fac(m);const ph=f.reduce((t,[p,e])=>t*(p-1)*Math.pow(p,e-1),1);
  return {q:`Compute φ(${m}).`,f:[['φ','']],ok:x=>N(x[0])===ph,
  sol:`${m} = ${fstr(f)}\nφ(${m}) = ${f.map(([p,e])=>e>1?`(${p}${sup(e)} − ${p}${sup(e-1)})`:`(${p} − 1)`).join(' · ')} = ${ph} (Theorem 8.6)`}}},
{ch:'ch9',t:'Lock a message',gen(){let p,q;do{p=pick([11,13,17,19,23,29,31]);q=pick([11,13,17,19,23,29,31,37,41])}while(p===q);const n=p*q,ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17])}while(gcd(e,ph)!==1);const m=R(2,n-1);const c=pw(m,e,n);
  return {q:`The public lock is (n, e) = (${n}, ${e}). Lock the message m = ${m}: find ${m}^${e} mod ${n}.`,f:[['locked','']],ok:x=>N(x[0])===c,
  sol:`Square and multiply mod ${n}: ${ladder(m,e,n)}
So the locked message is ${c}.`}}},
{ch:'ch9',t:'Make the key',gen(){let p,q;do{p=pick([5,7,11,13,17,19,23]);q=pick([5,7,11,13,17,19,23,29,31])}while(p===q);const ph=(p-1)*(q-1);let e;do{e=pick([3,5,7,11,13,17,19,23])}while(gcd(e,ph)!==1||e>=ph);const d=((egcd(e,ph)[1]%ph)+ph)%ph;
  return {q:`p = ${p}, q = ${q}, e = ${e}. Find the private key d: the number from 1 to φ(n) with e · d ≡ 1 (mod φ(n)).`,f:[['d','']],ok:x=>N(x[0])===d,
  sol:`φ(n) = (${p} − 1)(${q} − 1) = ${ph}.
Euclid runs backwards to d = ${d}: ${e} · ${d} = ${e*d} = ${Math.floor(e*d/ph)} · ${ph} + 1 (Proposition 9.3).`}}},
{ch:'ch9',t:'Split n with φ',gen(){let p,q;do{p=pick([31,37,41,43,47,53,59,61,67,71]);q=pick([73,79,83,89,97,101,103,107,109,113])}while(p===q);const n=p*q,ph=(p-1)*(q-1);
  return {q:`n = ${n} and φ(n) = ${ph}. Find the two primes (smaller first).`,f:[['p',''],['q','']],ok:x=>N(x[0])===p&&N(x[1])===q,
  sol:`p + q = n − φ(n) + 1 = ${n} − ${ph} + 1 = ${p+q}, and p · q = ${n}.
So p and q are the roots of x² − ${p+q}x + ${n}: ${p} and ${q} (Proposition 9.4).`}}},
{ch:'ch9',t:'Shared prime',gen(){const P=[101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199];const s=pick(P);let a,b;do{a=pick(P);b=pick(P)}while(a===s||b===s||a===b);const n1=s*a,n2=s*b;const [g,L]=euclidSteps(Math.max(n1,n2),Math.min(n1,n2));
  return {q:`Two posted locks: n₁ = ${n1} and n₂ = ${n2}. Find gcd(n₁, n₂), the prime they share.`,f:[['gcd','']],ok:x=>N(x[0])===g,
  sol:`${L.join('\n')}
So gcd = ${g}, and both locks split: ${n1} = ${g} · ${n1/g}, ${n2} = ${g} · ${n2/g} (Proposition 9.6).`}}},
{ch:'ch10',t:'Split into two squares',gen(){const P=[5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197];const p=pick(P);let a=1;while(Math.round(Math.sqrt(p-a*a))**2!==p-a*a)a++;const b=Math.round(Math.sqrt(p-a*a));
  return {q:`${p} is a prime in the Book. Write ${p} = a² + b² with 0 < a < b.`,f:[['a',''],['b','']],ok:x=>N(x[0])===a&&N(x[1])===b,
  sol:`Try b from the top: ${p} − b² must be a square.
${p} = ${a*a} + ${b*b} = ${a}² + ${b}² (Theorem 10.5; the split is unique by Proposition 10.6).`}}},
{ch:'ch10',t:'Square root of −1',gen(){const p=pick([5,13,17,29,37,41,53,61,73,89,97]);let x=1;while((x*x+1)%p)x++;
  return {q:`Find the smallest x ≥ 1 with x² ≡ −1 (mod ${p}).`,f:[['x','']],ok:x0=>N(x0[0])===x,
  sol:`${p} ≡ 1 (mod 4), so a square root of −1 exists (Corollary 10.3).
${x}² = ${x*x} = ${(x*x+1)/p} · ${p} − 1, so ${x}² ≡ −1. The other root is ${p} − ${x} = ${p-x}.`}}},
{ch:'ch10',t:'Count the splits',gen(){const n=pick([R(20,200),pick([25,50,65,85,125,130,145,169,185,200,221,325])]);const L=[];for(let a=0;2*a*a<=n;a++){const b=Math.round(Math.sqrt(n-a*a));if(b*b===n-a*a)L.push([a,b])}const f=fac(n);
  return {q:`In how many ways is ${n} = a² + b² with 0 ≤ a ≤ b? (Type 0 if none.)`,f:[['ways','']],ok:x=>N(x[0])===L.length,
  sol:`${n} = ${fstr(f)}.
`+(L.length?L.map(([a,b])=>`${n} = ${a}² + ${b}²`).join('\n'):`A prime ≡ 3 (mod 4) appears to an odd power, so there is no split (Theorem 10.7).`)}}}];

document.querySelectorAll('.skills').forEach(box=>{
  SK.filter(s=>s.ch===box.dataset.ch).forEach((s,si)=>{
    const id=s.ch+'-'+si,card=document.createElement('article');card.className='skill';card.setAttribute('aria-labelledby',id+'-h');
    card.innerHTML=`<h3 id="${id}-h">${s.t}</h3><p class="pq" aria-live="polite"></p><div class="flds"></div><div class="btns"><button class="primary ck">Check</button><button class="nw">New problem</button><button class="sh">Show solution</button></div><div class="fb" aria-live="polite"></div><div class="sol" hidden></div><div class="streak"></div>`;
    box.appendChild(card);let P=null,streak=0,shown=false;
    const $=sel=>card.querySelector(sel);
    const fresh=()=>{P=s.gen();shown=false;$('.pq').textContent=P.q;$('.flds').innerHTML=P.f.map(([l,,w],i)=>`<label>${l}<input class="${w?'wide':''}" id="${id}-i${i}" autocomplete="off"></label>`).join('');
      $('.fb').textContent='';$('.fb').className='fb';$('.sol').hidden=true;$('.sol').textContent='';
      card.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')check()}))};
    const check=()=>{const vals=[...card.querySelectorAll('.flds input')].map(i=>i.value);if(vals.some(v=>v.trim()==='')){$('.fb').className='fb';$('.fb').textContent='Fill in every box first.';return}
      if(P.ok(vals)){if(!shown)streak++;$('.fb').className='fb ok';$('.fb').textContent='✓ Correct! Press New problem for another.'}
      else{streak=0;$('.fb').className='fb no';$('.fb').textContent='✗ Not yet. Try again, or show the solution.'}
      $('.streak').textContent=streak?`Streak: ${streak}`+(streak>=5?' · ready for the next card':''):''};
    $('.ck').onclick=check;$('.nw').onclick=fresh;$('.sh').onclick=()=>{shown=true;$('.sol').hidden=false;$('.sol').textContent=P.sol};
    fresh()})});
})();
