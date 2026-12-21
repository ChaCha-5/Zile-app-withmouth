// Keep each installation atomic and scoped to its own path.
const PREFIX='zile-chinese:'+self.registration.scope+':';
const CACHE_NAME=PREFIX+'3.0.0';
const CORE_ASSETS=[
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./css/zile.css",
  "./css/learning.css",
  "./js/audio.js",
  "./js/voice-practice.js",
  "./js/mouth-animator.js",
  "./js/celebration.js",
  "./js/pictographs.js",
  "./js/pictographs-extra.js",
  "./js/concept-art.js",
  "./js/visual-engine.js",
  "./js/stroke-writer.js",
  "./js/data/tier1-hsk1.js",
  "./js/data/tier2-hsk2.js",
  "./js/data/tier3-hsk3.js",
  "./js/data/tier4-hsk4.js",
  "./js/data/core-pack.js",
  "./js/data/explore-pack-1.js",
  "./js/data/explore-pack-2.js",
  "./js/data/explore-pack-3.js",
  "./js/data/stories.js",
  "./js/data/stories-extra.js",
  "./js/data/scenes.js",
  "./js/data/contexts.js",
  "./js/curriculum.js",
  "./js/srs.js",
  "./js/practice.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg",
  "./images/unit-4.svg",
  "./images/unit-5.svg",
  "./images/banner-hsk2.svg",
  "./images/banner-hsk3.svg",
  "./images/banner-hsk4.svg",
  "./images/banner-stories.svg",
  "./images/art-hao.jpg",
  "./images/art-huo.jpg",
  "./images/art-huoche.jpg",
  "./images/art-huoshan.jpg",
  "./images/art-kou.jpg",
  "./images/art-ren.jpg",
  "./images/art-sen.jpg",
  "./images/art-shan.jpg",
  "./images/art-shui.jpg",
  "./images/art-shuiguo.jpg",
  "./images/art-xiu.jpg",
  "./images/screenshot-phone.png",
  "./images/screenshot-tablet.png",
  "./images/unit-1.jpg",
  "./images/unit-2.jpg",
  "./images/unit-3.jpg"
];
const files=new Set(CORE_ASSETS.map(path=>new URL(path,self.registration.scope).href));

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE_NAME).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET') return;
  const u=new URL(req.url);
  if(u.origin!==self.location.origin) return;
  u.search='';
  if(u.href===self.registration.scope) u.pathname+='index.html';
  if(!files.has(u.href)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const hit=await cache.match(u.href);
    if(hit) return hit;
    const res=await fetch(req);
    if(res.ok) await cache.put(u.href,res.clone()).catch(()=>{});
    return res;
  })());
});
