/* Shared app chrome: bottom bar, entrance animation, press states, start screen.
   Loaded by every page the design touches. Links are worked out from this script's own URL. */
(function(){
  var me=document.currentScript&&document.currentScript.src||'';
  var root=me.replace(/drawn2\/cp\/ui\.js.*$/,'');            /* .../connect-plus/ */
  var d3=/\/drawn3\//.test(location.pathname);
  var UNITS=root+(d3?'drawn3/':'drawn2/nav.html');
  var DICT=root+'drawn2/dictionary/';
  var STORY=root+'drawn2/story/';
  var COVER=root+'drawn2/assets/book-cover-u1.webp';

  var CSS=
   /* light entrance */
   '@keyframes cppIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'
  +'@keyframes cppFade{from{opacity:0}to{opacity:1}}'
  +'header{animation:cppFade .3s ease-out both}'
  +'main{animation:cppIn .34s cubic-bezier(.22,.9,.3,1) both}'
  +'main>*{animation:cppIn .34s cubic-bezier(.22,.9,.3,1) both}'
  +'main>*:nth-child(2){animation-delay:.04s}'
  +'main>*:nth-child(3){animation-delay:.08s}'
  +'main>*:nth-child(4){animation-delay:.12s}'
  +'main>*:nth-child(n+5){animation-delay:.16s}'
   /* press states */
  +'.btn,.row,.chip,.cpp-tab,.pill,button,a.btn,.cpp-start{transition:transform .12s ease,background .15s ease,box-shadow .15s ease}'
  +'.btn:active,.row:active,.chip:active,.cpp-tab:active,.pill:active,button:active,a.btn:active{transform:scale(.975)}'
  +'@media (prefers-reduced-motion:reduce){header,main,main>*{animation:none!important}.btn,.row,.chip,.cpp-tab,.pill,button,a.btn{transition:none!important}}'
   /* bottom bar */
  +'.cpp-bar{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:flex;gap:4px;background:rgba(255,253,247,.97);border-top:1.5px solid #EFE6D2;'
  +'padding:7px 8px calc(7px + env(safe-area-inset-bottom));box-shadow:0 -3px 14px rgba(31,58,99,.07);backdrop-filter:saturate(1.2) blur(6px)}'
  +'.cpp-tab{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-decoration:none;'
  +'color:#8a8272;border-radius:14px;padding:7px 4px;font:800 12px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}'
  +'.cpp-tab .i{font-size:19px;line-height:1}'
  +'.cpp-tab.on{color:#14624F;background:#EDF6F1}'
  +'.cpp-tab.on .l{font-weight:900}'
   /* transient toasts ride above the bar, never behind it */
  +'#toast,.toast{bottom:calc(86px + env(safe-area-inset-bottom))!important;z-index:9200!important}'
   /* start screen */
  +'.cpp-splash{position:fixed;inset:0;z-index:9500;background:radial-gradient(120% 90% at 50% 0%,#FFFDF7 0%,#FBF6E9 55%,#F6EDD9 100%);'
  +'display:flex;align-items:center;justify-content:center;padding:24px 22px calc(24px + env(safe-area-inset-bottom));animation:cppFade .25s ease-out both;direction:rtl}'
  +'.cpp-splash.out{opacity:0;transition:opacity .28s ease}'
  +'.cpp-splash-in{text-align:center;max-width:420px;width:100%}'
  +'.cpp-splash .pic{display:inline-block;background:#fff;border-radius:24px;padding:10px 10px 6px;box-shadow:0 6px 18px rgba(31,58,99,.08)}'
  +'.cpp-splash .pic img{display:block;width:auto;max-width:100%;max-height:40vh;object-fit:contain;border-radius:16px}'
  +'.cpp-splash .brand2{margin:16px 0 0;font:900 20px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#C79A2E;letter-spacing:.01em}'
  +'.cpp-splash .hi{margin:4px 0 2px;font:800 15px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#8a8272}'
  +'.cpp-splash .nm{margin:0;font:900 27px/1.25 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1F3A63;overflow-wrap:anywhere}'
  +'.cpp-splash .sub2{margin:6px 0 0;font:700 13.5px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#C79A2E}'
  +'.cpp-start{display:block;width:100%;margin:18px 0 0;background:#14624F;color:#fff;border:0;border-radius:16px;padding:17px;'
  +'font:900 16.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 3px 0 #0F5342}';

  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
  function inject(){ if(document.getElementById('cpp-ui-css'))return; var s=document.createElement('style'); s.id='cpp-ui-css'; s.textContent=CSS; (document.head||document.documentElement).appendChild(s); }

  function bar(){
    if(document.querySelector('.cpp-bar')) return;
    var nav=el('nav','cpp-bar'); nav.setAttribute('role','navigation'); nav.setAttribute('aria-label','التنقل');
    var here=location.pathname;
    var tabs=[['الوحدات','🏠',UNITS,/\/drawn2\/nav\.html$|\/drawn3\/$|\/drawn3\/index\.html$/],
              ['القاموس','📚',DICT,/\/dictionary\//],
              ['القصة','📖',STORY,/\/story\//]];
    tabs.forEach(function(t){
      var a=el('a','cpp-tab'+(t[3].test(here)?' on':''));
      a.href=t[2];
      a.appendChild(el('span','i',t[1]));
      a.appendChild(el('span','l',t[0]));
      if(t[3].test(here)) a.setAttribute('aria-current','page');
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
    /* keep the bar off the content, including the Check button at the end of an exercise */
    /* anything else pinned to the bottom moves above the bar: full-width action bars first,
       then the small floating links above those bars so the two never overlap */
    var vh=window.innerHeight, wideH=0, smalls=[];
    var all=document.querySelectorAll('body *');
    for(var i=0;i<all.length;i++){
      var e=all[i];
      if(e===nav||e.classList.contains('cpp-bar')||e.classList.contains('cpp-splash')) continue;
      var cs=null; try{ cs=getComputedStyle(e); }catch(err){ continue; }
      if(!cs||cs.position!=='fixed') continue;
      var r=e.getBoundingClientRect();
      if(!r.height||r.bottom<=vh-58) continue;
      if(r.width>=innerWidth*0.6){
        wideH=Math.max(wideH,r.height);
        e.style.bottom='calc(72px + env(safe-area-inset-bottom))';
      }else{
        smalls.push(e);
      }
    }
    var smallOff=72+(wideH?wideH+10:0);
    for(var j=0;j<smalls.length;j++){
      smalls[j].style.bottom='calc('+smallOff+'px + env(safe-area-inset-bottom))';
    }
    var extra=document.createElement('div'); extra.style.height='calc(76px + env(safe-area-inset-bottom))'; extra.setAttribute('aria-hidden','true');
    document.body.appendChild(extra);
  }

  function splash(){
    var main=/\/(drawn2\/nav\.html|drawn3\/|drawn3\/index\.html)$/.test(location.pathname);
    if(!main) return;
    try{ if(sessionStorage.getItem('cpp.splash'))return; sessionStorage.setItem('cpp.splash','1'); }catch(e){}
    var nm='اسم الطالب';
    try{ if(window.CPProg){ var n=CPProg.name(); if(n) nm=n; } }catch(e){}
    var ov=el('div','cpp-splash'); ov.id='cpp-splash';
    var box=el('div','cpp-splash-in');
    var pic=el('div','pic');
    var img=document.createElement('img'); img.src=COVER; img.alt=''; pic.appendChild(img); box.appendChild(pic);
    var brand=el('p','brand2','Connect Plus G1'); brand.setAttribute('dir','ltr'); box.appendChild(brand);
    var hi=el('p','hi','أهلاً بيكي'); hi.setAttribute('dir','rtl'); box.appendChild(hi);
    var nmEl=el('p','nm',nm); nmEl.setAttribute('dir','auto'); box.appendChild(nmEl);
    var sub=el('p','sub2','Primary 1 · Units 1–3'); sub.setAttribute('dir','ltr'); box.appendChild(sub);
    var go=el('button','cpp-start','يلا نبدأ');
    box.appendChild(go);
    ov.appendChild(box);
    function close(){ ov.className='cpp-splash out'; setTimeout(function(){ if(ov.parentNode)ov.parentNode.removeChild(ov); },300); }
    go.addEventListener('click',close);
    ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
    document.body.appendChild(ov);
  }

  function tools(){
    var main=document.querySelector('main')||document.body;
    var fab=document.querySelector('.cp-fontbtn');
    var floats=[].slice.call(document.querySelectorAll('a')).filter(function(a){
      try{ return getComputedStyle(a).position==='fixed'; }catch(e){ return false; }
    });
    if(!fab&&!floats.length) return;
    var row=el('div','cpp-tools');
    row.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 12px 4px;grid-column:1 / -1;justify-self:center;direction:rtl';
    if(fab){
      fab.style.cssText='display:inline-flex;align-items:center;margin:0;position:static;box-shadow:none;border:none;background:#1F3A63;color:#fff;border-radius:999px;padding:11px 16px;font:800 13px/1 inherit';
      row.appendChild(fab);
    }
    floats.forEach(function(a){
      a.style.cssText='position:static;display:inline-flex;align-items:center;gap:6px;margin:0;padding:11px 14px;border-radius:999px;'
        +'background:#F1EBDD;color:#1F3A63;text-decoration:none;font:800 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:none';
      row.appendChild(a);
    });
    main.insertBefore(row,main.firstChild);
  }
  function keepOffline(){
    try{
      if(!navigator.storage||!navigator.storage.persist) return;
      navigator.storage.persisted().then(function(p){ if(!p) return navigator.storage.persist(); }).catch(function(){});
    }catch(e){}
  }
  function appShell(){
  (function(){
    if(!('serviceWorker' in navigator)) return;
    var REG=root+'sw.js', SCOPE=root;
    var reg=null, btn=null, reloading=false;

    /* ---- update button ---- */
    function showUpdate(){
      if(btn || !document.body) return;
      btn=document.createElement('button');
      btn.type='button';
      btn.setAttribute('dir','rtl');
      btn.textContent='في تحديث جديد';
      btn.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:118px;z-index:2147483001;'
        +'background:#C79A2E;color:#fff;border:0;border-radius:999px;padding:13px 22px;'
        +'font:800 14.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;'
        +'box-shadow:0 8px 22px rgba(31,58,99,.25);direction:rtl;cursor:pointer';
      btn.addEventListener('click',applyUpdate);
      document.body.appendChild(btn);
    }
    function applyUpdate(){
      if(reloading) return;
      reloading=true;
      if(btn){ btn.textContent='بيتحدّث…'; btn.disabled=true; }
      navigator.serviceWorker.addEventListener('controllerchange',function(){ location.reload(); });
      var w=reg&&reg.waiting;
      if(w){ w.postMessage({type:'SKIP_WAITING'}); setTimeout(function(){ location.reload(); },4000); }
      else { location.reload(); }
    }
    function watch(r){
      reg=r;
      if(r.waiting && navigator.serviceWorker.controller) showUpdate();
      r.addEventListener('updatefound',function(){
        var nw=r.installing;
        if(!nw) return;
        nw.addEventListener('statechange',function(){
          if(nw.state==='installed' && navigator.serviceWorker.controller) showUpdate();
        });
      });
    }
    function check(){
      if(!reg){ return; }
      try{ reg.update().catch(function(){}); }catch(e){}
    }
    function boot(){
      navigator.serviceWorker.register(REG,{scope:SCOPE,updateViaCache:'none'}).then(function(r){
        watch(r); check();
      }).catch(function(){});
      document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') check(); });
      window.addEventListener('focus',check);
    }
    if(document.readyState==='complete') boot(); else window.addEventListener('load',boot);

    /* ---- download progress pill ---- */
    var box=null;
    function paint(s){
      if(!box){
        box=document.createElement('div');
        box.setAttribute('dir','rtl');
        box.style.cssText='position:fixed;top:8px;right:8px;z-index:2147483000;'
          +'background:#FFF9EE;border:1px solid #EFE6D2;border-radius:12px;'
          +'box-shadow:0 3px 12px rgba(31,58,99,.14);padding:5px 9px 6px;display:flex;flex-direction:column;gap:4px;'
          +'font:800 10.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1F3A63;direction:rtl;max-width:104px';
        box.innerHTML='<span style="display:flex;align-items:center;gap:5px;justify-content:space-between">'
          +'<span id="dl-t">بيتنزّل الكتاب</span><span id="dl-p" style="color:#8a8272">0%</span></span>'
          +'<span style="height:5px;background:#EFE6D2;border-radius:99px;overflow:hidden;display:block">'
          +'<i id="dl-f" style="display:block;height:100%;width:0;background:#C79A2E"></i></span>';
        document.body.appendChild(box);
      }
      var pct=s.total?Math.round(s.done/s.total*100):0;
      document.getElementById('dl-f').style.width=pct+'%';
      document.getElementById('dl-p').textContent=pct+'%';
      document.getElementById('dl-t').textContent=(s.state==='paused')?'هيكمّل لما النت يرجع':'بيتنزّل الكتاب';
      if(s.state==='done'){ setTimeout(function(){ if(box&&box.parentNode){box.parentNode.removeChild(box);} box=null; },2500); }
    }
    navigator.serviceWorker.addEventListener('message',function(e){
      if(e.data&&e.data.type==='fill-progress') paint(e.data);
    });
    function askFill(){ try{ var sw=navigator.serviceWorker.controller; if(sw) sw.postMessage({type:'fill-progress'}); }catch(e){} }
    navigator.serviceWorker.ready.then(askFill).catch(function(){});
    setTimeout(askFill,1500);
  })();
  }
  function start(){ keepOffline(); appShell(); inject(); bar(); splash(); tools(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
