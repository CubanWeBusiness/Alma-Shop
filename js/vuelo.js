/* ===== Cantidad y vuelo en arco ===== */
const dlg=$('#dlg'),q=$('#q');let pending;
/* El mismo menú sirve para comprar (con tarjeta) y para editar (sin tarjeta) */
let editando;
function pedirCantidad(id,tarjeta){
  editando=id;pending=tarjeta;q.value=tarjeta?1:cart[id];
  $('#dname').textContent=prod(id).nombre;
  $('#dok').textContent=tarjeta?'Agregar a la Compra':'Guardar cantidad';
  dlg.returnValue='';setTimeout(()=>dlg.open||dlg.showModal(),220);
}
$('#grid').onclick=e=>{const a=e.target.dataset.a;if(!a)return;const c=e.target.closest('.card');
  if(a==='more')c===open?collapse():expand(c);
  else pedirCantidad(c.dataset.id,c)};
$$('[data-s]').forEach(b=>b.onclick=()=>q.value=clamp(+q.value+ +b.dataset.s));
const clamp=n=>Math.min(99,Math.max(1,Math.round(n)||1));
dlg.onclose=()=>{if(dlg.returnValue!=='ok')return;const id=editando,n=clamp(+q.value);
  if(!pending){cart[id]=n;save();return}
  fly(pending.querySelector('img'));cart[id]=Math.min(99,(cart[id]||0)+n);save();if(open)collapse()};
function fly(img){
  if(still)return;
  const a=img.getBoundingClientRect(),b=$('#tab').getBoundingClientRect(),f=img.cloneNode();
  f.className='fly';document.body.append(f);
  const x0=a.left+a.width/2-35,y0=a.top+a.height/2-45,x1=b.left-7,y1=b.top-7;
  const cx=(x0+x1)/2,cy=Math.max(0,Math.min(y0,y1)-200); // punto de control de la curva Bézier
  const k=Array.from({length:21},(_,i)=>{const t=i/20,u=1-t;return{transform:`translate(${u*u*x0+2*u*t*cx+t*t*x1}px,${u*u*y0+2*u*t*cy+t*t*y1}px) scale(${1-.65*t})`}});
  Object.assign(f.style,{left:0,top:0});
  f.animate(k,{duration:850,easing:'ease-in-out'}).onfinish=()=>{f.remove();$('#tab').animate([{scale:1},{scale:1.25},{scale:1}],350)};
}

