/* Labor-Detektiv: Offline-Cache. Bei Änderungen die Zahl in V erhöhen. */
var V='kd-v37';
var CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','icon-maskable-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin===location.origin){
    /* eigene Dateien: erst Netz (damit Updates ankommen), sonst Cache */
    e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')})}));
  }else if(u.hostname==='cdnjs.cloudflare.com'){
    /* Three.js für die 3D-Ansichten: beim ersten Mal laden, danach offline */
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)});return res})}));
  }
});
