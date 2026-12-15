const KEY='SYSTEM_XP_V4_DATA'; const LEGACY_KEY='SYSTEM_XP_V3_DATA';
const API_URL='https://script.google.com/macros/s/AKfycbzDd2BjavPeQlLRZsOAeriwFTmQGWAF0mgGJSXq87qCvAOYWJg8Fkri6_-PFdhYAaA/exec';
const ATTRS=['Conocimiento','Tecnología','Físico','Combate','Baile','Oratoria','Social','Apariencia'];
const DEFAULT_ATTRS=[...ATTRS];
const RANKS=[
  {name:'E',min:1,max:24,title:'Cazador E-Rango'},
  {name:'D',min:25,max:49,title:'Cazador D-Rango'},
  {name:'C',min:50,max:74,title:'Cazador C-Rango'},
  {name:'B',min:75,max:99,title:'Cazador B-Rango'},
  {name:'A',min:100,max:149,title:'Cazador A-Rango'},
  {name:'S',min:150,max:199,title:'Cazador S-Rango'},
  {name:'Nacional',min:200,max:Infinity,title:'Cazador de Nivel Nacional'}
];
const AVATARS=[
  {min:251,key:'infinity',title:'Monarca',caption:'Más allá de los rangos.'},
  {min:200,key:'200',title:'Soberano de Sombras',caption:'No solo cazo sombras... las gobierno.'},
  {min:150,key:'150',title:'Cazador S-Rango',caption:'Un paso por encima del mundo.'},
  {min:100,key:'100',title:'Cazador A-Rango',caption:'Ahora ellos me siguen.'},
  {min:75,key:'75',title:'Cazador B-Rango',caption:'Controlo mi propio destino.'},
  {min:50,key:'50',title:'Cazador C-Rango',caption:'El límite ya no existe.'},
  {min:25,key:'25',title:'Cazador D-Rango',caption:'Más fuerte, más enfocado.'},
  {min:10,key:'10',title:'Cazador E-Rango',caption:'Empieza la verdadera lucha.'},
  {min:5,key:'5',title:'Despertar',caption:'Disciplina crea cambios.'},
  {min:1,key:'1',title:'Humano Normal',caption:'El comienzo de todo.'}
];
const schedule={
  LUNES:[
    ['L1','Despertar a tiempo','Apariencia',10,'05:45','Levantarse a la hora prevista'],
    ['L2','Salir puntual','Apariencia',10,'06:20','Salir hacia la ESFM a tiempo'],
    ['L3','Clases ESFM','Conocimiento',30,'07:00','Asistencia y atención en clases'],
    ['L4','Estudio / tareas ESFM','Conocimiento',40,'15:00','Bloque principal de estudio'],
    ['L5','Python / programación','Tecnología',30,'16:00','Mantener activa Ingeniería de Sistemas'],
    ['L6','Entrenamiento físico','Físico',40,'17:00','Rutina en casa'],
    ['L7','Repaso ligero','Conocimiento',20,'19:00','Repasar lo aprendido'],
    ['L8','Dormir a tiempo','Apariencia',20,'22:15','Cerrar el día y cuidar la recuperación']
  ],
  MARTES:[],MIERCOLES:[],JUEVES:[],VIERNES:[],SABADO:[],DOMINGO:[]
};
schedule.MARTES=[...schedule.LUNES.filter(x=>['L1','L2','L3','L4','L7','L8'].includes(x[0])).map(x=>[x[0].replace('L','M'),x[1],x[2],x[3],x[4],x[5]]),['M5','Artes marciales','Combate',40,'17:00','Técnicas, sombra o práctica controlada'],['M6','Oratoria','Oratoria',20,'19:00','Hablar, improvisar o explicar un tema']];
schedule.MIERCOLES=[...schedule.LUNES.filter(x=>['L1','L2','L3','L4','L7','L8'].includes(x[0])).map(x=>[x[0].replace('L','W'),x[1],x[2],x[3],x[4],x[5]]),['W5','Python / programación','Tecnología',30,'16:00','Código y práctica'],['W6','Entrenamiento físico','Físico',40,'17:00','Rutina en casa']];
schedule.JUEVES=[...schedule.LUNES.filter(x=>['L1','L2','L3','L4','L7','L8'].includes(x[0])).map(x=>[x[0].replace('L','J'),x[1],x[2],x[3],x[4],x[5]]),['J5','Baile','Baile',30,'17:00','Práctica técnica y coreografía'],['J6','Artes marciales','Combate',40,'18:00','Práctica técnica']];
schedule.VIERNES=[...schedule.LUNES.filter(x=>['L1','L2','L3','L4','L7','L8'].includes(x[0])).map(x=>[x[0].replace('L','V'),x[1],x[2],x[3],x[4],x[5]]),['V5','Entrenamiento físico','Físico',40,'17:00','Rutina en casa'],['V6','Social / deporte','Social',20,'19:00','Convivencia, deporte o actividad social']];
schedule.SABADO=[
  ['SA1','Meditación & Mindset','Apariencia',15,'08:00','Activar el día con calma y enfoque'],
  ['SA2','Persuasión / Lenguaje corporal','Oratoria',25,'08:15','Lectura y práctica de presencia'],
  ['SA3','Mini-Coding → Python','Tecnología',40,'08:45','Lección corta y ejercicios'],
  ['SA4','Desayuno + vocabulario en inglés','Social',20,'09:30','Repaso de vocabulario'],
  ['SA5','Entreno de artes marciales','Combate',50,'10:00','MMA / Muay Thai / técnica'],
  ['SA6','Ducha + cuidado físico y belleza','Apariencia',30,'11:00','Cuidado personal'],
  ['SA7','Estudio ESFM / simulacro + corrección','Conocimiento',80,'11:30','Bloque académico fuerte'],
  ['SA8','Práctica de ajedrez + análisis','Conocimiento',20,'14:00','Partida y análisis'],
  ['SA9','Almuerzo + descanso mental','Apariencia',15,'15:00','Descanso sin exceso de pantalla'],
  ['SA10','Curso de Python / ejercicios','Tecnología',60,'16:00','Progreso semanal en programación'],
  ['SA11','Fútbol / futsal','Social',25,'17:15','Deporte colectivo'],
  ['SA12','Baile / práctica individual','Baile',30,'18:00','Técnica y coreografía'],
  ['SA13','Entrenamiento físico principal','Físico',60,'19:00','Sesión principal de fuerza'],
  ['SA14','Cena + conversación social','Social',40,'20:00','Practicar conversación'],
  ['SA15','Revisión diaria de XP + plan','Apariencia',15,'21:00','Cerrar el día y preparar mañana'],
  ['SA16','Lectura / podcast de liderazgo y oratoria','Oratoria',20,'21:15','Desarrollo de comunicación'],
  ['SA17','Tiempo libre controlado','Social',30,'21:30','Recompensa y ocio consciente'],
  ['SA18','Preparación para dormir','Apariencia',10,'22:15','Desconexión y recuperación']
];
schedule.DOMINGO=[
  ['DO1','Meditación & Mindset','Apariencia',15,'08:00','Reset mental'],
  ['DO2','Repaso de vocabulario en inglés','Social',20,'08:20','Mantener el idioma activo'],
  ['DO3','Repaso ESFM','Conocimiento',40,'09:00','Consolidar lo aprendido'],
  ['DO4','Python / Sistemas','Tecnología',40,'10:00','Mantener Ingeniería de Sistemas activa'],
  ['DO5','Ajedrez','Conocimiento',20,'11:00','Partida y análisis'],
  ['DO6','Almuerzo + descanso mental','Apariencia',15,'12:00','Recuperación'],
  ['DO7','Baile','Baile',30,'15:00','Práctica individual'],
  ['DO8','Movilidad / entrenamiento ligero','Físico',30,'16:00','Recuperación activa'],
  ['DO9','Social / salida / deporte','Social',40,'17:00','Vida social y movimiento'],
  ['DO10','Oratoria / liderazgo','Oratoria',20,'19:00','Práctica breve'],
  ['DO11','Planificación semanal + revisión XP','Apariencia',15,'20:00','Preparar la nueva semana'],
  ['DO12','Lectura ligera','Conocimiento',20,'20:30','Cerrar la semana'],
  ['DO13','Tiempo libre controlado','Social',30,'21:00','Ocio'],
  ['DO14','Preparación para dormir','Apariencia',10,'22:00','Dormir a tiempo']
];
const defaultData={name:'Jugador',xp:180,records:[
{id:'seed-1',date:'2026-09-12',time:'',mission:'fisico+baile',attr:'Físico',xp:90,note:'Registro inicial'},
{id:'seed-2',date:'2026-09-13',time:'',mission:'ajedrez+ingles',attr:'Conocimiento',xp:40,note:'Registro inicial'},
{id:'seed-3',date:'2026-09-13',time:'',mission:'MMA',attr:'Combate',xp:50,note:'Registro inicial'}],
streak:1,lastActive:'2026-09-13',simDay:'AUTO',sound:true,music:true,musicTheme:'system',seasonLen:3,notify:false,gsSync:false,syncVersion:0,rewards:[['Nivel 10','Pequeña recompensa personal'],['Nivel 25','Recompensa especial'],['Nivel 50','Recompensa grande'],['Nivel 100','Recompensa legendaria']],deletedRecords:[],deletedGoals:[],deletedSpecials:[],deletedBosses:[],bossMeta:{}};
const HAS_LOCAL_SNAPSHOT=!!(localStorage.getItem(KEY)||localStorage.getItem(LEGACY_KEY));
let cloudReady=false, cloudSyncTimer=null, cloudSyncBusy=false, cloudSyncAgain=false;
let data=load();normData();
let audioCtx=null;
function load(){try{const raw=localStorage.getItem(KEY)||localStorage.getItem(LEGACY_KEY);if(raw){const saved=JSON.parse(raw);return Object.assign({},structuredClone(defaultData),saved)}}catch(e){}return structuredClone(defaultData)}
function normData(){data.records=data.records||[];data.claims=data.claims||[];data.pending=data.pending||[];data.custom=data.custom||{};data.hidden=data.hidden||[];data.specials=data.specials||[];data.edits=data.edits||{};data.xpOver=data.xpOver||{};data.attrMap=data.attrMap||{};data.goals=data.goals||[];data.grace=data.grace||[];data.attrs=data.attrs||[...ATTRS];data.bosses=data.bosses||[];data.deletedRecords=data.deletedRecords||[];data.deletedGoals=data.deletedGoals||[];data.deletedSpecials=data.deletedSpecials||[];data.deletedBosses=data.deletedBosses||[];data.bossMeta=data.bossMeta||{};data.seasonLen=Number(data.seasonLen)||3;data.notify=!!data.notify;data.rewards=data.rewards||structuredClone(defaultData.rewards);ATTRS.splice(0,ATTRS.length,...data.attrs)}
function persistLocalOnly(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){console.warn('[SYSTEM XP] No se pudo guardar localmente:',e)}}
function save(){persistLocalOnly();if(cloudReady){data.cloudDirty=true;persistLocalOnly();queueCloudSync()}else{data.cloudDirty=true;persistLocalOnly()}}
function dateISO(d=new Date()){const x=new Date(d.getTime()-d.getTimezoneOffset()*60000);return x.toISOString().slice(0,10)}
function dayName(){if(data.simDay!=='AUTO')return data.simDay;return ['DOMINGO','LUNES','MARTES','MIERCOLES','JUEVES','VIERNES','SABADO'][new Date().getDay()]}
function niceDate(){return new Date().toLocaleDateString('es-BO',{weekday:'long',day:'numeric',month:'long'})}
function levelInfo(xp){const level=Math.max(1,Math.floor((1+Math.sqrt(1+8*xp/100))/2));const min=100*level*(level-1)/2;const next=100*(level+1)*level/2;return{level,min,next,progress:xp-min,needed:Math.max(0,next-xp),pct:Math.min(100,Math.max(0,(xp-min)/(next-min)*100))}}
function rankInfo(level){return RANKS.find(r=>level>=r.min&&level<=r.max)||RANKS[0]}
function avatarInfo(level){return AVATARS.find(a=>level>=a.min)||AVATARS[AVATARS.length-1]}
function recordsForDay(iso){return data.records.filter(r=>r.date===iso)}
function currentDayRecords(){return recordsForDay(dateISO())}
function weekStartISO(){const d=new Date();const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return dateISO(d)}
function xpWeek(){const p=dateISO().slice(0,7);return data.records.filter(r=>r.date.startsWith(p)).reduce((a,b)=>a+b.xp,0)}
function totalByAttr(attr){return data.records.filter(r=>r.attr===attr).reduce((a,b)=>a+b.xp,0)}



