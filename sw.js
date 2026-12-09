const V='kope-1796781755864',A=['./','index.html','manifest.json',...['style','dashboard','uploader','responsive'].map(n=>'css/'+n+'.css'),'js/file.dat','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.searchParams.has('chk')||e.request.method!=='GET'||u.pathname.endsWith('/ads.html'))return;
if(!(u.origin===location.origin||u.hostname==='cdnjs.cloudflare.com'))return; /* api.github.com, token, dan iklan: tidak pernah di-cache */
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n})))});
