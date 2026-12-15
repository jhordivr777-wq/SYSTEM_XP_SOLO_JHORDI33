// METAS CON PROGRESO: ligadas a un atributo y, opcionalmente, a palabras clave de misiones.
function goalProgress(g){
  const keys=(g.keys||'').toLowerCase().split(',').map(k=>k.trim()).filter(Boolean);
  return data.records.filter(r=>r.date>=g.start&&r.attr===g.attr&&(!keys.length||keys.some(k=>(r.mission||'').toLowerCase().includes(k))))
    .reduce((a,r)=>a+Math.max(0,r.xp),0);
}
function renderGoals(){
  const el=document.getElementById('goalsList');if(!el)return;
  el.innerHTML=data.goals.length?data.goals.map(g=>{
    const p=goalProgress(g),pct=Math.min(100,Math.round(p/g.target*100)),done=pct>=100;
    return `<div class="rounded-2xl bg-slate-950/80 border ${done?'border-emerald-700/50':'border-slate-800'} p-3.5">
      <div class="flex justify-between items-start gap-2"><div><div class="text-xs font-bold">${done?'🏆 ':'🎯 '}${safe(g.name)}</div>
      <div class="text-[9px] font-mono text-slate-500 mt-1">${safe(g.attr)}${g.keys?' · '+safe(g.keys):''}</div></div>
      <div class="flex gap-3"><button type="button" class="btn text-slate-500 text-[10px]" data-goaledit="${g.id}"><i class="fa-solid fa-pen"></i></button><button type="button" class="btn text-slate-600 text-[10px]" data-goaldel="${g.id}"><i class="fa-solid fa-trash"></i></button></div></div>
      <div class="h-2 rounded-full bg-slate-900 mt-3 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style="width:${pct}%"></div></div>
      <div class="text-[9px] font-mono text-slate-500 mt-1.5">${p} / ${g.target} XP · ${pct}%</div></div>`}).join('')
    :'<div class="p-3 text-center text-[9px] font-mono text-slate-600">SIN METAS. Crea una con + META</div>';
  data.goals.forEach(g=>{if(!g.done&&goalProgress(g)>=g.target){g.done=true;save();toast('🏆 ¡Meta cumplida: '+g.name+'!')}});
}
async function goalForm(g){
  const r=await sysForm(g?'EDITAR META':'NUEVA META',[{k:'name',label:'Nombre de la meta',ph:'Ej. Inglés nivel B2',req:1,max:40,v:g?g.name:''},{k:'attr',label:'Atributo',opts:ATTRS,v:g?g.attr:ATTRS[0]},{k:'target',label:'XP total para cumplir la meta',type:'number',req:1,v:g?g.target:1000},{k:'keys',label:'Palabras clave (coma). Vacío = cualquier misión',max:80,v:g?g.keys:''}]);if(!r)return;
  const cl=t=>String(t||'').replace(/[<>&"'`]/g,'').trim(),name=cl(r.name).slice(0,40),attr=r.attr,target=r.target,keys=cl(r.keys);if(!name)return;
  if(g)Object.assign(g,{name,attr,target,keys,done:false});else data.goals.push({id:'G'+Date.now(),name,attr,target,keys,start:dateISO(),done:false});
  save();renderAll();
}
function initGoals(){
  const v=document.getElementById('view-attrs');
  v.insertAdjacentHTML('beforeend','<div><div class="flex items-center justify-between gap-3 mb-2"><div class="font-display text-sm font-bold tracking-wider text-slate-300">METAS</div><button type="button" id="goalAdd" class="btn shrink-0 px-3 py-2 rounded-xl bg-purple-400/15 border border-purple-400/30 text-purple-200 text-[9px] font-black">+ META</button></div><div id="goalsList" class="space-y-2"></div></div>');
  document.getElementById('goalAdd').onclick=()=>goalForm();
  document.addEventListener('click',async e=>{const ed=e.target.closest('[data-goaledit]'),dl=e.target.closest('[data-goaldel]');
    if(ed)goalForm(data.goals.find(g=>g.id===ed.dataset.goaledit));
    if(dl&&await sysConfirm('¿Eliminar esta meta?')){data.goals=data.goals.filter(g=>g.id!==dl.dataset.goaldel);data.deletedGoals=data.deletedGoals||[];if(!data.deletedGoals.includes(dl.dataset.goaldel))data.deletedGoals.push(dl.dataset.goaldel);save();renderAll()}});
}
