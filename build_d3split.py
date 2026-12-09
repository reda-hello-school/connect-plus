# -*- coding: utf-8 -*-
import re, os, html, json
os.chdir('/tmp/cpr30')

PRAC_HTML = r'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#FBF6E9">
<title>__TITLE__</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:root{--navy:#1F3A63;--teal:#14624F;--coral:#B3261E;--line:#EFE6D2;--page:#FBF6E9;--meta:#6b6558}
body{margin:0;background:var(--page);color:var(--navy);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
header{background:var(--navy);color:#fff;padding:18px 16px 16px;border-radius:0 0 22px 22px}
.kicker{margin:0;font:700 11.5px/1 inherit;letter-spacing:.06em;text-transform:uppercase;opacity:.75}
h1{margin:6px 0 0;font-size:22px;line-height:1.2}
.by{margin:4px 0 0;font-size:12.5px;opacity:.72}
a.back{display:inline-block;margin-top:10px;color:#fff;text-decoration:none;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.3);padding:10px 13px;border-radius:11px;font:700 12.5px/1 inherit}
main{padding:14px 14px 60px;max-width:620px;margin:0 auto}
.card{background:#fff;border-radius:20px;padding:15px;margin:0 0 14px;box-shadow:0 4px 14px rgba(31,58,99,.08)}
.card h2{margin:0 0 2px;font:800 17px/1.25 inherit}
.card .ar{margin:0 0 10px;font:700 12.5px/1.4 inherit;color:var(--meta);direction:rtl;text-align:right}
.pcount{font:800 12.5px/1 inherit;color:var(--meta)}
.bar{height:9px;background:#F0E7D2;border-radius:999px;overflow:hidden;margin:8px 0 12px}
.fill{height:100%;background:linear-gradient(90deg,#14624F,#2A9D8F);border-radius:999px;transition:width .3s}
.q{font:800 15px/1.35 inherit;text-align:center;direction:rtl;margin:0 0 8px;min-height:20px}
.spk{display:block;margin:0 auto 10px;border:none;background:var(--navy);color:#fff;border-radius:12px;padding:11px 16px;font:800 13.5px/1 inherit}
.spk.hidden{display:none}
.pic{text-align:center}
.pic img{max-width:170px;max-height:150px;object-fit:contain}
.opts{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin-top:8px}
.opt{min-height:54px;flex:1 1 44%;border:2px solid var(--line);background:#fff;border-radius:14px;font:800 16px/1.15 inherit;color:var(--navy);padding:10px 8px;position:relative}
.opt.pic{padding:6px}
.opt.pic img{max-height:90px}
.opt.ok{background:var(--teal);border-color:var(--teal);color:#fff}
.opt.no{background:var(--coral);border-color:var(--coral);color:#fff}
.opt.right{background:#fff;border:3px solid var(--teal);color:var(--teal);box-shadow:0 0 0 2px #D6EFE3}
.opt.ok:after,.opt.no:after{position:absolute;top:-8px;right:-8px;width:22px;height:22px;border-radius:50%;background:#fff;font:800 14px/22px inherit}
.opt.ok:after{content:"✓";color:var(--teal)}
.opt.no:after{content:"✕";color:var(--coral)}
.fbp{display:block;margin-top:6px;font:800 13px/1.2 inherit;border-radius:10px;padding:5px 8px;text-align:center}
.fbp.good{background:#E7F5F2;color:var(--teal);border:2px solid #9BD9BC}
.fbp.bad{background:#FDEBE6;color:var(--coral);border:2px solid #EFB3AD}
.done{margin-top:10px;text-align:center;font:800 15px/1.3 inherit;color:var(--teal)}
.done.hidden{display:none}
.again{margin-top:10px;background:#fff;border:2px solid var(--line);border-radius:12px;padding:10px 14px;font:800 13px/1 inherit;color:var(--navy)}
#toast{position:fixed;left:50%;bottom:18px;transform:translate(-50%,180%);background:#14624F;color:#fff;font:800 19px/1 inherit;padding:13px 20px;border-radius:16px;box-shadow:0 8px 24px rgba(20,98,79,.35);z-index:99;transition:transform .22s ease;pointer-events:none}
#toast.on{transform:translate(-50%,0)}
footer{padding:0 16px 26px;text-align:center;font:600 12px/1.5 inherit;color:#8a8272}
</style>
<link rel="stylesheet" href="../../drawn2/cp/cp.css">
</head>
<body>
<div id="toast">Well done! 🎉</div>
<header>
  <p class="kicker">__UNIT__ · التدريبات</p>
  <h1>__TITLE__</h1>
  <p class="by">تمارين الوحدة كاملة، كل درس لوحده</p>
  <a class="back" href="lesson.html">‹ الشرح</a>
  <a class="back" href="index.html">‹ الأقسام</a>
</header>
<main id="main"></main>
<footer>Miss Reda · Connect Plus · Primary 1</footer>
<script src="../../drawn2/cp/cp.js"></script>
<script>
var A='../../drawn2/assets/';
var ROUNDS=__ROUNDS__;
var main=document.getElementById('main');
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
var AP=new Audio(A+'applause.mp3'); AP.preload='auto'; AP.volume=.85;
var WD=new Audio(A+'well-done.wav'); WD.preload='auto'; WD.volume=1;
var NE=new Audio(A+'soft-no.mp3'); NE.preload='auto'; NE.volume=.8;
var spk=new Audio(); spk.preload='auto';
var toast=document.getElementById('toast'),tT=null;
function play(a){try{a.currentTime=0;a.play().catch(function(){});}catch(e){}}
function unlock(){play(AP);play(WD);play(NE);}
document.addEventListener('touchstart',unlock,{once:true,passive:true});
document.addEventListener('click',unlock,{once:true});
function cheer(){toast.classList.add('on');clearTimeout(tT);tT=setTimeout(function(){toast.classList.remove('on');},1300);play(AP);play(WD);}
ROUNDS.forEach(function(block,bi){
  var card=h('div','card');
  card.appendChild(h('h2',null,'تمرين '+(bi+1)+' · '+block.title));
  card.appendChild(h('p','ar',block.ar||'اختار الإجابة الصح'));
  var pc=h('p','pcount'); card.appendChild(pc);
  var bar=h('div','bar'); var fill=h('div','fill'); bar.appendChild(fill); card.appendChild(bar);
  var qEl=h('p','q'); card.appendChild(qEl);
  var spkBtn=h('button','spk','🔊 اسمع'); spkBtn.classList.add('hidden'); card.appendChild(spkBtn);
  var picWrap=h('div','pic'); card.appendChild(picWrap);
  var optsEl=h('div','opts'); card.appendChild(optsEl);
  var doneEl=h('div','done hidden'); card.appendChild(doneEl);
  var again=h('button','again','أعد التمرين'); again.classList.add('hidden'); card.appendChild(again);
  main.appendChild(card);
  var rounds=block.rounds, i=0, right=0, locked=false;
  function sayIt(k){ spk.pause(); spk.currentTime=0; spk.src=A+k+'.mp3'; spk.play().catch(function(){}); }
  function finish(){
    optsEl.innerHTML=''; picWrap.innerHTML=''; spkBtn.classList.add('hidden');
    doneEl.classList.remove('hidden');
    doneEl.textContent='خلصت التمرين · '+right+' من '+rounds.length;
    again.classList.remove('hidden');
    if(right===rounds.length){ cheer(); } else { play(NE); }
  }
  function show(){
    if(i>=rounds.length){ finish(); return; }
    var r=rounds[i]; locked=false;
    pc.textContent='سؤال '+(i+1)+' من '+rounds.length;
    fill.style.width=(i/rounds.length*100)+'%';
    picWrap.innerHTML=''; optsEl.innerHTML='';
    if(r.type==='pic'){ qEl.textContent='اسمع واختار الصورة الصح'; spkBtn.classList.remove('hidden'); sayIt(r.q); }
    else if(r.type==='read'){ qEl.textContent='اقرا الكلمة واختار الصورة'; spkBtn.classList.add('hidden');
      var im=document.createElement('img'); im.src=A+String(r.img).toLowerCase().replace(/[^a-z]/g,'')+'.webp'; im.alt=''; picWrap.appendChild(im); }
    else if(r.type==='qa'){ qEl.textContent='اسمع السؤال واختار الرد الصح'; spkBtn.classList.remove('hidden'); sayIt('s-'+r.q); }
    else if(r.type==='gram'){ qEl.textContent=r.s; spkBtn.classList.add('hidden'); }
    else { qEl.textContent='اسمع الكلمة واختار الصح'; spkBtn.classList.remove('hidden'); sayIt(r.q); }
    r.opts.forEach(function(o){
      var b=h('button','opt');
      if(r.type==='pic'||r.type==='read'){ b.className='opt pic'; var im2=document.createElement('img'); im2.src=A+String(o).toLowerCase().replace(/[^a-z]/g,'')+'.webp'; im2.alt=''; b.appendChild(im2); }
      else { b.textContent=o; }
      b.dataset.v=o;
      b.onclick=function(){
        if(locked) return;
        var ok=(o===r.a);
        if(ok){ b.classList.add('ok'); locked=true; right++;
          b.appendChild(h('span','fbp good','صح ✓')); cheer();
          setTimeout(function(){ i++; show(); },1000); }
        else { b.classList.add('no'); b.disabled=true; b.appendChild(h('span','fbp bad','غلط ✕')); play(NE);
          [].forEach.call(optsEl.children,function(c){ if(String(c.dataset.v)===String(r.a)) c.classList.add('right'); }); }
      };
      optsEl.appendChild(b);
    });
  }
  spkBtn.onclick=function(){ var r=rounds[i]; if(!r) return; if(r.type==='qa') sayIt('s-'+r.q); else sayIt(r.q); };
  again.onclick=function(){ i=0; right=0; doneEl.classList.add('hidden'); again.classList.add('hidden'); show(); };
  show();
});
</script>
</body></html>
'''

for unit in ['u1','u2','u3']:
    f='drawn3/%s/lesson.html' % unit
    s=open(f,encoding='utf-8').read()
    blocks=[]
    for m in re.finditer(r'<div id="practice-(\d+)" class="practice" data-rounds="([^"]*)">', s):
        num=int(m.group(1)); rounds=json.loads(html.unescape(m.group(2)))
        head=s[:m.start()]; titles=re.findall(r'<h2>([^<]+)</h2>', head)
        blocks.append((num, titles[-1] if titles else 'Lesson %d'%num, rounds))
    print(unit,'blocks',[(b[0],b[1],len(b[2])) for b in blocks])
    rdata=json.dumps([{'title':t,'ar':'اختار الإجابة الصح','rounds':r} for (n,t,r) in blocks], ensure_ascii=False)
    page=(PRAC_HTML.replace('__TITLE__','Unit %s · التدريبات'%unit[1]).replace('__UNIT__','Unit %s'%unit[1]).replace('__ROUNDS__',rdata))
    open('drawn3/%s/practice.html'%unit,'w',encoding='utf-8').write(page)
    out=s
    for num,_,_ in blocks:
        pat=re.compile(r'[ \t]*<div id="practice-%d" class="practice".*?\n    </div>\n'%num, re.S)
        out2=pat.sub('', out)
        if out2!=out: out=out2
        else: print('  WARN could not strip practice-%d'%num)
    open(f,'w',encoding='utf-8').write(out)
    print('  lesson practice blocks left:', out.count('class="practice"'))
