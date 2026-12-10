/* Connect Plus G1 - offline shell.
   Only the shell is precached (five small files). Every other page, picture and sound
   is cached the first time it is used, so a phone on a metered plan pays for the unit
   the child actually opens, not for the whole book.
   Every reply we hand back while offline is a 200 (a real offline page for a page
   request), so an installed Android app (TWA) never sees a 5xx and never treats the
   app as crashed. Bump CACHE with every build. */
var CACHE = 'connect-plus-g1-v7';
var OFFLINE = '/connect-plus/offline.html';
var SHELL = [OFFLINE, '/connect-plus/drawn2/nav.html', '/connect-plus/drawn2/cp/cp.css', '/connect-plus/drawn2/cp/cp.js', '/connect-plus/icons/icon-192.png'];

var FALLBACK = '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">'
  + '<meta name="viewport" content="width=device-width,initial-scale=1"><title>لا يوجد اتصال</title>'
  + '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;'
  + 'background:#FBF6E9;color:#1F3A63;font:16px/1.6 -apple-system,BlinkMacSystemFont,Roboto,sans-serif;text-align:center">'
  + '<div><div style="font-size:40px">📶</div><p style="font-weight:800">لا يوجد اتصال بالإنترنت</p>'
  + '<p style="color:#5A6E76">وصّلي الإنترنت وجرّبي تاني.</p></div></body></html>';

function offlinePage(){
  return new Response(FALLBACK, {status:200, statusText:'OK', headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(SHELL.map(function(u){ return c.add(new Request(u, {cache:'reload'})).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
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
      if(res && res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){
        return hit || caches.match(OFFLINE);
      }).then(function(hit){ return hit || offlinePage(); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    return hit || fetch(req).then(function(res){
      if(res && res.status === 200){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
      return res;
    });
  }).catch(function(){
    return caches.match(req).then(function(hit){
      return hit || new Response('', {status:200, statusText:'OK', headers:{'Cache-Control':'no-store'}});
    });
  }));
});
