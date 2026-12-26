/* Configuración y utilidades. Los datos están en la carpeta data/ */
const PHONE='5350000000'; // código de país + número, solo dígitos
let PRODUCTS=[];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const money=n=>'$'+n.toFixed(2), prod=id=>PRODUCTS.find(p=>p.id===id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const final=p=>Math.round(p.precio*(100-p.rebaja))/100; // precio con rebaja
$('#tel').textContent='+'+PHONE;