function doneToday(id){return currentDayRecords().some(r=>r.missionId===id)}
function safe(s){return String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function tone(freq,duration=.12,type='sine',gain=.03,when=0){if(!audioCtx||!data.sound)return;try{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(0,audioCtx.currentTime+when);g.gain.linearRampToValueAtTime(gain,audioCtx.currentTime+when+.01);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+when+duration);o.connect(g).connect(audioCtx.destination);o.start(audioCtx.currentTime+when);o.stop(audioCtx.currentTime+when+duration+.03)}catch(e){}}
function soundClick(){tone(420,.07,'square',.018)}
function soundComplete(){playFx('fxMission');tone(640,.08,'triangle',.02)}
function soundLevelUp(){playFx('fxLevel')}
function soundNotify(){playFx('fxNotify')}
function soundRankUp(){playFx('fxRank')}
function soundBoot(){tone(180,.16,'sawtooth',.025);tone(260,.18,'sawtooth',.022,.1);tone(520,.24,'triangle',.025,.22)}
function ensureAudio(){if(!audioCtx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)audioCtx=new AC()}if(audioCtx?.state==='suspended')audioCtx.resume()}
function playFx(id){if(!data.sound)return;const a=document.getElementById(id);if(!a)return;try{a.currentTime=0; a.play().catch(()=>{});}catch(e){}}
const MUSIC={system:'audio/system_theme.mp3',boss:'audio/boss_theme.mp3',aria:'audio/dark_aria.mp3'};
const MUSIC_ORDER=['system','boss','aria'];
const MUSIC_VOL=.6,MUSIC_XFADE=1.6;
let mCur=null,mName=null,mTick=null,mWantResume=false;
function fadeAudio(a,to,ms,done){if(!a)return;clearInterval(a._f);const from=a.volume,steps=Math.max(1,Math.round(ms/40));let i=0;a._f=setInterval(()=>{i++;a.volume=Math.min(1,Math.max(0,from+(to-from)*i/steps));if(i>=steps){clearInterval(a._f);if(done)done()}},40)}
function killAudio(a,ms=450){if(!a)return;fadeAudio(a,0,ms,()=>{try{a.pause();a.removeAttribute('src');a.load()}catch(e){}})}
function mkTrack(name){const a=new Audio(MUSIC[name]);a.preload='auto';a.volume=0;a.loop=false;a._name=name;return a}
function startTrack(a){const p=a.play();if(p&&p.catch)p.catch(()=>{mWantResume=true});return p}
function musicLoopTick(){const a=mCur;if(!a||a.paused||!isFinite(a.duration)||a.duration<=MUSIC_XFADE*2||a._next)return;if(a.duration-a.currentTime<=MUSIC_XFADE){a._next=true;const n=mkTrack(a._name);startTrack(n);fadeAudio(n,MUSIC_VOL,MUSIC_XFADE*1000);killAudio(a,MUSIC_XFADE*1000);mCur=n}}
function stopMusic(){clearInterval(mTick);mTick=null;const a=mCur;mCur=null;mName=null;mWantResume=false;killAudio(a,350)}
function playMusic(name){if(mCur&&mName===name&&!mCur.paused)return;const old=mCur;mName=name;mCur=mkTrack(name);if(old)killAudio(old,500);startTrack(mCur);fadeAudio(mCur,MUSIC_VOL,900);clearInterval(mTick);mTick=setInterval(musicLoopTick,250)}
function applyMusic(){if(data.music){ensureAudio();playMusic(MUSIC[data.musicTheme]?data.musicTheme:'system')}else stopMusic();updateMusicUI()}
function setMusicTheme(theme,restart=false){data.musicTheme=theme;save();if(restart)applyMusic();else updateMusicUI()}
function toggleMusic(){ensureAudio();if(!data.music){data.music=true;data.musicTheme='system'}else{const i=MUSIC_ORDER.indexOf(data.musicTheme);if(i>=0&&i<MUSIC_ORDER.length-1)data.musicTheme=MUSIC_ORDER[i+1];else data.music=false}save();applyMusic();toast(!data.music?'🔇 Música desactivada':data.musicTheme==='boss'?'⚔️ Música BOSS activada':data.musicTheme==='aria'?'🌙 Música DARK ARIA activada':'🎵 Música SYSTEM activada')}
// Si el navegador bloqueó el autoplay, se reintenta con el primer toque; y se pausa al salir de la app
document.addEventListener('pointerdown',()=>{if(mWantResume&&data.music&&mCur){mWantResume=false;ensureAudio();startTrack(mCur);fadeAudio(mCur,MUSIC_VOL,600)}},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!mCur)return;if(document.hidden){mCur.pause()}else if(data.music){startTrack(mCur)}});
function updateMusicUI(){const icon=document.getElementById('musicIcon'),badge=document.getElementById('musicBadge');if(!icon)return;if(!data.music){icon.className='fa-solid fa-music text-slate-500';if(badge)badge.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';return;}const t=data.musicTheme;icon.className=t==='boss'?'fa-solid fa-bolt text-purple-300':t==='aria'?'fa-solid fa-moon text-fuchsia-300':'fa-solid fa-music text-cyan-300';if(badge)badge.innerHTML=t==='boss'?'<i class="fa-solid fa-bolt"></i>':t==='aria'?'<i class="fa-solid fa-moon"></i>':'<i class="fa-solid fa-music"></i>'}
function toast(msg,type='ok'){const box=document.getElementById('toastBox');const el=document.createElement('div');el.className='toast mb-2 px-4 py-2.5 rounded-2xl border text-[10px] font-mono font-bold shadow-2xl '+(type==='warn'?'bg-amber-950/90 text-amber-200 border-amber-700/60':'bg-cyan-950/90 text-cyan-100 border-cyan-700/60');el.textContent=msg;box.appendChild(el);setTimeout(()=>el.remove(),2400)}
function xpPop(txt){const box=document.getElementById('xpBox');const el=document.createElement('div');el.className='xp-pop font-display text-3xl font-black text-cyan-200 drop-shadow-[0_0_14px_rgba(94,231,255,.55)]';el.textContent=txt;box.appendChild(el);setTimeout(()=>el.remove(),1300)}
function maybeLevelUp(beforeXp,afterXp){const a=levelInfo(beforeXp),b=levelInfo(afterXp);const ra=rankInfo(a.level),rb=rankInfo(b.level);if(b.level>a.level){soundLevelUp();toast(`⬆️ NIVEL ${b.level} DESBLOQUEADO`)}if(rb.name!==ra.name){soundRankUp();toast(`👑 RANGO ${rb.name} DESBLOQUEADO`,'ok')}return b.level>a.level}
function completeMission(m){ensureAudio();soundClick();if(doneToday(m.id)){toast('⚠️ Misión ya completada hoy','warn');return}const before=data.xp;const beforeLevel=levelInfo(before).level;const beforeRank=rankInfo(beforeLevel).name;const rec={id:'R_'+Date.now(),missionId:m.id,date:dateISO(),time:new Date().toLocaleTimeString('es-BO',{hour:'2-digit',minute:'2-digit'}),mission:m.name,attr:m.attr,xp:m.xp,note:'',type:'Misión'};data.records.unshift(rec);data.xp+=m.xp;refreshStreak();const extra=awardBonuses();save();renderAll();void savePlayer(rec);extra.forEach(x=>void savePlayer(x));xpPop('+'+m.xp+' XP');soundComplete();toast(`✅ ${m.name} completada`);maybeLevelUp(before,data.xp)}
function manualMission(e){e.preventDefault();ensureAudio();const name=document.getElementById('mName').value.trim();const attr=document.getElementById('mAttr').value;const xp=Number(document.getElementById('mXp').value);const note=document.getElementById('mNote').value.trim();if(!name||xp<=0)return;const before=data.xp;const rec={id:'R_'+Date.now(),missionId:'MANUAL_'+Date.now(),date:dateISO(),time:new Date().toLocaleTimeString('es-BO',{hour:'2-digit',minute:'2-digit'}),mission:name,attr,xp,note,type:'Manual'};data.records.unshift(rec);data.xp+=xp;refreshStreak();const extra=awardBonuses();save();renderAll();void savePlayer(rec);extra.forEach(x=>void savePlayer(x));closeManual();document.getElementById('manualForm').reset();document.getElementById('mXp').value=30;xpPop('+'+xp+' XP');soundComplete();toast(`✅ +${xp} XP registrado`);maybeLevelUp(before,data.xp)}
function renderHome(){
  const info=levelInfo(data.xp), rank=rankInfo(info.level), avatar=avatarInfo(info.level);
  const rankClass='rank-glow-'+rank.name, panel=document.getElementById('playerPanel');
  panel.className='hud scan rounded-[1.5rem] card p-4 overflow-hidden '+rankClass;
  document.getElementById('name').textContent=data.name;
  document.getElementById('level').textContent='NIVEL '+info.level.toLocaleString('es-BO');
  document.getElementById('totalXp').textContent=data.xp.toLocaleString('es-BO')+' XP';
  document.getElementById('rankMini').textContent=rank.name;
  document.getElementById('rankChip').textContent='RANGO '+rank.name.toUpperCase();
  document.getElementById('rankTitle').textContent=avatar.title.toUpperCase()+' • '+rank.title.toUpperCase();
  document.getElementById('streak').textContent=data.streak;
  document.getElementById('progressText').textContent=`${info.progress.toLocaleString('es-BO')} / ${(info.next-info.min).toLocaleString('es-BO')} XP`;
  document.getElementById('progressBar').style.width=info.pct+'%';
  document.getElementById('levelMin').textContent=info.min.toLocaleString('es-BO')+' XP';
  document.getElementById('toNext').textContent='FALTAN '+info.needed.toLocaleString('es-BO')+' XP';
  document.getElementById('levelNext').textContent=info.next.toLocaleString('es-BO')+' XP';
  document.getElementById('xpToday').textContent=currentDayRecords().reduce((a,b)=>a+b.xp,0).toLocaleString('es-BO');
  document.getElementById('xpWeek').textContent=xpWeek().toLocaleString('es-BO');
  document.getElementById('totalMissions').textContent=missionsCount().toLocaleString('es-BO');
  document.getElementById('dateLabel').textContent=niceDate().toUpperCase();
  document.getElementById('avatarImg').src='avatars/avatar_'+avatar.key+'.png';
  document.getElementById('avatarImg').alt='Avatar '+avatar.title;
  document.getElementById('avatarLevelTag').textContent='NIVEL '+(avatar.key==='infinity'?'∞':avatar.min);
  const d=dayName(), weekend=d==='SABADO'||d==='DOMINGO';
  document.getElementById('routineDay').textContent=d;
  document.getElementById('routineTitle').textContent=weekend?(d==='SABADO'?'MODO DESARROLLO • SÁBADO':'MODO RECUPERACIÓN • DOMINGO'):'RUTINA '+d;
  document.getElementById('routineSubtitle').textContent=weekend?'Tiempo libre + atributos secundarios':'Lunes a viernes • ESFM';
  document.getElementById('dayLabel').textContent=data.simDay==='AUTO'?'HOY':d;
  const missions=missionForDay();let done=0;
  document.getElementById('todayMissions').innerHTML=missions.length?missions.map(m=>{
    const c=doneToday(m.id);if(c)done++;
    const cardClass=weekend?'weekend-card':'';
    return `<div class="card border ${c?'border-emerald-900/50 mission-done':'border-slate-800'} ${cardClass} rounded-2xl p-3.5 flex items-center justify-between gap-3">
      <div class="min-w-0">
        <div class="text-[11px] font-bold ${c?'line-through text-slate-500':'text-slate-100'}">${safe(m.name)}</div>
        <div class="text-[8px] text-slate-600 mt-1 font-mono">${safe(m.attr)} · ${m.time}${missionTag(m,c)}</div>
        <div class="text-[8px] text-slate-700 mt-1">${safe(m.desc)}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0"><button type="button" aria-label="Editar misión" class="btn shrink-0 w-8 h-8 rounded-xl bg-slate-900 text-slate-500" data-edit="${m.id}" data-day="${dayName()}"><i class="fa-solid fa-pen text-[10px]"></i></button>
      ${c?`<span class="text-[8px] font-black text-emerald-300">✓</span><button type="button" class="btn text-[9px] font-mono text-slate-500" data-undo="${currentDayRecords().find(r=>r.missionId===m.id).id}">↶ Deshacer</button>`:`<button class="btn shrink-0 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 text-[9px] font-black shadow-glow" data-mission='${encodeURIComponent(JSON.stringify(m)).replace(/'/g,'%27')}'>+${m.xp} XP</button>`}</div>
    </div>`;
  }).join(''):'<div class="p-4 rounded-2xl border border-dashed border-slate-800 text-center text-[9px] text-slate-600 font-mono">No hay misiones programadas para este día. Usa una misión manual o elige un modo de prueba.</div>';
  document.getElementById('countBadge').textContent=`${done}/${missions.length}`;
  document.querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>completeMission(JSON.parse(decodeURIComponent(b.dataset.mission))));
}

function renderAttrs(){document.getElementById('attrs').innerHTML=ATTRS.map(a=>{const xp=totalByAttr(a),info=levelInfo(xp);return `<div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5"><div class="flex justify-between items-center"><div><div class="text-[10px] font-bold text-slate-200">${a}</div><div class="text-[8px] text-slate-600 font-mono mt-1">NIVEL ${info.level}</div></div><div class="text-sm font-black font-mono text-cyan-200">${xp.toLocaleString('es-BO')} XP</div></div><div class="h-2 bg-slate-900 rounded-full overflow-hidden mt-3"><div class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" style="width:${info.pct}%"></div></div></div>`}).join('')}

function renderMore(){document.getElementById('history').innerHTML=data.records.length?data.records.map(r=>`<div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 flex justify-between gap-3"><div><div class="text-[10px] font-bold text-slate-200">${safe(r.mission)}</div><div class="text-[8px] text-slate-600 font-mono mt-1">${r.date} ${r.time||''} · ${safe(r.attr)}</div>${r.note?`<div class="text-[8px] text-slate-700 mt-1">${safe(r.note)}</div>`:''}</div><div class="text-right"><div class="text-xs font-black font-mono text-emerald-300">${r.xp<0?'':'+'}${r.xp}</div><button type="button" class="btn text-[9px] font-mono text-slate-500" data-undo="${r.id}">↶ Deshacer</button></div></div>`).join(''):'<div class="p-4 rounded-2xl border border-dashed border-slate-800 text-center text-[9px] text-slate-600">SIN REGISTROS</div>';const info=levelInfo(data.xp);document.getElementById('rewards').innerHTML=data.rewards.map(r=>{const lvl=Number(r[0].replace(/\D/g,''));const ok=info.level>=lvl;return `<div class="rounded-2xl ${ok?'bg-amber-400/5 border-amber-700/40':'bg-slate-950/80 border-slate-800'} border p-3.5 flex justify-between gap-3"><div class="text-[10px] font-bold">${r[0]}</div><div class="text-[8px] ${ok?'text-amber-200':'text-slate-700'}">${ok?'DESBLOQUEADA':'BLOQUEADA'} · ${safe(r[1])}</div></div>`}).join('');document.getElementById('statusLevel').textContent=info.level.toLocaleString('es-BO');document.getElementById('statusRank').textContent=rankInfo(info.level).name;const sm=document.getElementById('statusMode'),ss=document.getElementById('statusStorage'),sc=document.getElementById('statusConnection');if(sm)sm.textContent=data.gsSync?'NUBE + LOCAL':'LOCAL';if(ss)ss.textContent=data.gsSync?'GOOGLE SHEETS':'LOCALSTORAGE';if(sc)sc.textContent=data.gsSync?'SINCRONIZADO':'PENDIENTE / SIN CONEXIÓN'}
async function undoRecord(id){const r=data.records.find(x=>x.id===id);if(!r||!await sysConfirm(`¿Deshacer "${r.mission}"? Se restarán ${r.xp} XP.`))return;
 const drop=x=>{data.records=data.records.filter(y=>y!==x);data.pending=data.pending.filter(p=>p.id!==x.id);data.deletedRecords=data.deletedRecords||[];if(!data.deletedRecords.includes(String(x.id)))data.deletedRecords.push(String(x.id));data.xp=Math.max(0,data.xp-x.xp);if(String(x.id).startsWith('C_'))data.claims=data.claims.filter(c=>c!==x.missionId)};
 drop(r);
 if(r.type!=='Bonus'){const day=data.records.find(x=>x.id==='BD_'+r.date);if(day&&r.type==='Misión'&&!String(r.missionId).startsWith('MANUAL'))drop(day);refreshStreak();
  data.records.filter(x=>x.missionId==='BONUS_RACHA'&&x.date===r.date&&Number(x.id.slice(3))>data.streak).forEach(drop)}
 save();renderAll();void savePlayer();toast('↶ Registro deshecho')}
function renderExtra(){const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return dateISO(d)},sum=l=>l.reduce((a,r)=>a+r.xp,0);
 const now=data.records.filter(r=>r.date>ago(7)),prev=data.records.filter(r=>r.date>ago(14)&&r.date<=ago(7)),diff=sum(now)-sum(prev);
 const low=ATTRS.map(a=>[a,sum(now.filter(r=>r.attr===a))]).sort((a,b)=>a[1]-b[1])[0];
 document.getElementById('weekSummary').innerHTML=`<div class="font-bold text-slate-200">ÚLTIMOS 7 DÍAS: ${sum(now)} XP</div><div>${diff>=0?'▲ +':'▼ '}${diff} XP frente a los 7 anteriores</div><div>Atributo más descuidado: ${low[0]} (${low[1]} XP)</div>`;
 document.getElementById('notifyBtn').textContent=data.notify?'🔔 Recordatorios activados':'🔕 Activar recordatorios'}
const notified=new Set();
async function remind(){if(!data.notify||data.simDay!=='AUTO')return;for(const m of missionForDay()){const k=dateISO()+m.id;if(m.time!==hm24()||doneToday(m.id)||notified.has(k))continue;notified.add(k);toast('⏰ '+m.name);
 if(window.Notification&&Notification.permission==='granted'){const reg=await navigator.serviceWorker?.getRegistration();if(reg)reg.showNotification('SYSTEM XP',{body:m.name,icon:'icons/icon-192.png'});else new Notification('SYSTEM XP',{body:m.name})}}}
function renderAll(){refreshStreak();renderHome();renderMissions();renderAttrs();renderRadar();renderAch();renderMore();renderCal();renderExtra();renderGoals();renderSeasons();renderCharts();renderGraceInfo();updateMusicUI();decorateHero()}
function switchView(view){document.querySelectorAll('[id^="view-"]').forEach(x=>x.classList.add('hidden'));document.getElementById('view-'+view).classList.remove('hidden');document.querySelectorAll('.nav').forEach(b=>{const active=b.dataset.view===view;b.classList.toggle('text-cyan-200',active);b.classList.toggle('text-slate-600',!active)});if(data.music)setMusicTheme(view==='ach'?'boss':'system',true);renderAll()}
function openManual(){soundNotify();document.getElementById('modal').classList.remove('hidden');document.getElementById('modal').classList.add('flex');setTimeout(()=>document.getElementById('mName').focus(),50)}
function closeManual(){document.getElementById('modal').classList.add('hidden');document.getElementById('modal').classList.remove('flex')}
function openStatus(){soundNotify();document.getElementById('statusModal').classList.remove('hidden');document.getElementById('statusModal').classList.add('flex');renderMore()}
function closeStatus(){document.getElementById('statusModal').classList.add('hidden');document.getElementById('statusModal').classList.remove('flex')}
async function resetData(){if(!await sysConfirm('Esto borrará tu progreso local y restaurará los 180 XP iniciales. ¿Continuar?'))return;localStorage.removeItem(KEY);location.reload()}
function toggleSound(){ensureAudio();data.sound=!data.sound;save();document.getElementById('soundIcon').className=data.sound?'fa-solid fa-volume-high text-cyan-300':'fa-solid fa-volume-xmark text-slate-500';toast(data.sound?'🔊 Efectos activados':'🔇 Efectos desactivados');if(data.sound)soundClick();updateMusicUI()}
function buildDayMenu(){const options=[['AUTO','Hoy real'],['LUNES','Lunes'],['MARTES','Martes'],['MIERCOLES','Miércoles'],['JUEVES','Jueves'],['VIERNES','Viernes'],['SABADO','Sábado'],['DOMINGO','Domingo']];document.getElementById('dayOptions').innerHTML=options.map(o=>`<button class="btn w-full text-left px-3 py-2 rounded-xl text-[9px] font-mono ${data.simDay===o[0]?'bg-cyan-400/10 text-cyan-200':'text-slate-400 hover:bg-slate-900'}" data-day="${o[0]}">${o[1]}</button>`).join('');document.querySelectorAll('#dayOptions button').forEach(b=>b.onclick=()=>{data.simDay=b.dataset.day;save();document.getElementById('dayMenu').classList.add('hidden');renderAll();soundClick()})}
function seedParticles(){const box=document.getElementById('particles');for(let i=0;i<32;i++){const p=document.createElement('span');p.className='particle';p.style.left=(Math.random()*100)+'%';p.style.top=(Math.random()*100)+'%';p.style.opacity=(.15+Math.random()*.3).toFixed(2);p.style.transform=`scale(${.6+Math.random()*1.3})`;box.appendChild(p)}}
/* ===== V5: logros, calendario, sincronización segura, editor, respaldo ===== */
const API_TOKEN='solo_jhordi33'; // debe ser igual a TOKEN en apps-script/Code.gs
const NON_MISSION=['Logro','Especial','Boss','Bonus'];
let STREAK_BONUS={3:50,7:100,14:200,30:500,100:2000};
const missionsCount=()=>data.records.filter(r=>!NON_MISSION.includes(r.type)).length;
let ACH=[
 ['A1','Primer paso','Completa tu primera misión',()=>[missionsCount(),1],50,'Misiones completadas',1],
 ['A2','Racha de fuego','Mantén una racha de 7 días',()=>[maxStreak(),7],100,'Racha máxima (días)',7],
 ['A3','Centurión','Completa 100 misiones',()=>[missionsCount(),100],200,'Misiones completadas',100],
 ['A4','Tecnológico','Acumula 500 XP en Tecnología',()=>[totalByAttr('Tecnología'),500],300,'XP en Tecnología',500],
 ['A5','Cazador disciplinado','30 registros en Físico',()=>[data.records.filter(r=>r.attr==='Físico').length,30],300,'Registros en Físico',30],
 ['A6','Fuego eterno','Racha de 30 días',()=>[maxStreak(),30],500,'Racha máxima (días)',30],
 ['A7','Imparable','Racha de 100 días',()=>[maxStreak(),100],2000,'Racha máxima (días)',100],
 ['A8','Nivel 10','Llega al nivel 10',()=>[levelInfo(data.xp).level,10],200,'Nivel',10],
 ['A9','Nivel 25','Llega al nivel 25',()=>[levelInfo(data.xp).level,25],500,'Nivel',25],
 ['A10','Día perfecto','Completa todas las misiones de un día',()=>[data.records.filter(r=>String(r.id).startsWith('BD_')).length,1],100,'Días perfectos',1],
 ['A11','Semana perfecta','7 días perfectos',()=>[data.records.filter(r=>String(r.id).startsWith('BD_')).length,7],400,'Días perfectos',7],
 ['A12','Gran acumulador','Acumula 5.000 XP',()=>[data.xp,5000],300,'XP total',5000]];
let SPECIAL=[['S1','Aprender una coreografía completa','ÉPICA',300,'Baile'],['S2','Completar un proyecto en Python','RARA',300,'Tecnología'],['S3','Mantener 100 días de disciplina','LEGENDARIA',2000,'Apariencia'],['S4','Dar una exposición importante','RARA',150,'Oratoria']];
let BOSSES=[['B1','Primer trimestre','Completar con éxito el primer trimestre de la ESFM',1000],['B2','Segundo trimestre','Mantener el progreso académico',1500],['B3','Tercer trimestre','Cerrar exitosamente el año académico',2000]];
const xpOf=(id,d)=>data.xpOver[id]??d;
const xpBtn=(id,v)=>`<button type="button" class="btn mt-2 mr-3 text-[9px] font-mono text-cyan-200" data-xpedit="${id}" data-cur="${v}">✎ Cambiar XP</button>`;
const allBosses=()=>[...BOSSES,...data.bosses];
const allSpecial=()=>[...SPECIAL,...data.specials].map(x=>[x[0],x[1],x[2],x[3],A(x[4])]);
const hm=()=>new Date().toLocaleTimeString('es-BO',{hour:'2-digit',minute:'2-digit'});
const hm24=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const A=a=>data.attrMap[a]||a;
function addRec(r){r.attr=A(r.attr);data.records.unshift(r);data.xp+=r.xp}

/* racha: si hoy aún no hay registro, cuenta desde ayer */
function refreshStreak(){const set=new Set(data.records.filter(r=>!NON_MISSION.includes(r.type)).map(r=>r.date));if(!set.size){data.streak=0;return}const c=new Date();c.setHours(0,0,0,0);if(!set.has(dateISO(c)))c.setDate(c.getDate()-1);let st=0;while(set.has(dateISO(c))){st++;c.setDate(c.getDate()-1)}data.streak=st;data.lastActive=[...set].sort().pop()}
function maxStreak(){const d=[...new Set(data.records.filter(r=>!NON_MISSION.includes(r.type)).map(r=>r.date))].sort();let best=0,cur=0,prev=null;d.forEach(x=>{cur=prev&&(new Date(x)-new Date(prev))===864e5?cur+1:1;best=Math.max(best,cur);prev=x});return best}

/* ===== GOOGLE SHEETS V6: lectura de catálogos + sincronización completa ===== */
function queueCloudSync(delay=850){
  if(!cloudReady)return;
  if(cloudSyncBusy){cloudSyncAgain=true;return}
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer=setTimeout(()=>void syncToCloud(),delay);
}

function parseStoredArray(value,fallback=[]){
  if(Array.isArray(value))return value;
  if(typeof value==='string'&&value.trim()){try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed:fallback}catch(e){}}
  return fallback;
}

function dateFromSheet(value){
  if(value instanceof Date)return dateISO(value);
  const s=String(value||'').trim();
  if(/^\d{4}-\d{2}-\d{2}/.test(s))return s.slice(0,10);
  return s;
}

function mergeById(remoteRows,localRows,deletedIds){
  const deleted=new Set(Array.from(deletedIds||[]).map(String)), map=new Map(), idOf=x=>Array.isArray(x)?String(x[0]||''):String(x&&x.id||'');
  (remoteRows||[]).forEach(x=>{const id=idOf(x);if(id&&!deleted.has(id))map.set(id,x)});
  (localRows||[]).forEach(x=>{const id=idOf(x);if(id&&!deleted.has(id))map.set(id,x)});
  return Array.from(map.values());
}

function loadMissionsFromCloud(rows,keepLocal){
  const localCustom=keepLocal?structuredClone(data.custom||{}):{};
  const localEdits=keepLocal?structuredClone(data.edits||{}):{};
  const localHidden=keepLocal?[...(data.hidden||[])]:[];
  const cloudIds=new Set((rows||[]).map(m=>String(m.id)));
  // Los registros ya presentes en la hoja se muestran desde schedule, no también desde custom.
  Object.keys(localCustom).forEach(day=>{localCustom[day]=(localCustom[day]||[]).filter(m=>!cloudIds.has(String(m[0])))});
  Object.keys(schedule).forEach(day=>schedule[day]=[]);
  (rows||[]).forEach(m=>{
    const day=String(m.day||'').toUpperCase();if(!schedule[day])return;
    schedule[day].push([String(m.id),String(m.name),String(m.attr||'General'),Number(m.xp)||0,String(m.time||'12:00'),String(m.description||'')]);
    if(m.active===false&&!localHidden.includes(String(m.id)))localHidden.push(String(m.id));
  });
  if(rows&&rows.length){
    data.custom=localCustom;data.edits=localEdits;data.hidden=[...new Set(localHidden)];
  }
}

function metricForAchievement(indicator,target){
  return ()=>{
    let current=0;const key=String(indicator||'').toLowerCase();
    if(key.includes('misiones completadas'))current=missionsCount();
    else if(key.includes('racha máxima'))current=maxStreak();
    else if(key.includes('xp en tecnología'))current=totalByAttr('Tecnología');
    else if(key.includes('registros en físico'))current=data.records.filter(r=>r.attr==='Físico').length;
    else if(key==='nivel'||key.includes('nivel actual'))current=levelInfo(data.xp).level;
    else if(key.includes('días perfectos'))current=data.records.filter(r=>String(r.id).startsWith('BD_')).length;
    else if(key.includes('xp total'))current=data.xp;
    return [current,Number(target)||0];
  };
}

function applyCloudBootstrap(remote){
  const local=structuredClone(data);
  // Migración única: cualquier snapshot previo a V6 se fusiona una vez; después manda cloudDirty.
  const dirty=!!(local.cloudDirty||(HAS_LOCAL_SNAPSHOT&&Number(local.syncVersion||0)<6));
  const remoteRecords=(remote.records||[]).map(r=>Object.assign({},r,{date:dateFromSheet(r.date),xp:Number(r.xp)||0}));
  const mergedRecords=mergeById(remoteRecords,dirty?local.records:[],local.deletedRecords);
  data.records=mergedRecords.sort((a,b)=>(String(b.date)+' '+String(b.time||'')).localeCompare(String(a.date)+' '+String(a.time||'')));
  data.deletedRecords=local.deletedRecords||[];
  const remoteTotal=data.records.reduce((sum,r)=>sum+(Number(r.xp)||0),0);
  data.xp=data.records.length?remoteTotal:(Number(remote.player&&remote.player.xp)||local.xp||0);
  data.name=dirty&&local.name&&local.name!=='Jugador'?String(local.name):String(remote.player&&remote.player.nombre||local.name||'Jugador');
  data.pending=[];

  const remoteClaims=[];
  (remote.achievements||[]).forEach(a=>{if(a.claimed)remoteClaims.push(String(a.id))});
  (remote.specials||[]).forEach(a=>{if(/completad/i.test(String(a.status||'')))remoteClaims.push(String(a.id))});
  (remote.bosses||[]).forEach(a=>{if(/completad/i.test(String(a.status||'')))remoteClaims.push(String(a.id))});
  data.claims=[...new Set([...(remote.config&&Array.isArray(remote.config.claims)?remote.config.claims:[]),...remoteClaims,...(dirty?local.claims||[]:[])].map(String))];

  if(remote.missions&&remote.missions.length)loadMissionsFromCloud(remote.missions,dirty);

  if(remote.achievements&&remote.achievements.length){
    ACH=remote.achievements.map(a=>[String(a.id),String(a.name),String(a.condition||''),metricForAchievement(a.indicator,a.target),Number(a.xp)||0,String(a.indicator||''),Number(a.target)||0]);
  }
  if(remote.specials&&remote.specials.length){
    const deleted=new Set(dirty?(local.deletedSpecials||[]):[]);
    const active=remote.specials.filter(x=>!deleted.has(String(x.id)));
    SPECIAL=active.filter(x=>!String(x.id).startsWith('X')).map(x=>[x.id,x.name,x.rarity,x.xp,x.attr]);
    data.specials=[...active.filter(x=>String(x.id).startsWith('X')).map(x=>[x.id,x.name,x.rarity,x.xp,x.attr]),...(dirty?local.specials||[]:[])];
    data.specials=mergeById(data.specials,[],deleted).map(x=>Array.isArray(x)?x:[x.id,x.name,x.rarity,x.xp,x.attr]);
  }
  if(remote.bosses&&remote.bosses.length){
    const deleted=new Set(dirty?(local.deletedBosses||[]):[]);
    data.bossMeta=Object.assign({},local.bossMeta||{});remote.bosses.forEach(x=>{data.bossMeta[String(x.id)]={completedAt:dateFromSheet(x.completedAt),notes:String(x.notes||'')}});
    const active=remote.bosses.filter(x=>!deleted.has(String(x.id)));
    BOSSES=active.filter(x=>!String(x.id).startsWith('Y')).map(x=>[x.id,x.name,x.objective,x.xp]);
    data.bosses=[...active.filter(x=>String(x.id).startsWith('Y')).map(x=>[x.id,x.name,x.objective,x.xp]),...(dirty?local.bosses||[]:[])];
    data.bosses=mergeById(data.bosses,[],deleted).map(x=>Array.isArray(x)?x:[x.id,x.name,x.objective,x.xp]);
  }

  const remoteAttrs=(remote.attributes||[]).filter(Boolean);
  const localAttrChanged=JSON.stringify(local.attrs||[])!==JSON.stringify(DEFAULT_ATTRS);
  const localAttrs=dirty&&localAttrChanged&&local.attrs&&local.attrs.length?local.attrs:[];
  const attrs=localAttrs.length?[...new Set(localAttrs)]:remoteAttrs;
  if(attrs.length){data.attrs=attrs;ATTRS.splice(0,ATTRS.length,...attrs)}

  const remoteGoals=(remote.goals||[]).map(g=>({id:String(g.id),name:String(g.name),attr:String(g.attr||'General'),target:Number(g.target)||0,keys:String(g.keys||''),start:dateFromSheet(g.start)||dateISO(),done:/completada/i.test(String(g.status||'')),notes:String(g.notes||'')}));
  data.deletedGoals=dirty?(local.deletedGoals||[]):[];
  data.goals=mergeById(remoteGoals,dirty?local.goals||[]:[],data.deletedGoals);

  const cfg=remote.config||{};
  if(cfg.simDay!==undefined)data.simDay=dirty&&local.simDay&&local.simDay!=='AUTO'?local.simDay:String(cfg.simDay);
  if(typeof cfg.sound==='boolean')data.sound=dirty&&local.sound!==true?!!local.sound:cfg.sound;
  if(typeof cfg.music==='boolean')data.music=dirty&&local.music!==true?!!local.music:cfg.music;
  if(cfg.musicTheme)data.musicTheme=dirty&&local.musicTheme&&local.musicTheme!=='system'?local.musicTheme:String(cfg.musicTheme);
  if(cfg.seasonLen)data.seasonLen=dirty&&Number(local.seasonLen||3)!==3?(Number(local.seasonLen)||3):(Number(cfg.seasonLen)||3);
  if(typeof cfg.notify==='boolean')data.notify=dirty&&local.notify?true:cfg.notify;
  if(cfg.rewards){const rr=parseStoredArray(cfg.rewards,[]);if(rr.length)data.rewards=dirty&&local.rewards&&local.rewards.length?local.rewards:rr}
  if(cfg.graceDates)data.grace=parseStoredArray(cfg.graceDates,Array.isArray(cfg.graceDates)?cfg.graceDates:[]);
  if(cfg.STREAK_BONUS){const parsed={};String(cfg.STREAK_BONUS).split(';').forEach(pair=>{const bits=pair.split(':').map(x=>x.trim());if(bits.length===2&&Number(bits[0])>0&&Number.isFinite(Number(bits[1])))parsed[Number(bits[0])]=Number(bits[1])});if(Object.keys(parsed).length)STREAK_BONUS=parsed}
  if(cfg.xpOver&&typeof cfg.xpOver==='object')data.xpOver=Object.assign({},cfg.xpOver,dirty?local.xpOver||{}:{});
  if(cfg.attrMap&&typeof cfg.attrMap==='object')data.attrMap=Object.assign({},cfg.attrMap,dirty?local.attrMap||{}:{});
  if(dirty){if(local.grace&&local.grace.length)data.grace=local.grace;if(local.rewards&&JSON.stringify(local.rewards)!==JSON.stringify(defaultData.rewards))data.rewards=local.rewards}
  data.gsSync=true;data.cloudDirty=dirty;
  normData();refreshStreak();persistLocalOnly();
}

function buildMissionPayload(){
  const out=[];
  Object.keys(schedule).forEach(day=>(schedule[day]||[]).forEach(raw=>{
    const x=data.edits[raw[0]]||raw;
    out.push({id:String(x[0]),day,time:String(x[4]||'12:00'),name:String(x[1]),attr:String(x[2]),xp:Number(x[3])||0,description:String(x[5]||''),active:!data.hidden.includes(String(x[0]))});
  }));
  Object.keys(data.custom||{}).forEach(day=>(data.custom[day]||[]).forEach(raw=>{
    const x=data.edits[raw[0]]||raw;
    if(!out.some(m=>m.id===String(x[0])))out.push({id:String(x[0]),day,time:String(x[4]||'12:00'),name:String(x[1]),attr:String(x[2]),xp:Number(x[3])||0,description:String(x[5]||''),active:!data.hidden.includes(String(x[0]))});
  }));
  return out;
}

function buildCloudState(){
  const specials=[...SPECIAL,...(data.specials||[])].map(x=>({id:String(x[0]),name:String(x[1]),rarity:String(x[2]),xp:Number(x[3])||0,attr:String(x[4]||'General')}));
  const bosses=[...BOSSES,...(data.bosses||[])].map(x=>({id:String(x[0]),name:String(x[1]),objective:String(x[2]||''),xp:Number(x[3])||0,completedAt:data.claims.includes(String(x[0]))?((data.bossMeta[x[0]]&&data.bossMeta[x[0]].completedAt)||dateISO()):'',notes:(data.bossMeta[x[0]]&&data.bossMeta[x[0]].notes)||''}));
  const achievements=ACH.map(a=>({id:String(a[0]),name:String(a[1]),condition:String(a[2]||''),indicator:String(a[5]||''),target:Number(a[6]!==undefined?a[6]:a[3]()[1])||0,xp:Number(a[4])||0}));
  const streakMap=Object.entries(STREAK_BONUS).map(([days,xp])=>days+':'+xp).join('; ');
  const config={simDay:data.simDay,sound:!!data.sound,music:!!data.music,musicTheme:data.musicTheme||'system',seasonLen:Number(data.seasonLen)||3,notify:!!data.notify,STREAK_BONUS:streakMap,rewards:data.rewards||[],graceDates:data.grace||[],attrs:[...ATTRS],claims:data.claims||[],xpOver:data.xpOver||{},attrMap:data.attrMap||{}};
  return {
    player:{name:data.name,xp:Number(data.xp)||0,streak:Number(data.streak)||0},
    records:data.records||[],deletedRecords:data.deletedRecords||[],missions:buildMissionPayload(),
    achievements:achievements,bosses:bosses,specials:specials,goals:data.goals||[],
    attrs:[...ATTRS],claims:data.claims||[],config:config
  };
}

async function post(payload){
  const res=await fetch(API_URL,{method:'POST',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({token:API_TOKEN},payload))});
  if(!res.ok)throw new Error('HTTP '+res.status);
  const result=await res.json();if(!result||result.ok===false)throw new Error((result&&result.error)||'Respuesta no válida');return result;
}

