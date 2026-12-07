/* Picture proof: pair the dots of a W × H grid (Modular Worlds, Chapter 0). */
(function(){
const root=document.getElementById('pairgrid');if(!root)return;
const $=s=>root.querySelector(s);let CELL=40;
let W=5,H=3,pairs=[],sel=null,auto=null,focus=[0,0];
const key=(r,c)=>r+','+c;
const partner=()=>{const m=new Map();pairs.forEach(([a,b])=>{m.set(key(...a),b);m.set(key(...b),a)});return m};
function freeLeft(){const m=partner();let n=0;for(let r=0;r<H;r++)for(let c=0;c<W;c++)if(!m.has(key(r,c)))n++;return n}
function canMore(){const m=partner();for(let r=0;r<H;r++)for(let c=0;c<W;c++){if(m.has(key(r,c)))continue;if(c+1<W&&!m.has(key(r,c+1)))return true;if(r+1<H&&!m.has(key(r+1,c)))return true}return false}
function draw(msg){
  $('#pgW').textContent=W;$('#pgH').textContent=H;
  const m=partner(),done=!canMore();
  CELL=Math.max(28,Math.min(40,Math.floor((root.clientWidth-16)/W)));const g=$('.pg-grid');g.style.gridTemplateColumns=`repeat(${W},${CELL}px)`;g.style.setProperty('--cell',CELL+'px');
  let h='';for(let r=0;r<H;r++)for(let c=0;c<W;c++){const k=key(r,c),on=m.has(k),isSel=sel&&sel[0]===r&&sel[1]===c,left=done&&!on;
    h+=`<button data-r="${r}" data-c="${c}" class="${on?'on':''}${isSel?' sel':''}${left?' left':''}" tabindex="${r===focus[0]&&c===focus[1]?0:-1}" aria-label="Row ${r+1}, columna ${c+1}: ${on?'emparejado':left?'sobrante':isSel?'seleccionado':'libre'}"></button>`}
  g.innerHTML=h;
  const svg=$('.pg-svg');svg.setAttribute('width',W*CELL);svg.setAttribute('height',H*CELL);
  svg.innerHTML=pairs.map(([a,b])=>`<line x1="${a[1]*CELL+CELL/2}" y1="${a[0]*CELL+CELL/2}" x2="${b[1]*CELL+CELL/2}" y2="${b[0]*CELL+CELL/2}" style="stroke:var(--sea);stroke-width:5;stroke-linecap:round"/>`).join('');
  const L=freeLeft();$('.pg-count').textContent=`${W} × ${H} = ${W*H} puntos · ${pairs.length} pareja${pairs.length===1?'':'s'} · ${L} libres`;
  if(msg!==undefined)$('.pg-msg').textContent=msg;
  else if(done&&!auto){const bothOdd=W%2&&H%2;
    $('.pg-msg').textContent=L===0?`No queda ningún punto: ${W} × ${H} son puras parejas.${bothOdd?'':' Un lado es par, así que eso siempre funciona.'}`:
      bothOdd&&L===1?`Ya no caben más parejas y queda exactamente un punto. Prueba otro emparejamiento: ¿puedes lograr que no quede ninguno?`:
      `Ya no caben más parejas, y quedan ${L} sueltos. Hay un emparejamiento mejor: deshaz o borra y vuelve a intentarlo, o presiona "Muéstrame una forma".`}
}
window.addEventListener('resize',()=>draw(''+$('.pg-msg').textContent));
function setSize(w,h){W=Math.max(1,Math.min(9,w));H=Math.max(1,Math.min(7,h));pairs=[];sel=null;auto=null;focus=[0,0];$('#pgAuto').textContent='Muéstrame una forma';
  draw(`Arrastra de un punto a un vecino (o haz clic en los dos) para unirlos en pareja. Deja la menor cantidad de puntos que puedas.`)}
function pick(r,c,fromKey){auto=null;$('#pgAuto').textContent='Muéstrame una forma';const m=partner(),k=key(r,c);
  if(m.has(k)){const p=m.get(k);pairs=pairs.filter(([a,b])=>!((a[0]===r&&a[1]===c)||(b[0]===r&&b[1]===c)));sel=null;draw('Pareja deshecha.');return}
  if(!sel){sel=[r,c];draw('Ahora haz clic en un vecino del punto dorado: a la izquierda, a la derecha, arriba o abajo.');return}
  if(sel[0]===r&&sel[1]===c){sel=null;draw('Selección borrada.');return}
  if(Math.abs(sel[0]-r)+Math.abs(sel[1]-c)!==1){sel=[r,c];draw('Esos dos no son vecinos. Empezamos de nuevo desde este punto.');return}
  pairs.push([sel,[r,c]]);sel=null;draw()}
$('.pg-grid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;focus=[+b.dataset.r,+b.dataset.c];pick(focus[0],focus[1]);
  const nb=root.querySelector(`.pg-grid button[data-r="${focus[0]}"][data-c="${focus[1]}"]`);if(nb&&e.detail===0)nb.focus()});
$('.pg-grid').addEventListener('keydown',e=>{const d={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(!d)return;e.preventDefault();
  focus=[Math.max(0,Math.min(H-1,focus[0]+d[0])),Math.max(0,Math.min(W-1,focus[1]+d[1]))];
  root.querySelectorAll('.pg-grid button').forEach(b=>b.tabIndex=-1);const nb=root.querySelector(`.pg-grid button[data-r="${focus[0]}"][data-c="${focus[1]}"]`);nb.tabIndex=0;nb.focus()});
$('#pgWm').onclick=()=>setSize(W-1,H);$('#pgWp').onclick=()=>setSize(W+1,H);$('#pgHm').onclick=()=>setSize(W,H-1);$('#pgHp').onclick=()=>setSize(W,H+1);
/* corner handle: drag (or arrow keys) to grow or shrink the grid one row/column at a time */
if(window.MW&&MW.resizeHandle)MW.resizeHandle($('.mw-grip'),{get:()=>[W,H],set:(w,h)=>setSize(w,h),cell:()=>[CELL,CELL],min:[1,1],max:[9,7]});
$('#pgUndo').onclick=()=>{auto=null;$('#pgAuto').textContent='Muéstrame una forma';if(pairs.length){pairs.pop();sel=null;draw('Última pareja deshecha.')}else draw('No hay nada que deshacer.')};
$('#pgClear').onclick=()=>setSize(W,H);
/* automatic pairing in steps, with the algebra */
$('#pgAuto').onclick=()=>{
  if(!auto){pairs=[];sel=null;auto={step:0}}
  const cols=W%2?W-1:W,rows=H%2?H-1:H;auto.step++;
  if(auto.step===1){for(let r=0;r<H;r++)for(let c=0;c+1<cols;c+=2)pairs.push([[r,c],[r,c+1]]);
    draw(cols===0?`El ancho es 1, así que no hay columnas para emparejar de lado a lado.`:`Paso 1. Las primeras ${cols} columna${cols>1?'s':''} (un número par) se emparejan a lo largo de cada fila: ${cols} × ${H} = ${cols*H} puntos en ${cols*H/2} parejas.`);
    if(W%2===0){$('.pg-msg').textContent+=`\nEl ancho es par, así que eso abarca todos los puntos: ${W} × ${H} son puras parejas.`;auto=null;$('#pgAuto').textContent='Muéstrame una forma';return}
    $('#pgAuto').textContent='Siguiente paso';return}
  if(auto.step===2){for(let r=0;r+1<rows;r+=2)pairs.push([[r,W-1],[r+1,W-1]]);
    draw(`Paso 2. La última columna tiene ${H} punto${H>1?'s':''}. ${rows} de ellos se emparejan desde arriba.`+(H%2?'':' La altura es par, así que la columna son puras parejas.'));
    if(H%2===0){$('.pg-msg').textContent+=`\nAsí que ${W} × ${H} son puras parejas.`;auto=null;$('#pgAuto').textContent='Muéstrame una forma';return}return}
  if(auto.step===3){const k=(W-1)/2,m=(H-1)/2;
    draw(`Paso 3. Queda un punto sobrante.\n${W} × ${H} = ${W-1}·${H} + ${H-1} + 1 = ${(W-1)*H} + ${H-1} + 1.\nEn letras: (2k + 1)(2m + 1) = 2k(2m + 1) + 2m + 1, que son parejas más uno: impar.`);
    root.querySelectorAll('.pg-grid button').forEach(b=>{if(+b.dataset.r===H-1&&+b.dataset.c===W-1){b.classList.add('left');b.setAttribute('aria-label',`Fila ${H}, columna ${W}: sobrante`)}});
    auto=null;$('#pgAuto').textContent='Muéstrame una forma'}};
setSize(5,3);
})();
