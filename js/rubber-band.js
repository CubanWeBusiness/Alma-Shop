/* ===== Rubber band: tope del hero y final del footer ===== */
const hero=$('#inicio'),foot=$('#contacto');let pull=0,el=null,rel,ty=null;
function band(d){ // d>0 tira hacia abajo, d<0 hacia arriba
  if(open||dlg.open||drawer.classList.contains('on')||still)return false;
  const top=scrollY<=0,end=innerHeight+scrollY>=document.documentElement.scrollHeight-2;
  const t=el||(d>0&&top?hero:d<0&&end?foot:null);if(!t)return false;
  el=t;pull+=d;pull=t===hero?Math.max(0,pull):Math.min(0,pull);
  t.style.transition='none';t.style.transform=`translateY(${Math.sign(pull)*110*(1-Math.exp(-Math.abs(pull)/250))}px)`;
  clearTimeout(rel);if(ty===null)rel=setTimeout(release,120);return true;
}
function release(){if(!el)return;const t=el;el=null;pull=0;t.style.transition='transform .6s var(--spring)';t.style.transform='';}
addEventListener('wheel',e=>{if(!e.ctrlKey&&band(-e.deltaY*(e.deltaMode?16:1)*.6))e.preventDefault()},{passive:false});
addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});
addEventListener('touchmove',e=>{if(ty===null||e.touches.length>1||e.target.closest('#sphere,#drawer'))return;const y=e.touches[0].clientY;if(band(y-ty)&&e.cancelable)e.preventDefault();ty=y},{passive:false});
['touchend','touchcancel'].forEach(v=>addEventListener(v,()=>{ty=null;release()}));

