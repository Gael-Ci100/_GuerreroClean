const CATALOG=[
{name:'Ropa en general',price:20,unit:'Kg',type:'weight'},
{name:'Toallas de baño',price:20,unit:'pza',type:'piece'},
{name:'Sábana individual',price:25,unit:'pza',type:'piece'},
{name:'Sábana matrimonial',price:35,unit:'pza',type:'piece'},
{name:'Frazada individual',price:45,unit:'pza',type:'piece'},
{name:'Frazada matrimonial',price:60,unit:'pza',type:'piece'},
{name:'Cobija individual',price:45,unit:'pza',type:'piece'},
{name:'Cobija matrimonial',price:60,unit:'pza',type:'piece'},
{name:'Edredón individual',price:55,unit:'pza',type:'piece'},
{name:'Edredón matrimonial',price:70,unit:'pza',type:'piece'},
{name:'Funda de almohada',price:10,unit:'pza',type:'piece'},
{name:'Mantel',price:25,unit:'pza',type:'piece'},
{name:'Cortina',price:35,unit:'pza',type:'piece'},
{name:'Otro artículo',price:20,unit:'pza',type:'piece'}
];
let items=[],payment='pending';
const $=id=>document.getElementById(id);const money=n=>'$'+Number(n||0).toFixed(2);
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function selected(){return CATALOG[Number($('article').value)]||CATALOG[0]}
function qtyText(q,u){return u==='Kg'?`${q} kg`:`${q} ${q===1?'pza':'pzas'}`}
function updateForm(){const x=selected();$('unit').textContent=x.unit;$('price').value=x.price;$('qty').value=1;$('qty').step=x.type==='weight'?'0.01':'1';$('qtyLabel').textContent=x.type==='weight'?'Cantidad (kg)':'Cantidad (unidades)';updateLine()}
function updateLine(){const q=Number($('qty').value)||0,p=Number($('price').value)||0;$('lineTotal').textContent=money(q*p)}
function render(){const total=items.reduce((s,x)=>s+x.total,0);$('count').textContent=`${items.length} ${items.length===1?'artículo':'artículos'}`;$('total').textContent=money(total);$('items').innerHTML='';$('empty').style.display=items.length?'none':'block';items.forEach((x,i)=>{const d=document.createElement('div');d.className='item';d.innerHTML=`<div><div class="item-name">${esc(x.name)}</div><div class="item-meta">${qtyText(x.qty,x.unit)} × ${money(x.price)}/${x.unit}</div></div><div class="item-price">${money(x.total)}</div><button class="delete" aria-label="Eliminar">×</button>`;d.querySelector('.delete').onclick=()=>{items.splice(i,1);render()};$('items').appendChild(d)})}
function addItem(){const x=selected(),q=Number($('qty').value),p=Number($('price').value);if(!(q>0)||!(p>=0))return;items.push({name:x.name,qty:q,unit:x.unit,price:p,total:q*p});render();$('qty').value=1;updateLine()}
function clearTicket(){if(items.length&&confirm('¿Limpiar todos los artículos de este ticket?')){items=[];render()}}
function setPayment(v){payment=v;document.querySelectorAll('.pay').forEach(b=>b.classList.toggle('active',b.dataset.pay===v));$('methodWrap').classList.toggle('hidden',v!=='paid')}
function folio(){return String(Date.now()).slice(-6)}
function ticketHTML(){const total=items.reduce((s,x)=>s+x.total,0),client=$('client').value.trim()||'Cliente sin nombre',notes=$('notes').value.trim()||'Sin observaciones',d=new Date(),date=d.toLocaleDateString('es-MX',{day:'2-digit',month:'short',year:'numeric'}),time=d.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}),rows=items.map(x=>`<div class="trow"><div><b>${esc(x.name)}</b></div><div class="qty">${qtyText(x.qty,x.unit)}</div><div class="amount">${money(x.total)}</div></div>`).join('');return `<div class="ticket"><div class="ticket-top"><div class="ticket-brand"><b>Guerrero</b>Clean</div><div class="ticket-laundry">L A V A N D E R Í A</div><div class="ticket-title">TICKET DE SERVICIO</div><div class="ticket-meta"><div class="meta"><small>FOLIO</small><b>#${folio()}</b></div><div class="meta"><small>FECHA</small><b>${date}<br>${time}</b></div></div></div><div class="client"><small>CLIENTE</small><b>${esc(client)}</b></div><div class="ticket-body"><div class="thead"><div>Servicio / Artículo</div><div style="text-align:center">Cantidad</div><div style="text-align:right">Importe</div></div>${rows||'<div class="trow"><div>Sin artículos</div><div></div><div></div></div>'}<div class="ticket-total"><b>TOTAL:</b><strong>${money(total)}</strong></div><div class="delivery">🚚 Entrega estimada: 24 – 48 hrs</div><div class="notes"><b>Observaciones:</b> ${esc(notes)}</div><div class="status ${payment==='paid'?'paid':'pending'}">${payment==='paid'?`PAGADO · ${esc($('method').value)}`:'PENDIENTE DE PAGO'}</div></div><div class="ticket-foot">¡Gracias por tu confianza!<small>GuerreroClean · Lavado · Secado · Doblado</small></div></div>`}
function openTicket(){$('ticket').innerHTML=ticketHTML();$('modal').classList.remove('hidden')}
function saveRecord(){const h=JSON.parse(localStorage.getItem('gc_history')||'[]');h.unshift({date:new Date().toISOString(),client:$('client').value,items:[...items],total:items.reduce((s,x)=>s+x.total,0),payment});localStorage.setItem('gc_history',JSON.stringify(h.slice(0,30)));renderHistory()}
function renderHistory(){const h=JSON.parse(localStorage.getItem('gc_history')||'[]');$('history').innerHTML=h.length?h.slice(0,6).map(x=>`<div class="history-item"><div><b>${esc(x.client||'Cliente sin nombre')}</b><small>${new Date(x.date).toLocaleString('es-MX')}</small></div><strong>${money(x.total)}</strong></div>`).join(''):'<div class="empty">Todavía no hay servicios guardados.</div>'}
function svgEsc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function wrapText(text,max){const words=String(text||'').split(/\s+/),out=[];let line='';for(const w of words){if((line+' '+w).trim().length>max&&line){out.push(line);line=w}else line=(line+' '+w).trim()}if(line)out.push(line);return out}
function imageSVG(){
 const total=items.reduce((s,x)=>s+x.total,0),client=$('client').value.trim()||'Cliente sin nombre',notes=$('notes').value.trim()||'Sin observaciones',d=new Date();
 const date=d.toLocaleDateString('es-MX',{day:'2-digit',month:'short',year:'numeric'}),time=d.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}),id=folio();
 const W=900, rowH=66, headH=235, clientH=92, tableHead=62, footH=210, totalH=92, deliveryH=58, notesH=78, statusH=50;
 const tableH=Math.max(tableHead+rowH*items.length,tableHead+rowH), H=headH+clientH+tableH+totalH+deliveryH+notesH+statusH+footH+40;
 let y=headH+clientH+tableHead;
 let rows='';
 items.forEach(x=>{rows+=`<rect x="55" y="${y}" width="790" height="${rowH}" fill="#ffffff" stroke="#b9d8e9"/><text x="80" y="${y+40}" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#102c4b">${svgEsc(x.name)}</text><text x="570" y="${y+40}" text-anchor="middle" font-family="Arial,sans-serif" font-size="23" fill="#304e67">${svgEsc(qtyText(x.qty,x.unit))}</text><text x="820" y="${y+40}" text-anchor="end" font-family="Arial,sans-serif" font-size="25" font-weight="800" fill="#123f76">${money(x.total)}</text>`;y+=rowH});
 if(!items.length)rows=`<rect x="55" y="${y}" width="790" height="${rowH}" fill="#ffffff" stroke="#b9d8e9"/><text x="450" y="${y+40}" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" fill="#718493">Sin artículos</text>`;
 const noteLines=wrapText(notes,48).slice(0,2);const noteText=noteLines.map((l,i)=>`<text x="230" y="${y+45+i*25}" font-family="Arial,sans-serif" font-size="19" font-style="italic" fill="#5e7180">${svgEsc(l)}</text>`).join('');
 const statusY=y+notesH+deliveryH+totalH+statusH; 
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
 <defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#07539b"/><stop offset="1" stop-color="#18b8d1"/></linearGradient></defs>
 <rect width="100%" height="100%" fill="#f7fbfe"/>
 <rect x="0" y="0" width="900" height="${headH}" fill="url(#g)"/>
 <text x="55" y="62" font-family="Arial,sans-serif" font-size="42" font-weight="900" fill="#fff">Guerrero<tspan fill="#bfeeff">Clean</tspan></text>
 <text x="57" y="101" font-family="Arial,sans-serif" font-size="20" letter-spacing="7" fill="#fff">L A V A N D E R Í A</text>
 <rect x="75" y="128" width="750" height="65" rx="32" fill="#ffffff22" stroke="#ffffff55"/>
 <text x="450" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#fff">TICKET DE SERVICIO</text>
 <text x="75" y="220" font-family="Arial,sans-serif" font-size="16" fill="#fff">Lavado · Secado · Doblado</text>
 <rect x="45" y="${headH+18}" width="810" height="${clientH-35}" rx="20" fill="#dff2fc"/>
 <text x="75" y="${headH+50}" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#24506d">CLIENTE</text>
 <text x="75" y="${headH+78}" font-family="Arial,sans-serif" font-size="27" font-weight="800" fill="#102c4b">${svgEsc(client)}</text>
 <text x="585" y="${headH+50}" font-family="Arial,sans-serif" font-size="15" fill="#24506d">FOLIO</text><text x="585" y="${headH+78}" font-family="Arial,sans-serif" font-size="22" font-weight="800" fill="#102c4b">#${id}</text>
 <text x="720" y="${headH+50}" font-family="Arial,sans-serif" font-size="15" fill="#24506d">FECHA</text><text x="720" y="${headH+78}" font-family="Arial,sans-serif" font-size="17" font-weight="800" fill="#102c4b">${svgEsc(date)}</text>
 <rect x="55" y="${headH+clientH}" width="790" height="${tableHead}" rx="14" fill="#075b99"/>
 <text x="80" y="${headH+clientH+39}" font-family="Arial,sans-serif" font-size="20" font-weight="800" fill="#fff">SERVICIO / ARTÍCULO</text>
 <text x="570" y="${headH+clientH+39}" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="800" fill="#fff">CANTIDAD</text>
 <text x="820" y="${headH+clientH+39}" text-anchor="end" font-family="Arial,sans-serif" font-size="20" font-weight="800" fill="#fff">IMPORTE</text>
 ${rows}
 <rect x="55" y="${y+15}" width="790" height="${totalH-15}" rx="14" fill="#0a3f7b"/>
 <text x="85" y="${y+70}" font-family="Arial,sans-serif" font-size="28" font-weight="900" fill="#fff">TOTAL:</text>
 <text x="810" y="${y+70}" text-anchor="end" font-family="Arial,sans-serif" font-size="34" font-weight="900" fill="#fff">${money(total)}</text>
 <rect x="55" y="${y+totalH+3}" width="790" height="${deliveryH-8}" rx="16" fill="#dff4fb"/>
 <text x="80" y="${y+totalH+40}" font-family="Arial,sans-serif" font-size="19" font-weight="800" fill="#164d6d">Entrega estimada: 24 – 48 hrs</text>
 <rect x="55" y="${y+totalH+deliveryH}" width="790" height="${notesH-8}" rx="15" fill="#fff" stroke="#b9d8e9"/>
 <text x="80" y="${y+totalH+deliveryH+34}" font-family="Arial,sans-serif" font-size="18" font-weight="800" fill="#173c57">Observaciones:</text>${noteText}
 <text x="80" y="${y+totalH+deliveryH+notesH+32}" font-family="Arial,sans-serif" font-size="17" font-weight="900" fill="${payment==='paid'?'#17734e':'#a66a08'}">${payment==='paid'?'PAGADO · '+svgEsc($('method').value):'PENDIENTE DE PAGO'}</text>
 <text x="450" y="${H-82}" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-style="italic" font-weight="800" fill="#07539b">¡Gracias por tu confianza!</text>
 <text x="450" y="${H-45}" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#5d7180">GuerreroClean · Lavado · Secado · Doblado</text>
 </svg>`
}
async function makeImage(){
 const svg=imageSVG(),blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),img=new Image();
 return new Promise((resolve,reject)=>{img.onload=()=>{const c=document.createElement('canvas');c.width=900*2;c.height=1600*2;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);c.toBlob(b=>b?resolve(b):reject(new Error('No se pudo crear PNG')),'image/png',1)};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('No se pudo cargar SVG'))};img.src=url})
}
async function saveImage(){try{const b=await makeImage();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`GuerreroClean_${folio()}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);saveRecord()}catch(e){alert('No se pudo generar la imagen. Intenta nuevamente; el ticket seguirá disponible en pantalla.')}}
async function share(){try{const b=await makeImage();const f=new File([b],`GuerreroClean_${folio()}.png`,{type:'image/png'});if(navigator.share && (!navigator.canShare || navigator.canShare({files:[f]}))){await navigator.share({title:'Ticket GuerreroClean',text:'Ticket de servicio GuerreroClean',files:[f]});saveRecord();return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);if(/Android/i.test(navigator.userAgent)){window.location.href='whatsapp://send?text='+encodeURIComponent('Te comparto tu ticket de servicio de GuerreroClean. La imagen quedó guardada en tu teléfono.');}else{window.open('https://wa.me/?text='+encodeURIComponent('Te comparto tu ticket de servicio de GuerreroClean.'),'_blank')}saveRecord();}catch(e){alert('La imagen se generó pero el navegador no permitió abrir el menú de compartir. Usa “Guardar imagen” y adjúntala en WhatsApp.')}}
function init(){const sel=$('article');CATALOG.forEach((x,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`${x.name} — ${money(x.price)}/${x.unit}`;sel.appendChild(o)});sel.addEventListener('change',updateForm);$('qty').addEventListener('input',updateLine);$('price').addEventListener('input',updateLine);$('addBtn').addEventListener('click',addItem);$('clearBtn').addEventListener('click',clearTicket);$('generateBtn').addEventListener('click',openTicket);$('close').addEventListener('click',()=>$('modal').classList.add('hidden'));$('saveImg').addEventListener('click',saveImage);$('shareBtn').addEventListener('click',share);$('historyBtn').addEventListener('click',renderHistory);document.querySelectorAll('.pay').forEach(b=>b.addEventListener('click',()=>setPayment(b.dataset.pay)));updateForm();render();renderHistory()}
window.addEventListener('DOMContentLoaded',init);
