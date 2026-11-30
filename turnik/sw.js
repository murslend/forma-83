/* Bodytur: immutable illustrated cards are requested from cache first. */
const CACHE='bodytur-static-cards-v14';
const ROOT=new URL('./',self.location.href);
const PROFILE=new URL('./partner/',ROOT);
const url=file=>new URL(file,ROOT).href;
const BASE=['./','./index.html','./manifest.webmanifest','./icon-bodytur-192.png','./icon-bodytur-512.png','./guide.js','./guide.css','./coach.js','./coach.css','./partner/','./partner/index.html','./partner/manifest.webmanifest','./partner/app.css?v=1','./partner/app.js?v=1','./partner/guides.js?v=1'];
const CARDS=['push','lunge','plank','squat','bridge','deadbug','step','sideplank','bird','scap','barrow','pike','walk','shoulders','twists','calf','pull','rdl'].map(id=>'./cards/'+id+'.jpg?v=13');
const ART=['dbs','dbr','band','hang','cat','child'].map(id=>'./partner/art/'+id+'.svg?v=1');
const VERSIONED=new Set([...CARDS,...ART,'./partner/app.css?v=1','./partner/app.js?v=1','./partner/guides.js?v=1'].map(url));
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(BASE.map(p=>new Request(url(p),{cache:'reload'})));
  await Promise.allSettled([...CARDS,...ART].map(p=>cache.add(new Request(url(p),{cache:'reload'}))));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n!==CACHE&&/^bodytur-static-cards-v\d+$/.test(n)).map(n=>caches.delete(n)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,parsed=new URL(req.url);
 if(req.method!=='GET'||parsed.origin!==ROOT.origin||!parsed.pathname.startsWith(ROOT.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(VERSIONED.has(req.url)){const saved=await cache.match(req);if(saved)return saved;}
  try{
   const response=await fetch(req,{cache:'no-cache'});
   if(response.ok){try{await cache.put(req,response.clone());}catch{}}
   return response;
  }catch{
   const saved=await cache.match(req)||(req.mode!=='navigate'?await cache.match(req,{ignoreSearch:true}):null);
   if(saved)return saved;
   if(req.mode==='navigate'){
    if(parsed.pathname===PROFILE.pathname||parsed.pathname===PROFILE.pathname.slice(0,-1)||parsed.pathname===new URL('index.html',PROFILE).pathname)return (await cache.match(PROFILE.href))||Response.error();
    if(parsed.pathname===ROOT.pathname||parsed.pathname===new URL('index.html',ROOT).pathname)return (await cache.match(url('./index.html')))||Response.error();
   }
   return Response.error();
  }
 })());
});
