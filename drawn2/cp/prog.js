/* saved names + per-name progress. Loaded by the main pages, the progress page and the practice sets. */
(function(){
  var DEF='';                     /* no name is pre-filled any more */
  var PROMPT='اسم الطالب';        /* what the pill shows while there is no name */
  var OLD_DEF='مس رضا';           /* the name this app used to pre-fill */
  var K_SEEN='cp.namesV3';
  var K_NAME='connectplus.name';   /* old single-name key, kept in sync */
  var K_NAMES='cp.names';
  var K_CUR='cp.current';
  var K_P='cp.progress';           /* old flat {unit:rec} */
  var K_P2='cp.progress2';         /* {name:{unit:rec}} */

  function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
  function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function raw(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}

  function clean(n){ return String(n==null?'':n).replace(/\s+/g,' ').trim(); }

  function name(){
    var n=clean(ls(K_CUR,''));
    if(!n) n=clean(raw(K_NAME));
    return n;                      /* '' means: no name yet */
  }
  function names(){
    var a=ls(K_NAMES,[]); if(!Array.isArray(a)) a=[];
    a=a.map(clean).filter(function(x){return !!x;});
    var seen={},out=[];
    for(var i=0;i<a.length;i++){ if(!seen[a[i]]){seen[a[i]]=1;out.push(a[i]);} }
    return out;
  }
  function saveNames(a){ ss(K_NAMES,a); }
  function remember(n){
    n=clean(n); if(!n) return;
    var was=name();
    var a=names(); if(a.indexOf(n)<0){ a.push(n); saveNames(a); }
    ss(K_CUR,n);
    try{ localStorage.setItem(K_NAME,n); }catch(e){}
    /* work done before any name was typed belongs to the first name typed */
    if(!was){
      var all=ls(K_P2,null);
      if(all && typeof all==='object' && all[''] && !all[n]){
        all[n]=all['']; delete all['']; ss(K_P2,all);
      }
    }
  }
  function add(n){
    n=clean(n); if(!n) return name();
    remember(n); return n;
  }
  function set(n){
    n=clean(n); if(!n) return name();
    remember(n); return n;
  }
  function remove(n){
    n=clean(n); if(!n) return;
    var a=names().filter(function(x){return x!==n;});
    saveNames(a);
    var all=migrate(); if(all[n]){ delete all[n]; ss(K_P2,all); }
    if(name()===n){ ss(K_CUR,''); try{ localStorage.setItem(K_NAME,''); }catch(e){} }
  }

  /* the flat old record moves under the name that was in use */
  function migrate(){
    var p2=ls(K_P2,null);
    if(p2 && typeof p2==='object' && !Array.isArray(p2)){
      var fresh=!names().length && !Object.keys(p2).length;
      if(!fresh) return p2;
    }
    var legacy=ls(K_P,null), out={};
    if(legacy && typeof legacy==='object' && !Array.isArray(legacy)){
      var flat=false;
      for(var k in legacy){ if(legacy[k] && typeof legacy[k]==='object' && ('tries' in legacy[k])){ flat=true; break; } }
      if(flat) out[name()||'']=legacy;
    }
    ss(K_P2,out);
    return out;
  }
  function all(){ return migrate(); }
  function forName(n){ var a=all(); return a[clean(n)||name()||'']||{}; }

  function record(key,right,total){
    if(!key) return;
    right=+right||0; total=+total||0;
    var a=all(), n=name()||'';
    if(!a[n]) a[n]={};
    var u=a[n][key]||{tries:0,right:0,total:0,wrong:0,last:null};
    u.tries++; u.right+=right; u.total+=total; u.wrong+=Math.max(0,total-right); u.last=new Date().toISOString();
    a[n][key]=u; ss(K_P2,a);
  }

  /* ---------- the name pill: tap to pick a saved name or add one ---------- */
  var CSS='.cpp-ov{position:fixed;inset:0;background:rgba(31,58,99,.42);display:flex;align-items:flex-end;justify-content:center;z-index:9999}'
   +'.cpp-sheet{background:#FFFDF7;width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:10px 14px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(31,58,99,.22);font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1F3A63;direction:rtl;max-height:80vh;overflow:auto}'
   +'.cpp-grab{width:44px;height:5px;border-radius:99px;background:#E7DCC4;margin:4px auto 10px}'
   +'.cpp-h{margin:0 4px 8px;font:800 15px/1.3 inherit;color:#C79A2E}'
   +'.cpp-row{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #F0E4C8;border-radius:14px;padding:13px 14px;margin:0 0 8px;font:800 15.5px/1.2 inherit;cursor:pointer}'
   +'.cpp-row:active{background:#FFF7E6}'
   +'.cpp-row .cpp-nm{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
   +'.cpp-row .cpp-ck{flex:0 0 auto;color:#14624F;font:800 15px/1 inherit}'
   +'.cpp-row .cpp-x{flex:0 0 auto;color:#B3261E;font:800 16px/1 inherit;padding:6px 8px;border-radius:9px;background:#FBEFED}'
   +'.cpp-row.cpp-new{border-style:dashed;color:#14624F}'
   +'.cpp-row.cpp-cur{border-color:#14624F;box-shadow:0 0 0 2px rgba(20,98,79,.14)}'
   +'.pill-empty{border-style:dashed;color:#8a8272}'
   +'.cpp-empty{margin:2px 4px 10px;font:700 13px/1.5 inherit;color:#8a8272}'
   +'.cpp-cancel{display:block;width:100%;text-align:center;background:#F1EBDD;color:#1F3A63;border:0;border-radius:14px;padding:14px;font:800 15px/1 inherit;margin-top:2px;cursor:pointer}';
  function inject(){
    if(document.getElementById('cpp-css')) return;
    var s=document.createElement('style'); s.id='cpp-css'; s.textContent=CSS; document.head.appendChild(s);
  }
  var open=null;
  function close(){ if(open){ open.parentNode.removeChild(open); open=null; } }
  function picker(onDone){
    inject(); close();
    var ov=document.createElement('div'); ov.className='cpp-ov';
    var sh=document.createElement('div'); sh.className='cpp-sheet';
    sh.appendChild(el('div','cpp-grab'));
    sh.appendChild(el('p','cpp-h','الاسم · مين اللي بيلعب؟'));
    var list=names(); var cur=name();
    if(cur&&list.indexOf(cur)<0) list.unshift(cur);
    if(!list.length) sh.appendChild(el('p','cpp-empty','مفيش اسم محفوظ لسه · اكتبي اسم الطالب'));
    list.forEach(function(n){
      var r=el('div','cpp-row'+(n===cur?' cpp-cur':''));
      r.appendChild(el('span','cpp-nm',n));
      if(n===cur) r.appendChild(el('span','cpp-ck','✓'));
      if(list.length>1){
        var x=el('span','cpp-x','✕');
        x.setAttribute('role','button'); x.setAttribute('aria-label','حذف '+n);
        x.onclick=function(ev){
          ev.stopPropagation();
          if(!window.confirm('أحذف "'+n+'" وكل نتايجه؟')) return;
          remove(n); close(); if(onDone) onDone();
        };
        r.appendChild(x);
      }
      r.onclick=function(){ set(n); close(); if(onDone) onDone(); };
      sh.appendChild(r);
    });
    var add=el('div','cpp-row cpp-new');
    add.appendChild(el('span','cpp-nm','＋ اسم جديد'));
    add.onclick=function(){
      var v=window.prompt('اكتبي الاسم','');
      if(v===null) return;
      v=clean(v); if(!v) return;
      set(v); close(); if(onDone) onDone();
    };
    sh.appendChild(add);
    var c=el('button','cpp-cancel','إلغاء'); c.onclick=close; sh.appendChild(c);
    ov.appendChild(sh);
    ov.onclick=function(ev){ if(ev.target===ov) close(); };
    document.body.appendChild(ov); open=ov;
    return ov;
  }
  function el(t,c,x){ var e=document.createElement(t); if(c)e.className=c; if(x!=null)e.textContent=x; return e; }

  function mountPill(btn){
    if(!btn) return;
    inject();
    var nm=btn.querySelector('.nm')||btn;
    function paint(){
      var n=name();
      nm.textContent=n||PROMPT;
      btn.className='pill'+(n?'':' pill-empty');
      btn.setAttribute('aria-label', n?('الاسم: '+n):'اكتبي اسم الطالب');
    }
    paint();
    btn.addEventListener('click',function(ev){ ev.preventDefault(); picker(paint); });
    return paint;
  }

  try{ all(); }catch(e){}
  try{
    if(!ls(K_SEEN,0)){
      if(name()===OLD_DEF){ ss(K_CUR,''); try{ localStorage.setItem(K_NAME,''); }catch(e){} }
      ss(K_SEEN,1);
    }
  }catch(e){}
  window.CPProg={name:name,names:names,set:set,add:add,remove:remove,all:all,forName:forName,record:record,mountPill:mountPill,picker:picker};
})();
