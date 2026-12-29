// Работа без интернета. При обновлении приложения меняется V.
const V='nv-app-dizain4',FONTS='nv-app-fonts',FILES=["./", "alisa.jpg", "audio.json", "chars.json", "fufu-strict.jpg", "fufu.jpg", "hanzi-writer.min.js", "hero.jpg", "hotel.jpg", "icon2-180.png", "icon2-192.png", "icon2-512.png", "icon2-mask.png", "manifest.webmanifest", "syoma.jpg", "taxi.jpg", "../lesson-fix.js", "../montserrat.woff2", "../cormorant.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nv-app-')&&x!=V&&x!=FONTS).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(w=>Promise.all(w.filter(c=>new URL(c.url).pathname=='/app/').map(c=>c.navigate(c.url).catch(()=>{}))))));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.hostname=='cdn.jsdelivr.net')return e.respondWith(caches.open(FONTS).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x})));
  // Страница: сначала свежая из сети (ждём до 3 секунд), иначе сохранённая
  if(r.mode=='navigate')return e.respondWith((async()=>{const old=await(await caches.open(V)).match('./');
    try{const x=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,no)=>old&&setTimeout(no,3000))]);if(x.ok||!old)return x}catch(_){}return old||Response.error()})());
  if(u.origin==location.origin)e.respondWith(caches.open(V).then(async c=>await c.match(r,{ignoreSearch:true})||fetch(r)));
});
