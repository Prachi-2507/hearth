const MODS=[["projects","Projects"],["clients","Clients"],["finance","Finance"],["hiring","Hiring"],["sales","Sales"]];
const ROLES={all:{label:"Full access",mods:MODS.map(m=>m[0])},editor:{label:"Editor: Projects + Clients",mods:["projects","clients"]},finance:{label:"Finance lead: Finance + Clients",mods:["finance","clients"]}};
const M=Object.fromEntries(MODS);
const CL=[
{id:"acme",name:"Acme Studio",contact:"Priya Nair, Head of Marketing",plan:"Retainer, £6k/mo",note:"Prefers email. Legal reviews every pricing change.",msg:{text:"Can we move the launch to the 14th? Legal hasn’t signed off the pricing page copy yet.",when:"38 min ago",via:"Email"}},
{id:"north",name:"Northwind Labs",contact:"Tom Ellery, COO",plan:"Project, fixed fee",note:"Slack-first. Pays on the 25th.",msg:{text:"Invoice looks fine, passing it to our finance team today.",when:"Yesterday, 4:12 pm",via:"Slack"}},
{id:"linden",name:"Linden Foods",contact:"Maya Osei, Founder",plan:"Prospect, proposal out",note:"Wants a start date before March.",msg:{text:"We’re comparing two quotes. Can you explain the difference in the discovery phase?",when:"2 days ago",via:"Email"}}];
const IT=[
{m:"projects",c:"acme",o:"client",t:"Approve pricing page copy",d:"Due 12 Dec, 5 days late",late:1},
{m:"projects",c:"acme",o:"us",t:"Export final logo files",d:"Due today"},
{m:"projects",c:"north",o:"us",t:"Review QA bugs on dashboard",d:"Due tomorrow"},
{m:"projects",c:"linden",o:"us",t:"Write discovery phase breakdown",d:"Due today"},
{m:"finance",c:"acme",o:"client",t:"Invoice #1042, £8,400",d:"Overdue 6 days",late:1},
{m:"finance",c:"acme",o:"us",t:"Issue credit note for hosting",d:"Due Fri"},
{m:"finance",c:"north",o:"client",t:"Invoice #1051, £12,000",d:"Sent yesterday, due the 25th"},
{m:"hiring",c:"acme",o:"us",t:"Review 2 designer candidates for Acme work",d:"Due today"},
{m:"hiring",c:"north",o:"client",t:"Client interview slot for contractor",d:"Asked Mon"},
{m:"sales",c:"acme",o:"client",t:"Renewal proposal, awaiting signature",d:"Sent 9 days ago"},
{m:"sales",c:"linden",o:"us",t:"Reply to quote comparison",d:"Client asked 2 days ago",late:1},
{m:"sales",c:"linden",o:"client",t:"Signed scope of work",d:"Sent Mon"}];
const $=s=>document.querySelector(s);
let role="all";try{role=localStorage.getItem("hearth-role")||"all"}catch(e){}
if(!ROLES[role])role="all";
const can=m=>ROLES[role].mods.includes(m);
const cn=id=>CL.find(c=>c.id===id).name;
const vis=()=>IT.filter(i=>can(i.m));
const tag=(o,late)=>o==="us"?'<span class="tag us">Waiting on us</span>':'<span class="tag client">Waiting on client</span>';
const lateTag=i=>i.late?'<span class="tag bad">Late</span>':"";
const row=(i,showC=true)=>`<div class="row"><span class="mod">${M[i.m]}</span><div><b>${i.t}</b><small>${showC?cn(i.c)+" · ":""}${i.d}</small></div><span>${lateTag(i)} ${tag(i.o)}</span><a class="btn ghost sm" href="#call/${i.c}">Open client</a></div>`;
const empty=(t,b,btn,href)=>`<div class="empty"><b>${t}</b>${b}${btn?`<br><a class="btn sec sm" href="${href}">${btn}</a>`:""}</div>`;

