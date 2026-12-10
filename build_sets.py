# -*- coding: utf-8 -*-
import os, json
os.chdir('/tmp/cpr30')
SETS = {
 'u1': dict(title='Extra practice · Unit 1', sub='Unit 1 extra practice · from the Final Revision',
   items=[('bag','b','g','a',['e','i'],'من المراجعة ص٣٢'),('pencil','penc','l','i',['e','a'],'من المراجعة ص٣٨'),
          ('boy','b','y','o',['a','u'],'من المراجعة ص٣٤'),('redhair','r','d','e',['a','i'],'من المراجعة ص٣٧'),
          ('greeneyes','gr','n','ee',['oo','aa'],'من المراجعة ص٤٠'),('blueeyes','blu','','e',['a','i'],'من المراجعة ص٤٦'),
          ('makefriends','frie','ds','n',['m','r'],'من المراجعة ص٤٢'),('brownhair','h','ir','a',['e','i'],'من المراجعة ص٤٧'),
          ('','b','rd','i',['e','a'],'من المراجعة ص٤٧')],
   copy=[('I have 2 eyes.','من المراجعة ص١٩'),("What's your name?",'من المراجعة ص٥٤')]),
 'u2': dict(title='Extra practice · Unit 2', sub='Unit 2 extra practice · from the Final Revision',
   items=[('brother','brot','er','h',['n','r'],'من المراجعة ص٣١'),('sister','sis','er','t',['d','r'],'من المراجعة ص٤١'),
          ('big','b','g','i',['a','e'],'من المراجعة ص٣٩'),('chair','ch','ir','a',['e','i'],'من المراجعة ص٣٩'),
          ('small','sm','ll','a',['e','o'],'من المراجعة ص٤٨'),('play','pl','y','a',['e','i'],'من المراجعة ص٥٤'),
          ('','s','ake','n',['m','r'],'من المراجعة ص٤٦'),('','sp','der','i',['a','e'],'من المراجعة ص٤٣'),
          ('','s','y','k',['c','g'],'من المراجعة ص٤٥')], copy=[]),
 'u3': dict(title='Extra practice · Unit 3', sub='Unit 3 extra practice · from the Final Revision',
   items=[('yellow','ye','ow','ll',['rr','nn'],'من المراجعة ص٥٢'),('table','tab','e','l',['r','n'],'من المراجعة ص٥٢'),
          ('','flo','er','w',['r','n'],'من المراجعة ص٣٩')], copy=[]),
 'story': dict(title='Extra practice · The Little Red Hen', sub='Story extra practice · from the Final Revision',
   items=[('mouse','mo','se','u',['a','e'],'من المراجعة ص٢٩'),('story-cake','ca','e','k',['t','n'],'من المراجعة ص٣٤'),
          ('story-hen','h','n','e',['a','i'],'من المراجعة ص٥٧'),('','d','g','o',['a','e'],'من المراجعة ص٤٥')], copy=[]),
}

