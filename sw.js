/* Connect Plus G1 - offline cache for the whole book.
   The shell (every page + the app's own scripts and styles) is cached during install so the
   app opens at once and works offline. Everything else (the word audio, the pictures) is
   downloaded in the background right after that, five files at a time, and the run resumes
   where it stopped if the tab is closed or the connection dies.
   Every reply while offline is a 200, so the Android app never sees a 5xx.
   Bump CACHE (or the file list) with every publish. */
const CACHE = 'connect-plus-v6';
const CORE = [
"./drawn2/dictionary/index.html",
"./drawn2/drill/index.html",
"./drawn2/index.html",
"./drawn2/nav.html",
"./drawn2/story/index.html",
"./drawn2/tests/index.html",
"./drawn2/u2/index.html",
"./drawn2/u3/index.html",
"./drawn3/index.html",
"./drawn3/u1/lesson.html",
"./drawn3/u1/practice.html",
"./drawn2/cp/cp.css",
"./drawn2/cp/cp.js",
"./drawn2/cp/prog.js",
"./drawn2/cp/ui.js",
"./i.js",
"./s.js",
"./sw.js",
"./drawn2/assets/adult.webp",
"./drawn2/assets/aunt.webp",
"./drawn2/assets/baby.webp",
"./drawn2/assets/bag.webp",
"./drawn2/assets/bakery.webp",
"./drawn2/assets/big.webp"
];
const ALL = [
"./a.js",
"./assets/bag.webp",
"./assets/board.webp",
"./assets/book.webp",
"./assets/chair.webp",
"./assets/desk.webp",
"./assets/friends.webp",
"./assets/goodbye.webp",
"./assets/hello.webp",
"./assets/ill.webp",
"./assets/ink.webp",
"./assets/insect.webp",
"./assets/openbook.webp",
"./assets/pencil.webp",
"./assets/play.webp",
"./assets/sent-bag.mp3",
"./assets/sent-board.mp3",
"./assets/sent-book.mp3",
"./assets/sent-chair.mp3",
"./assets/sent-desk.mp3",
"./assets/sent-friends.mp3",
"./assets/sent-goodbye.mp3",
"./assets/sent-hello.mp3",
"./assets/sent-ill.mp3",
"./assets/sent-ink.mp3",
"./assets/sent-insect.mp3",
"./assets/sent-openbook.mp3",
"./assets/sent-pencil.mp3",
"./assets/sent-play.mp3",
"./assets/sent-shake.mp3",
"./assets/sent-sitdown.mp3",
"./assets/sent-standup.mp3",
"./assets/sent-table.mp3",
"./assets/sent-teacher.mp3",
"./assets/sent-tiger.mp3",
"./assets/sent-tomato.mp3",
"./assets/sent-tree.mp3",
"./assets/shake.webp",
"./assets/sitdown.webp",
"./assets/standup.webp",
"./assets/table.webp",
"./assets/teacher.webp",
"./assets/tiger.webp",
"./assets/tomato.webp",
"./assets/tree.webp",
"./assets/word-bag.mp3",
"./assets/word-board.mp3",
"./assets/word-book.mp3",
"./assets/word-chair.mp3",
"./assets/word-desk.mp3",
"./assets/word-friends.mp3",
"./assets/word-goodbye.mp3",
"./assets/word-hello.mp3",
"./assets/word-ill.mp3",
"./assets/word-ink.mp3",
"./assets/word-insect.mp3",
"./assets/word-openbook.mp3",
"./assets/word-pencil.mp3",
"./assets/word-play.mp3",
"./assets/word-shake.mp3",
"./assets/word-sitdown.mp3",
"./assets/word-standup.mp3",
"./assets/word-table.mp3",
"./assets/word-teacher.mp3",
"./assets/word-tiger.mp3",
"./assets/word-tomato.mp3",
"./assets/word-tree.mp3",
"./classic.html",
"./drawn/assets/bag.webp",
"./drawn/assets/board.webp",
"./drawn/assets/book.webp",
"./drawn/assets/chair.webp",
"./drawn/assets/desk.webp",
"./drawn/assets/friends.webp",
"./drawn/assets/goodbye.webp",
"./drawn/assets/hello.webp",
"./drawn/assets/ill.webp",
"./drawn/assets/ink.webp",
"./drawn/assets/insect.webp",
"./drawn/assets/openbook.webp",
"./drawn/assets/pencil.webp",
"./drawn/assets/play.webp",
"./drawn/assets/sent-bag.mp3",
"./drawn/assets/sent-board.mp3",
"./drawn/assets/sent-book.mp3",
"./drawn/assets/sent-chair.mp3",
"./drawn/assets/sent-desk.mp3",
"./drawn/assets/sent-friends.mp3",
"./drawn/assets/sent-goodbye.mp3",
"./drawn/assets/sent-hello.mp3",
"./drawn/assets/sent-ill.mp3",
"./drawn/assets/sent-ink.mp3",
"./drawn/assets/sent-insect.mp3",
"./drawn/assets/sent-openbook.mp3",
"./drawn/assets/sent-pencil.mp3",
"./drawn/assets/sent-play.mp3",
"./drawn/assets/sent-shake.mp3",
"./drawn/assets/sent-sitdown.mp3",
"./drawn/assets/sent-standup.mp3",
"./drawn/assets/sent-table.mp3",
"./drawn/assets/sent-teacher.mp3",
"./drawn/assets/sent-tiger.mp3",
"./drawn/assets/sent-tomato.mp3",
"./drawn/assets/sent-tree.mp3",
"./drawn/assets/shake.webp",
"./drawn/assets/sitdown.webp",
"./drawn/assets/standup.webp",
"./drawn/assets/table.webp",
"./drawn/assets/teacher.webp",
"./drawn/assets/tiger.webp",
"./drawn/assets/tomato.webp",
"./drawn/assets/tree.webp",
"./drawn/assets/word-bag.mp3",
"./drawn/assets/word-board.mp3",
"./drawn/assets/word-book.mp3",
"./drawn/assets/word-chair.mp3",
"./drawn/assets/word-desk.mp3",
"./drawn/assets/word-friends.mp3",
"./drawn/assets/word-goodbye.mp3",
"./drawn/assets/word-hello.mp3",
"./drawn/assets/word-ill.mp3",
"./drawn/assets/word-ink.mp3",
"./drawn/assets/word-insect.mp3",
"./drawn/assets/word-openbook.mp3",
"./drawn/assets/word-pencil.mp3",
"./drawn/assets/word-play.mp3",
"./drawn/assets/word-shake.mp3",
"./drawn/assets/word-sitdown.mp3",
"./drawn/assets/word-standup.mp3",
"./drawn/assets/word-table.mp3",
"./drawn/assets/word-teacher.mp3",
"./drawn/assets/word-tiger.mp3",
"./drawn/assets/word-tomato.mp3",
"./drawn/assets/word-tree.mp3",
"./drawn/index.html",
"./drawn/tests/index.html",
"./drawn2/assets/adult.mp3",
"./drawn2/assets/adult.webp",
"./drawn2/assets/applause.mp3",
"./drawn2/assets/aunt.webp",
"./drawn2/assets/baby.mp3",
"./drawn2/assets/baby.webp",
"./drawn2/assets/bag.mp3",
"./drawn2/assets/bag.webp",
"./drawn2/assets/bakery.mp3",
"./drawn2/assets/bakery.webp",
"./drawn2/assets/big.mp3",
"./drawn2/assets/big.webp",
"./drawn2/assets/bike.webp",
"./drawn2/assets/bird.webp",
"./drawn2/assets/blackhair.mp3",
"./drawn2/assets/blackhair.webp",
"./drawn2/assets/blondgirl.webp",
"./drawn2/assets/blondhair.mp3",
"./drawn2/assets/blondhair.webp",
"./drawn2/assets/blueeyes.mp3",
"./drawn2/assets/blueeyes.webp",
"./drawn2/assets/boat.mp3",
"./drawn2/assets/boat.webp",
"./drawn2/assets/book-cover-fair.webp",
"./drawn2/assets/book-cover-light.webp",
"./drawn2/assets/book-cover-u1.webp",
"./drawn2/assets/book-cover.webp",
"./drawn2/assets/boy.mp3",
"./drawn2/assets/boy.webp",
"./drawn2/assets/brother.mp3",
"./drawn2/assets/brother.webp",
"./drawn2/assets/browneyes.mp3",
"./drawn2/assets/browneyes.webp",
"./drawn2/assets/brownhair.mp3",
"./drawn2/assets/brownhair.webp",
"./drawn2/assets/bus.mp3",
"./drawn2/assets/bus.webp",
"./drawn2/assets/butchers.mp3",
"./drawn2/assets/butchers.webp",
"./drawn2/assets/chair.mp3",
"./drawn2/assets/chair.webp",
"./drawn2/assets/child.mp3",
"./drawn2/assets/child.webp",
"./drawn2/assets/coat.mp3",
"./drawn2/assets/coat.webp",
"./drawn2/assets/curlyhair.mp3",
"./drawn2/assets/curlyhair.webp",
"./drawn2/assets/dad.mp3",
"./drawn2/assets/dad.webp",
"./drawn2/assets/dog.webp",
"./drawn2/assets/eat.mp3",
"./drawn2/assets/eat.webp",
"./drawn2/assets/eraser.mp3",
"./drawn2/assets/eraser.webp",
"./drawn2/assets/family.webp",
"./drawn2/assets/flower.webp",
"./drawn2/assets/garden.webp",
"./drawn2/assets/glasses.mp3",
"./drawn2/assets/glasses.webp",
"./drawn2/assets/grandma.mp3",
"./drawn2/assets/grandma.webp",
"./drawn2/assets/grandpa.mp3",
"./drawn2/assets/grandpa.webp",
"./drawn2/assets/greeneyes.mp3",
"./drawn2/assets/greeneyes.webp",
"./drawn2/assets/help.mp3",
"./drawn2/assets/help.webp",
"./drawn2/assets/lion.webp",
"./drawn2/assets/listen.mp3",
"./drawn2/assets/listen.webp",
"./drawn2/assets/litter.webp",
"./drawn2/assets/longhair.mp3",
"./drawn2/assets/longhair.webp",
"./drawn2/assets/look.mp3",
"./drawn2/assets/look.webp",
"./drawn2/assets/makefriends.mp3",
"./drawn2/assets/makefriends.webp",
"./drawn2/assets/makemybed.mp3",
"./drawn2/assets/makemybed.webp",
"./drawn2/assets/me.mp3",
"./drawn2/assets/me.webp",
"./drawn2/assets/mom.mp3",
"./drawn2/assets/mom.webp",
"./drawn2/assets/mouse.webp",
"./drawn2/assets/nose.mp3",
"./drawn2/assets/nose.webp",
"./drawn2/assets/pan.mp3",
"./drawn2/assets/pan.webp",
"./drawn2/assets/park.mp3",
"./drawn2/assets/park.webp",
"./drawn2/assets/pen.mp3",
"./drawn2/assets/pen.webp",
"./drawn2/assets/pencil.mp3",
"./drawn2/assets/pencil.webp",
"./drawn2/assets/play.mp3",
"./drawn2/assets/play.webp",
"./drawn2/assets/playground.webp",
"./drawn2/assets/playtogether.mp3",
"./drawn2/assets/playtogether.webp",
"./drawn2/assets/praise-1.mp3",
"./drawn2/assets/praise-2.mp3",
"./drawn2/assets/pull.mp3",
"./drawn2/assets/pull.webp",
"./drawn2/assets/read.mp3",
"./drawn2/assets/read.webp",
"./drawn2/assets/redhair.mp3",
"./drawn2/assets/redhair.webp",
"./drawn2/assets/rope.mp3",
"./drawn2/assets/rope.webp",
"./drawn2/assets/ruler.mp3",
"./drawn2/assets/ruler.webp",
"./drawn2/assets/s-donteatintheclassroom.mp3",
"./drawn2/assets/s-doyouhaveasister.mp3",
"./drawn2/assets/s-hehascurlyhair.mp3",
"./drawn2/assets/s-howoldareyou.mp3",
"./drawn2/assets/s-ihaveblueeyes.mp3",
"./drawn2/assets/s-itsaruler.mp3",
"./drawn2/assets/s-listentoyourteacher.mp3",
"./drawn2/assets/s-thesearemycousins.mp3",
"./drawn2/assets/s-thisismysister.mp3",
"./drawn2/assets/s-whatsthis.mp3",
"./drawn2/assets/s-whatsyourname.mp3",
"./drawn2/assets/s-whosthis.mp3",
"./drawn2/assets/s-yesido.mp3",
"./drawn2/assets/saygoodbye.mp3",
"./drawn2/assets/saygoodbye.webp",
"./drawn2/assets/sayhello.mp3",
"./drawn2/assets/sayhello.webp",
"./drawn2/assets/shakehands.mp3",
"./drawn2/assets/shakehands.webp",
"./drawn2/assets/sharetoys.mp3",
"./drawn2/assets/sharetoys.webp",
"./drawn2/assets/sharpener.mp3",
"./drawn2/assets/sharpener.webp",
"./drawn2/assets/ship.mp3",
"./drawn2/assets/ship.webp",
"./drawn2/assets/short.mp3",
"./drawn2/assets/short.webp",
"./drawn2/assets/shorthair.mp3",
"./drawn2/assets/shorthair.webp",
"./drawn2/assets/sing.mp3",
"./drawn2/assets/sing.webp",
"./drawn2/assets/sister.mp3",
"./drawn2/assets/sister.webp",
"./drawn2/assets/sky.webp",
"./drawn2/assets/sleep.mp3",
"./drawn2/assets/sleep.webp",
"./drawn2/assets/slide.webp",
"./drawn2/assets/small.mp3",
"./drawn2/assets/small.webp",
"./drawn2/assets/smile.mp3",
"./drawn2/assets/smile.webp",
"./drawn2/assets/snake.webp",
"./drawn2/assets/soft-no.mp3",
"./drawn2/assets/spider.webp",
"./drawn2/assets/story-cake.mp3",
"./drawn2/assets/story-cake.webp",
"./drawn2/assets/story-cat.mp3",
"./drawn2/assets/story-cat.webp",
"./drawn2/assets/story-cut.mp3",
"./drawn2/assets/story-cut.webp",
"./drawn2/assets/story-dog.mp3",
"./drawn2/assets/story-dog.webp",
"./drawn2/assets/story-eat.mp3",
"./drawn2/assets/story-eat.webp",
"./drawn2/assets/story-en.mp3",
"./drawn2/assets/story-farm.mp3",
"./drawn2/assets/story-farm.webp",
"./drawn2/assets/story-flour.mp3",
"./drawn2/assets/story-flour.webp",
"./drawn2/assets/story-grow.mp3",
"./drawn2/assets/story-grow.webp",
"./drawn2/assets/story-help.mp3",
"./drawn2/assets/story-help.webp",
"./drawn2/assets/story-hen.mp3",
"./drawn2/assets/story-hen.webp",
"./drawn2/assets/story-henhouse.mp3",
"./drawn2/assets/story-henhouse.webp",
"./drawn2/assets/story-makeflour.mp3",
"./drawn2/assets/story-makeflour.webp",
"./drawn2/assets/story-mouse.mp3",
"./drawn2/assets/story-mouse.webp",
"./drawn2/assets/story-plant.mp3",
"./drawn2/assets/story-plant.webp",
"./drawn2/assets/story-waterplants.mp3",
"./drawn2/assets/story-waterplants.webp",
"./drawn2/assets/story-wheat.mp3",
"./drawn2/assets/story-wheat.webp",
"./drawn2/assets/straighthair.mp3",
"./drawn2/assets/straighthair.webp",
"./drawn2/assets/swing.webp",
"./drawn2/assets/table.mp3",
"./drawn2/assets/table.webp",
"./drawn2/assets/tall.webp",
"./drawn2/assets/teacher.mp3",
"./drawn2/assets/teacher.webp",
"./drawn2/assets/teen.webp",
"./drawn2/assets/throw.mp3",
"./drawn2/assets/throw.webp",
"./drawn2/assets/tidy.mp3",
"./drawn2/assets/tidy.webp",
"./drawn2/assets/turnip.mp3",
"./drawn2/assets/turnip.webp",
"./drawn2/assets/uncle.webp",
"./drawn2/assets/well-done-112.mp3",
"./drawn2/assets/well-done.wav",
"./drawn2/assets/whiteboard.webp",
"./drawn2/assets/write.mp3",
"./drawn2/assets/write.webp",
"./drawn2/assets/yellow.mp3",
"./drawn2/assets/yellow.webp",
"./drawn2/cp/cp.css",
"./drawn2/cp/cp.js",
"./drawn2/cp/prog.js",
"./drawn2/cp/ui.js",
"./drawn2/dictionary/index.html",
"./drawn2/drill/index.html",
"./drawn2/index.html",
"./drawn2/nav-u1.html",
"./drawn2/nav-u2.html",
"./drawn2/nav-u3.html",
"./drawn2/nav.html",
"./drawn2/practice/story/index.html",
"./drawn2/practice/story/sheet.pdf",
"./drawn2/practice/u1/index.html",
"./drawn2/practice/u1/sheet.pdf",
"./drawn2/practice/u2/index.html",
"./drawn2/practice/u2/sheet.pdf",
"./drawn2/practice/u3/index.html",
"./drawn2/practice/u3/sheet.pdf",
"./drawn2/story/index.html",
"./drawn2/tests/index.html",
"./drawn2/tests/u1/index.html",
"./drawn2/tests/u2/index.html",
"./drawn2/tests/u3/index.html",
"./drawn2/u2/index.html",
"./drawn2/u3/index.html",
"./drawn3/index.html",
"./drawn3/u1/index.html",
"./drawn3/u1/lesson.html",
"./drawn3/u1/practice.html",
"./drawn3/u2/index.html",
"./drawn3/u2/lesson.html",
"./drawn3/u2/practice.html",
"./drawn3/u3/index.html",
"./drawn3/u3/lesson.html",
"./drawn3/u3/practice.html",
"./i.js",
"./icons/apple-touch-icon-180.png",
"./icons/favicon-180.png",
"./icons/favicon-32.png",
"./icons/favicon.ico",
"./icons/icon-1024.png",
"./icons/icon-180.png",
"./icons/icon-192.png",
"./icons/icon-512.png",
"./icons/icon-maskable-512.png",
"./index.html",
"./manifest.json",
"./manifest.webmanifest",
"./offline.html",
"./robots.txt",
"./s.js",
"./screenshots/phone-home.png",
"./screenshots/phone-lesson.png",
"./screenshots/wide-home.png",
"./sw.js",
"./tests/index.html"
];