async function syncToCloud(){
  if(!cloudReady)return false;
  if(cloudSyncBusy){cloudSyncAgain=true;return false;}
  cloudSyncBusy=true;clearTimeout(cloudSyncTimer);
  try{
    const result=await post({action:'sync',state:buildCloudState()});
    data.gsSync=true;data.syncVersion=6;data.cloudDirty=false;data.pending=[];data.deletedRecords=[];data.deletedGoals=[];data.deletedSpecials=[];data.deletedBosses=[];
    data.lastCloudSync=new Date().toISOString();persistLocalOnly();renderMore();
    return !!result.ok;
  }catch(e){data.gsSync=false;data.cloudDirty=true;persistLocalOnly();renderMore();console.warn('[SYSTEM XP] No se pudo sincronizar con Google Sheets:',e);return false;}
  finally{cloudSyncBusy=false;if(cloudSyncAgain){cloudSyncAgain=false;queueCloudSync(250)}}
}

async function flushPending(){return syncToCloud()}
async function savePlayer(record=null){if(record&&!data.records.some(r=>r.id===record.id))data.records.unshift(record);save();return syncToCloud()}

async function loadPlayer(){
  try{
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
    const url=API_URL+'?action=bootstrap&token='+encodeURIComponent(API_TOKEN)+'&t='+Date.now();
    let res;try{res=await fetch(url,{cache:'no-store',redirect:'follow',signal:ctrl.signal})}finally{clearTimeout(timer)}
    if(!res.ok)throw new Error('HTTP '+res.status);
    const remote=await res.json();if(!remote||remote.ok===false||remote.version!==6)throw new Error((remote&&remote.error)||'Respuesta V6 no válida');
    applyCloudBootstrap(remote);cloudReady=true;renderAll();
    // Empuja cualquier cambio local pendiente y completa los campos derivados.
    queueCloudSync(300);return true;
  }catch(e){cloudReady=false;data.gsSync=false;persistLocalOnly();console.warn('[SYSTEM XP] Google Sheets no disponible; se conserva el modo local.',e);renderAll();return false;}
}

