(function(){
  var K_DONE='cp.done', K_LAST='cp.last', K_FONT='cp.font';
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



  var PHON={u1:['boy','bus','bag','pan','pen','pencil'],
            u2:['ship','chair','child','short','teacher'],
            u3:['throw','yellow','boat','coat','rope','nose']};
  function tabs(){
    var words=document.getElementById('view-words'), lang=document.getElementById('view-lang');
    if(!words||!lang||!unit||!PHON[unit]) return;
    var cards=[].slice.call(words.querySelectorAll('.card'));
    var phon=cards.filter(function(c){return PHON[unit].indexOf(c.dataset.k)>=0;});
    if(!phon.length) return;
    var sec=document.createElement('section'); sec.id='view-phonics';
    var g=document.createElement('div'); g.className='grid'; sec.appendChild(g);
    phon.forEach(function(c){g.appendChild(c);});
    words.parentNode.insertBefore(sec,lang);
    var oldTabs=[document.getElementById('tab-words'),document.getElementById('tab-lang')];
    var bar=document.createElement('div'); bar.className='cp-tabs';
    function show(which){
      words.classList.toggle('hidden',which!=='words');
      sec.classList.toggle('hidden',which!=='phon');
      lang.classList.toggle('hidden',which!=='lang');
      [].forEach.call(bar.children,function(b){b.classList.toggle('on',b.dataset.v===which);});
    }
    [['words','كلمات'],['phon','حروف'],['lang','قواعد']].forEach(function(pair){
      var b=document.createElement('button');b.textContent=pair[1];b.dataset.v=pair[0];
      b.onclick=function(){show(pair[0]);};
      bar.appendChild(b);
    });
    var host=(oldTabs[0]&&oldTabs[0].parentNode)||words.parentNode;
    host.insertBefore(bar,host.firstChild);
    oldTabs.forEach(function(t){if(t)t.style.display='none';});
    show('words');
  }

  ready(function(){
    var main=document.querySelector('main'); if(!main) return;
    var last=ls(K_LAST,null);
    var isMain=/\/(drawn2\/nav\.html|drawn3\/|drawn3\/index\.html)$/.test(path);
    if(isMain&&last&&last.url){
      var a=document.createElement('a');a.className='cp-go';a.href=last.url;
      a.textContent='كمّلي من اللي وقفتي عنده';
      main.insertBefore(a,main.firstChild);
    }
  });
  ready(function(){bar();listenRepeat();tabs();});
})();