let filling = false;
let failedUrls = [];

function post(msg){
  self.clients.matchAll({includeUncontrolled:true, type:'window'}).then(function(cs){
    cs.forEach(function(c){ try{ c.postMessage(msg); }catch(e){} });
  }).catch(function(){});
}

async function cachedSet(cache){
  const keys = await cache.keys();
  return new Set(keys.map(function(r){ return new URL(r.url).pathname; }));
}

function pathOf(u){ return new URL(u, self.location.href).pathname; }

async function snapshot(){
  const cache = await caches.open(CACHE);
  const have = await cachedSet(cache);
  let done = 0;
  for (const u of ALL) { if (have.has(pathOf(u))) done++; }
  return {done:done, total:ALL.length};
}

async function fill(){
  if (filling) return;
  filling = true;
  try {
    const cache = await caches.open(CACHE);
    failedUrls = [];
    const have = await cachedSet(cache);
    const todo = ALL.filter(function(u){ return !have.has(pathOf(u)); });
    let done = ALL.length - todo.length, bytes = 0, skipped = [];
    post({type:'fill-progress', state: todo.length ? 'running' : 'done', done: done, total: ALL.length, bytes: 0});
    for (let i = 0; i < todo.length; i += 5) {
      const batch = todo.slice(i, i + 5);
      const out = await Promise.all(batch.map(async function(u){
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const res = await fetch(u, {cache:'reload'});
            if (!res) { await new Promise(function(r){ setTimeout(r, 300); }); continue; }
            if (!res.ok) return {u:u, size:0, skip:true};
            const buf = await res.clone().arrayBuffer();
            await cache.put(u, new Response(buf, {status:200, statusText:'OK', headers:res.headers}));
            return {u:u, size:buf.byteLength};
          } catch (e) { await new Promise(function(r){ setTimeout(r, 400); }); }
        }
        return {u:u, size:0, failed:true};
      }));
      const failed = out.filter(function(r){ return r.failed; }).map(function(r){ return r.u; });
      if (failed.length) failedUrls = failedUrls.concat(failed);
      if (failed.length && failedUrls.length > 40) {
        /* too many in a row: the connection is really gone; the next open resumes here */
        post({type:'fill-progress', state:'paused', done:done, total:ALL.length, bytes:bytes});
        return;
      }
      out.forEach(function(r){ bytes += r.size; if (r.skip) skipped.push(r.u); });
      done += batch.length;
      post({type:'fill-progress', state:'running', done:done, total:ALL.length, bytes:bytes, skipped:skipped.length});
      await new Promise(function(r){ setTimeout(r, 30); });
    }
    post({type:'fill-progress', state:'done', done:ALL.length, total:ALL.length, bytes:bytes, skipped:skipped.length});
  } finally { filling = false; }
}