/* bonus de día completo y de racha */
function awardBonuses(){const out=[];if(data.simDay!=='AUTO')return out;const iso=dateISO(),ms=missionForDay();
 if(ms.length&&ms.every(m=>doneToday(m.id))&&!data.records.some(r=>r.id==='BD_'+iso))out.push({id:'BD_'+iso,missionId:'BONUS_DIA',date:iso,time:hm(),mission:'Bonus: día completo',attr:'General',xp:50,note:'',type:'Bonus'});
 const sb=STREAK_BONUS[data.streak];if(sb&&!data.records.some(r=>r.id==='BS_'+data.streak))out.push({id:'BS_'+data.streak,missionId:'BONUS_RACHA',date:iso,time:hm(),mission:'Bonus: racha de '+data.streak+' días',attr:'General',xp:sb,note:'',type:'Bonus'});
 out.forEach(r=>{addRec(r);toast('🎁 '+r.mission+' +'+r.xp+' XP')});return out}

/* logros, especiales y bosses */
function claim(id,name,xp,attr,type){if(data.claims.includes(id))return;ensureAudio();const before=data.xp;const rec={id:'C_'+id,missionId:id,date:dateISO(),time:hm(),mission:name,attr,xp,note:'',type};data.claims.push(id);addRec(rec);save();renderAll();void savePlayer(rec);xpPop('+'+xp+' XP');soundComplete();if(type==='Especial'||type==='Boss')sysMissionDone(name,xp,type);else toast('🏆 '+name);maybeLevelUp(before,data.xp)}
async function claimById(id){const a=ACH.find(x=>x[0]===id),s=allSpecial().find(x=>x[0]===id),b=allBosses().find(x=>x[0]===id);
 if(a){const [c,m]=a[3]();if(c>=m)claim(id,a[1],xpOf(id,a[4]),'General','Logro')}
 else if(s){if(await sysConfirm(`¿Completaste "${s[1]}"? Ganarás +${xpOf(id,s[3])} XP.`))claim(id,s[1],xpOf(id,s[3]),s[4],'Especial')}
 else if(b){if(await sysConfirm(`¿Derrotaste al boss "${b[1]}"? Ganarás +${xpOf(id,b[3])} XP.`))claim(id,b[1],xpOf(id,b[3]),'Conocimiento','Boss')}}
