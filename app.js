const catalog=[
 {name:"Ropa en general",unit:"kg",price:20},
 {name:"Toallas de baño",unit:"pza",price:20},
 {name:"Sábanas individuales",unit:"juego",price:45},
 {name:"Sábanas matrimoniales",unit:"juego",price:55},
 {name:"Sábanas King/Queen",unit:"juego",price:65},
 {name:"Edredón individual",unit:"pza",price:80},
 {name:"Edredón matrimonial",unit:"pza",price:95},
 {name:"Edredón King/Queen",unit:"pza",price:120},
 {name:"Calzado",unit:"par",price:50},
 {name:"Frazada pequeña",unit:"pza",price:40},
 {name:"Frazada individual",unit:"pza",price:50},
 {name:"Frazada matrimonial",unit:"pza",price:60},
 {name:"Frazada King Size",unit:"pza",price:70},
 {name:"Almohada / cojín",unit:"pza",price:30}
];
const $=s=>document.querySelector(s);
const lines=[];
const money=n=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(n);
function pad(n){return String(n).padStart(2,"0")}
function setNow(){const d=new Date();$("#date").value=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;$("#time").value=`${pad(d.getHours())}:${pad(d.getMinutes())}`;}
function makeFolio(){const d=new Date(); return "GC-"+String(d.getFullYear()).slice(2)+pad(d.getMonth()+1)+pad(d.getDate())+"-"+Math.floor(100+Math.random()*900)}
function renderCatalog(){catalog.forEach((x,i)=>{const o=document.createElement("option");o.value=i;o.textContent=`${x.name} · ${money(x.price)}/${x.unit}`;$("#item").appendChild(o)})}
function render(){const body=$("#lines");body.innerHTML="";let total=0;lines.forEach((x,i)=>{const sub=x.qty*x.price;total+=sub;const tr=document.createElement("tr");tr.innerHTML=`<td>${x.name}</td><td>${x.qty} ${x.unit}</td><td>${money(x.price)}</td><td>${money(sub)}</td><td><button class="remove" data-i="${i}" aria-label="Eliminar">×</button></td>`;body.appendChild(tr)});$("#empty").style.display=lines.length?"none":"block";$("#total").textContent=money(total);body.querySelectorAll(".remove").forEach(b=>b.onclick=()=>{lines.splice(Number(b.dataset.i),1);render()})}
function add(){const x=catalog[Number($("#item").value)];const q=Number($("#qty").value);if(!x||!q||q<=0)return;lines.push({...x,qty:q});$("#qty").value=1;render()}
function data(){return {client:$("#client").value.trim()||"Cliente",date:$("#date").value,time:$("#time").value,notes:$("#notes").value.trim(),folio:$("#folio").textContent,total:lines.reduce((s,x)=>s+x.qty*x.price,0),lines:[...lines]}}
function niceDate(v){if(!v)return "";const [y,m,d]=v.split("-");return `${d}/${m}/${y}`}
function drawTicket(){const d=data(), c=$("#ticketCanvas"), scale=2, w=900, rowH=58, header=390, footer=180, h=Math.max(900,header+rowH*Math.max(1,d.lines.length)+footer);c.width=w*scale;c.height=h*scale;const ctx=c.getContext("2d");ctx.scale(scale,scale);ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);ctx.fillStyle="#172033";ctx.textAlign="center";ctx.font="800 48px system-ui";ctx.fillText("GUERREROCLEAN",w/2,72);ctx.fillStyle="#6b7280";ctx.font="500 22px system-ui";ctx.fillText("LAVADO · SECADO · DOBLADO",w/2,108);ctx.fillStyle="#eef1f5";ctx.fillRect(70,135,w-140,2);ctx.fillStyle="#172033";ctx.font="800 25px system-ui";ctx.fillText(d.folio,w/2,180);ctx.fillStyle="#6b7280";ctx.font="500 21px system-ui";ctx.fillText(`${niceDate(d.date)} · ${d.time}`,w/2,215);ctx.textAlign="left";ctx.fillStyle="#6b7280";ctx.font="800 18px system-ui";ctx.fillText("CLIENTE",72,270);ctx.fillStyle="#172033";ctx.font="600 28px system-ui";ctx.fillText(d.client,72,305);ctx.fillStyle="#6b7280";ctx.font="800 18px system-ui";ctx.fillText("ARTÍCULOS",72,350);let y=400;ctx.font="600 22px system-ui";d.lines.forEach(x=>{ctx.fillStyle="#172033";ctx.fillText(`${x.name}  ·  ${x.qty} ${x.unit}`,72,y);ctx.textAlign="right";ctx.fillText(money(x.qty*x.price),828,y);ctx.textAlign="left";ctx.strokeStyle="#e5e7eb";ctx.beginPath();ctx.moveTo(72,y+16);ctx.lineTo(828,y+16);ctx.stroke();y+=rowH});y+=18;ctx.fillStyle="#6b7280";ctx.font="800 18px system-ui";ctx.fillText("TOTAL",72,y);ctx.textAlign="right";ctx.fillStyle="#172033";ctx.font="800 42px system-ui";ctx.fillText(money(d.total),828,y);ctx.textAlign="left";if(d.notes){y+=55;ctx.fillStyle="#6b7280";ctx.font="800 18px system-ui";ctx.fillText("OBSERVACIONES",72,y);y+=30;ctx.fillStyle="#172033";ctx.font="500 20px system-ui";ctx.fillText(d.notes.slice(0,70),72,y)}ctx.textAlign="center";ctx.fillStyle="#6b7280";ctx.font="500 20px system-ui";ctx.fillText("Entrega estimada: 24–48 hrs",w/2,h-92);ctx.fillStyle="#172033";ctx.font="800 22px system-ui";ctx.fillText("¡Gracias por tu confianza!",w/2,h-54)}
function showPreview(){drawTicket();$("#previewPanel").classList.remove("hidden");$("#previewPanel").scrollIntoView({behavior:"smooth",block:"start"})}
function blob(){return new Promise(r=>$("#ticketCanvas").toBlob(r,"image/png",1))}
$("#addBtn").onclick=add;$("#previewBtn").onclick=showPreview;$("#generateBtn").onclick=showPreview;$("#downloadBtn").onclick=async()=>{const b=await blob();const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`${data().folio}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$("#shareBtn").onclick=async()=>{const b=await blob();const f=new File([b],`${data().folio}.png`,{type:"image/png"});if(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({title:"Ticket GuerreroClean",text:`Ticket ${data().folio}`,files:[f]});}else{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`${data().folio}.png`;a.click();alert("Tu navegador no permite compartir la imagen directamente. Se guardó el PNG para que puedas enviarlo por WhatsApp.");}}
$("#clearBtn").onclick=()=>{if(confirm("¿Limpiar el ticket actual?")){lines.length=0;$("#client").value="";$("#notes").value="";$("#previewPanel").classList.add("hidden");setNow();$("#folio").textContent=makeFolio();render();}}
setNow();$("#folio").textContent=makeFolio();renderCatalog();