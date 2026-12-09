/* Hello English G1 - offline shell.
   Pages are fetched from the network first so a new deploy shows up straight away;
   the cache is only used when the phone is offline. */
var CACHE = 'hello-english-g1-v1';
var SHELL = ['/connect-plus/drawn2/nav.html', '/connect-plus/drawn2/cp/cp.css', '/connect-plus/drawn2/cp/cp.js', '/connect-plus/icons/icon-192.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL).catch(function(){}); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== location.origin) return;
  if(req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0){
    e.respondWith(fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy); });
      return res;
    }).catch(function(){ return caches.match(req).then(function(hit){ return hit || caches.match('/connect-plus/drawn2/nav.html'); }); }));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    return hit || fetch(req).then(function(res){
      if(res && res.status === 200){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
      return res;
    });
  }));
});
