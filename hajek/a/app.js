(function(){
"use strict";
var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile menu */
var bg=d.querySelector('.burger'),nav=d.getElementById('nav');
if(bg&&nav){
 bg.addEventListener('click',function(){var o=bg.getAttribute('aria-expanded')!=='true';bg.setAttribute('aria-expanded',o);nav.classList.toggle('open',o);d.body.style.overflow=o?'hidden':''});
 nav.addEventListener('click',function(e){if(e.target.closest('a')){bg.setAttribute('aria-expanded','false');nav.classList.remove('open');d.body.style.overflow=''}});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){bg.click();bg.focus()}});
}

/* showcase arches */
var vit=d.getElementById('vit');
if(vit&&window.VIT){
 var S=window.VIT,on=0,cat=0,paused=false,started=false;
 var arches=function(){return vit.querySelectorAll('.arch')};
 var setOn=function(i){on=i;arches().forEach(function(a,j){a.classList.toggle('on',j===on)})};
 var busy=false;
 var draw=function(k){
  if(busy)return;busy=true;
  var figs=arches();
  var news=S[k].map(function(p){var im=new Image();im.src=p.s;im.srcset=p.ss;im.sizes='(max-width:900px) 46vw, 27vw';im.alt=p.a;im.width=p.w;im.height=p.h;im.className='nw';return im});
  Promise.all(news.map(function(im){return im.decode?im.decode().catch(function(){}):Promise.resolve()})).then(function(){
   figs.forEach(function(f,i){
    var old=f.querySelector('img');var im=news[i];
    im.style.transitionDelay=(i*90)+'ms';f.insertBefore(im,f.querySelector('figcaption'));
    var cap=f.querySelector('figcaption');cap.style.opacity='0';setTimeout(function(){cap.innerHTML='<b>'+S[k][i].t+'</b>'+S[k][i].d;cap.style.opacity=''},420+i*90);
    requestAnimationFrame(function(){requestAnimationFrame(function(){im.classList.add('in')})});
    setTimeout(function(){if(old&&old.parentNode)old.remove();im.className='';im.style.transitionDelay=''},900+i*90);
   });
   setTimeout(function(){busy=false},1000);
  });
 };
 vit.addEventListener('pointerover',function(e){var a=e.target.closest('.arch');if(a)setOn(+a.dataset.i)});
 vit.addEventListener('click',function(e){var a=e.target.closest('.arch');if(a)setOn(+a.dataset.i)});
 vit.addEventListener('pointerenter',function(){paused=true});
 vit.addEventListener('pointerleave',function(){paused=false});
 d.querySelectorAll('[data-vit]').forEach(function(b){b.addEventListener('click',function(){
  d.querySelectorAll('[data-vit]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
  cat=+b.dataset.vit;draw(cat);
 })});
 var start=function(){if(started||reduce)return;started=true;setInterval(function(){if(!paused&&!d.hidden)setOn((on+1)%3)},3200)};
 ['pointermove','scroll','touchstart','keydown'].forEach(function(ev){addEventListener(ev,start,{once:true,passive:true})});
}

/* map on click */
d.querySelectorAll('.map-btn').forEach(function(b){b.addEventListener('click',function(){
 var f=d.createElement('iframe');f.src=b.dataset.src;f.title='Mapa – prodejna Hájek koupelny';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.setAttribute('allowfullscreen','');
 b.parentNode.appendChild(f);b.remove();
})});

/* inquiry form */
d.querySelectorAll('form.form').forEach(function(f){
 var tel=f.querySelector('[name=telefon]'),jm=f.querySelector('[name=jmeno]'),file=f.querySelector('input[type=file]');
 var setErr=function(inp,msg){var e=d.getElementById(inp.getAttribute('aria-describedby'));inp.setAttribute('aria-invalid',msg?'true':'false');if(e)e.textContent=msg||''};
 var vTel=function(){var v=tel.value.replace(/[\s\-()]/g,'');var ok=/^(\+?420)?\d{9}$/.test(v)||/^\+\d{9,15}$/.test(v);setErr(tel,ok?'':'Zadejte telefon, například 777 123 456 nebo +420 777 123 456.');return ok};
 var vJm=function(){var ok=jm.value.trim().length>1;setErr(jm,ok?'':'Napište prosím své jméno.');return ok};
 tel.addEventListener('blur',function(){if(tel.value)vTel()});
 tel.addEventListener('input',function(){if(tel.getAttribute('aria-invalid')==='true')vTel()});
 jm.addEventListener('input',function(){if(jm.getAttribute('aria-invalid')==='true')vJm()});
 if(file){file.addEventListener('change',function(){var s=f.querySelector('.file span');var n=file.files.length;s.textContent=n?(n===1?file.files[0].name:n+' fotky vybrány'):'Žádný soubor nevybrán'})}
 f.addEventListener('submit',function(e){
  e.preventDefault();
  if(f.querySelector('.hp input').value)return;
  var a=vJm(),b=vTel();
  if(!a){jm.focus();return}if(!b){tel.focus();return}
  f.classList.add('sent');var dn=f.querySelector('.done');dn.setAttribute('tabindex','-1');dn.focus();
 });
});

/* cookies */
var ck=d.getElementById('ck'),GA='';
var loadGA=function(){if(!GA)return;var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;d.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA,{anonymize_ip:true})};
var saved=null;try{saved=localStorage.getItem('ck')}catch(e){}
if(ck){
 if(!saved)ck.hidden=false;else if(saved==='all')loadGA();
 ck.addEventListener('click',function(e){var b=e.target.closest('[data-ck]');if(!b)return;try{localStorage.setItem('ck',b.dataset.ck)}catch(x){}ck.hidden=true;if(b.dataset.ck==='all')loadGA()});
 d.querySelectorAll('[data-ck-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();ck.hidden=false})});
}

/* gallery */
var grid=d.querySelector('.gall');
if(grid){
 var btns=[].slice.call(d.querySelectorAll('[data-f]')),items=[].slice.call(d.querySelectorAll('.grid button'));
 btns.forEach(function(b){b.addEventListener('click',function(){
  var f=b.dataset.f;btns.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
  items.forEach(function(it){it.hidden=!(f==='all'||it.dataset.c===f)});
  d.querySelectorAll('.gsec').forEach(function(s){s.hidden=!s.querySelector('.grid button:not([hidden])')});
  try{history.replaceState(null,'',f==='all'?location.pathname:'#'+f)}catch(e){}
 })});
 var h=location.hash.slice(1);if(h){var hb=d.querySelector('[data-f="'+h+'"]');if(hb)hb.click()}
 var lb=d.getElementById('lb'),li=lb.querySelector('img'),cap=lb.querySelector('.lb-cap'),cnt=lb.querySelector('.lb-count'),cur=0,last=null,vis=[];
 var show=function(i){cur=(i+vis.length)%vis.length;var it=vis[cur];li.src=it.dataset.full;li.alt=it.querySelector('img').alt;cap.innerHTML='';var sp=d.createElement('span');sp.textContent=it.querySelector('img').alt;cap.appendChild(sp);cnt.textContent=(cur+1)+' / '+vis.length};
 var open=function(it){vis=items.filter(function(x){return !x.hidden});last=it;lb.hidden=false;d.body.style.overflow='hidden';show(vis.indexOf(it));lb.querySelector('.lb-x').focus()};
 var close=function(){lb.hidden=true;d.body.style.overflow='';li.removeAttribute('src');if(last)last.focus()};
 items.forEach(function(it){it.addEventListener('click',function(){open(it)})});
 lb.querySelector('.lb-x').addEventListener('click',close);
 lb.querySelector('.lb-prev').addEventListener('click',function(){show(cur-1)});
 lb.querySelector('.lb-next').addEventListener('click',function(){show(cur+1)});
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-fig'))close()});
 d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button'));var i=f.indexOf(d.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)show(cur+(dx<0?1:-1));sx=null});
}
})();
