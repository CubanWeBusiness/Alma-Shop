/* ===== Carrito + localStorage ===== */
let cart={};
function cargarCarrito(){
  try{const s=JSON.parse(localStorage.getItem('alma-cart'))||{};for(const id in s)if(prod(id))cart[id]=clamp(s[id])}catch{}
  render();
}
const sum=()=>Object.entries(cart).reduce((t,[id,n])=>t+final(prod(id))*n,0);
function save(){try{localStorage.setItem('alma-cart',JSON.stringify(cart))}catch{}render()}
function render(){
  $('#items').innerHTML=Object.entries(cart).map(([id,n])=>`<li data-id="${id}"><img src="${esc(prod(id).imagen)}" alt=""><div>${esc(prod(id).nombre)}<br>Cantidad: ${n} · ${money(final(prod(id))*n)}<br><button class="edit">Editar</button></div><button class="hold">Mantén para eliminar</button></li>`).join('')||'<p>Tu carrito está vacío. Agrega un producto del catálogo.</p>';
  $('#total').textContent=money(sum());
  $('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0);
  $('#send').disabled=!Object.keys(cart).length;
}
$('#items').onclick=e=>{if(e.target.matches('.edit'))pedirCantidad(e.target.closest('li').dataset.id)};
/* Hold to confirm (2 s), con dedo, ratón o teclado */
let timer,held;
function start(b){stop();held=b;b.classList.add('press');timer=setTimeout(()=>{delete cart[b.closest('li').dataset.id];save()},2000)}
function stop(){clearTimeout(timer);held?.classList.remove('press');held=null}
const list=$('#items');
list.onpointerdown=e=>{if(e.target.matches('.hold')){e.target.releasePointerCapture(e.pointerId);start(e.target)}};
['pointerup','pointercancel','pointerout'].forEach(v=>list.addEventListener(v,stop));
list.onkeydown=e=>{if(e.target.matches('.hold')&&(e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)start(e.target)}};
list.onkeyup=list.onfocusout=stop;list.oncontextmenu=e=>e.preventDefault();

