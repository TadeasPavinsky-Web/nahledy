(function(){
var d=document;
/* menu */
var bg=d.querySelector('.burger'),nav=d.getElementById('nav');
if(bg){bg.addEventListener('click',function(){var o=bg.getAttribute('aria-expanded')==='true';bg.setAttribute('aria-expanded',String(!o));nav.classList.toggle('open',!o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){bg.setAttribute('aria-expanded','false');nav.classList.remove('open')}})}
/* formulář (náhled) */
function telOk(v){var c=v.replace(/[\s]/g,'');if(!/^(\+|00)?[0-9]+$/.test(c))return false;var n=c.replace(/^(\+|00)/,'').length;return n>=9&&n<=15}
d.querySelectorAll('form.f input[name=telefon]').forEach(function(t){t.addEventListener('input',function(){t.setCustomValidity(t.value&&!telOk(t.value)?'Zadejte prosím platné telefonní číslo, např. 702 062 848 nebo +420 702 062 848.':'')})});
d.querySelectorAll('form.f').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var t=f.querySelector('input[name=telefon]');if(t&&!telOk(t.value)){t.setCustomValidity('Zadejte prosím platné telefonní číslo, např. 702 062 848 nebo +420 702 062 848.');t.reportValidity();return}if(f.querySelector('.hp input').value)return;var box=f.closest('.poptavka');box.classList.add('sent');var h=box.querySelector('.ok h3');if(h){h.setAttribute('tabindex','-1');h.focus()}})});
/* mapa až po kliknutí */
d.querySelectorAll('[data-mapa]').forEach(function(b){b.addEventListener('click',function(){var m=b.parentNode;m.innerHTML='<iframe title="Mapa: Myslbekova 1923/9, Ostrava" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?cid=15992199850251712873&hl=cs&output=embed"></iframe>'})});
/* filtr realizací */
function f(){var h=location.hash.slice(1);d.documentElement.dataset.f=['byty','koupelny','kuchyne','sprchy'].indexOf(h)>-1?h:'vse'}
if(d.querySelector('.filtr')){window.addEventListener('hashchange',f)}
/* lightbox */
var lb=d.querySelector('.lb');
if(lb){var items=[],i=0,img=lb.querySelector('img'),cap=lb.querySelector('p');
function vis(){return Array.prototype.filter.call(d.querySelectorAll('.stena [data-full]'),function(b){return b.offsetParent})}
function show(){var b=items[i];img.src=b.dataset.full;img.alt=b.querySelector('img').alt;cap.textContent=b.dataset.cap||b.querySelector('img').alt}
d.addEventListener('click',function(e){var b=e.target.closest('[data-full]');if(!b)return;items=vis();i=items.indexOf(b);show();lb.showModal()});
lb.querySelector('.x').onclick=function(){lb.close()};
lb.querySelector('.pr').onclick=function(){i=(i-1+items.length)%items.length;show()};
lb.querySelector('.nx').onclick=function(){i=(i+1)%items.length;show()};
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')lb.querySelector('.pr').click();if(e.key==='ArrowRight')lb.querySelector('.nx').click()});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)(dx>0?lb.querySelector('.pr'):lb.querySelector('.nx')).click()});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='FIGURE')lb.close()})}
/* cookies: GA jen po souhlasu, bez ID se nespustí */
var GA_ID='';
var ck=d.querySelector('.ck');
function get(){try{return localStorage.getItem('dnp-cookies')}catch(e){return null}}
function set(v){try{localStorage.setItem('dnp-cookies',v)}catch(e){}}
function ga(){if(!GA_ID||window.gaOn)return;window.gaOn=1;var s=d.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;d.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true})}
if(ck){var s=get();if(!s)ck.classList.add('on');else if(s==='all')ga();
ck.querySelector('[data-c=nez]').onclick=function(){set('nez');ck.classList.remove('on')};
ck.querySelector('[data-c=all]').onclick=function(){set('all');ck.classList.remove('on');ga()};
d.querySelectorAll('[data-cookies]').forEach(function(b){b.onclick=function(){ck.classList.add('on')}})}

