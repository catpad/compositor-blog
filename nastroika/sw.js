// всё хранится на телефоне; страница обновляется, когда есть сеть
const CACHE='nastroika-1';
const FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "s/ba45.mp3", "s/ba55.mp3", "s/ba57.mp3", "s/ba60.mp3", "s/ce36.mp3", "s/ce43.mp3", "s/ce50.mp3", "s/ce57.mp3", "s/ce62.mp3", "s/ce69.mp3", "s/cl62.mp3", "s/cl65.mp3", "s/cl70.mp3", "s/cl74.mp3", "s/cl77.mp3", "s/co38.mp3", "s/co40.mp3", "s/co45.mp3", "s/fl69.mp3", "s/fl76.mp3", "s/fl81.mp3", "s/fl84.mp3", "s/fr50.mp3", "s/fr53.mp3", "s/fr57.mp3", "s/fr60.mp3", "s/tr57.mp3", "s/tr65.mp3", "s/tr67.mp3", "s/tr74.mp3", "s/tr81.mp3", "s/vi55.mp3", "s/vi60.mp3", "s/vi64.mp3", "s/vi69.mp3", "s/vi72.mp3", "s/vi76.mp3", "s/vi81.mp3", "f/golos-text-cyrillic-400-normal.woff2", "f/golos-text-cyrillic-500-normal.woff2", "f/golos-text-cyrillic-600-normal.woff2", "f/golos-text-latin-400-normal.woff2", "f/golos-text-latin-500-normal.woff2", "f/golos-text-latin-600-normal.woff2", "f/oranienbaum-cyrillic-400-normal.woff2", "f/oranienbaum-latin-400-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nastroika-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    const saved=()=>caches.match('./');
    const net=fetch(e.request).then(r=>{if(!r.ok)return saved().then(s=>s||r);const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',k)));return r});
    e.respondWith(Promise.race([net.catch(saved),new Promise(y=>setTimeout(y,2500)).then(saved).then(s=>s||net)]));return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
