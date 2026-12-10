/* Connect Plus G1 - offline cache for the whole app.
   The shell is cached during install so the app opens instantly and offline. Everything
   else (unit pages, pictures, sounds, tests) is downloaded in the background right after
   that, five files at a time, and the run is resumable: whatever is already in the cache
   is skipped, so a download cut off by a closed tab or a dead connection continues next
   open. Every reply we hand back while offline is a 200 (a real offline page for a page
   request), so an installed Android app (TWA) never sees a 5xx. Bump CACHE every build. */
var CACHE = 'connect-plus-g1-v10';
var OFFLINE = '/connect-plus/offline.html';
var CORE = [
"/connect-plus/offline.html",
"/connect-plus/drawn2/nav.html",
"/connect-plus/drawn2/cp/cp.css",
"/connect-plus/drawn2/cp/cp.js",
"/connect-plus/icons/icon-192.png"
];
var ALL = [
"/connect-plus/.nojekyll",
"/connect-plus/assets/bag.webp",
"/connect-plus/assets/board.webp",
"/connect-plus/assets/book.webp",
"/connect-plus/assets/chair.webp",
"/connect-plus/assets/desk.webp",
"/connect-plus/assets/friends.webp",
"/connect-plus/assets/goodbye.webp",
"/connect-plus/assets/hello.webp",
"/connect-plus/assets/ill.webp",
"/connect-plus/assets/ink.webp",
"/connect-plus/assets/insect.webp",
"/connect-plus/assets/openbook.webp",
"/connect-plus/assets/pencil.webp",
"/connect-plus/assets/play.webp",
"/connect-plus/assets/sent-bag.mp3",
"/connect-plus/assets/sent-board.mp3",
"/connect-plus/assets/sent-book.mp3",
"/connect-plus/assets/sent-chair.mp3",
"/connect-plus/assets/sent-desk.mp3",
"/connect-plus/assets/sent-friends.mp3",
"/connect-plus/assets/sent-goodbye.mp3",
"/connect-plus/assets/sent-hello.mp3",
"/connect-plus/assets/sent-ill.mp3",
"/connect-plus/assets/sent-ink.mp3",
"/connect-plus/assets/sent-insect.mp3",
"/connect-plus/assets/sent-openbook.mp3",
"/connect-plus/assets/sent-pencil.mp3",
"/connect-plus/assets/sent-play.mp3",
"/connect-plus/assets/sent-shake.mp3",
"/connect-plus/assets/sent-sitdown.mp3",
"/connect-plus/assets/sent-standup.mp3",
"/connect-plus/assets/sent-table.mp3",
"/connect-plus/assets/sent-teacher.mp3",
"/connect-plus/assets/sent-tiger.mp3",
"/connect-plus/assets/sent-tomato.mp3",
"/connect-plus/assets/sent-tree.mp3",
"/connect-plus/assets/shake.webp",
"/connect-plus/assets/sitdown.webp",
"/connect-plus/assets/standup.webp",
"/connect-plus/assets/table.webp",
"/connect-plus/assets/teacher.webp",
"/connect-plus/assets/tiger.webp",
"/connect-plus/assets/tomato.webp",
"/connect-plus/assets/tree.webp",
"/connect-plus/assets/word-bag.mp3",
"/connect-plus/assets/word-board.mp3",
"/connect-plus/assets/word-book.mp3",
"/connect-plus/assets/word-chair.mp3",
"/connect-plus/assets/word-desk.mp3",
"/connect-plus/assets/word-friends.mp3",
"/connect-plus/assets/word-goodbye.mp3",
"/connect-plus/assets/word-hello.mp3",
"/connect-plus/assets/word-ill.mp3",
"/connect-plus/assets/word-ink.mp3",
"/connect-plus/assets/word-insect.mp3",
"/connect-plus/assets/word-openbook.mp3",
"/connect-plus/assets/word-pencil.mp3",
"/connect-plus/assets/word-play.mp3",
"/connect-plus/assets/word-shake.mp3",
"/connect-plus/assets/word-sitdown.mp3",
"/connect-plus/assets/word-standup.mp3",
"/connect-plus/assets/word-table.mp3",
"/connect-plus/assets/word-teacher.mp3",
"/connect-plus/assets/word-tiger.mp3",
"/connect-plus/assets/word-tomato.mp3",
"/connect-plus/assets/word-tree.mp3",
"/connect-plus/build_d3split.py",
"/connect-plus/build_drill.py",
"/connect-plus/build_sets.py",
"/connect-plus/drawn/assets/bag.webp",
"/connect-plus/drawn/assets/board.webp",
"/connect-plus/drawn/assets/book.webp",
"/connect-plus/drawn/assets/chair.webp",
"/connect-plus/drawn/assets/desk.webp",
"/connect-plus/drawn/assets/friends.webp",
"/connect-plus/drawn/assets/goodbye.webp",
"/connect-plus/drawn/assets/hello.webp",
"/connect-plus/drawn/assets/ill.webp",
"/connect-plus/drawn/assets/ink.webp",
"/connect-plus/drawn/assets/insect.webp",
"/connect-plus/drawn/assets/openbook.webp",
"/connect-plus/drawn/assets/pencil.webp",
"/connect-plus/drawn/assets/play.webp",
"/connect-plus/drawn/assets/sent-bag.mp3",
"/connect-plus/drawn/assets/sent-board.mp3",
"/connect-plus/drawn/assets/sent-book.mp3",
"/connect-plus/drawn/assets/sent-chair.mp3",
"/connect-plus/drawn/assets/sent-desk.mp3",
"/connect-plus/drawn/assets/sent-friends.mp3",
"/connect-plus/drawn/assets/sent-goodbye.mp3",
"/connect-plus/drawn/assets/sent-hello.mp3",
"/connect-plus/drawn/assets/sent-ill.mp3",
"/connect-plus/drawn/assets/sent-ink.mp3",
"/connect-plus/drawn/assets/sent-insect.mp3",
"/connect-plus/drawn/assets/sent-openbook.mp3",
"/connect-plus/drawn/assets/sent-pencil.mp3",
"/connect-plus/drawn/assets/sent-play.mp3",
"/connect-plus/drawn/assets/sent-shake.mp3",
"/connect-plus/drawn/assets/sent-sitdown.mp3",
"/connect-plus/drawn/assets/sent-standup.mp3",
"/connect-plus/drawn/assets/sent-table.mp3",
"/connect-plus/drawn/assets/sent-teacher.mp3",
"/connect-plus/drawn/assets/sent-tiger.mp3",
"/connect-plus/drawn/assets/sent-tomato.mp3",
"/connect-plus/drawn/assets/sent-tree.mp3",
"/connect-plus/drawn/assets/shake.webp",
"/connect-plus/drawn/assets/sitdown.webp",
"/connect-plus/drawn/assets/standup.webp",
"/connect-plus/drawn/assets/table.webp",
"/connect-plus/drawn/assets/teacher.webp",
"/connect-plus/drawn/assets/tiger.webp",
"/connect-plus/drawn/assets/tomato.webp",
"/connect-plus/drawn/assets/tree.webp",
"/connect-plus/drawn/assets/word-bag.mp3",
"/connect-plus/drawn/assets/word-board.mp3",
"/connect-plus/drawn/assets/word-book.mp3",
"/connect-plus/drawn/assets/word-chair.mp3",
"/connect-plus/drawn/assets/word-desk.mp3",
"/connect-plus/drawn/assets/word-friends.mp3",
"/connect-plus/drawn/assets/word-goodbye.mp3",
"/connect-plus/drawn/assets/word-hello.mp3",
"/connect-plus/drawn/assets/word-ill.mp3",
"/connect-plus/drawn/assets/word-ink.mp3",
"/connect-plus/drawn/assets/word-insect.mp3",
"/connect-plus/drawn/assets/word-openbook.mp3",
"/connect-plus/drawn/assets/word-pencil.mp3",
"/connect-plus/drawn/assets/word-play.mp3",
"/connect-plus/drawn/assets/word-shake.mp3",
"/connect-plus/drawn/assets/word-sitdown.mp3",
"/connect-plus/drawn/assets/word-standup.mp3",
"/connect-plus/drawn/assets/word-table.mp3",
"/connect-plus/drawn/assets/word-teacher.mp3",
"/connect-plus/drawn/assets/word-tiger.mp3",
"/connect-plus/drawn/assets/word-tomato.mp3",
"/connect-plus/drawn/assets/word-tree.mp3",
"/connect-plus/drawn/index.html",
"/connect-plus/drawn/tests/index.html",
"/connect-plus/drawn2/assets/adult.mp3",
"/connect-plus/drawn2/assets/adult.webp",
"/connect-plus/drawn2/assets/applause.mp3",
"/connect-plus/drawn2/assets/aunt.webp",
"/connect-plus/drawn2/assets/baby.mp3",
"/connect-plus/drawn2/assets/baby.webp",
"/connect-plus/drawn2/assets/bag.mp3",
"/connect-plus/drawn2/assets/bag.webp",
"/connect-plus/drawn2/assets/bakery.mp3",
"/connect-plus/drawn2/assets/bakery.webp",
"/connect-plus/drawn2/assets/big.mp3",
"/connect-plus/drawn2/assets/big.webp",
"/connect-plus/drawn2/assets/bike.webp",
"/connect-plus/drawn2/assets/bird.webp",
"/connect-plus/drawn2/assets/blackhair.mp3",
"/connect-plus/drawn2/assets/blackhair.webp",
"/connect-plus/drawn2/assets/blondgirl.webp",
"/connect-plus/drawn2/assets/blondhair.mp3",
"/connect-plus/drawn2/assets/blondhair.webp",
"/connect-plus/drawn2/assets/blueeyes.mp3",
"/connect-plus/drawn2/assets/blueeyes.webp",
"/connect-plus/drawn2/assets/boat.mp3",
"/connect-plus/drawn2/assets/boat.webp",
"/connect-plus/drawn2/assets/book-cover-fair.webp",
"/connect-plus/drawn2/assets/book-cover-light.webp",
"/connect-plus/drawn2/assets/book-cover-u1.webp",
"/connect-plus/drawn2/assets/book-cover.webp",
"/connect-plus/drawn2/assets/boy.mp3",
"/connect-plus/drawn2/assets/boy.webp",
"/connect-plus/drawn2/assets/brother.mp3",
"/connect-plus/drawn2/assets/brother.webp",
"/connect-plus/drawn2/assets/browneyes.mp3",
"/connect-plus/drawn2/assets/browneyes.webp",
"/connect-plus/drawn2/assets/brownhair.mp3",
"/connect-plus/drawn2/assets/brownhair.webp",
"/connect-plus/drawn2/assets/bus.mp3",
"/connect-plus/drawn2/assets/bus.webp",
"/connect-plus/drawn2/assets/butchers.mp3",
"/connect-plus/drawn2/assets/butchers.webp",
"/connect-plus/drawn2/assets/chair.mp3",
"/connect-plus/drawn2/assets/chair.webp",
"/connect-plus/drawn2/assets/child.mp3",
"/connect-plus/drawn2/assets/child.webp",
"/connect-plus/drawn2/assets/coat.mp3",
"/connect-plus/drawn2/assets/coat.webp",
"/connect-plus/drawn2/assets/curlyhair.mp3",
"/connect-plus/drawn2/assets/curlyhair.webp",
"/connect-plus/drawn2/assets/dad.mp3",
"/connect-plus/drawn2/assets/dad.webp",
"/connect-plus/drawn2/assets/dog.webp",
"/connect-plus/drawn2/assets/eat.mp3",
"/connect-plus/drawn2/assets/eat.webp",
"/connect-plus/drawn2/assets/eraser.mp3",
"/connect-plus/drawn2/assets/eraser.webp",
"/connect-plus/drawn2/assets/family.webp",
"/connect-plus/drawn2/assets/flower.webp",
"/connect-plus/drawn2/assets/garden.webp",
"/connect-plus/drawn2/assets/glasses.mp3",
"/connect-plus/drawn2/assets/glasses.webp",
"/connect-plus/drawn2/assets/grandma.mp3",
"/connect-plus/drawn2/assets/grandma.webp",
"/connect-plus/drawn2/assets/grandpa.mp3",
"/connect-plus/drawn2/assets/grandpa.webp",
"/connect-plus/drawn2/assets/greeneyes.mp3",
"/connect-plus/drawn2/assets/greeneyes.webp",
"/connect-plus/drawn2/assets/help.mp3",
"/connect-plus/drawn2/assets/help.webp",
"/connect-plus/drawn2/assets/lion.webp",
"/connect-plus/drawn2/assets/listen.mp3",
"/connect-plus/drawn2/assets/listen.webp",
"/connect-plus/drawn2/assets/litter.webp",
"/connect-plus/drawn2/assets/longhair.mp3",
"/connect-plus/drawn2/assets/longhair.webp",
"/connect-plus/drawn2/assets/look.mp3",
"/connect-plus/drawn2/assets/look.webp",
"/connect-plus/drawn2/assets/makefriends.mp3",
"/connect-plus/drawn2/assets/makefriends.webp",
"/connect-plus/drawn2/assets/makemybed.mp3",
"/connect-plus/drawn2/assets/makemybed.webp",
"/connect-plus/drawn2/assets/me.mp3",
"/connect-plus/drawn2/assets/me.webp",
"/connect-plus/drawn2/assets/mom.mp3",
"/connect-plus/drawn2/assets/mom.webp",
"/connect-plus/drawn2/assets/mouse.webp",
"/connect-plus/drawn2/assets/nose.mp3",
"/connect-plus/drawn2/assets/nose.webp",
"/connect-plus/drawn2/assets/pan.mp3",
"/connect-plus/drawn2/assets/pan.webp",
"/connect-plus/drawn2/assets/park.mp3",
"/connect-plus/drawn2/assets/park.webp",
"/connect-plus/drawn2/assets/pen.mp3",
"/connect-plus/drawn2/assets/pen.webp",
"/connect-plus/drawn2/assets/pencil.mp3",
"/connect-plus/drawn2/assets/pencil.webp",
"/connect-plus/drawn2/assets/play.mp3",
"/connect-plus/drawn2/assets/play.webp",
"/connect-plus/drawn2/assets/playground.webp",
"/connect-plus/drawn2/assets/playtogether.mp3",
"/connect-plus/drawn2/assets/playtogether.webp",
"/connect-plus/drawn2/assets/praise-1.mp3",
"/connect-plus/drawn2/assets/praise-2.mp3",
"/connect-plus/drawn2/assets/pull.mp3",
"/connect-plus/drawn2/assets/pull.webp",
"/connect-plus/drawn2/assets/read.mp3",
"/connect-plus/drawn2/assets/read.webp",
"/connect-plus/drawn2/assets/redhair.mp3",
"/connect-plus/drawn2/assets/redhair.webp",
"/connect-plus/drawn2/assets/rope.mp3",
"/connect-plus/drawn2/assets/rope.webp",
"/connect-plus/drawn2/assets/ruler.mp3",
"/connect-plus/drawn2/assets/ruler.webp",
"/connect-plus/drawn2/assets/s-donteatintheclassroom.mp3",
"/connect-plus/drawn2/assets/s-doyouhaveasister.mp3",
"/connect-plus/drawn2/assets/s-hehascurlyhair.mp3",
"/connect-plus/drawn2/assets/s-howoldareyou.mp3",
"/connect-plus/drawn2/assets/s-ihaveblueeyes.mp3",
"/connect-plus/drawn2/assets/s-itsaruler.mp3",
"/connect-plus/drawn2/assets/s-listentoyourteacher.mp3",
"/connect-plus/drawn2/assets/s-thesearemycousins.mp3",
"/connect-plus/drawn2/assets/s-thisismysister.mp3",
"/connect-plus/drawn2/assets/s-whatsthis.mp3",
"/connect-plus/drawn2/assets/s-whatsyourname.mp3",
"/connect-plus/drawn2/assets/s-whosthis.mp3",
"/connect-plus/drawn2/assets/s-yesido.mp3",
"/connect-plus/drawn2/assets/saygoodbye.mp3",
"/connect-plus/drawn2/assets/saygoodbye.webp",
"/connect-plus/drawn2/assets/sayhello.mp3",
"/connect-plus/drawn2/assets/sayhello.webp",
"/connect-plus/drawn2/assets/shakehands.mp3",
"/connect-plus/drawn2/assets/shakehands.webp",
"/connect-plus/drawn2/assets/sharetoys.mp3",
"/connect-plus/drawn2/assets/sharetoys.webp",
"/connect-plus/drawn2/assets/sharpener.mp3",
"/connect-plus/drawn2/assets/sharpener.webp",
"/connect-plus/drawn2/assets/ship.mp3",
"/connect-plus/drawn2/assets/ship.webp",
"/connect-plus/drawn2/assets/short.mp3",
"/connect-plus/drawn2/assets/short.webp",
"/connect-plus/drawn2/assets/shorthair.mp3",
"/connect-plus/drawn2/assets/shorthair.webp",
"/connect-plus/drawn2/assets/sing.mp3",
"/connect-plus/drawn2/assets/sing.webp",
"/connect-plus/drawn2/assets/sister.mp3",
"/connect-plus/drawn2/assets/sister.webp",
"/connect-plus/drawn2/assets/sky.webp",
"/connect-plus/drawn2/assets/sleep.mp3",
"/connect-plus/drawn2/assets/sleep.webp",
"/connect-plus/drawn2/assets/slide.webp",
"/connect-plus/drawn2/assets/small.mp3",
"/connect-plus/drawn2/assets/small.webp",
"/connect-plus/drawn2/assets/smile.mp3",
"/connect-plus/drawn2/assets/smile.webp",
"/connect-plus/drawn2/assets/snake.webp",
"/connect-plus/drawn2/assets/soft-no.mp3",
"/connect-plus/drawn2/assets/spider.webp",
"/connect-plus/drawn2/assets/story-cake.mp3",
"/connect-plus/drawn2/assets/story-cake.webp",
"/connect-plus/drawn2/assets/story-cat.mp3",
"/connect-plus/drawn2/assets/story-cat.webp",
"/connect-plus/drawn2/assets/story-cut.mp3",
"/connect-plus/drawn2/assets/story-cut.webp",
"/connect-plus/drawn2/assets/story-dog.mp3",
"/connect-plus/drawn2/assets/story-dog.webp",
"/connect-plus/drawn2/assets/story-eat.mp3",
"/connect-plus/drawn2/assets/story-eat.webp",
"/connect-plus/drawn2/assets/story-en.mp3",
"/connect-plus/drawn2/assets/story-farm.mp3",
"/connect-plus/drawn2/assets/story-farm.webp",
"/connect-plus/drawn2/assets/story-flour.mp3",
"/connect-plus/drawn2/assets/story-flour.webp",
"/connect-plus/drawn2/assets/story-grow.mp3",
"/connect-plus/drawn2/assets/story-grow.webp",
"/connect-plus/drawn2/assets/story-help.mp3",
"/connect-plus/drawn2/assets/story-help.webp",
"/connect-plus/drawn2/assets/story-hen.mp3",
"/connect-plus/drawn2/assets/story-hen.webp",
"/connect-plus/drawn2/assets/story-henhouse.mp3",
"/connect-plus/drawn2/assets/story-henhouse.webp",
"/connect-plus/drawn2/assets/story-makeflour.mp3",
"/connect-plus/drawn2/assets/story-makeflour.webp",
"/connect-plus/drawn2/assets/story-mouse.mp3",
"/connect-plus/drawn2/assets/story-mouse.webp",
"/connect-plus/drawn2/assets/story-plant.mp3",
"/connect-plus/drawn2/assets/story-plant.webp",
"/connect-plus/drawn2/assets/story-waterplants.mp3",
"/connect-plus/drawn2/assets/story-waterplants.webp",
"/connect-plus/drawn2/assets/story-wheat.mp3",
"/connect-plus/drawn2/assets/story-wheat.webp",
"/connect-plus/drawn2/assets/straighthair.mp3",
"/connect-plus/drawn2/assets/straighthair.webp",
"/connect-plus/drawn2/assets/swing.webp",
"/connect-plus/drawn2/assets/table.mp3",
"/connect-plus/drawn2/assets/table.webp",
"/connect-plus/drawn2/assets/tall.webp",
"/connect-plus/drawn2/assets/teacher.mp3",
"/connect-plus/drawn2/assets/teacher.webp",
"/connect-plus/drawn2/assets/teen.webp",
"/connect-plus/drawn2/assets/throw.mp3",
"/connect-plus/drawn2/assets/throw.webp",
"/connect-plus/drawn2/assets/tidy.mp3",
"/connect-plus/drawn2/assets/tidy.webp",
"/connect-plus/drawn2/assets/turnip.mp3",
"/connect-plus/drawn2/assets/turnip.webp",
"/connect-plus/drawn2/assets/uncle.webp",
"/connect-plus/drawn2/assets/well-done-112.mp3",
"/connect-plus/drawn2/assets/well-done.wav",
"/connect-plus/drawn2/assets/whiteboard.webp",
"/connect-plus/drawn2/assets/write.mp3",
"/connect-plus/drawn2/assets/write.webp",
"/connect-plus/drawn2/assets/yellow.mp3",
"/connect-plus/drawn2/assets/yellow.webp",
"/connect-plus/drawn2/cp/cp.css",
"/connect-plus/drawn2/cp/cp.js",
"/connect-plus/drawn2/cp/prog.js",
"/connect-plus/drawn2/cp/ui.js",
"/connect-plus/drawn2/dictionary/index.html",
"/connect-plus/drawn2/drill/index.html",
"/connect-plus/drawn2/index.html",
"/connect-plus/drawn2/nav-u1.html",
"/connect-plus/drawn2/nav-u2.html",
"/connect-plus/drawn2/nav-u3.html",
"/connect-plus/drawn2/nav.html",
"/connect-plus/drawn2/practice/story/index.html",
"/connect-plus/drawn2/practice/story/sheet.pdf",
"/connect-plus/drawn2/practice/u1/index.html",
"/connect-plus/drawn2/practice/u1/sheet.pdf",
"/connect-plus/drawn2/practice/u2/index.html",
"/connect-plus/drawn2/practice/u2/sheet.pdf",
"/connect-plus/drawn2/practice/u3/index.html",
"/connect-plus/drawn2/practice/u3/sheet.pdf",
"/connect-plus/drawn2/story/index.html",
"/connect-plus/drawn2/tests/index.html",
"/connect-plus/drawn2/tests/u1/index.html",
"/connect-plus/drawn2/tests/u2/index.html",
"/connect-plus/drawn2/tests/u3/index.html",
"/connect-plus/drawn2/u2/index.html",
"/connect-plus/drawn2/u3/index.html",
"/connect-plus/drawn3/index.html",
"/connect-plus/drawn3/u1/index.html",
"/connect-plus/drawn3/u1/lesson.html",
"/connect-plus/drawn3/u1/practice.html",
"/connect-plus/drawn3/u2/index.html",
"/connect-plus/drawn3/u2/lesson.html",
"/connect-plus/drawn3/u2/practice.html",
"/connect-plus/drawn3/u3/index.html",
"/connect-plus/drawn3/u3/lesson.html",
"/connect-plus/drawn3/u3/practice.html",
"/connect-plus/icons/apple-touch-icon-180.png",
"/connect-plus/icons/favicon-180.png",
"/connect-plus/icons/favicon-32.png",
"/connect-plus/icons/favicon.ico",
"/connect-plus/icons/icon-1024.png",
"/connect-plus/icons/icon-180.png",
"/connect-plus/icons/icon-192.png",
"/connect-plus/icons/icon-512.png",
"/connect-plus/icons/icon-maskable-512.png",
"/connect-plus/manifest.json",
"/connect-plus/manifest.webmanifest",
"/connect-plus/offline.html",
"/connect-plus/robots.txt",
"/connect-plus/tests/index.html"
];

