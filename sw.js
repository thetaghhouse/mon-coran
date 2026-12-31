// Garde la page, les textes et les polices pour s'ouvrir sans connexion.
// L'audio téléchargé est géré par la page, dans les caches « coran-… ».
const C='mon-coran-12';
const F=['./','surahs.json','texts.json','pres.json','manifest.webmanifest','icons/180.png','fonts/noms-sourates.woff2',...[1,3,5,8,13,20,27,37,49,79].flatMap(n=>['text/'+n+'.json','expl/'+n+'.json'])];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mon-coran-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(q,r)=>caches.open(C).then(c=>c.put(q,r)).catch(()=>{});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    return e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{e.waitUntil(keep(q,r.clone()));return r})));
  if(u.origin!==location.origin||/\/audio\/|version\.json$/.test(u.pathname))return;
  e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(keep(q,r.clone()));return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))});