function renderNav(r){
  const us=m=>IT.filter(i=>i.m===m&&i.o==="us").length;
  let h='<div class="logo">Hearth</div>';
  h+=`<a class="nl ${r==="home"?"on":""}" href="#home">Home</a><div class="nh">Your areas</div>`;
  MODS.filter(m=>can(m[0])).forEach(m=>{h+=`<a class="nl ${r===m[0]?"on":""}" href="#${m[0]}">${m[1]}${us(m[0])?`<span class="n" title="Waiting on us">${us(m[0])}</span>`:""}</a>`});
  h+=`<div class="nh">Reference</div><a class="nl ${r==="call"?"on":""}" href="#call/acme">Before the call</a><a class="nl ${r==="design"?"on":""}" href="#design">Design system</a>`;
  h+=`<div class="role"><label for="role">Viewing as</label><select id="role" class="in">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${k===role?"selected":""}>${v.label}</option>`).join("")}</select>${role!=="all"?`<p class="sub" style="margin:8px 0 0;font-size:12px">Showing ${ROLES[role].mods.length} of 5 areas. Everything else stays out of the way.</p>`:""}</div>`;
  $("#nav").innerHTML=h;
  $("#role").onchange=e=>{role=e.target.value;try{localStorage.setItem("hearth-role",role)}catch(x){}
    if(!can(location.hash.slice(1).split("/")[0])&&MODS.some(m=>m[0]===location.hash.slice(1).split("/")[0]))location.hash="#home";else route()};
}
function home(){
  const v=vis(),us=v.filter(i=>i.o==="us"),cl=v.filter(i=>i.o==="client"),late=v.filter(i=>i.late);
  let h=`<h1>Today</h1><p class="sub">Friday 18 December · ${ROLES[role].mods.length===5?"All five areas":"Your "+ROLES[role].mods.length+" areas"}</p>`;
  if(late.length)h+=`<div class="alert bad"><span><b>${late.length} item${late.length>1?"s are":" is"} late.</b> ${late.map(i=>i.t).slice(0,2).join("; ")}${late.length>2?" and more":""}.</span><a class="btn sec sm" href="#call/${late[0].c}">Open ${cn(late[0].c)}</a></div>`;
  h+=`<div class="ball"><div class="card cl-c"><div><div class="mod">Waiting on client</div><strong>${cl.length}</strong></div><span class="tag client">Chase</span></div><div class="card us-c"><div><div class="mod">Waiting on us</div><strong>${us.length}</strong></div><span class="tag us">Do next</span></div></div>`;
  h+=`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(380px,1fr))"><div class="card"><h3>Waiting on us</h3>${us.length?us.map(i=>row(i)).join(""):empty("Nothing waiting on you","You’re clear for today.")}</div><div class="card"><h3>Waiting on client</h3>${cl.length?cl.map(i=>row(i)).join(""):empty("Nothing waiting on clients","No open requests.")}</div></div>`;
  return h;
}
function modPage(m){
  if(!can(m))return `<h1>${M[m]}</h1>`+empty("This area isn’t part of your view","Ask an admin to add "+M[m]+", or switch role in the sidebar.","Go to Home","#home");
  if(m==="clients")return `<h1>Clients</h1><p class="sub">Open a client to prepare for a call.</p><div class="card">${CL.map(c=>{const it=IT.filter(i=>i.c===c.id&&can(i.m));const u=it.filter(i=>i.o==="us").length;return `<div class="row" style="grid-template-columns:1fr auto auto"><div><b>${c.name}</b><small>Last said: “${c.msg.text.slice(0,70)}…”</small></div><span>${u?`<span class="tag us">${u} on us</span>`:'<span class="tag ok">Clear</span>'} <span class="tag client">${it.length-u} on client</span></span><a class="btn sm" href="#call/${c.id}">Before the call</a></div>`}).join("")}</div>`;
  const it=IT.filter(i=>i.m===m);
  return `<h1>${M[m]}</h1><p class="sub">${it.length} open items across clients.</p><div class="card">${it.length?it.map(i=>row(i)).join(""):empty("Nothing open","New items appear here.")}</div>`;
}
function call(id,tab){
  const c=CL.find(x=>x.id===id)||CL[0];tab=tab||"all";
  let it=IT.filter(i=>i.c===c.id&&can(i.m));
  const nu=it.filter(i=>i.o==="us").length,nc=it.length-nu;
  const shown=tab==="all"?it:it.filter(i=>i.o===tab);
  const mods=ROLES[role].mods.filter(m=>m!=="clients");
  let h=`<div class="demo" style="justify-content:space-between"><div><h1>${c.name}</h1><p class="sub" style="margin-bottom:var(--s4)">Call in 10 minutes · ${c.contact}</p></div><div style="min-width:200px"><label for="cs">Client</label><select id="cs" class="in">${CL.map(x=>`<option value="${x.id}" ${x.id===c.id?"selected":""}>${x.name}</option>`).join("")}</select></div></div>`;
  h+=`<div class="said" role="region" aria-label="Last thing the client said"><small>Last thing they said · ${c.msg.via} · ${c.msg.when}</small><p>“${c.msg.text}”</p><a class="btn sm" href="#call/${c.id}">Reply owed by us</a></div>`;
  h+=`<div class="ball"><div class="card cl-c"><div><div class="mod">Waiting on client</div><strong>${nc}</strong></div><span class="tag client">Ask on call</span></div><div class="card us-c"><div><div class="mod">Waiting on us</div><strong>${nu}</strong></div><span class="tag us">Own up to</span></div></div>`;
  h+=`<div class="tabs" role="tablist">${[["all","Everything"],["client","Waiting on client"],["us","Waiting on us"]].map(t=>`<a role="tab" class="${tab===t[0]?"on":""}" href="#call/${c.id}/${t[0]}">${t[1]}</a>`).join("")}</div>`;
  h+=`<div class="grid">`;
  mods.forEach(m=>{const r=shown.filter(i=>i.m===m);h+=`<div class="card"><h3>${M[m]}<span class="mod">${r.length}</span></h3>${r.length?r.map(i=>row(i,false).replace(/<span class="mod">.*?<\/span>/,"")).join("").replace(/grid-template-columns/,"")  :empty("Nothing here","No "+(tab==="all"?"open":"matching")+" items.")}</div>`});
  h+=`<div class="card"><h3>About this client</h3><div class="row" style="grid-template-columns:90px 1fr"><span class="mod">Contact</span><span>${c.contact}</span></div><div class="row" style="grid-template-columns:90px 1fr"><span class="mod">Plan</span><span>${c.plan}</span></div><div class="row" style="grid-template-columns:90px 1fr"><span class="mod">Notes</span><span>${c.note}</span></div></div></div>`;
  if(role!=="all")h+=`<div class="alert info" style="margin-top:var(--s4)">Showing only the areas in your view (${ROLES[role].mods.map(x=>M[x]).join(", ")}).</div>`;
  return h;
}
function design(){
  const col=[["Surface","--surface"],["Page","--bg"],["Ink","--ink"],["Muted","--muted"],["Line","--line"],["Client","--client"],["Us","--us"],["Good","--ok"],["Bad","--bad"]];
  const type=[["2xl","38","Page number"],["xl","28","Page title"],["lg","20","Section, quote"],["md","16","Body"],["sm","14","Controls, rows"],["xs","12","Tags, labels"]];
  const sp=[1,2,3,4,5,6];
  let h=`<h1>Design system</h1><p class="sub">Every screen in Hearth is built from only what is on this page.</p>`;
  h+=`<h2>Colour</h2><div class="sw">${col.map(c=>`<div><i style="background:var(${c[1]});border-bottom:1px solid var(--line)"></i><span><b>${c[0]}</b><br>${c[1]}</span></div>`).join("")}</div><p class="sub" style="margin-top:12px">Blue always means the ball is with the client. Amber always means it is with us.</p>`;
  h+=`<h2>Type scale</h2><div class="card">${type.map(t=>`<div class="row" style="grid-template-columns:60px 50px 1fr"><span class="mod">${t[0]}</span><span class="mod">${t[1]}px</span><span style="font-size:${t[1]}px;line-height:1.2">${t[2]}</span></div>`).join("")}</div>`;
  h+=`<h2>Spacing (4px base)</h2><div class="card">${sp.map(s=>`<div class="row" style="grid-template-columns:60px 50px 1fr"><span class="mod">s${s}</span><span class="mod">${[4,8,12,16,24,32][s-1]}px</span><span class="bar" style="width:${[4,8,12,16,24,32][s-1]}px"></span></div>`).join("")}</div>`;
  h+=`<h2>Button</h2><div class="card demo"><a class="btn" href="#design">Primary</a><a class="btn sec" href="#design">Secondary</a><a class="btn ghost" href="#design">Ghost</a><a class="btn sm" href="#design">Small</a></div>`;
  h+=`<h2>Input</h2><div class="card" style="max-width:360px"><label for="d1">Label</label><input id="d1" class="in" placeholder="Search clients"></div>`;
  h+=`<h2>Status tag</h2><div class="card demo"><span class="tag client">Waiting on client</span><span class="tag us">Waiting on us</span><span class="tag ok">Paid</span><span class="tag bad">Late</span></div>`;
  h+=`<h2>Table row</h2><div class="card">${row(IT[0])}</div>`;
  h+=`<h2>Card</h2><div class="card" style="max-width:360px"><h3>Card title<span class="mod">3</span></h3><p class="sub" style="margin:0">Cards hold one topic. Same radius, one border, no shadow.</p></div>`;
  h+=`<h2>Tabs</h2><div class="tabs" style="margin:0"><a class="on" href="#design">Everything</a><a href="#design">Waiting on client</a><a href="#design">Waiting on us</a></div>`;
  h+=`<h2>Empty state</h2>${empty("Nothing waiting on you","Say what is empty, then what to do next.","Go to Home","#home")}`;
  h+=`<h2>Alert</h2><div class="alert bad"><span><b>Invoice #1042 is late.</b> Six days overdue.</span><a class="btn sec sm" href="#design">Open</a></div><div class="alert info"><span>Info: neutral heads-up.</span></div><div class="alert ok"><span>Done: saved.</span></div>`;
  return h;
}
function route(){
  const [r,a,b]=(location.hash.slice(1)||"home").split("/");
  let h;
  if(r==="home")h=home();else if(r==="call")h=call(a,b);else if(r==="design")h=design();else if(M[r])h=modPage(r);else h=home();
  renderNav(M[r]||r==="call"||r==="design"?r:"home");
  $("#main").innerHTML=h;
  const cs=$("#cs");if(cs)cs.onchange=e=>location.hash="#call/"+e.target.value;
  window.scrollTo(0,0);
}
addEventListener("hashchange",route);route();
