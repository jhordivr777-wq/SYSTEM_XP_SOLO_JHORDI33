// SYSTEM: ventanas estilo Solo Leveling (reemplazan prompt/confirm/alert del navegador).
// API: await sysConfirm(msg,{title,yes,no,danger}) · sysPrompt(msg,{value,type}) · sysSelect(title,lista) · sysForm(title,campos)
let sysQ=Promise.resolve();
const sysTone=f=>{try{tone(f,.07,'square',.018)}catch(e){}};
function sysType(el,t){let i=0;const n=Math.max(1,Math.ceil(t.length/36));el.textContent='';return setInterval(()=>{i+=n;el.textContent=t.slice(0,i)},16)}
function sysWin(o){return sysQ=sysQ.then(()=>new Promise(res=>{
 const btns=o.btns||[],ov=document.createElement('div');ov.className='sys-ov';
 ov.innerHTML=`<div class="sys-win ${o.cls||''}" role="dialog" aria-modal="true"><i class="sys-c a"></i><i class="sys-c b"></i><i class="sys-c c"></i><i class="sys-c d"></i><div class="sys-head"><span class="sys-ico">${o.icon||'!'}</span><span class="sys-title">${o.title||'NOTIFICACIÓN'}</span></div><div class="sys-body">${o.html||''}</div><div class="sys-foot">${btns.map((b,i)=>`<button type="button" class="sys-btn ${b.cls||''}" data-i="${i}">${b.t}</button>`).join('')}</div></div>`;
 document.body.appendChild(ov);
 const w=ov.firstElementChild,prev=document.activeElement,cancel=btns.length?btns[0].v:true;let iv,tm,closed=false;
 const done=v=>{if(closed)return;closed=true;clearInterval(iv);clearTimeout(tm);document.removeEventListener('keydown',key,true);ov.classList.add('out');setTimeout(()=>{ov.remove();try{prev&&prev.focus&&prev.focus()}catch(e){}res(v)},170)};
 const pick=i=>{const b=btns[i];if(b.v==='ok'&&o.collect){const r=o.collect(w);if(r===undefined){sysTone(200);return}sysTone(660);return done(r)}sysTone(520);done(b.v)};
 function key(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done(cancel)}
  else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'&&!o.noEnter){const p=btns.findIndex(b=>/primary|danger/.test(b.cls||''));if(p>=0){e.preventDefault();pick(p)}}}
 document.addEventListener('keydown',key,true);
 w.querySelectorAll('.sys-btn').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
 ov.addEventListener('mousedown',e=>{if(e.target===ov&&!o.sticky)done(cancel)});
 if(o.onOpen)iv=o.onOpen(w,done);if(o.auto)tm=setTimeout(()=>done(true),o.auto);
 if(!/\blvl\b/.test(o.cls||''))soundNotify();navigator.vibrate&&navigator.vibrate(12);
 const f=(o.focus&&w.querySelector(o.focus))||w.querySelector('.sys-btn.primary')||w.querySelector('.sys-btn');f&&f.focus()}))}
function sysConfirm(msg,o={}){const danger=o.danger??/borrar|quitar|eliminar|reemplaz|deshacer/i.test(msg);
 return sysWin({title:o.title||(danger?'ALERTA':'NOTIFICACIÓN'),cls:danger?'danger':'',html:'<div class="sys-msg"></div>',noEnter:danger,focus:danger?'.sys-btn':null,
  btns:[{t:o.no||'RECHAZAR',v:false},{t:o.yes||'ACEPTAR',v:true,cls:danger?'danger':'primary'}],onOpen:w=>sysType(w.querySelector('.sys-msg'),msg)})}
function sysAlert(msg,o={}){return sysWin({title:o.title||'NOTIFICACIÓN',html:'<div class="sys-msg"></div>',btns:[{t:'ENTENDIDO',v:true,cls:'primary'}],onOpen:w=>sysType(w.querySelector('.sys-msg'),msg)})}
function sysPrompt(msg,o={}){return sysWin({title:o.title||'ENTRADA DEL SISTEMA',icon:'✎',html:`<div class="sys-msg"></div><input class="sys-in" type="${o.type==='number'?'number':'text'}" ${o.type==='number'?'inputmode="numeric"':''} maxlength="80" value="${safe(String(o.value??''))}" placeholder="${safe(o.placeholder||'')}">`,focus:'.sys-in',
  btns:[{t:'CANCELAR',v:null},{t:'ACEPTAR',v:'ok',cls:'primary'}],collect:w=>w.querySelector('.sys-in').value,onOpen:w=>sysType(w.querySelector('.sys-msg'),msg)})}
function sysSelect(title,list,o={}){return sysWin({title:o.title||'SELECCIÓN',icon:'≡',html:`<div class="sys-msg" style="min-height:0;margin-bottom:8px">${safe(title)}</div><div class="sys-grid">${list.map((a,i)=>`<button type="button" class="sys-opt" data-v="${i}"><b>${i+1}</b>${safe(a)}</button>`).join('')}</div>`,
  btns:[{t:'CANCELAR',v:null}],onOpen:(w,done)=>{w.querySelectorAll('.sys-opt').forEach(b=>b.onclick=()=>{sysTone(660);done(list[+b.dataset.v])})}})}
