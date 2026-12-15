// TEMPORADAS: resumen por trimestre o semestre.
function seasonOf(date,len){const y=date.slice(0,4),m=Number(date.slice(5,7));const i=Math.floor((m-1)/len);return {key:y+'-'+i,label:(len===3?'T':'S')+(i+1)+' '+y}}
function renderSeasons(){
  const el=document.getElementById('seasonsList');if(!el)return;
  const len=data.seasonLen||3,map={};
  data.records.forEach(r=>{const s=seasonOf(r.date,len);const o=map[s.key]=map[s.key]||{label:s.label,key:s.key,xp:0,days:new Set(),n:0,attr:{}};
    o.xp+=r.xp;if(!NON_MISSION.includes(r.type)){o.days.add(r.date);o.n++}o.attr[r.attr]=(o.attr[r.attr]||0)+r.xp});
  const list=Object.values(map).sort((a,b)=>b.key.localeCompare(a.key)).slice(0,6);
  el.innerHTML=list.map((o,i)=>{const prev=list[i+1],best=Object.entries(o.attr).filter(e=>e[0]!=='General').sort((a,b)=>b[1]-a[1])[0],d=prev?o.xp-prev.xp:null;
    return `<div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5"><div class="flex justify-between"><div class="text-xs font-bold">${o.label}${i===0?' <span class="text-cyan-300 text-[8px]">ACTUAL</span>':''}</div><div class="text-xs font-mono font-black text-emerald-300">${o.xp} XP</div></div>
    <div class="text-[9px] font-mono text-slate-500 mt-1.5">${o.days.size} días activos · ${o.n} misiones · mejor: ${best?safe(best[0]):'—'}${d===null?'':' · '+(d>=0?'▲ +':'▼ ')+d+' vs anterior'}</div></div>`}).join('')||'<div class="p-3 text-center text-[9px] font-mono text-slate-600">SIN DATOS</div>';
  document.getElementById('seasonToggle').textContent='Ver por '+(len===3?'semestre':'trimestre');
}
function initSeasons(){
  document.getElementById('view-cal').insertAdjacentHTML('beforeend','<div><div class="flex items-center justify-between gap-3 mb-2"><div class="font-display text-sm font-bold tracking-wider text-slate-300">TEMPORADAS</div><button type="button" id="seasonToggle" class="btn text-[9px] font-mono text-cyan-200"></button></div><div id="seasonsList" class="space-y-2"></div></div>');
  document.getElementById('seasonToggle').onclick=()=>{data.seasonLen=(data.seasonLen||3)===3?6:3;save();renderSeasons()};
  document.getElementById('view-more').insertAdjacentHTML('afterbegin','<div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 flex items-center justify-between gap-3"><div><div class="text-xs font-bold">🩹 Día de perdón</div><div id="graceInfo" class="text-[9px] font-mono text-slate-500 mt-1"></div></div><button type="button" id="graceBtn" class="btn shrink-0 px-3 py-2 rounded-xl bg-purple-400/15 border border-purple-400/30 text-purple-200 text-[9px] font-black">USAR (AYER)</button></div>');
  document.getElementById('graceBtn').onclick=useGrace;
}
function renderGraceInfo(){const m=dateISO().slice(0,7),el=document.getElementById('graceInfo');if(el)el.textContent=graceUsedInMonth(m)?'Ya lo usaste este mes':'1 disponible este mes'}
