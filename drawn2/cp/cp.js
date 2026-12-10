(function(){
  var K_DONE='cp.done', K_LAST='cp.last', K_FONT='cp.font', K_PROG='cp.progress';
  function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
  function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  var path=location.pathname;
  function unitKey(){
    var m=path.match(/\/(?:drawn2|drawn3)\/(?:tests\/)?(u[123])\//);
    if(m) return m[1];
    m=path.match(/\/drawn2\/nav-(u[123])\.html/);
    if(m) return m[1];
    return null;
  }
  var unit=unitKey();
  var done=ls(K_DONE,{});
  function markDone(key,i){
    if(!done[key])done[key]=[];
    if(done[key].indexOf(i)<0){done[key].push(i);ss(K_DONE,done);}
  }
  // record last visited page (not the main pages)
  if(!/\/(nav\.html|drawn3\/|\/drawn2\/|\/drawn3\/index\.html)$/.test(path)){
    ss(K_LAST,{url:location.pathname+location.search+location.hash,t:Date.now()});
  }
  // font toggle
  var big=ls(K_FONT,0);
  function applyFont(){document.body.style.zoom=big?1.13:'';}
  function fab(){
    var main=document.querySelector('main')||document.body;
    var b=document.createElement('button');b.className='cp-fontbtn';b.textContent=big?'خط أصغر':'خط أكبر';
    b.onclick=function(){big=big?0:1;ss(K_FONT,big);applyFont();b.textContent=big?'خط أصغر':'خط أكبر';};
    main.insertBefore(b,main.firstChild);
  }
  if(document.body){applyFont();fab();}
  // progress: scan answer blocks and remember finished ones
  function scan(){
    if(!unit)return;
    var blocks=document.querySelectorAll('.ex, .practice');
    var list=done[unit]||[];
    for(var i=0;i<blocks.length;i++){
      var el=blocks[i];
      var id=el.dataset.ex||(el.id||'').replace('practice-','')||String(i+1);
      var finished=el.querySelector('.ok,.bad,.done:not(.hidden),.sel,canvas');
      var typed=el.querySelector('input');
      var typedOk=typed&&typed.value&&typed.value.trim().length>0;
      if((finished||typedOk)&&list.indexOf(id)<0){markDone(unit,id);list=done[unit];}
    }
  }
  if(unit)setInterval(scan,1200);
  // progress bar + listen-and-repeat on unit pages
  function bar(){
    var total=/\/drawn2\/(nav-u[123]\.html)/.test(path)?8:(/\/drawn3\/u[123]\/index\.html/.test(path)?5:0);
    if(!total)return;
    var n=(done[unit]||[]).length; if(n>total)n=total;
    var d=document.createElement('div');d.className='cp-bar';
    d.innerHTML='<div class="t"><span>خلصتي '+n+' من '+total+' تدريب</span><span class="s">'+new Array(n+1).join('⭐')+'</span></div>'+
      '<div class="cp-track"><div class="cp-fill" style="width:'+Math.round(100*n/total)+'%"></div></div>';
    var main=document.querySelector('main')||document.body;
    main.insertBefore(d,main.firstChild);
  }
  function listenRepeat(){
    var cards=document.querySelectorAll('.card[data-k]');
    if(!cards.length)return;
    var b=document.createElement('button');b.className='cp-seq';b.textContent='🎧 اسمع وكرر';
    var audio=new Audio();var i=0;
    b.onclick=function(){
      i=0;b.textContent='⏹ وقف';
      function next(){
        if(i>=cards.length){b.textContent='🎧 اسمع وكرر';return;}
        var k=cards[i].dataset.k;i++;
        audio.src='assets/'+k+'.mp3';
        audio.onended=function(){setTimeout(next,450);};
        audio.onerror=function(){setTimeout(next,120);};
        audio.play().catch(function(){setTimeout(next,120);});
      }
      next();
    };
    var main=document.querySelector('main')||document.body;
    main.insertBefore(b,main.firstChild);
  }
  function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f);}



  /* three-way unit tabs: words / phonics / grammar.
     Phonics blocks are moved out of the language view into their own section first. */
  function tabs(){
    var words=document.getElementById('view-words'), lang=document.getElementById('view-lang');
    if(!words||!lang) return;
    var phon=document.getElementById('view-phonics');
    if(!phon){
      phon=document.createElement('section');
      phon.id='view-phonics'; phon.className='hidden';
      var grab=false, moved=[];
      [].slice.call(lang.children).forEach(function(n){
        if(n.classList&&n.classList.contains('grp')) grab=/phonics/i.test(n.textContent||'');
        if(grab) moved.push(n);
      });
      moved.forEach(function(n){ phon.appendChild(n); });
      lang.parentNode.insertBefore(phon, lang);
    }
    var bar=document.querySelector('.cp-tabs');
    if(!bar){
      bar=document.createElement('div'); bar.className='cp-tabs';
      var oldRow=document.querySelector('.tabs');
      if(oldRow&&oldRow.parentNode){ oldRow.parentNode.insertBefore(bar,oldRow); oldRow.style.display='none'; }
      else { words.parentNode.insertBefore(bar,words); }
      ['nav-words','nav-lang'].forEach(function(id){
        var pill=document.getElementById(id);
        if(pill) pill.style.display='none';
      });
    }
    function show(which){
      words.classList.toggle('hidden',which!=='words');
      phon.classList.toggle('hidden',which!=='phon');
      lang.classList.toggle('hidden',which!=='lang');
      [].forEach.call(bar.children,function(b){b.classList.toggle('on',b.dataset.v===which);});
    }
    if(!bar.children.length){
      [['words','Words'],['phon','Phonics'],['lang','Grammar']].forEach(function(pair){
        var b=document.createElement('button'); b.textContent=pair[1]; b.dataset.v=pair[0];
        b.onclick=function(){ show(pair[0]); };
        bar.appendChild(b);
      });
    }
    function fromHash(){
      var h=(location.hash||'').slice(1);
      if(/^ph/.test(h)) return 'phon';
      if(/^lang/.test(h)) return 'lang';
      if(h==='words') return 'words';
      return null;
    }
    show(fromHash()||'words');
    window.addEventListener('hashchange',function(){ var w=fromHash(); if(w) show(w); });
  }


  /* saved names + per-name progress live in prog.js, loaded next to this file */
  function ensureProg(cb){
    if(window.CPProg){cb();return;}
    var src=null, ss2=document.getElementsByTagName('script');
    for(var i=0;i<ss2.length;i++){var s=ss2[i].getAttribute('src')||'';if(/cp\/cp\.js/.test(s)){src=s.replace(/cp\.js(\?.*)?$/,'prog.js');break;}}
    if(!src){cb();return;}
    var e=document.createElement('script');e.src=src;e.onload=function(){cb();};e.onerror=function(){cb();};
    document.head.appendChild(e);
  }
  /* progress: one record per unit, written whenever an exercise is checked */
  function record(right,total){
    var key=null, m;
    if((m=path.match(/\/(?:practice|tests)\/(u[123]|story)\//))) key=m[1];
    else if((m=path.match(/\/(?:drawn2|drawn3)\/(u[123])\//))) key=m[1];
    else if(/\/drill\//.test(path)) key='drill';
    if(!key) return;
    ensureProg(function(){
      if(window.CPProg){ CPProg.record(key,right,total); return; }
      var prog=ls(K_PROG,{}); var u=prog[key]||{tries:0,right:0,total:0,wrong:0,last:null};
      u.tries++; u.right+=right; u.total+=total; u.wrong+=Math.max(0,total-right); u.last=new Date().toISOString();
      prog[key]=u; ss(K_PROG,prog);
    });
  }
  window.CP={record:record};
  ready(function(){
    var main=document.querySelector('main'); if(!main) return;
    var last=ls(K_LAST,null);
    var gone=/\/progress\//;                 /* pages that were removed from the app */
    if(last&&last.url&&gone.test(last.url)){ last=null; ss(K_LAST,null); }
    var isMain=/\/(drawn2\/nav\.html|drawn3\/|drawn3\/index\.html)$/.test(path);
    if(isMain&&last&&last.url){
      var a=document.createElement('a');a.className='cp-go';a.href=last.url;
      a.textContent='كمّلي من اللي وقفتي عنده';
      main.insertBefore(a,main.firstChild);
    }
  });
  ready(function(){bar();listenRepeat();tabs();});
})();