let filling = false;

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

/* Downloads everything the app needs, in the background, after the shell is usable.
   Safe to call at any time: it only fetches what is missing, so a download that was
   cut off by a closed tab or a dead connection continues from where it stopped on the
   next open. A failed request pauses the run instead of marking anything broken. */
async function fill(){
  if (filling) return;
  filling = true;
  try {
    const cache = await caches.open(CACHE);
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
      if (out.some(function(r){ return r.failed; })) {
        post({type:'fill-progress', state:'paused', done:done, total:ALL.length, bytes:bytes});
        return;
      }
      out.forEach(function(r){ bytes += r.size; if (r.skip) skipped.push(r.u); });
      done += batch.length;
      post({type:'fill-progress', state:'running', done:done, total:ALL.length, bytes:bytes, skipped:skipped.length});
      await new Promise(function(r){ setTimeout(r, 30); });
    }
    post({type:'fill-progress', state:'done', done:ALL.length, total:ALL.length, bytes:bytes, skipped:skipped.length});
    if (skipped.length) post({type:'fill-skipped', urls:skipped});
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
    return Promise.all(CORE.map(function(u){ return c.add(new Request(u, {cache:'reload'})).catch(function(){}); }));
  }).then(function(){ /* the new worker waits for the page button or the next full close */ }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }).then(function(){ return fill(); }));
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
