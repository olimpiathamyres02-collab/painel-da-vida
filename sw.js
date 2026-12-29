/* Guarda o app no aparelho para abrir na hora; os dados vão e vêm pelo GitHub e nunca ficam neste cache. */
const VERSAO='painel-v5';
const BASE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO&&k!=='fontes').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname==='api.github.com')return;
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('fontes').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n;}))));return;}
  if(u.origin!==location.origin)return;
  // abre na hora com a versão guardada e busca a nova em segundo plano
  e.respondWith(caches.open(VERSAO).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{
    const net=fetch(e.request.url,{cache:'no-cache'}).then(n=>{if(n&&n.ok)c.put(e.request,n.clone());return n;}).catch(()=>r);
    return r||net;})));
});
