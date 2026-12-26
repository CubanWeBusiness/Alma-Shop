/* Skeleton -> contenido */
function activarSkeleton(){
  $$('.sk img').forEach(i=>{const ok=()=>i.parentNode.classList.add('ok');i.complete&&i.naturalWidth?ok():i.onload=ok});
}

/* ===== Reveal de textos ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
$$('.rv').forEach(x=>io.observe(x));


/* ===== Animación al pulsar cualquier botón ===== */
document.addEventListener('click',e=>{const b=e.target.closest('button,.pill');
  if(b&&!still)b.animate([{scale:1},{scale:.9},{scale:1.07},{scale:1}],{duration:320,easing:'ease-out'})},true);
