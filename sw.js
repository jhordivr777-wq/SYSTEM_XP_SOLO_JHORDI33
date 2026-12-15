const CACHE='system-xp-v18';
const ASSETS=['./','./index.html','./tailwind.css','./css/styles.css','./js/app.js','./js/streak.js','./js/goals.js','./js/seasons.js','./js/charts.js','./js/system.js','./js/main.js','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/boot_bg.jpg',
  './avatars/avatar_1.png','./avatars/avatar_5.png','./avatars/avatar_10.png','./avatars/avatar_25.png','./avatars/avatar_50.png',
  './avatars/avatar_75.png','./avatars/avatar_100.png','./avatars/avatar_150.png','./avatars/avatar_200.png','./avatars/avatar_infinity.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  // El audio y la hoja de Google NO pasan por el service worker (así la música y los efectos siempre suenan)
  if(r.method!=='GET'||r.headers.has('range')||r.destination==='audio'||r.destination==='video'||/\.(mp3|wav|ogg)$/i.test(u.pathname)||u.hostname.endsWith('google.com')||u.hostname.endsWith('googleusercontent.com'))return;
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));return res}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.status===200||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))});
