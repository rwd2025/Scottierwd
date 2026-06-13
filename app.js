const THEMES = [
  ['forged-steel','Forged Steel'], ['diesel-power','Diesel Power'], ['black-ops','Black Ops'], ['american-iron','American Iron'], ['fast-chrome','Fast & Chrome'],
  ['wrench-gears','Wrench & Gears'], ['industrial-edge','Industrial Edge'], ['midnight-garage','Midnight Garage'], ['off-road','Off Road'], ['premium-leather','Premium Leather']
];
const MODULES = [
  ['customers','👥','Customers','Add and manage customers'], ['units','🚚','Units','Trucks, trailers, equipment'], ['quotes','📄','Quotes','Build estimates'], ['workorders','🧾','Work Orders','Approve and track work'],
  ['invoices','💵','Invoices','Bill and collect'], ['clock','⏱','Time Clock','A / B / C job clocks'], ['repairhud','🔧','Repair HUD','Active repair command screen'], ['parts','🧩','Parts','Installed / setup required'],
  ['camera','📷','Camera / OCR','Under construction'], ['gps','📍','GPS','Under construction'], ['memory','🧠','Memory','Repair history'], ['suppliers','🏪','Suppliers','Vendor directory'],
  ['reports','📊','Reports','Business snapshot'], ['settings','⚙','Settings','Appearance and app setup'], ['ai','🤖','AI Assistant','Under construction'], ['add','＋','Add Module','Future expansion']
];
const state = {
  view: localStorage.getItem('rw_view') || 'home',
  theme: localStorage.getItem('rw_theme') || 'midnight-garage',
  data: JSON.parse(localStorage.getItem('rw_data') || '{"customers":[],"units":[],"quotes":[],"workorders":[],"invoices":[]}')
};
function save(){ localStorage.setItem('rw_data', JSON.stringify(state.data)); localStorage.setItem('rw_theme', state.theme); localStorage.setItem('rw_view', state.view); }
function setTheme(name){ state.theme=name; document.documentElement.style.setProperty('--bg', `url("assets/themes/${name}.jpg")`); save(); }
function nav(view){ state.view=view; save(); render(); document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active', b.dataset.view===view)); }
function card([key,ico,title,sub]){ return `<button class="tile" data-view="${key}"><span class="ico">${ico}</span><span><b>${title}</b><span>${sub}</span></span></button>`; }
function home(){ return `<div class="hero"><div class="row between"><div><h1>Command Center</h1><p class="muted">Stable Phase 1 graphics build</p></div><span class="badge">${themeName()}</span></div><div class="active-card"><div class="metric"><small>Active Unit</small><strong>No Unit Selected</strong></div><div class="metric"><small>Active Customer</small><strong>No Customer</strong></div><div class="metric"><small>Clock</small><strong>0:00:00</strong></div><div class="metric"><small>Open Jobs</small><strong>${state.data.workorders.length}</strong></div></div></div><div class="ai-mini" data-view="ai"><img src="assets/logo-badge.jpg" alt=""><div><h3>Rolling Wrench AI</h3><p class="under">Under Construction</p><p class="small">Installed safely. It will not run off screen or crash the app.</p></div></div><div class="grid">${MODULES.map(card).join('')}</div>`; }
function themeName(){ return THEMES.find(t=>t[0]===state.theme)?.[1] || 'Theme'; }
function simple(title, text){ return `<div class="module-page"><div class="page-title"><h1>${title}</h1><p class="muted">${text}</p></div><div class="notice"><b>Module installed.</b><br><span class="small">This screen is safe for Phase 1 and ready for features to be added without breaking the rest of the app.</span></div>${backButton()}</div>`; }
function formPage(type,title,fields){
  const rows=state.data[type]||[];
  return `<div class="module-page"><div class="page-title"><h1>${title}</h1><p class="muted">No demo names. Add your own records.</p></div><form class="form" data-save-type="${type}">${fields.map(f=>`<input class="input" name="${f}" placeholder="${label(f)}">`).join('')}<button class="btn" type="submit">Save ${title.slice(0,-1)}</button></form><div class="list">${rows.length?rows.map(r=>`<div class="item"><b>${escapeHtml(Object.values(r)[0]||'Saved Record')}</b><br><span class="small">${Object.entries(r).slice(1).map(([k,v])=>`${label(k)}: ${escapeHtml(v)}`).join(' • ')}</span></div>`).join(''):`<div class="item muted">No records saved yet.</div>`}</div></div>`;
}
function clockPage(){ return `<div class="module-page"><div class="page-title"><h1>Time Clock</h1><p class="muted">A/B/C clock structure ready for Phase 2 logic.</p></div><div class="clockbox">${['A','B','C'].map(x=>`<div class="item"><b>Job ${x}</b><div class="clocktime">0:00:00</div><button class="btn secondary">Start</button></div>`).join('')}</div><div class="notice">Clock buttons are parked safe in Phase 1. Phase 2 will add live timing and job assignment.</div></div>`; }
function settings(){ return `<div class="module-page"><div class="page-title"><h1>Settings</h1><p class="muted">All 10 concept graphics are built in here.</p></div><h3>Appearance Theme</h3><div class="theme-grid">${THEMES.map(([id,name])=>`<button class="theme-card ${id===state.theme?'active':''}" data-theme="${id}"><img src="assets/themes/${id}.jpg" alt="${name}"><div>${name}</div></button>`).join('')}</div><div class="notice"><b>Fixed background system active.</b><br><span class="small">Background stays behind every screen. Buttons and data stay the same when switching themes.</span></div></div>`; }
function jobs(){ return `<div class="page-title"><h1>Jobs</h1><p class="muted">Core shop workflow</p></div><div class="grid">${[['quotes','📄','Quotes','Create estimates'],['workorders','🧾','Work Orders','Track approved jobs'],['invoices','💵','Invoices','Bill customers'],['clock','⏱','Time Clock','A/B/C clocks'],['repairhud','🔧','Repair HUD','Job command screen'],['camera','📷','Photos / OCR','Under construction']].map(card).join('')}</div>`; }
function business(){ return `<div class="page-title"><h1>Business</h1><p class="muted">Reports and money screens</p></div><div class="hero"><div class="active-card"><div class="metric"><small>Customers</small><strong>${state.data.customers.length}</strong></div><div class="metric"><small>Units</small><strong>${state.data.units.length}</strong></div><div class="metric"><small>Invoices</small><strong>${state.data.invoices.length}</strong></div><div class="metric"><small>Reports</small><strong>Ready</strong></div></div></div><div class="grid">${[['reports','📊','Reports','Installed safe'],['suppliers','🏪','Suppliers','Vendor directory'],['invoices','💵','Invoices','Billing'],['settings','⚙','Settings','Pricing later']].map(card).join('')}</div>`; }
function tools(){ return `<div class="page-title"><h1>Tools</h1><p class="muted">Future modules stay safe until activated</p></div><div class="grid">${[['repairhud','🔧','Repair HUD','Installed'],['parts','🧩','Parts','Setup required'],['camera','📷','Camera / OCR','Under construction'],['gps','📍','GPS','Under construction'],['memory','🧠','Memory','Installed'],['ai','🤖','AI Assistant','Under construction']].map(card).join('')}</div>`; }
function render(){
  const v=state.view; const el=document.getElementById('view');
  if(v==='home') el.innerHTML=home();
  else if(v==='settings') el.innerHTML=settings();
  else if(v==='jobs') el.innerHTML=jobs();
  else if(v==='business') el.innerHTML=business();
  else if(v==='tools') el.innerHTML=tools();
  else if(v==='customers') el.innerHTML=formPage('customers','Customers',['name','phone','email','notes']);
  else if(v==='units') el.innerHTML=formPage('units','Units',['unit','vin','mileage_hours','notes']);
  else if(['quotes','workorders','invoices'].includes(v)) el.innerHTML=formPage(v, titleCase(v), ['customer','unit','description','amount']);
  else if(v==='clock') el.innerHTML=clockPage();
  else if(v==='ai') el.innerHTML=simple('Rolling Wrench AI','Under Construction. Button stays inside the app and does not overflow.');
  else if(v==='camera') el.innerHTML=simple('Camera / OCR','Installed for future VIN, part, receipt, and note scanning.');
  else if(v==='gps') el.innerHTML=simple('GPS','Installed for future pin drop, mileage, and route history.');
  else if(v==='repairhud') el.innerHTML=simple('Repair HUD','Future active repair screen for notes, photos, parts, labor, and procedures.');
  else if(v==='parts') el.innerHTML=simple('Parts','Future OEM parts, cross reference, and supplier lookup module.');
  else if(v==='memory') el.innerHTML=simple('Memory','Future repair history, warranty notes, and customer/unit memory.');
  else if(v==='suppliers') el.innerHTML=simple('Suppliers','Future vendor directory and preferred supplier notes.');
  else if(v==='reports') el.innerHTML=simple('Reports','Future labor sold, parts sold, revenue, expenses, and open invoices.');
  else el.innerHTML=simple('Add Module','Future expansion slot.');
  bind();
}
function bind(){
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>nav(b.dataset.view));
  document.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.theme); render();});
  document.querySelectorAll('form[data-save-type]').forEach(f=>f.onsubmit=e=>{e.preventDefault(); const type=f.dataset.saveType; const obj={}; new FormData(f).forEach((v,k)=>obj[k]=String(v).trim()); state.data[type].push(obj); save(); render();});
}
function backButton(){ return `<button class="btn secondary" data-view="home">Back Home</button>`; }
function label(s){ return s.replace(/_/g,' ').replace(/\b\w/g,m=>m.toUpperCase()); }
function titleCase(s){ return label(s); }
function escapeHtml(s){ return String(s).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
setTheme(state.theme); render();
if('serviceWorker' in navigator){ window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{})); }
