/* ===== Carga de los JSON ===== */
async function leer(nombre){
  const r=await fetch(`data/${nombre}.json`,{cache:'no-cache'});
  if(!r.ok)throw new Error(`No se encontró data/${nombre}.json`);
  try{return await r.json()}catch{throw new Error(`Revisa las comas y comillas de data/${nombre}.json`)}
}
function fallo(e){
  $('#error').textContent=location.protocol==='file:'?'Abre la web con un servidor local (ver LEEME.txt): con doble clic no se pueden leer los JSON.':e.message;
  $('#grid').innerHTML='';
}
// Cada archivo se carga por separado: un error en uno no bloquea los demás
leer('productos').then(d=>{
  PRODUCTS=d.filter(p=>p.id&&p.nombre&&Number(p.precio)>=0).map(p=>({...p,precio:Number(p.precio),rebaja:Math.min(99,Math.max(0,Number(p.rebaja)||0))}));
  pintarProductos();cargarCarrito();activarSkeleton();
}).catch(fallo);
leer('ofertas').then(d=>{pintarOfertas(d);activarSkeleton()}).catch(fallo);
leer('local').then(d=>{
  $('#gal').innerHTML=d.map(f=>`<div class="sk"><img src="${esc(f.imagen)}" alt="${esc(f.descripcion)}"></div>`).join('');
  activarSkeleton();
}).catch(fallo);
activarSkeleton();
