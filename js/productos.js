/* ===== Tarjetas (desde data/productos.json) ===== */
function pintarProductos(){
  $('#grid').innerHTML=PRODUCTS.map(p=>`<div class="slot"><article class="card" data-id="${esc(p.id)}">
  <div class="foto"><div class="sk"><img src="${esc(p.imagen)}" alt="${esc(p.nombre)}"></div>${p.rebaja?`<span class="badge">-${p.rebaja}%</span>`:''}</div>
  <h3>${esc(p.nombre)}</h3>
  <div class="precio">${p.rebaja?`<b class="nuevo">${money(final(p))}</b><s>${money(p.precio)}</s>`:`<b>${money(p.precio)}</b>`}</div>
  <p class="short">${esc(p.descripcion)}</p>
  <div class="more"><p>${esc(p.detalle)}</p>${p.modoUso?`<h4>Modo de uso</h4><p>${esc(p.modoUso)}</p>`:''}</div>
  <div class="acts"><button data-a="more" aria-expanded="false">Leer más</button><button class="solid" data-a="add">Agregar a la Compra</button></div></article></div>`).join('');
}

/* ===== Expandir la misma tarjeta (FLIP) ===== */
let open=null,busy=false;
const veil=$('#veil'), drawer=$('#drawer');
function lock(on){veil.classList.toggle('on',on);document.body.style.overflow=on?'hidden':''}
const place=(el,r)=>Object.assign(el.style,{top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'});
function expand(c){
  if(busy||open)return;open=c;
  const r=c.parentNode.getBoundingClientRect();
  place(c,r);c.classList.add('open');lock(true);c.offsetWidth;
  const w=Math.min(420,innerWidth-24),h=Math.min(680,innerHeight-24);
  place(c,{top:(innerHeight-h)/2,left:(document.documentElement.clientWidth-w)/2,width:w,height:h});
  c.classList.add('grown');
  const b=c.querySelector('[data-a=more]');b.textContent='Cerrar';b.setAttribute('aria-expanded',true);
}
function collapse(){
  const c=open;if(!c||busy)return;busy=true;
  c.classList.remove('grown');c.scrollTop=0;place(c,c.parentNode.getBoundingClientRect());veil.classList.remove('on');
  setTimeout(()=>{c.classList.remove('open');c.removeAttribute('style');document.body.style.overflow='';open=null;busy=false;
    const b=c.querySelector('[data-a=more]');b.textContent='Leer más';b.setAttribute('aria-expanded',false)},520);
}

