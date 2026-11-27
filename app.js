const catalog=[
 {name:"Ropa en general",price:20,unit:"Kg",type:"weight"},
 {name:"Toalla",price:20,unit:"unidad",type:"piece"},
 {name:"Sábana individual",price:25,unit:"unidad",type:"piece"},
 {name:"Sábana matrimonial",price:35,unit:"unidad",type:"piece"},
 {name:"Cobija individual",price:45,unit:"unidad",type:"piece"},
 {name:"Cobija matrimonial",price:60,unit:"unidad",type:"piece"},
 {name:"Edredón individual",price:55,unit:"unidad",type:"piece"},
 {name:"Edredón matrimonial",price:70,unit:"unidad",type:"piece"},
 {name:"Funda de almohada",price:10,unit:"unidad",type:"piece"},
 {name:"Mantel",price:25,unit:"unidad",type:"piece"},
 {name:"Cortina",price:35,unit:"unidad",type:"piece"},
 {name:"Otro artículo",price:20,unit:"unidad",type:"piece"}
];
let items=[];let payment="pending";
const $=id=>document.getElementById(id);
const money=n=>"$"+Number(n||0).toFixed(2);
function init(){
 const sel=$("article");
 catalog.forEach((x,i)=>{let o=document.createElement("option");o.value=i;o.textContent=`${x.name} — ${money(x.price)}/${x.unit}`;sel.appendChild(o)});
 updateForm();render();
 sel.addEventListener("change",updateForm);$("qty").addEventListener("input",updateLine);$("price").addEventListener("input",updateLine);
 $("addBtn").onclick=addItem;$("clearBtn").onclick=clearTicket;$("generateBtn").onclick=openTicket;
 document.querySelectorAll(".pay").forEach(b=>b.onclick=()=>setPayment(b.dataset.pay));
 $("historyBtn").onclick=renderHistory;$("close").onclick=()=>$("modal").classList.add("hidden");
 $("saveImg").onclick=saveTicketImage;$("shareBtn").onclick=shareTicket;
 renderHistory();
}
function selected(){return catalog[Number($("article").value)]}
function updateForm(){let x=selected();$("unit").textContent=x.unit;$("price").value=x.price;$("qty").value=1;$("qty").step=x.type==="weight"?"0.01":"1";$("qtyLabel").textContent=x.type==="weight"?"Cantidad (kg)":"Cantidad (unidades)";updateLine()}
function updateLine(){let q=Number($("qty").value)||0,p=Number($("price").value)||0;$("lineTotal").textContent=money(q*p)}
function addItem(){let x=selected(),q=Number($("qty").value),p=Number($("price").value);if(!q||q<0||p<0)return;items.push({name:x.name,qty:q,unit:x.unit,price:p,total:q*p});render();$("qty").value=1;updateLine()}
function render(){
 $("count").textContent=`${items.length} ${items.length===1?"artículo":"artículos"}`;
 $("total").textContent=money(items.reduce((s,x)=>s+x.total,0));
 $("items").innerHTML="";
 $("empty").style.display=items.length?"none":"block";
 items.forEach((x,i)=>{let d=document.createElement("div");d.className="item";d.innerHTML=`<div><div class="item-name">${esc(x.name)}</div><div class="item-meta">${fmtQty(x.qty,x.unit)} × ${money(x.price)}/${x.unit}</div></div><div class="item-price">${money(x.total)}</div><button class="delete" aria-label="Eliminar">×</button>`;d.querySelector(".delete").onclick=()=>{items.splice(i,1);render()};$("items").appendChild(d)});
}
function fmtQty(q,u){return u==="Kg"?`${q} kg`:`${q} ${q===1?"pza":"pzas"}`}
function clearTicket(){if(confirm("¿Limpiar todos los artículos de este ticket?")){items=[];render()}}
function setPayment(v){payment=v;document.querySelectorAll(".pay").forEach(b=>b.classList.toggle("active",b.dataset.pay===v));$("methodWrap").classList.toggle("hidden",v!=="paid")}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function folio(){return String(Date.now()).slice(-6)}
function ticketHTML(){
 let total=items.reduce((s,x)=>s+x.total,0), client=$("client").value.trim()||"Cliente sin nombre",notes=$("notes").value.trim()||"Sin observaciones",f=folio(),d=new Date();
 let date=d.toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"}),time=d.toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"});
 let rows=items.map(x=>`<div class="trow"><div><b>${esc(x.name)}</b></div><div class="qty">${fmtQty(x.qty,x.unit)}</div><div class="amount">${money(x.total)}</div></div>`).join("");
 return `<div class="ticket"><div class="ticket-top"><div class="ticket-brand">Guerrero<span>Clean</span></div><div class="ticket-laundry">L A V A N D E R Í A</div><div class="ticket-title">TICKET DE SERVICIO</div><div class="ticket-meta"><div class="meta-box"><small>FOLIO</small><b>#${f}</b></div><div class="meta-box"><small>FECHA</small><b>${date}<br>${time}</b></div></div></div><div class="client-strip"><small>CLIENTE</small><b>${esc(client)}</b></div><div class="ticket-body"><div class="table-head"><div>Servicio / Artículo</div><div style="text-align:center">Cantidad</div><div style="text-align:right">Importe</div></div>${rows||`<div class="trow"><div>Sin artículos</div><div></div><div></div></div>`}<div class="ticket-total"><b>TOTAL:</b><strong>${money(total)}</strong></div><div class="delivery">🚚 Entrega estimada: 24 – 48 hrs</div><div class="notes"><b>Observaciones:</b> ${esc(notes)}</div><div class="status ${payment==="paid"?"paid":"pending"}">${payment==="paid"?"PAGADO":"PENDIENTE DE PAGO"}${payment==="paid"?` · ${esc($("method").value)}`:""}</div></div><div class="ticket-foot">¡Gracias por tu confianza!<small>GuerreroClean · Lavado · Secado · Doblado</small></div></div>`
}
function openTicket(){$("ticket").innerHTML=ticketHTML();$("modal").classList.remove("hidden")}
function saveTicket(){let rec={date:new Date().toISOString(),client:$("client").value,items,total:items.reduce((s,x)=>s+x.total,0),payment};let h=JSON.parse(localStorage.getItem("gc_history")||"[]");h.unshift(rec);localStorage.setItem("gc_history",JSON.stringify(h.slice(0,30)));renderHistory()}
function renderHistory(){let h=JSON.parse(localStorage.getItem("gc_history")||"[]");$("history").innerHTML=h.length?h.slice(0,5).map((x,i)=>`<div class="history-item"><div><b>${esc(x.client||"Cliente sin nombre")}</b><small>${new Date(x.date).toLocaleString("es-MX")}</small></div><strong>${money(x.total)}</strong></div>`).join(""):`<div class="empty">Todavía no hay servicios guardados.</div>`}
function svgTicket(){let html=ticketHTML();return html}
async function makeImage(){let ticket=$("ticket");let r=ticket.getBoundingClientRect();let scale=2,w=Math.ceil(r.width),h=Math.ceil(ticket.scrollHeight);let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w*scale}" height="${h*scale}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;background:white;font-family:Arial,Helvetica,sans-serif">${ticket.outerHTML}</div></foreignObject></svg>`;let blob=new Blob([svg],{type:"image/svg+xml;charset=utf-8"});let url=URL.createObjectURL(blob);let img=new Image();return await new Promise((res,rej)=>{img.onload=()=>{let c=document.createElement("canvas");c.width=w*scale;c.height=h*scale;let ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);URL.revokeObjectURL(url);c.toBlob(b=>res(b),"image/png");};img.onerror=rej;img.src=url})}
async function saveTicketImage(){let b=await makeImage(),u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=`GuerreroClean_${folio()}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);saveTicket()}
async function shareTicket(){let b=await makeImage(),file=new File([b],`GuerreroClean_${folio()}.png`,{type:"image/png"});if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({title:"Ticket GuerreroClean",text:"Ticket de servicio GuerreroClean",files:[file]});saveTicket();}else{let u=URL.createObjectURL(b);window.open("https://wa.me/?text="+encodeURIComponent("Te comparto tu ticket de servicio de GuerreroClean."),"_blank");let a=document.createElement("a");a.href=u;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);saveTicket()}}
init();