function achCard(title,desc,st,right,extra=''){const c=st==='done'?'border-emerald-900/50 bg-emerald-400/5':st==='ready'?'border-amber-700/40 bg-amber-400/5':'border-slate-800 bg-slate-950/80';const t=st==='done'?'text-emerald-300':st==='ready'?'text-amber-200':'text-slate-300';return `<div class="rounded-2xl border ${c} p-3.5"><div class="flex items-center justify-between gap-3"><div class="min-w-0"><div class="text-[10px] font-bold ${t}">${safe(title)}</div><div class="text-[8px] text-slate-600 mt-1">${safe(desc)}</div></div>${right}</div>${extra}</div>`}
const claimBtn=(cls,label,id)=>`<button class="btn shrink-0 px-3 py-2 rounded-xl ${cls} text-[9px] font-black" data-claim="${id}">${label}</button>`;
const doneTag='<span class="shrink-0 text-[8px] font-mono font-black text-emerald-300">✓ COMPLETADO</span>';
function renderAch(){
 document.getElementById('achievements').innerHTML=ACH.map(a=>{const [cur,max]=a[3](),done=data.claims.includes(a[0]),ready=!done&&cur>=max;
  const right=done?doneTag:ready?claimBtn('bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950','RECLAMAR +'+xpOf(a[0],a[4]),a[0]):`<span class="shrink-0 text-[8px] font-mono text-slate-600">+${xpOf(a[0],a[4])} XP</span>`;
  const bar=done?'':`<div class="h-1.5 bg-slate-900 rounded-full overflow-hidden mt-2.5"><div class="h-full bg-gradient-to-r from-cyan-400 to-purple-500" style="width:${Math.min(100,cur/max*100)}%"></div></div><div class="text-[8px] font-mono text-slate-600 mt-1">${Math.min(cur,max).toLocaleString('es-BO')} / ${max.toLocaleString('es-BO')}</div>`;
  return achCard(a[1],a[2],done?'done':ready?'ready':'lock',right,bar+(done?'':xpBtn(a[0],xpOf(a[0],a[4]))))}).join('');
 document.getElementById('special').innerHTML=allSpecial().map(x=>{const d=data.claims.includes(x[0]),del=x[0].startsWith('X')?`<button type="button" class="btn mt-2 text-[9px] font-mono text-slate-600" data-delsp="${x[0]}"><i class="fa-solid fa-trash"></i> Quitar</button>`:'';return achCard(safe(x[1]),x[2],d?'done':'lock',d?doneTag:claimBtn('bg-purple-400/15 border border-purple-400/30 text-purple-200','COMPLETAR +'+xpOf(x[0],x[3]),x[0]),(d?'':xpBtn(x[0],xpOf(x[0],x[3])))+del)}).join('');
 document.querySelectorAll('[data-delsp]').forEach(b=>b.onclick=async()=>{if(!await sysConfirm('¿Quitar esta misión especial? El XP ya ganado se conserva.'))return;data.specials=data.specials.filter(x=>x[0]!==b.dataset.delsp);data.deletedSpecials=data.deletedSpecials||[];data.deletedSpecials.push(b.dataset.delsp);save();renderAll()});
 document.getElementById('bosses').innerHTML=allBosses().map(x=>{const d=data.claims.includes(x[0]);return achCard('⚔️ '+safe(x[1]),safe(x[2]),d?'done':'lock',d?doneTag:claimBtn('bg-red-400/15 border border-red-400/30 text-red-200','DERROTAR +'+xpOf(x[0],x[3]),x[0]),(d?'':xpBtn(x[0],xpOf(x[0],x[3])))+(x[0].startsWith('Y')?`<button type="button" class="btn mt-2 text-[9px] font-mono text-slate-600" data-delboss="${x[0]}">Quitar</button>`:''))}).join('');
 document.querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>claimById(b.dataset.claim))}