function sysForm(title,fields,o={}){const id='sf'+Date.now();
 const html=fields.map(f=>{const c=`class="sys-in" id="${id}_${f.k}"`;const el=f.opts?`<select ${c}>${f.opts.map(x=>`<option${x===f.v?' selected':''}>${safe(x)}</option>`).join('')}</select>`
  :`<input ${c} type="${f.type==='number'?'number':'text'}" ${f.type==='number'?'inputmode="numeric" min="1"':''} maxlength="${f.max||80}" placeholder="${safe(f.ph||'')}" value="${safe(String(f.v??''))}">`;
  return `<label class="sys-field"><span>${safe(f.label)}${f.req?' *':''}</span>${el}</label>`}).join('');
 return sysWin({title,icon:o.icon||'✎',cls:'form',html,focus:'#'+id+'_'+fields[0].k,btns:[{t:'CANCELAR',v:null},{t:o.ok||'ACEPTAR',v:'ok',cls:'primary'}],
  collect:w=>{const out={};let bad=false;fields.forEach(f=>{const e=w.querySelector('#'+id+'_'+f.k);let v=e.value.trim();if(f.type==='number')v=Math.round(Number(v));
   const miss=f.req&&(f.type==='number'?!(v>0):!v);e.classList.toggle('bad',miss);if(miss)bad=true;out[f.k]=v});return bad?undefined:out}})}
function sysLevelUp(n){return sysWin({title:'¡SUBIDA DE NIVEL!',icon:'▲',cls:'lvl',html:`<div class="sys-big">NIVEL ${n.toLocaleString('es-BO')}</div><div class="sys-msg" style="min-height:0">Tus atributos han aumentado.</div>`,btns:[{t:'CONTINUAR',v:true,cls:'primary'}],auto:4200})}
function sysRankUp(rk){return sysWin({title:'RANGO DESBLOQUEADO',icon:'★',cls:'lvl',html:`<div class="sys-big">RANGO ${safe(String(rk.name).toUpperCase())}</div><div class="sys-msg" style="min-height:0">${safe(rk.title||'')}</div>`,btns:[{t:'CONTINUAR',v:true,cls:'primary'}],auto:4600})}
/* Reemplazos de app.js: avisos y subida de nivel en estilo SYSTEM */
function toast(msg,type='ok'){const box=document.getElementById('toastBox'),el=document.createElement('div'),warn=type==='warn';el.className='sys-toast'+(warn?' warn':'');
 el.innerHTML=`<span class="sys-ico">${warn?'!':'✓'}</span><span></span>`;el.lastChild.textContent=msg;box.appendChild(el);sysTone(warn?220:760);
 setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),260)},2600)}
function maybeLevelUp(beforeXp,afterXp){const a=levelInfo(beforeXp),b=levelInfo(afterXp),ra=rankInfo(a.level),rb=rankInfo(b.level);
 if(b.level>a.level){soundLevelUp();sysLevelUp(b.level)}if(rb.name!==ra.name){soundRankUp();sysRankUp(rb)}return b.level>a.level}

/* MISIÓN COMPLETADA: pantalla completa al terminar un boss o una misión especial */
function sysMissionDone(name,xp,type){return sysWin({title:type==='Boss'?'BOSS DERROTADO':'MISIÓN ESPECIAL',icon:'★',cls:'lvl full',
  html:`<div class="sys-done">[Misión completada]</div><div class="sys-msg" style="min-height:0">${safe(name)}</div><div class="sys-big">+${Number(xp).toLocaleString('es-BO')} XP</div>`,
  btns:[{t:'CONTINUAR',v:true,cls:'primary'}]})}

/* MISIÓN DIARIA: la primera vez que se abre la app cada día (desde las 05:00). El límite es la medianoche. */
function dailyQuest(){
  const now=new Date(),today=dateISO();
  if(data.simDay!=='AUTO'||data.dailySeen===today||now.getHours()<5)return;
  if(document.querySelector('.sys-ov'))return; // hay otra ventana: se intenta de nuevo en un minuto
  const list=missionForDay();if(!list.length||list.every(m=>doneToday(m.id)))return;
  data.dailySeen=today;save();
  const end=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  const total=list.filter(m=>!doneToday(m.id)).reduce((a,m)=>a+m.xp,0);
  sysWin({title:'MISIÓN DIARIA',icon:'!',cls:'daily',
    html:`<div class="sys-msg" style="min-height:0">Ha llegado la misión diaria.</div>
<div class="sys-list">${list.map(m=>{const c=doneToday(m.id);return `<div class="sys-row${c?' done':''}"><span>${m.time}</span><b>${safe(m.name)}</b><em>${c?'✓':'+'+m.xp}</em></div>`}).join('')}</div>
<div class="sys-limit">TIEMPO LÍMITE <strong>--:--:--</strong></div><div>Recompensa pendiente: ${total.toLocaleString('es-BO')} XP</div>`,
    btns:[{t:'ACEPTAR',v:true,cls:'primary'}],
    onOpen:w=>{const out=w.querySelector('.sys-limit strong'),tick=()=>{const s=Math.max(0,Math.floor((end-Date.now())/1000));
      out.textContent=[s/3600,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':')};tick();return setInterval(tick,1000)}})
}
function initDailyQuest(){
  const boot=document.getElementById('boot');
  document.getElementById('startButton').addEventListener('click',()=>setTimeout(dailyQuest,700));
  setInterval(()=>{if(boot.classList.contains('hide'))dailyQuest()},60000);
}