self.addEventListener('message', function(event){
  const d = event.data || {};
  if (d.type === 'fill-progress') {
    snapshot().then(function(s){
      post({type:'fill-progress', state: s.done >= s.total ? 'done' : 'running', done:s.done, total:s.total, bytes:0});
      if (s.done < s.total) fill();
    });
    return;
  }
  if (d.type === 'fill-now') fill();
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
});

const FALLBACK = '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">'
  + '<meta name="viewport" content="width=device-width,initial-scale=1"><title>لا يوجد اتصال</title>'
  + '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;'
  + 'background:#FFF9EE;color:#1F3A63;font:16px/1.6 -apple-system,BlinkMacSystemFont,Roboto,sans-serif;text-align:center">'
  + '<div><div style="font-size:40px">\u{1F4F6}</div><p style="font-weight:800">\u0644\u0627 \u064A\u0648\u062C\u062F \u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A</p>'
  + '<p style="color:#5A6E76">\u0648\u0635\u0651\u0644\u064A \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0648\u062C\u0631\u0651\u0628\u064A \u062A\u0627\u0646\u064A.</p></div></body></html>';

function offlinePage() {
  return new Response(FALLBACK, {status:200, statusText:'OK', headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map((u) => cache.add(new Request(u, {cache:'reload'})).catch(() => {})));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
    fill();
  })());
});