/* misiones editables */
function missionsOf(day){return[...(schedule[day]||[]),...(data.custom[day]||[])].map(x=>data.edits[x[0]]||x).map(x=>{const a=A(x[2]);return a===x[2]?x:[x[0],x[1],a,...x.slice(3)]}).filter(x=>!data.hidden.includes(x[0]))}
function missionForDay(){return missionsOf(dayName()).sort((a,b)=>a[4].localeCompare(b[4])).map(x=>({id:x[0],name:x[1],attr:x[2],xp:x[3],time:x[4],desc:x[5]}))}
function allScheduled(){return Object.keys(schedule).flatMap(day=>missionsOf(day).map(x=>({id:x[0],day,name:x[1],attr:x[2],xp:x[3],time:x[4],desc:x[5]})))}
function renderMissions(){document.getElementById('allMissions').innerHTML=allScheduled().map(m=>`<div class="rounded-2xl bg-slate-950/75 border border-slate-800 p-3.5 flex items-center justify-between gap-3"><div class="min-w-0"><div class="text-[10px] font-bold text-slate-200">${safe(m.name)}</div><div class="text-[8px] text-slate-600 font-mono mt-1">${m.day} · ${m.time} · ${safe(m.attr)}</div></div><div class="flex items-center gap-2"><span class="text-[8px] font-mono font-black text-cyan-200 bg-cyan-400/5 border border-cyan-400/10 px-2 py-1.5 rounded-xl">+${m.xp}</span><button type="button" aria-label="Editar misión" class="btn shrink-0 w-8 h-8 rounded-xl bg-slate-900 text-slate-500" data-edit="${m.id}" data-day="${m.day}"><i class="fa-solid fa-pen text-[10px]"></i></button><button class="btn w-8 h-8 rounded-xl bg-slate-900 text-slate-600 hover:text-red-300" data-del="${m.id}" data-day="${m.day}"><i class="fa-solid fa-trash text-[10px]"></i></button></div></div>`).join('');
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await sysConfirm('¿Quitar esta misión de la rutina?'))return;const id=b.dataset.del,d=b.dataset.day;if(!data.hidden.includes(id))data.hidden.push(id);data.custom[d]=(data.custom[d]||[]).filter(x=>x[0]!==id);delete data.edits[id];save();renderAll()})}
function nextMissionId(){if(data.simDay!=='AUTO')return null;const n=hm24(),m=missionForDay().find(x=>!doneToday(x.id)&&x.time>=n);return m?m.id:null}
function missionTag(m,c){if(c||data.simDay!=='AUTO')return'';if(m.id===nextMissionId())return' <span class="text-cyan-300">● SIGUIENTE</span>';if(m.time<hm24())return' <span class="text-red-400">● ATRASADA</span>';return''}

