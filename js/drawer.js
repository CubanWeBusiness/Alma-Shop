/* ===== Drawer ===== */
const panel=$('#panel');
function toggle(on){stop();drawer.classList.toggle('on',on);lock(on);$('header').inert=$('#main').inert=$('#contacto').inert=on;if(!on)cancelSend()}
$('#tab').onclick=()=>{if(open){collapse();return}toggle(!drawer.classList.contains('on'))};
$('#close').onclick=()=>toggle(false);
veil.onclick=()=>open?collapse():toggle(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open)open?collapse():drawer.classList.contains('on')&&toggle(false)});
addEventListener('resize',()=>{if(open){const w=Math.min(420,innerWidth-24),h=Math.min(680,innerHeight-24);place(open,{top:(innerHeight-h)/2,left:(document.documentElement.clientWidth-w)/2,width:w,height:h})}});

/* ===== Botón a progreso -> WhatsApp ===== */
const send=$('#send');let sending;
function cancelSend(){clearTimeout(sending);sending=0;send.classList.remove('go');send.lastChild.textContent='Solicitar envío'}
send.onclick=()=>{if(sending)return;send.classList.add('go');send.lastChild.textContent='Preparando tu pedido...';
  sending=setTimeout(()=>{const lines=Object.entries(cart).map(([id,n])=>`• ${n} x ${prod(id).nombre}: ${money(final(prod(id))*n)}`);
    cancelSend();if(!lines.length)return;
    location.href=`https://wa.me/${PHONE}?text=`+encodeURIComponent(`Hola, Alma Shop. Quiero solicitar un envío:\n${lines.join('\n')}\nTotal: ${money(sum())}`)},2600)};

