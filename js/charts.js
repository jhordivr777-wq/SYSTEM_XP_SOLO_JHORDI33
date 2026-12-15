// GRÁFICAS: XP por semana (últimas 12) por atributo, o todos a la vez.
const CH_COLORS=['#5ee7ff','#a77bff','#39e6a5','#ffd76a','#ff67c7','#ff8a3d','#5b8cff','#ff5d5d','#9be15d','#c0c0ff','#f0a','#0fa'];
function weekStart(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function renderCharts(){
  const el=document.getElementById('attrChart');if(!el)return;
  const sel=document.getElementById('chartAttr'),cur=sel.value||'Todos';
  sel.innerHTML=['Todos',...ATTRS].map(a=>`<option>${safe(a)}</option>`).join('');sel.value=ATTRS.includes(cur)||cur==='Todos'?cur:'Todos';
  const N=12,w0=weekStart(new Date());w0.setDate(w0.getDate()-7*(N-1));
  const series=(sel.value==='Todos'?ATTRS:[sel.value]).map(a=>{const v=Array(N).fill(0);
    data.records.forEach(r=>{if(r.attr!==a||r.xp<0)return;const i=Math.floor((weekStart(r.date+'T00:00')-w0)/6048e5);if(i>=0&&i<N)v[i]+=r.xp});return[a,v]});
  const mx=Math.max(10,...series.flatMap(s=>s[1])),W=300,H=150,px=i=>20+i*(W-30)/(N-1),py=v=>H-15-v/mx*(H-30);
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" class="w-full"><line x1="20" y1="${H-15}" x2="${W-10}" y2="${H-15}" stroke="#17243a"/><text x="2" y="14" fill="#64748b" font-size="8">${mx}</text><text x="${W-60}" y="${H-3}" fill="#64748b" font-size="8">últimas 12 sem.</text>`+
   series.map((s,k)=>`<polyline fill="none" stroke="${CH_COLORS[ATTRS.indexOf(s[0])%CH_COLORS.length]}" stroke-width="2" points="${s[1].map((v,i)=>px(i)+','+py(v)).join(' ')}"/>`).join('')+'</svg>'+
   `<div class="flex flex-wrap gap-x-3 gap-y-1 mt-1">${series.map(s=>`<span class="text-[8px] font-mono" style="color:${CH_COLORS[ATTRS.indexOf(s[0])%CH_COLORS.length]}">● ${safe(s[0])}</span>`).join('')}</div>`;
}
function initCharts(){
  document.getElementById('view-attrs').insertAdjacentHTML('beforeend','<div><div class="flex items-center justify-between gap-3 mb-2"><div class="font-display text-sm font-bold tracking-wider text-slate-300">EVOLUCIÓN</div><select id="chartAttr" class="rounded-xl bg-slate-900 border border-slate-800 px-2 py-1.5 text-[10px] outline-none"></select></div><div id="attrChart" class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3"></div></div>');
  document.getElementById('chartAttr').onchange=renderCharts;
}
