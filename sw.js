// Keeps a copy of the app on the phone so it opens without a connection.
// The name changes with every build: a new version is fetched in the background and used the next time the app opens.
const NAME='the-knowledge-e5df0048e4',FILES=["./", "index.html", "libre-franklin-latin.woff2", "libre-franklin-latin-ext.woff2", "libre-franklin-cyrillic.woff2", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^(trials-quiz|the-knowledge)-/.test(n)&&n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)).catch(()=>caches.match('index.html')))});
