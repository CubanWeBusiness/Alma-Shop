/* ===== Carrusel 3D esférico ===== */
const sp=$('#sphere');
let ang=0,drag=null,hover=false,last=0;
function spin(now){
  const dt=Math.min(50,now-last);last=now;
  if(!still&&!hover&&drag===null)ang+=dt*.00035;
  const R=Math.min(330,Math.max(190,sp.clientWidth*.36));
  [...sp.children].forEach((c,i)=>{const a=ang+i*2*Math.PI/sp.children.length,z=Math.cos(a);
    c.style.transform=`translate3d(${Math.sin(a)*R}px,${(z-1)*30}px,${(z-1)*R*.7}px) rotateY(${a}rad) rotateZ(${Math.sin(a)*9}deg)`;
    c.style.opacity=.35+.65*Math.max(0,z);c.style.zIndex=Math.round(z*100)+100});
  requestAnimationFrame(spin);
}
sp.onpointerenter=e=>hover=e.pointerType==='mouse';
sp.onpointerdown=e=>{drag=e.clientX;sp.setPointerCapture(e.pointerId)};
sp.onpointermove=e=>{if(drag!==null){ang+=(e.clientX-drag)*.008;drag=e.clientX}};
sp.onpointerup=sp.onpointercancel=()=>drag=null;sp.onpointerleave=()=>hover=false;


/* Tarjetas desde data/ofertas.json */
function pintarOfertas(lista){
  sp.innerHTML=lista.map(o=>`<div class="of sk"><img src="${esc(o.imagen)}" alt="${esc(o.descripcion||'Oferta')}" draggable="false"></div>`).join('');
  $('#ofertas').hidden=!lista.length;
  requestAnimationFrame(spin);
}