HEAD = '''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#FBF6E9">
<title>__TITLE__ · Connect Plus</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:root{--navy:#1F3A63;--gold:#C79A2E;--green:#14624F;--line:#EFE6D2;--page:#FBF6E9;--meta:#6b6558;--red:#B3261E}
body{margin:0;background:var(--page);color:var(--navy);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
header{padding:20px 16px 10px;text-align:center}
h1{margin:0;font:800 20px/1.2 inherit;color:var(--gold)}
.sub{margin:6px 0 0;font:700 13px/1.4 inherit}
main{padding:6px 14px 90px;max-width:760px;margin:0 auto}
.ex{background:#fff;border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 4px 12px rgba(31,58,99,.07)}
.ex h2{margin:0;font:800 15px/1.25 inherit;display:flex;gap:8px;align-items:baseline}
.ex h2 .num{color:var(--gold)}
.ex .ar{margin:5px 0 10px;font:700 12.5px/1.4 inherit;color:var(--meta)}
.grid4{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.q{background:#FCFAF6;border:2px solid var(--line);border-radius:14px;padding:10px;text-align:center;transition:border-color .15s,background .15s}
.q img{width:100%;max-height:96px;object-fit:contain}
.word{font:800 17px/1.3 inherit;margin-top:6px;letter-spacing:.02em}
.blank{display:inline-block;min-width:26px;border-bottom:2px solid var(--navy);margin:0 2px}
.chips{display:flex;gap:4px;justify-content:center;margin-top:8px;flex-wrap:wrap}
.chip{min-height:46px;min-width:40px;padding:0 4px;border:2px solid var(--line);background:#fff;border-radius:12px;font:800 17px/1 inherit;color:var(--navy);position:relative}
.chip.sel{background:var(--navy);color:#fff;border-color:var(--navy)}
.q.ok{border-color:var(--green);background:#F1FBF6}
.q.no{border-color:var(--red);background:#FDF4F3}
.chip.ok{background:var(--green);color:#fff;border-color:var(--green)}
.chip.no{background:var(--red);color:#fff;border-color:var(--red)}
.chip.right{background:#fff;color:var(--green);border-color:var(--green);border-width:3px;box-shadow:0 0 0 2px #D6EFE3}
.chip.ok:after,.chip.no:after{content:"";position:absolute;top:-8px;right:-8px;width:22px;height:22px;border-radius:50%;background:#fff;font:800 14px/22px inherit;color:inherit}
.chip.ok:after{content:"✓";color:var(--green)}
.chip.no:after{content:"✕";color:var(--red)}
.fb{margin-top:9px;font:800 14px/1.25 inherit;border-radius:11px;padding:7px 10px;display:none}
.fb.on{display:block}
.fb.good{background:#E4F6EC;color:var(--green);border:2px solid #9BD9BC}
.fb.bad{background:#FCE9E7;color:var(--red);border:2px solid #EFB3AD}
.fb .key{font-size:17px}
.fb .en{display:block;font:800 13px/1.2 inherit;margin-top:3px}
.copybox{width:100%;min-height:64px;border:2px dashed var(--line);border-radius:12px;padding:10px;font:700 16px/1.4 inherit;color:var(--navy)}
.src{margin:8px 0 0;font:600 11.5px/1.4 inherit;color:#8a8272}
@media print{
  body{background:#fff}
  #toast,.fb,.btn,#retryMissed,.toolbar{display:none!important}
  header{padding:0 0 6px}
  h1{color:#1F3A63}
  .ex{box-shadow:none;border:1.5px solid #ccc;page-break-inside:avoid}
  .q{border:1.5px solid #ccc;background:#fff}
  .chip{border:1.5px solid #999;color:#1F3A63;background:#fff}
  .q.ok,.q.no{border-color:#ccc;background:#fff}
  .chip.ok,.chip.no,.chip.right{background:#fff;color:#1F3A63;border:1.5px solid #999;box-shadow:none}
  .chip.ok:after,.chip.no:after{content:""}
  .src{color:#666}
}
.toolbar{display:flex;gap:8px;margin:10px 14px 0}
.toolbar a,.toolbar button{flex:1 1 0;text-align:center;text-decoration:none;border:2px solid var(--green);background:#fff;color:var(--green);border-radius:14px;padding:13px 8px;font:800 14px/1 inherit}
.btn{display:block;width:100%;margin-top:12px;background:var(--green);color:#fff;border:none;border-radius:14px;padding:16px;font:800 16px/1 inherit}
.btn.alt{background:#fff;color:var(--green);border:2px solid var(--green)}
.score{margin:14px 0 0;text-align:center;font:800 15px/1.2 inherit;color:var(--navy)}
#toast{position:fixed;left:50%;bottom:18px;transform:translate(-50%,180%);background:#14624F;color:#fff;font:800 20px/1 inherit;padding:14px 22px;border-radius:16px;box-shadow:0 8px 24px rgba(20,98,79,.35);z-index:99;transition:transform .22s ease;pointer-events:none}
#toast.on{transform:translate(-50%,0)}
footer{padding:0 16px 30px;text-align:center;font:600 12px/1.5 inherit;color:#8a8272}
</style>
</head>
<body>
<div id="toast">Well done! 🎉</div>
<header>
  <h1>__TITLE__</h1>
  <p class="sub">__SUB__</p>
</header>
<div class="toolbar"><button id="printBtn">Print</button><a id="pdfBtn" href="sheet.pdf" download>Save PDF</a></div>
<main id="main"></main>
<footer>Miss Reda · Connect Plus · Primary 1</footer>
<script>
var A='../../assets/';
var D=[
'''

