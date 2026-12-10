# -*- coding: utf-8 -*-
import re, json, os
os.chdir('/tmp/cpr30')
words = json.load(open('/tmp/words.json', encoding='utf-8'))

def letter_items(setkey):
    s = open('drawn2/practice/%s/index.html' % setkey, encoding='utf-8').read()
    out = []
    for m in re.finditer(r"\{img:'([^']*)',pre:'([^']*)',post:'([^']*)',ans:'([^']*)',chips:\[([^\]]*)\],src:'([^']*)'\}", s):
        img, pre, post, ans, chips, src = m.groups()
        chips = [c.strip().strip("'") for c in chips.split(',')]
        out.append(dict(img=img, pre=pre, post=post, ans=ans, chips=chips, src=src, unit=setkey))
    return out

LET = []
for k in ['u1', 'u2', 'u3', 'story']:
    LET += letter_items(k)
print('letter items', len(LET), 'pic words', sum(len(v) for v in words.values()))

HTML = r'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#FBF6E9">
<title>تدريب عشوائي · Connect Plus</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:root{--navy:#1F3A63;--gold:#C79A2E;--green:#14624F;--line:#EFE6D2;--page:#FBF6E9;--meta:#6b6558;--red:#B3261E}
body{margin:0;background:var(--page);color:var(--navy);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
header{position:sticky;top:0;z-index:6;background:var(--page);padding:14px 16px 6px;text-align:center}
h1{margin:0;font:800 20px/1.25 inherit;color:var(--gold)}
.sub{margin:6px 0 0;font:700 13px/1.4 inherit;color:var(--meta)}
main{padding:8px 14px 100px;max-width:620px;margin:0 auto}
.card{background:#fff;border-radius:20px;padding:16px;box-shadow:0 4px 14px rgba(31,58,99,.08)}
.count{font:800 13px/1 inherit;color:var(--meta);text-align:center}
.bar{height:10px;background:#F0E7D2;border-radius:999px;overflow:hidden;margin:8px 0 14px}
.fill{height:100%;background:linear-gradient(90deg,#14624F,#2A9D8F);border-radius:999px;transition:width .3s}
.qtext{font:800 15px/1.35 inherit;text-align:center;margin:0 0 10px}
.qar{font:700 12.5px/1.4 inherit;color:var(--meta);text-align:center;margin:-4px 0 10px}
.pic{text-align:center}
.pic img{max-width:190px;max-height:170px;object-fit:contain}
.word{font:800 22px/1.3 inherit;text-align:center;margin:10px 0 4px;letter-spacing:.02em}
.blank{display:inline-block;min-width:30px;border-bottom:3px solid var(--navy);margin:0 3px}
.opts{display:grid;gap:9px;justify-content:center;margin-top:10px}
.opt{min-height:54px;min-width:0;border:2px solid var(--line);background:#fff;border-radius:14px;font:800 17px/1.15 inherit;color:var(--navy);padding:10px 8px;position:relative}
.opt.ok{background:var(--green);border-color:var(--green);color:#fff}
.opt.no{background:var(--red);border-color:var(--red);color:#fff}
.opt.right{background:#fff;border:3px solid var(--green);color:var(--green);box-shadow:0 0 0 2px #D6EFE3}
.opt.ok:after,.opt.no:after{position:absolute;top:-8px;right:-8px;width:22px;height:22px;border-radius:50%;background:#fff;font:800 14px/22px inherit}
.opt.ok:after{content:"✓";color:var(--green)}
.opt.no:after{content:"✕";color:var(--red)}
.fb{margin-top:12px;font:800 15px/1.25 inherit;border-radius:12px;padding:9px 12px;display:none;text-align:center}
.fb.on{display:block}
.fb.good{background:#E4F6EC;color:var(--green);border:2px solid #9BD9BC}
.fb.bad{background:#FCE9E7;color:var(--red);border:2px solid #EFB3AD}
.fb .en{display:block;font:800 13px/1.2 inherit;margin-top:3px}
.end{text-align:center}
.end .big{font:800 34px/1 inherit;color:var(--green);margin:6px 0 2px}
.btn{display:block;width:100%;margin-top:12px;background:var(--green);color:#fff;border:none;border-radius:14px;padding:16px;font:800 16px/1 inherit}
.btn.alt{background:#fff;color:var(--green);border:2px solid var(--green)}
#toast{position:fixed;left:50%;bottom:18px;transform:translate(-50%,180%);opacity:0;visibility:hidden;background:#14624F;color:#fff;font:800 20px/1 inherit;padding:14px 22px;border-radius:16px;box-shadow:0 8px 24px rgba(20,98,79,.35);z-index:99;transition:transform .22s ease;pointer-events:none}
#toast.on{transform:translate(-50%,0);opacity:1;visibility:visible}
footer{padding:0 16px 26px;text-align:center;font:600 12px/1.5 inherit;color:#8a8272}
</style>
<link rel="stylesheet" href="../cp/cp.css">
</head>
<body>
<div id="toast">Well done! 🎉</div>
<header>
  <h1>Random practice</h1>
  <p class="sub">10 questions from Units 1, 2 and 3 · a new order every time</p>
</header>
<main id="main"></main>
<footer>Miss Reda · Connect Plus · Primary 1</footer>
<script src="../cp/cp.js"></script>
<script>
var WORDS=__WORDS__;
var LETTER=__LETTER__;
var A='../assets/';
var main=document.getElementById('main');
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
var AP=new Audio(A+'applause.mp3'); AP.preload='auto'; AP.volume=.85;
var WD=new Audio(A+'well-done-112.mp3'); WD.preload='auto'; WD.volume=1;
var NE=new Audio(A+'soft-no.mp3'); NE.preload='auto'; NE.volume=.8;
var toast=document.getElementById('toast'),tT=null;
function play(a){try{a.currentTime=0;a.play().catch(function(){});}catch(e){}}
function unlock(){
  [AP,WD,NE].forEach(function(a){
    try{var v=a.volume;a.volume=0;
      var pr=a.play();
      var done=function(){try{a.pause();a.currentTime=0;}catch(e){}a.volume=v;};
      if(pr&&pr.then)pr.then(done).catch(function(){a.volume=v;});else done();
    }catch(e){}
  });
}
document.addEventListener('touchstart',unlock,{once:true,passive:true});
document.addEventListener('click',unlock,{once:true});
function cheer(){ toast.classList.add('on'); clearTimeout(tT); tT=setTimeout(function(){toast.classList.remove('on');},1300); play(AP); play(WD); }
function nope(){ play(NE); }
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

function picPool(){
  var pool=[];
  ['u1','u2','u3'].forEach(function(u){
    var ws=WORDS[u]||[];
    ws.forEach(function(w){
      var others=shuffle(ws.filter(function(x){return x.w!==w.w;})).slice(0,3).map(function(x){return x.w;});
      pool.push({type:'pic',img:w.img,ans:w.w,opts:shuffle([w.w].concat(others)),unit:u});
    });
  });
  return pool;
}
function letterPool(){
  return LETTER.map(function(it){
    return {type:'let',img:it.img,pre:it.pre,post:it.post,ans:it.ans,opts:shuffle(it.chips),unit:it.unit,src:it.src};
  });
}
function buildSet(){
  var pics=shuffle(picPool()).slice(0,6);
  var lets=shuffle(letterPool()).slice(0,4);
  return shuffle(pics.concat(lets)).slice(0,10);
}
var items=[], idx=0, right=0, wrongs=[], locked=false;

function renderEnd(){
  try{ if(window.CP&&CP.record) CP.record(right,items.length); }catch(e){}
  main.innerHTML='';
  var c=h('div','card end');
  c.appendChild(h('p','count','You finished'));
  c.appendChild(h('p','big',right+' / '+items.length));
  var msg = right===items.length ? 'All correct! 🎉' : (right>=items.length*0.7?'Good work, keep going':'Let us try again');
  c.appendChild(h('p','qtext',msg));
  var again=h('button','btn','Practice again'); again.onclick=start; c.appendChild(again);
  if(wrongs.length){ var re=h('button','btn alt','Try the ones you missed'); re.onclick=function(){ retryWrong(); }; c.appendChild(re); }
  main.appendChild(c);
  if(right===items.length){ play(AP); play(WD); cheer(); } else { nope(); }
}
function retryWrong(){
  items=wrongs.slice(); wrongs=[]; idx=0; right=0; show();
}
function show(){
  if(idx>=items.length){ renderEnd(); return; }
  locked=false;
  try{toast.classList.remove('on');}catch(e){}
  var it=items[idx];
  main.innerHTML='';
  var c=h('div','card');
  c.appendChild(h('p','count','Question '+(idx+1)+' of '+items.length));
  var bar=h('div','bar'); var fill=h('div','fill'); fill.style.width=(idx/items.length*100)+'%'; bar.appendChild(fill); c.appendChild(bar);
  if(it.type==='pic'){
    c.appendChild(h('p','qtext','Choose the word in the picture.'));
    var arp1=h('p','qar','اختر الإجابة الصحيحة'); arp1.setAttribute('dir','rtl'); c.appendChild(arp1);
    var pic=h('div','pic'); var im=document.createElement('img'); im.src=A+it.img+'.webp'; im.alt=''; pic.appendChild(im); c.appendChild(pic);
  } else {
    c.appendChild(h('p','qtext',it.ans.length>1?'Write the missing letters.':'Write the missing letter.'));
    var arp2=h('p','qar',it.ans.length>1?'اكتب الحروف الناقصة':'اكتب الحرف الناقص'); arp2.setAttribute('dir','rtl'); c.appendChild(arp2);
    if(it.img){ var p2=h('div','pic'); var im2=document.createElement('img'); im2.src=A+it.img+'.webp'; im2.alt=''; p2.appendChild(im2); c.appendChild(p2); }
    var w=h('div','word'); w.appendChild(document.createTextNode(it.pre)); for(var bi=0;bi<it.ans.length;bi++) w.appendChild(h('span','blank','_')); w.appendChild(document.createTextNode(it.post)); c.appendChild(w);
  }
  var opts=h('div','opts'); opts.style.gridTemplateColumns='repeat('+(it.opts.length===3?3:2)+',1fr)'; var fb=h('div','fb');
  it.opts.forEach(function(o){
    var b=h('button','opt',o);
    b.onclick=function(){
      if(locked) return; locked=true;
      var ok=(o===it.ans);
      if(ok){ b.className='opt ok'; right++; fb.className='fb on good'; fb.innerHTML='<span>✓ Correct</span><span class="en">Well done!</span>'; cheer(); setTimeout(function(){ idx++; show(); },1000); }
      else {
        b.className='opt no';
        [].forEach.call(opts.children,function(x){ if(x.textContent===it.ans) x.className='opt right'; });
        fb.className='fb on bad'; fb.innerHTML='<span>✕ Try again</span><span class="en">Answer: '+it.ans+'</span>'; nope();
        wrongs.push(it);
        setTimeout(function(){ idx++; show(); },1600);
      }
    };
    opts.appendChild(b);
  });
  c.appendChild(opts); c.appendChild(fb);
  main.appendChild(c);
}
function start(){ items=buildSet(); idx=0; right=0; wrongs=[]; show(); }
start();
</script>
<script src="../cp/ui.js"></script>
</body></html>
'''

out = HTML.replace('__WORDS__', json.dumps(words, ensure_ascii=False)).replace('__LETTER__', json.dumps(LET, ensure_ascii=False))
os.makedirs('drawn2/drill', exist_ok=True)
open('drawn2/drill/index.html','w',encoding='utf-8').write(out)
print('drill written', len(out))