/* úvod: výměna fotek (PC), balíček karet (mobil) */
var koll=d.querySelector('.koll');
if(koll){var cards=[].slice.call(koll.querySelectorAll('.kc')),chips=[].slice.call(d.querySelectorAll('.kchips button')),n=cards.length,cur=0;
var mob=window.matchMedia('(max-width:900px)');
var BIG='(max-width:900px) 82vw, 30vw',SMALL='(max-width:900px) 200px, 14vw';
cards.forEach(function(c){c.addEventListener('animationend',function(){c.classList.add('hotovo')})});
function done(){cards.forEach(function(c){c.classList.add('hotovo')})}
function swap(c){var m=koll.querySelector('[data-slot=m]');if(!m||m===c)return;done();var s=c.dataset.slot;c.dataset.slot='m';m.dataset.slot=s;
 c.querySelector('img').sizes=BIG;m.querySelector('img').sizes=SMALL}
function go(i){done();cur=(i+n)%n;cards.forEach(function(c,j){c.dataset.pos=String((j-cur+n)%n);c.querySelector('img').sizes=BIG});chips.forEach(function(b,j){b.setAttribute('aria-pressed',j===cur?'true':'false')});
 var bar=d.querySelector('.kchips'),act=chips[cur];if(bar&&act&&bar.scrollWidth>bar.clientWidth){var l=act.offsetLeft-bar.offsetLeft-(bar.clientWidth-act.offsetWidth)/2;bar.scrollTo({left:Math.max(0,l),behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
cards.forEach(function(c,j){c.querySelector('a').addEventListener('click',function(e){
 if(mob.matches){if(c.dataset.pos!=='0'){e.preventDefault();go(j)}}
 else if(c.dataset.slot!=='m'){e.preventDefault();swap(c)}})});
chips.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.i)})});
var tx=0,ty=0,dx=0,dir=0,front=null,anim=false;
var up=0;function upAll(){if(!up){up=1;cards.forEach(function(c){c.querySelector('img').sizes=BIG})}}
koll.addEventListener('touchstart',function(e){if(!mob.matches||anim)return;upAll();front=koll.querySelector('.kc[data-pos="0"]');tx=e.touches[0].clientX;ty=e.touches[0].clientY;dx=0;dir=0},{passive:true});
koll.addEventListener('touchmove',function(e){if(!front)return;var x=e.touches[0].clientX-tx,y=e.touches[0].clientY-ty;if(!dir){if(Math.abs(x)<6&&Math.abs(y)<6)return;dir=Math.abs(x)>Math.abs(y)?1:2}if(dir!==1)return;dx=x;front.classList.add('drag');front.style.setProperty('transform','translate3d('+dx+'px,'+(Math.abs(dx)*.04)+'px,0) rotate('+(dx/18-1.5)+'deg)','important')},{passive:true});
koll.addEventListener('touchend',function(){if(!front)return;var f=front;front=null;f.classList.remove('drag');
 if(dir===1&&Math.abs(dx)>60){anim=true;var out=dx<0?-1:1;f.classList.add('pryc');f.style.setProperty('transform','translate3d('+(out*130)+'%,'+(Math.abs(dx)*.05)+'px,0) rotate('+(out*14)+'deg)','important');
  setTimeout(function(){f.classList.remove('pryc');f.style.removeProperty('transform');go(cur+(out<0?1:-1));setTimeout(function(){anim=false},120)},320)}
 else{f.style.removeProperty('transform')}
 if(dir===1)suppress=Date.now()});
var suppress=0;koll.addEventListener('click',function(e){if(Date.now()-suppress<400){e.preventDefault();e.stopPropagation()}},true);
}

/* recenze: vidět 3 (mobil 1), střídají se všechny; automaticky až po první akci uživatele */
var k3=d.querySelector('.karty3');
if(k3){var rk=[].slice.call(k3.querySelectorAll('.rk')),dots=[].slice.call(d.querySelectorAll('.tecky i')),rn=rk.length,ri=0,tm=null,hover=false;
function rset(i){k3.classList.add('sw');setTimeout(function(){rset2(i);requestAnimationFrame(function(){k3.classList.remove('sw')})},450)}
function rset2(i){ri=(i+rn)%rn;rk.forEach(function(c,j){var p=(j-ri+rn)%rn;c.dataset.p=String(p);c.setAttribute('aria-hidden',p<3?'false':'true')});dots.forEach(function(t,j){t.classList.toggle('on',j===ri)})}
d.querySelectorAll('.rv-b').forEach(function(b){b.addEventListener('click',function(){rset(ri+(+b.dataset.d));start()})});
function start(){if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;clearInterval(tm);tm=setInterval(function(){if(!hover&&!d.hidden&&!d.querySelector('.rd[open]'))rset(ri+1)},6000)}
k3.addEventListener('mouseenter',function(){hover=true});k3.addEventListener('mouseleave',function(){hover=false});
var sx2=0;k3.addEventListener('touchstart',function(e){sx2=e.touches[0].clientX},{passive:true});
k3.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx2;if(Math.abs(dx)>40){rset(ri+(dx<0?1:-1));start()}});
var once=function(){start();['scroll','pointerdown','keydown'].forEach(function(t){window.removeEventListener(t,once)})};
['scroll','pointerdown','keydown'].forEach(function(t){window.addEventListener(t,once,{passive:true})})}

/* plynulý posun na formulář tak, aby byl celý vidět */
function cilY(){var box=d.querySelector('.fbox');var hd=d.querySelector('.hd'),lista=d.querySelector('.lista');
var top=hd?hd.getBoundingClientRect().bottom+12:16,bot=(lista&&getComputedStyle(lista).display!=='none')?(window.innerHeight-lista.getBoundingClientRect().top)+12:16,vis=window.innerHeight-top-bot,r=box.getBoundingClientRect();
return Math.max(0,window.scrollY+r.top-top-Math.max(0,(vis-r.height)/2))}
function naForm(e){var box=d.querySelector('.fbox');if(!box)return;if(e)e.preventDefault();var y=cilY();var rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;window.scrollTo({top:y,behavior:rm?'auto':'smooth'});
var fix=function(){window.removeEventListener('scrollend',fix);var y2=cilY();if(Math.abs(y2-window.scrollY)>4)window.scrollTo({top:y2,behavior:'smooth'})};if('onscrollend' in window)window.addEventListener('scrollend',fix);else setTimeout(fix,900);
if(bg&&nav&&nav.classList.contains('open')){bg.setAttribute('aria-expanded','false');nav.classList.remove('open')}}
d.addEventListener('click',function(e){var a=e.target.closest('a[href$="#poptavka"]');if(a&&a.getAttribute('href').split('#')[0].replace(/index\.html$/,'')===''){naForm(e)}});
if(location.hash==='#poptavka'){window.addEventListener('load',function(){setTimeout(function(){naForm()},50)})}
/* recenze: celá recenze přes celou obrazovku */
var rd=d.querySelector('.rd');
if(rd){d.addEventListener('click',function(e){var b=e.target.closest('.vice');if(!b)return;var c=b.closest('.rk');rd.querySelector('.rd-c').innerHTML=c.innerHTML;rd.showModal()});
rd.querySelector('.rd-x').onclick=function(){rd.close()};rd.addEventListener('click',function(e){if(e.target===rd)rd.close()})}
})();