TAIL = '''
function rec(right,total){
  try{
    var m=location.pathname.match(/\/(?:practice|tests)\/(u[123]|story)\//); if(!m) return;
    var K='cp.progress'; var p={}; try{p=JSON.parse(localStorage.getItem(K)||'{}');}catch(e){}
    var u=p[m[1]]||{tries:0,right:0,total:0,wrong:0,last:null};
    u.tries++; u.right+=right; u.total+=total; u.wrong+=Math.max(0,total-right); u.last=new Date().toISOString();
    p[m[1]]=u; localStorage.setItem(K,JSON.stringify(p));
  }catch(e){}
}
var main=document.getElementById('main');
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
/* audio: created up front, unlocked on the first tap so a phone never blocks it */
var AP=new Audio(A+'applause.mp3'); AP.preload='auto'; AP.volume=0.85;
var WD=new Audio(A+'well-done.wav'); WD.preload='auto'; WD.volume=1;
var NE=new Audio(A+'soft-no.mp3'); NE.preload='auto'; NE.volume=0.8;
var wdReady=false, wdTried=false;
WD.addEventListener('canplaythrough',function(){wdReady=true;});
WD.addEventListener('error',function(){wdReady=false;wdTried=true;});
var unlocked=false;
function unlock(){
  if(unlocked)return; unlocked=true;
  try{AP.play().then(function(){AP.pause();AP.currentTime=0;}).catch(function(){});}catch(e){}
  try{WD.play().then(function(){WD.pause();WD.currentTime=0;}).catch(function(){});}catch(e){}
  try{NE.play().then(function(){NE.pause();NE.currentTime=0;}).catch(function(){});}catch(e){}
}
document.addEventListener('touchstart',unlock,{once:true,passive:true});
document.addEventListener('click',unlock,{once:true});
var toast=document.getElementById('toast'),tT=null;
function cheer(){
  toast.classList.add('on'); clearTimeout(tT);
  tT=setTimeout(function(){toast.classList.remove('on');},1300);
  try{AP.currentTime=0;AP.play().catch(function(){});}catch(e){}
  if(wdReady){try{WD.currentTime=0;WD.play().catch(function(){});}catch(e){}}
  else if(!wdTried && window.speechSynthesis){
    try{var u=new SpeechSynthesisUtterance('Well done!');u.lang='en-GB';u.rate=0.95;speechSynthesis.speak(u);}catch(e){}
  }
}
function nope(){ try{NE.currentTime=0;NE.play().catch(function(){});}catch(e){} }
function letterQ(it,key){
  var q=h('div','q'); if(it.img){var im=document.createElement('img');im.src=A+it.img+'.webp';im.alt='';q.appendChild(im);}
  var w=h('div','word'); w.appendChild(h('span',null,it.pre)); w.appendChild(h('span','blank','_')); w.appendChild(h('span',null,it.post)); q.appendChild(w);
  var ch=h('div','chips'); var fb=h('div','fb'); var done=false;
  it.chips.forEach(function(c){
    var b=h('button','chip',c);
    b.onclick=function(){
      unlock(); if(done)return; done=true;
      var right=(c===it.ans);
      if(right){ b.className='chip ok'; q.className='q ok';
        fb.className='fb on good'; fb.innerHTML='<span class="key">✓ Correct</span><span class="en">Well done!</span>'; cheer();
      }else{
        b.className='chip no'; q.className='q no';
        [].forEach.call(ch.children,function(x){ if(x.textContent===it.ans) x.className='chip right'; });
        fb.className='fb on bad';
        fb.innerHTML='<span class="key">✕ Try again</span><span class="en">Answer: '+it.ans+'</span>'; nope();
      }
    };
    ch.appendChild(b);
  });
  q.appendChild(ch); q.appendChild(fb); q.appendChild(h('p','src',it.src));
  q._reset=function(){ done=false; q.className='q'; fb.className='fb'; fb.innerHTML=''; [].forEach.call(ch.children,function(x){x.className='chip'; x.disabled=false;}); };
  return q;
}
D.forEach(function(ex){
  var box=h('section','ex'); var t=h('h2'); t.appendChild(h('span','num',String(ex.n))); t.appendChild(h('span',null,ex.en)); box.appendChild(t);
  box.appendChild(h('p','ar',ex.ar));
  if(ex.type==='letter'){ var g=h('div','grid4'); ex.items.forEach(function(it){ g.appendChild(letterQ(it)); }); box.appendChild(g); }
  if(ex.type==='copy'){
    ex.items.forEach(function(it){
      var q=h('div','q'); q.appendChild(h('div','word',it.text));
      var ta=h('textarea','copybox'); ta.placeholder='Write the sentence here'; q.appendChild(ta);
      var fb=h('div','fb'); q.appendChild(fb); q.appendChild(h('p','src',it.src));
      q._ta=ta; q._fb=fb; q._ans=it.text;
      q._reset=function(){ q.className='q'; fb.className='fb'; fb.innerHTML=''; ta.disabled=false; };
      box.appendChild(q);
    });
  }
  main.appendChild(box);
});
var chk=h('button','btn','Check'); var out=h('p','score','');
chk.onclick=function(){
  unlock();
  var right=0,total=0;
  [].forEach.call(document.querySelectorAll('.q'),function(q){
    var fb=q.querySelector('.fb');
    if(q._ta){
      total++;
      var v=(q._ta.value||'').trim().replace(/\\s+/g,' ').toLowerCase();
      var ok=(v===q._ans.toLowerCase());
      if(ok){right++;q.className='q ok';fb.className='fb on good';fb.innerHTML='<span class="key">✓ Correct</span><span class="en">Well done!</span>';cheer();}
      else{q.className='q no';fb.className='fb on bad';fb.innerHTML='<span class="key">✕ Try again</span><span class="en">Answer: '+q._ans+'</span>';nope();}
    }else if(fb&&fb.classList.contains('on')){
      total++; if(fb.classList.contains('good'))right++;
    }
  });
  rec(right,total);
  out.textContent=right+' / '+total;
  var missed=[].slice.call(document.querySelectorAll('.q')).filter(function(q){var f=q.querySelector('.fb');return f&&f.classList.contains('bad');});
  var rb=document.getElementById('retryMissed');
  if(missed.length){
    if(!rb){ rb=h('button','btn alt',''); rb.id='retryMissed'; rb.onclick=function(){ [].forEach.call(document.querySelectorAll('.q'),function(q){ var f=q.querySelector('.fb'); if(f&&f.classList.contains('bad')&&q._reset) q._reset(); }); rb.style.display='none'; window.scrollTo({top:0,behavior:'smooth'}); }; main.insertBefore(rb,chk); }
    rb.textContent='Try the ones you missed ('+missed.length+')'; rb.style.display='block';
  } else if(rb){ rb.style.display='none'; }
};
main.appendChild(chk); main.appendChild(out);
document.getElementById('printBtn').onclick=function(){window.print();};
</script>
</body></html>
'''

