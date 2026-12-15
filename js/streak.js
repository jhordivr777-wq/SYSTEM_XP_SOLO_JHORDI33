// RACHA CON PERDÓN: 1 día de gracia por mes. Un día perdonado mantiene la racha viva (no suma).
function graceUsedInMonth(m){return(data.grace||[]).some(d=>d.startsWith(m))}
function refreshStreak(){
  const set=new Set(data.records.filter(r=>!NON_MISSION.includes(r.type)).map(r=>r.date)),gr=new Set(data.grace||[]);
  if(!set.size){data.streak=0;return}
  const c=new Date();c.setHours(0,0,0,0);
  if(!set.has(dateISO(c))&&!gr.has(dateISO(c)))c.setDate(c.getDate()-1);
  let st=0;
  while(set.has(dateISO(c))||gr.has(dateISO(c))){if(set.has(dateISO(c)))st++;c.setDate(c.getDate()-1)}
  data.streak=st;data.lastActive=[...set].sort().pop();
}
async function useGrace(){
  const y=new Date();y.setHours(0,0,0,0);y.setDate(y.getDate()-1);const d=dateISO(y);
  const real=data.records.some(r=>r.date===d&&!NON_MISSION.includes(r.type));
  if(real||(data.grace||[]).includes(d)){toast('Ayer no necesita perdón','warn');return}
  if(graceUsedInMonth(d.slice(0,7))){toast('⚠️ Ya usaste tu perdón de ese mes','warn');return}
  if(!await sysConfirm('¿Usar tu día de perdón para ayer ('+d+')? Tu racha continúa sin sumar ese día.'))return;
  data.grace.push(d);save();renderAll();toast('🩹 Día perdonado, racha a salvo')
}