/* calendario mensual */
let calMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1),calSel=null;
function renderCal(){
 const y=calMonth.getFullYear(),mo=calMonth.getMonth(),pref=y+'-'+String(mo+1).padStart(2,'0'),map={};
 data.records.forEach(r=>{map[r.date]=(map[r.date]||0)+r.xp});
 const lead=(new Date(y,mo,1).getDay()+6)%7,dim=new Date(y,mo+1,0).getDate(),inM=Object.entries(map).filter(([d])=>d.startsWith(pref)),mx=Math.max(1,...inM.map(e=>e[1])),today=dateISO();
 let cells='<div></div>'.repeat(lead);
 for(let d=1;d<=dim;d++){const iso=pref+'-'+String(d).padStart(2,'0'),xp=map[iso]||0,a=xp?.15+.75*xp/mx:0;
  cells+=`<button class="btn cal-cell ${iso===today?'cal-today':''} ${iso===calSel?'cal-sel':''}" data-cal="${iso}" style="background:${xp?`rgba(94,231,255,${a.toFixed(2)})`:'rgba(11,17,32,.8)'};color:${a>.55?'#03121a':'#9fb3c8'}"><span>${d}</span>${xp?`<small>${xp}</small>`:''}</button>`}
 document.getElementById('calTitle').textContent=calMonth.toLocaleDateString('es-BO',{month:'long',year:'numeric'}).toUpperCase();
 document.getElementById('calGrid').innerHTML=cells;
 const total=inM.reduce((a,e)=>a+e[1],0),best=inM.sort((a,b)=>b[1]-a[1])[0],stat=(l,v,c)=>`<div class="rounded-xl bg-slate-950/70 border border-slate-800 p-2.5"><div class="text-[8px] uppercase text-slate-600 font-mono">${l}</div><div class="text-base font-black ${c} font-mono">${v}</div></div>`;
 document.getElementById('calStats').innerHTML=stat('XP del mes',total.toLocaleString('es-BO'),'text-cyan-200')+stat('Días activos',inM.length+' / '+dim,'text-emerald-300')+stat('Mejor día',best?best[0].slice(8)+' · '+best[1]+' XP':'—','text-amber-300')+stat('Racha máxima',maxStreak()+' días','text-purple-300');
 const am=ATTRS.map(a=>[a,data.records.filter(r=>r.date.startsWith(pref)&&r.attr===a).reduce((s,r)=>s+r.xp,0)]),amx=Math.max(1,...am.map(e=>e[1]));
 document.getElementById('calAttrs').innerHTML='<div class="font-display text-sm font-bold tracking-wider text-slate-300">XP POR ATRIBUTO (MES)</div>'+am.map(([a,v])=>`<div class="flex items-center gap-2 text-[9px] font-mono"><span class="w-24 text-slate-500 truncate">${a}</span><div class="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-cyan-400 to-purple-500" style="width:${v/amx*100}%"></div></div><span class="w-10 text-right text-cyan-200">${v}</span></div>`).join('');
 const sel=calSel&&calSel.startsWith(pref)?calSel:null,recs=sel?data.records.filter(r=>r.date===sel):[];
 document.getElementById('calDay').innerHTML=sel?`<div class="font-display text-sm font-bold tracking-wider text-slate-300">${sel} • ${recs.reduce((a,r)=>a+r.xp,0)} XP</div>`+(recs.length?recs.map(r=>`<div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3 flex justify-between gap-3"><div><div class="text-[10px] font-bold text-slate-200">${safe(r.mission)}</div><div class="text-[8px] text-slate-600 font-mono mt-1">${r.time||''} · ${safe(r.attr)}</div></div><div class="text-right"><div class="text-xs font-black font-mono text-emerald-300">${r.xp<0?'':'+'}${r.xp}</div><button type="button" class="btn text-[9px] font-mono text-slate-500" data-undo="${r.id}">↶ Deshacer</button></div></div>`).join(''):'<div class="p-3 rounded-2xl border border-dashed border-slate-800 text-center text-[9px] text-slate-600 font-mono">SIN REGISTROS ESE DÍA</div>'):''}

/* radar de atributos */
function renderRadar(){const n=ATTRS.length,R=88,c=110,vals=ATTRS.map(a=>totalByAttr(a)),mx=Math.max(100,...vals);
 const pt=(i,r)=>{const g=-Math.PI/2+i*2*Math.PI/n;return[(c+r*Math.cos(g)).toFixed(1),(c+r*Math.sin(g)).toFixed(1)]},ring=k=>ATTRS.map((_,i)=>pt(i,R*k).join(',')).join(' ');
 document.getElementById('radar').innerHTML=`<div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3"><svg viewBox="-30 0 280 220" class="w-full max-w-[320px] mx-auto">${[.33,.66,1].map(k=>`<polygon points="${ring(k)}" fill="none" stroke="#17243a"/>`).join('')}${ATTRS.map((_,i)=>{const[x,y]=pt(i,R);return`<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#17243a"/>`}).join('')}<polygon points="${vals.map((v,i)=>pt(i,R*Math.max(.04,v/mx)).join(',')).join(' ')}" fill="rgba(94,231,255,.22)" stroke="#5ee7ff" stroke-width="1.5"/>${ATTRS.map((a,i)=>{const[x,y]=pt(i,R+17);return`<text x="${x}" y="${y}" fill="#8aa0b8" font-size="8" font-family="JetBrains Mono,monospace" text-anchor="middle" dominant-baseline="middle">${a}</text>`}).join('')}</svg></div>`}

/* respaldo */
function exportData(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='system-xp-respaldo-'+dateISO()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
function importData(file){const r=new FileReader();r.onload=async()=>{try{const j=JSON.parse(r.result);if(!j||!Array.isArray(j.records)||!Number.isFinite(Number(j.xp)))throw 0;if(!await sysConfirm('Esto reemplazará tu progreso local por el del respaldo. ¿Continuar?'))return;data=Object.assign({},structuredClone(defaultData),j);normData();save();renderAll();toast('✅ Respaldo importado')}catch(e){toast('⚠️ Archivo no válido','warn')}};r.readAsText(file)}

function initExtras(){initFx();initGoals();initSeasons();initCharts();
 const $=id=>document.getElementById(id);
 $('calPrev').onclick=()=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()-1,1);renderCal()};
 $('calNext').onclick=()=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+1,1);renderCal()};
 $('calGrid').addEventListener('click',e=>{const b=e.target.closest('[data-cal]');if(b){calSel=b.dataset.cal;renderCal()}});
 $('eDay').innerHTML=Object.keys(schedule).map(d=>`<option>${d}</option>`).join('');$('eAttr').innerHTML=ATTRS.map(a=>`<option>${a}</option>`).join('');
 const openE=()=>{soundNotify();$('editModal').classList.remove('hidden');$('editModal').classList.add('flex')},closeE=()=>{$('editModal').classList.add('hidden');$('editModal').classList.remove('flex')};
 let editing=null;
 const setMode=m=>{editing=m;$('editForm').reset();$('editTitle').textContent=m?'EDITAR MISIÓN':'NUEVA MISIÓN';$('eDay').disabled=!!m;$('eAllRow').classList.toggle('hidden',!m)};
 $('newMissionBtn').onclick=()=>{setMode(null);openE()};$('closeEdit').onclick=closeE;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-edit]');if(!b)return;const x=missionsOf(b.dataset.day).find(m=>m[0]===b.dataset.edit);if(!x)return;setMode({x,day:b.dataset.day});
  $('eName').value=x[1];$('eDay').value=b.dataset.day;$('eAttr').value=x[2];$('eXp').value=x[3];$('eTime').value=x[4];$('eDesc').value=x[5];openE()});
 $('editForm').onsubmit=e=>{e.preventDefault();const d=$('eDay').value,n=$('eName').value.trim(),xp=Math.round(Number($('eXp').value));if(!n||!(xp>0))return;
  const vals=[n,$('eAttr').value,xp,$('eTime').value||'12:00',$('eDesc').value.trim()];
  if(editing){const ids=$('eAll').checked?Object.keys(schedule).flatMap(day=>missionsOf(day).filter(m=>m[1]===editing.x[1]).map(m=>m[0])):[editing.x[0]];ids.forEach(id=>data.edits[id]=[id,...vals])}
  else{vals[4]=vals[4]||'Misión personalizada';(data.custom[d]=data.custom[d]||[]).push(['U'+Date.now(),...vals])}
  const msg=editing?'✅ Misión actualizada':'✅ Misión añadida';save();renderAll();closeE();toast(msg)};
 $('spAttr').innerHTML=ATTRS.map(a=>`<option>${a}</option>`).join('');
 const showSp=v=>{if(v)soundNotify();$('specialModal').classList.toggle('hidden',!v);$('specialModal').classList.toggle('flex',v)};
 $('newSpecialBtn').onclick=()=>showSp(true);$('closeSpecial').onclick=()=>showSp(false);
 $('specialForm').onsubmit=e=>{e.preventDefault();const n=$('spName').value.trim(),xp=Math.round(Number($('spXp').value));if(!n||!(xp>0))return;data.specials.push(['X'+Date.now(),n,$('spRank').value,xp,$('spAttr').value]);save();renderAll();showSp(false);$('specialForm').reset();toast('✅ Misión especial añadida')};
 document.addEventListener('click',async e=>{const u=e.target.closest('[data-undo]'),b=e.target.closest('[data-delboss]');if(u)undoRecord(u.dataset.undo);if(b&&await sysConfirm('¿Quitar este boss?')){data.bosses=data.bosses.filter(x=>x[0]!==b.dataset.delboss);data.deletedBosses=data.deletedBosses||[];data.deletedBosses.push(b.dataset.delboss);save();renderAll()}});