def q(s):  # js single-quoted string, safe for apostrophes
    return "'" + s.replace("\\","\\\\").replace("'","\\'") + "'"

def build(key,d):
    rows=[]
    for i,(img,pre,post,ans,others,src) in enumerate(d['items']):
        opts=[ans]+list(others); r=i%len(opts); opts=opts[r:]+opts[:r]
        rows.append("   {img:%s,pre:%s,post:%s,ans:%s,chips:[%s],src:%s}"%(q(img),q(pre),q(post),q(ans),",".join(q(o) for o in opts),q(src)))
    js=" {n:1,en:'Complete the missing letter.',ar:'Write the missing letter.',type:'letter',items:[\n"+",\n".join(rows)+"]}"
    if d['copy']:
        cs=[("   {text:%s,src:%s}"%(q(t),q(s))) for t,s in d['copy']]
        js+=",\n {n:2,en:'Copy the following sentence.',ar:'Copy the sentence.',type:'copy',items:[\n"+",\n".join(cs)+"]}"
    js+="\n];"
    html=HEAD.replace('__TITLE__',d['title']).replace('__SUB__',d['sub'])+js+TAIL
    out='drawn2/practice/%s'%key
    os.makedirs(out,exist_ok=True)
    open(out+'/index.html','w',encoding='utf-8').write(html)
    print('built',key,len(d['items']),'letter items',len(d['copy']),'copy items')
import sys
for k,v in SETS.items():
    if len(sys.argv)>1 and k not in sys.argv[1:]: continue
    build(k,v)
