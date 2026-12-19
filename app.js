const starterProjects = [
  {id:"legacy-001",name:"Legacy Mod Project",author:"Autor original",original:"1.7.10",ported:"1.21.1",status:"În lucru",loader:"Fabric",description:"Un proiect demonstrativ pentru a arăta cum va arăta o pagină de mod portat. Înlocuiește aceste informații cu detaliile modului pe care îl restaurezi.",download:""},
  {id:"legacy-002",name:"Classic Mod Revival",author:"Autor original",original:"1.12.2",ported:"1.20.1",status:"Planificat",loader:"Forge",description:"Exemplu de proiect planificat. Adaugă aici descrierea modului original, funcțiile păstrate și schimbările făcute pentru versiunea modernă.",download:""},
  {id:"legacy-003",name:"Old Era Port",author:"Autor original",original:"1.6.4",ported:"1.21.1",status:"Restaurat",loader:"NeoForge",description:"Exemplu de proiect restaurat. Acesta este conținut demonstrativ, nu un mod real disponibil la descărcare.",download:""}
];
let projects = loadProjects();
const grid=document.querySelector("#project-grid"), search=document.querySelector("#search"), versionFilter=document.querySelector("#version-filter"), statusFilter=document.querySelector("#status-filter");
function loadProjects(){try{const saved=localStorage.getItem("minevault-projects");return saved?JSON.parse(saved):starterProjects.map(x=>({...x}));}catch{return starterProjects.map(x=>({...x}));}}
function save(){localStorage.setItem("minevault-projects",JSON.stringify(projects));}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function statusClass(s){return s==="În lucru"?"work":s==="Planificat"?"planned":"";}
function render(){
 const versions=[...new Set(projects.map(p=>p.ported).filter(Boolean))].sort();
 const old=versionFilter.value;versionFilter.innerHTML='<option value="">Toate versiunile noi</option>'+versions.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join("");versionFilter.value=versions.includes(old)?old:"";
 const q=search.value.toLowerCase().trim();
 const list=projects.filter(p=>(!q||[p.name,p.author,p.description,p.original,p.ported].join(" ").toLowerCase().includes(q))&&(!versionFilter.value||p.ported===versionFilter.value)&&(!statusFilter.value||p.status===statusFilter.value));
 grid.innerHTML=list.map((p,i)=>`<article class="project-card" data-id="${esc(p.id)}"><div class="card-art"><div class="mod-glyph">${esc((p.name||"M").slice(0,1).toUpperCase())}</div></div><div class="card-body"><div class="card-top"><span class="status ${statusClass(p.status)}">${esc(p.status)}</span><span class="version-chip">${esc(p.loader||"Mod")}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="card-footer"><span>${esc(p.original)} <b>→</b> ${esc(p.ported)}</span><span>de ${esc(p.author)}</span></div></div></article>`).join("");
 document.querySelector("#empty-state").hidden=list.length>0;document.querySelector("#results-count").textContent=`${list.length} proiecte`;document.querySelector("#stat-total").textContent=String(projects.length).padStart(2,"0");
 grid.querySelectorAll(".project-card").forEach(card=>card.addEventListener("click",()=>showDetail(card.dataset.id)));
}
function showDetail(id){const p=projects.find(x=>x.id===id);if(!p)return;document.querySelector("#detail-content").innerHTML=`<div class="eyebrow">MINEVAULT PROJECT</div><div class="detail-title-row"><div class="detail-glyph">${esc(p.name.slice(0,1).toUpperCase())}</div><div><h2 id="detail-title">${esc(p.name)}</h2><span class="status ${statusClass(p.status)}">${esc(p.status)}</span></div></div><p class="detail-description">${esc(p.description)}</p><div class="detail-data"><div><small>Versiune originală</small><b>${esc(p.original)}</b></div><div><small>Versiune portată</small><b>${esc(p.ported)}</b></div><div><small>Autor original</small><b>${esc(p.author)}</b></div><div><small>Mod loader</small><b>${esc(p.loader||"Nespecificat")}</b></div></div><a class="download-link ${p.download?"":"disabled"}" ${p.download?`href="${esc(p.download)}" target="_blank" rel="noreferrer"`:""}>${p.download?"Descarcă versiunea portată":"Descărcare indisponibilă"}</a>`;document.querySelector("#detail-modal").hidden=false;}
function closeModal(id){document.getElementById(id).hidden=true;}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.hidden=true;}));
search.addEventListener("input",render);versionFilter.addEventListener("change",render);statusFilter.addEventListener("change",render);
document.querySelector("#clear-filters").addEventListener("click",()=>{search.value="";versionFilter.value="";statusFilter.value="";render();});
document.querySelector("#open-admin").addEventListener("click",()=>document.querySelector("#admin-modal").hidden=false);
document.querySelector("#project-form").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));projects.unshift({...d,id:"mv-"+Date.now()});save();render();e.target.reset();closeModal("admin-modal");});
document.querySelector("#export-json").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(projects,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="projects.json";a.click();URL.revokeObjectURL(a.href);});
document.querySelector("#year").textContent=new Date().getFullYear();render();