$('addBoss').onclick=async()=>{const r=await sysForm('NUEVO BOSS',[{k:'n',label:'Nombre del boss',req:1,max:60},{k:'d',label:'¿Qué hay que lograr?',max:120},{k:'x',label:'XP de recompensa',type:'number',req:1,v:1000}]);if(!r)return;data.bosses.push(['Y'+Date.now(),r.n,r.d,r.x]);save();renderAll()};
$('addReward').onclick=async()=>{const r=await sysForm('PREMIO POR NIVEL',[{k:'l',label:'Nivel donde se desbloquea',type:'number',req:1},{k:'t',label:'Premio (vacío = quitar el de ese nivel)',ph:'Ej. Comprar un libro',max:80}]);if(!r)return;data.rewards=data.rewards.filter(x=>x[0]!=='Nivel '+r.l);if(r.t)data.rewards.push(['Nivel '+r.l,r.t]);data.rewards.sort((a,b)=>parseInt(a[0].slice(6))-parseInt(b[0].slice(6)));save();renderAll()};
 $('notifyBtn').onclick=async()=>{data.notify=!data.notify;if(data.notify&&window.Notification)await Notification.requestPermission();save();renderAll()};
 setInterval(remind,20000);
 const askXp=async(msg,cur)=>{const v=await sysPrompt(msg,{value:cur,type:'number',title:'AJUSTE DE XP'});if(v===null||!v.trim())return null;const n=Math.round(Number(v));if(!Number.isFinite(n)||n<0){toast('⚠️ Escribe un número válido','warn');return null}return n};
 $('xpEditBtn').onclick=async()=>{const n=await askXp('Tu XP total:',data.xp);if(n===null||n===data.xp)return;const rec={id:'A_'+Date.now(),missionId:'AJUSTE',date:dateISO(),time:hm(),mission:'Ajuste manual de XP',attr:'General',xp:n-data.xp,note:'',type:'Bonus'};addRec(rec);save();renderAll();void savePlayer(rec);toast('✅ XP actualizado: '+n)};
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-xpedit]');if(!b)return;const n=await askXp('XP de recompensa:',b.dataset.cur);if(!n)return;data.xpOver[b.dataset.xpedit]=n;save();renderAll()});
 const clean=t=>(t||'').replace(/[<>&"'`]/g,'').trim().slice(0,20),fillAttrs=()=>{['eAttr','spAttr'].forEach(i=>{const v=$(i).value;$(i).innerHTML=ATTRS.map(a=>`<option>${safe(a)}</option>`).join('');if(ATTRS.includes(v))$(i).value=v})};
 const pickAttr=t=>sysSelect(t,ATTRS,{title:'ATRIBUTOS'});
 const commit=()=>{data.attrs=[...ATTRS];save();fillAttrs();renderAll()};
 $('attrAdd').onclick=async()=>{const n=clean(await sysPrompt('Nombre del nuevo atributo (ej: Idiomas, Finanzas):',{title:'NUEVO ATRIBUTO'}));if(!n)return;if(ATTRS.includes(n)){toast('⚠️ Ya existe','warn');return}ATTRS.push(n);commit();toast('✅ Atributo añadido')};
 $('attrRen').onclick=async()=>{const o=await pickAttr('¿Cuál atributo quieres renombrar?');if(!o)return;const n=clean(await sysPrompt('Nuevo nombre para '+o+':',{value:o,title:'RENOMBRAR'}));if(!n||n===o)return;if(ATTRS.includes(n)){toast('⚠️ Ya existe','warn');return}
  ATTRS[ATTRS.indexOf(o)]=n;data.records.forEach(r=>{if(r.attr===o)r.attr=n});data.pending.forEach(r=>{if(r.attr===o)r.attr=n});
  Object.keys(data.attrMap).forEach(k=>{if(data.attrMap[k]===o)data.attrMap[k]=n});data.attrMap[o]=n;
  const fix=m=>{if(m[2]===o)m[2]=n};Object.values(data.edits).forEach(fix);Object.values(data.custom).forEach(l=>l.forEach(fix));data.specials.forEach(x=>{if(x[4]===o)x[4]=n});commit();toast('✅ Renombrado')};
 $('attrDel').onclick=async()=>{if(ATTRS.length<=3){toast('⚠️ Deja al menos 3 atributos','warn');return}const o=await pickAttr('¿Cuál atributo quieres quitar?');if(!o||!await sysConfirm(`¿Quitar "${o}"? Su XP histórico se conserva en tu total, pero deja de verse en el radar.`))return;ATTRS.splice(ATTRS.indexOf(o),1);commit()};
 $('exportBtn').onclick=exportData;$('importBtn').onclick=()=>$('importFile').click();$('importFile').onchange=e=>{if(e.target.files[0])importData(e.target.files[0]);e.target.value=''};
 const f=$('avatarFrame'),img=$('avatarImg');
 f.addEventListener('pointermove',e=>{const r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;f.style.transform=`perspective(500px) rotateY(${x*30}deg) rotateX(${-y*30}deg)`;img.style.transform=`scale(1.1) translate(${-x*8}px,${-y*8}px)`});
 ['pointerleave','pointerup','pointercancel'].forEach(t=>f.addEventListener(t,()=>{f.style.transform='';img.style.transform=''}));
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 window.addEventListener('online',()=>{if(cloudReady)void syncToCloud();else void loadPlayer()})}

const RK={E:'94,231,255',D:'91,140,255',C:'167,123,255',B:'57,230,165',A:'255,215,106',S:'255,200,60',Nacional:'255,103,199'};
function decorateHero(){const rk=rankInfo(levelInfo(data.xp).level).name;document.documentElement.style.setProperty('--rk-rgb',RK[rk]||RK.E);
 const bg=document.getElementById('avatarBg'),im=document.getElementById('avatarImg');if(bg&&bg.getAttribute('src')!==im.getAttribute('src'))bg.setAttribute('src',im.getAttribute('src'));
 const rm=document.getElementById('rankMini');rm.style.fontSize=rm.textContent.length>2?'9px':'';
 document.getElementById('streakBox').className='hero-streak '+(data.streak>=30?'streak-inferno streak-blaze streak-hot':data.streak>=7?'streak-blaze streak-hot':data.streak>=3?'streak-hot':'')}
function initFx(){const a=document.createElement('div');a.className='aurora';a.innerHTML='<i></i><i></i><i></i>';document.body.prepend(a);
 for(let i=0;i<18;i++){const d=document.createElement('span');d.className='p-dot';d.style.cssText=`left:${Math.random()*100}vw;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s;--dx:${(Math.random()*80-40).toFixed(0)}px;opacity:${.3+Math.random()*.6}`;document.body.appendChild(d)}}

function boot(){seedParticles();buildDayMenu();renderAll();void loadPlayer();document.getElementById('soundIcon').className=data.sound?'fa-solid fa-volume-high text-cyan-300':'fa-solid fa-volume-xmark text-slate-500';updateMusicUI();seedEmbers();let p=0;const text=document.getElementById('bootText'),bar=document.getElementById('bootBar'),pct=document.getElementById('bootPct'),start=document.getElementById('startButton');const timer=setInterval(()=>{p=Math.min(100,p+4+Math.random()*7);const v=Math.round(p);bar.style.width=v+'%';if(pct)pct.textContent='Cargando... '+v+'%';text.textContent=v<35?'Cargando núcleo...':v<70?'Sincronizando atributos...':v<100?'Preparando misiones...':'Sistema listo.';if(v>=100){clearInterval(timer);start.classList.remove('hidden')}},110)}
function seedEmbers(){const box=document.getElementById('bootEmbers');if(!box)return;for(let i=0;i<26;i++){const e=document.createElement('span');const sz=1+Math.random()*2.4;e.style.cssText=`left:${Math.random()*100}%;width:${sz}px;height:${sz}px;animation-duration:${5+Math.random()*7}s;animation-delay:${-Math.random()*10}s;opacity:${.4+Math.random()*.6}`;box.appendChild(e)}}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>{ensureAudio();soundClick();switchView(b.dataset.view)}));
document.getElementById('manualBtn').onclick=()=>{ensureAudio();soundClick();openManual()};document.getElementById('closeModal').onclick=closeManual;document.getElementById('cancelManual').onclick=closeManual;document.getElementById('manualForm').onsubmit=manualMission;document.getElementById('systemStatusBtn').onclick=openStatus;document.getElementById('closeStatus').onclick=closeStatus;document.getElementById('soundBtn').onclick=toggleSound;document.getElementById('musicBtn').onclick=()=>{ensureAudio();toggleMusic()};document.getElementById('resetBtn').onclick=resetData;document.getElementById('dayBtn').onclick=()=>document.getElementById('dayMenu').classList.toggle('hidden');document.getElementById('startButton').onclick=()=>{ensureAudio();if(data.sound){soundBoot();playFx('fxNotify')}if(data.music)applyMusic();const b=document.getElementById('boot');b.classList.add('entering');setTimeout(()=>b.classList.add('hide'),260)};window.addEventListener('click',e=>{if(!e.target.closest('#dayBtn')&&!e.target.closest('#dayMenu'))document.getElementById('dayMenu').classList.add('hidden')});
