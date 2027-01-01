var C='mamae-v11',A=['./','index.html','manifest.json','icone.png','icone-192.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok){var x=r.clone();caches.open(C).then(function(c){c.put(e.request,x)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