async function ranged(hit, range) {
  const buf = await hit.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range || '');
  if (!m) return hit;
  const size = buf.byteLength;
  let start = m[1] === '' ? size - parseInt(m[2], 10) : parseInt(m[1], 10);
  let end = (m[1] === '' || m[2] === '') ? size - 1 : parseInt(m[2], 10);
  if (start < 0 || isNaN(start)) start = 0;
  if (end >= size || isNaN(end)) end = size - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206, statusText: 'Partial Content',
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      /* a folder URL (".../tests/u1/") is cached as its index.html */
      const clean = url.pathname.replace(/\/$/, '');
      const candidates = [req, url.origin + url.pathname, url.origin + clean + '/index.html', url.origin + url.pathname + 'index.html', url.origin + clean];
      const lookup = async () => {
        for (const c of candidates) {
          const hit = await cache.match(c, {ignoreSearch:true});
          if (hit) return hit;
        }
        return null;
      };
      if (self.navigator && self.navigator.onLine === false) {
        return (await lookup()) || offlinePage();
      }
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 6000);
        const fresh = await fetch(req, {signal: ctrl.signal});
        clearTimeout(timer);
        if (fresh && fresh.ok) { cache.put(req, fresh.clone()); return fresh; }
        throw new Error('status ' + (fresh && fresh.status));
      } catch (e) {
        return (await lookup()) || offlinePage();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, {ignoreSearch:true});
    if (hit) {
      const range = req.headers.get('range');
      if (range) { try { return await ranged(hit, range); } catch (e) { return hit; } }
      return hit;
    }
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) cache.put(req, fresh.clone());
      return fresh;
    } catch (e) {
      return new Response('', {status:200, statusText:'OK', headers:{'Cache-Control':'no-store'}});
    }
  })());
});
