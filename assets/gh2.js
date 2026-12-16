/* GH Group — سلوك الواجهة 2027 (نسخة تجريبية). بلا مكتبات. */
(function(){
'use strict';
var D=document,H=D.documentElement,L=(H.lang||'ar').slice(0,2),RTL=H.dir==='rtl';
var EN=L!=='ar'&&L!=='ku'?true:false; // ar و ku تستعملان البيانات العربية
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return (c||D).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var safeId=function(t){return /^[a-z][a-z0-9-]*$/.test(t)?t:''};
var T={
 ar:{all:'كل المجالات',allk:'كل الأنواع',res:' نتيجة',none:'لا توجد دورة مطابقة. اطلب برنامجًا مخصصًا ونصمّمه لجهتك.',req:'request.html',more:'عرض المزيد',hrs:' ساعة',crs:' دورة',secs:'كل القطاعات',close:'إخفاء القطاعات',ready:'طلبك جاهز. أرسله بالبريد أو انسخ النص.',copied:'تم النسخ',subj:'طلب برنامج / عرض — ',areaN:' مجالًا تخصصيًا',grp:'القطاعات',fld:'المجالات'},
 en:{all:'All fields',allk:'All types',res:' results',none:'No matching course. Request a custom program and we will design it for your organization.',req:'request-en.html',more:'Show more',hrs:' h',crs:' courses',secs:'All sectors',close:'Hide sectors',ready:'Your request is ready. Send it by email or copy the text.',copied:'Copied',subj:'Program / proposal request — ',areaN:' specialist areas',grp:'Sectors',fld:'Fields'}
}[EN?'en':'ar'];
H.classList.add('js');
requestAnimationFrame(function(){H.classList.add('load')});

/* الترويسة */
var top=$('.top');
if(top){
 var solidAlways=D.body.hasAttribute('data-solid');
 var onScroll=function(){top.classList.toggle('solid',solidAlways||scrollY>30)};
 onScroll();addEventListener('scroll',onScroll,{passive:true});
 var bg=$('.burger',top);
 if(bg)bg.addEventListener('click',function(){var o=top.classList.toggle('open');bg.setAttribute('aria-expanded',o);D.body.classList.toggle('lock',o)});
 $$('.mm',top).forEach(function(m){
  var b=$('button',m),t;
  var set=function(on){m.classList.toggle('on',on);b.setAttribute('aria-expanded',on)};
  b.addEventListener('click',function(e){e.stopPropagation();set(!m.classList.contains('on'))});
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   m.addEventListener('mouseenter',function(){clearTimeout(t);set(true)});
   m.addEventListener('mouseleave',function(){t=setTimeout(function(){set(false)},180)});
  }
  D.addEventListener('click',function(e){if(!m.contains(e.target))set(false)});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus&&m.classList.contains('on')&&b.focus()}});
 });
 D.addEventListener('keydown',function(e){if(e.key==='Escape'&&top.classList.contains('open')){top.classList.remove('open');D.body.classList.remove('lock')}});
 $$('.sheet a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('open');D.body.classList.remove('lock')})});
}

/* الواجهة السينمائية: خلفيات متغيرة */
var cine=$('.cine');
if(cine){
 var slides=$$('.slide',cine),dots=$$('.dots button',cine),th=$('.theme .t',cine),i=0,timer=null,dur=8000;
 cine.style.setProperty('--dur',dur/1000+'s');
 var load=function(n){var im=$('img',slides[n]);if(im&&im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}return im};
 var show=function(n,user){
  var im=load(n);
  var go=function(){
   slides.forEach(function(s,k){s.classList.toggle('on',k===n)});
   dots.forEach(function(d,k){d.classList.toggle('on',k===n);d.classList.toggle('done',k<n);d.setAttribute('aria-current',k===n?'true':'false');
    var sp=$('span',d);if(sp&&k===n){var c=sp.cloneNode(true);sp.parentNode.replaceChild(c,sp)}});
   if(th&&dots[n]){th.classList.add('out');setTimeout(function(){th.innerHTML=dots[n].getAttribute('data-theme')||'';th.classList.remove('out')},350)}
   i=n;load((n+1)%slides.length);
   if(!reduce&&!cine.classList.contains('paused')){clearTimeout(timer);timer=setTimeout(function(){show((i+1)%slides.length)},dur)}
  };
  if(im&&!im.complete){im.addEventListener('load',go,{once:true});im.addEventListener('error',go,{once:true})}else go();
 };
 dots.forEach(function(d,k){d.addEventListener('click',function(){clearTimeout(timer);show(k,true)})});
 var pb=$('.pause',cine);
 var pause=function(p){cine.classList.toggle('paused',p);if(pb)pb.setAttribute('aria-pressed',p);clearTimeout(timer);if(!p&&!reduce)timer=setTimeout(function(){show((i+1)%slides.length)},dur)};
 if(pb)pb.addEventListener('click',function(){pause(!cine.classList.contains('paused'))});
 D.addEventListener('visibilitychange',function(){if(D.hidden){clearTimeout(timer)}else if(!cine.classList.contains('paused')&&!reduce){timer=setTimeout(function(){show((i+1)%slides.length)},dur)}});
 if(reduce)cine.classList.add('paused');
 addEventListener('load',function(){show(0)});
 if(D.readyState==='complete')show(0);
}

/* عناوين الأخبار المتغيرة */
$$('.news[data-items]').forEach(function(n){
 var items;try{items=JSON.parse(n.getAttribute('data-items'))}catch(e){return}
 var box=$('.h',n);if(!box||!items.length)return;var k=0;
 box.innerHTML='<span>'+esc(items[0])+'</span>';
 if(reduce||items.length<2)return;
 setInterval(function(){if(D.hidden)return;k=(k+1)%items.length;
  var old=$('span',box),nw=D.createElement('span');nw.className='in-';nw.textContent=items[k];box.appendChild(nw);
  requestAnimationFrame(function(){requestAnimationFrame(function(){old.classList.add('out');nw.className=''})});
  setTimeout(function(){old.remove()},700)},5200);
});

/* الظهور التدريجي والعدّادات */
var count=function(el){
 var m=el.textContent.match(/^([^\d]*)([\d,]+)(.*)$/);if(!m||reduce)return;
 var to=+m[2].replace(/,/g,''),t0=null,fmt=function(v){return m[1]+Math.round(v).toLocaleString('en-US')+m[3]};
 el.textContent=fmt(0);
 var st=function(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1400),e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(st)};
 requestAnimationFrame(st);
};
var rise=$$('.rise'),cnt=$$('.cnt');
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
 rise.forEach(function(r){io.observe(r)});
 var ic=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);ic.unobserve(e.target)}})},{threshold:.6});
 cnt.forEach(function(c){ic.observe(c)});
}else rise.forEach(function(r){r.classList.add('in')});

/* القائمة الفرعية في صفحات البوابات */
var sn=$('.subnav');
if(sn&&'IntersectionObserver' in window){
 var links=$$('a[href^="#"]',sn),map={};
 links.forEach(function(a){var s=D.getElementById(a.getAttribute('href').slice(1));if(s)map[s.id]=a});
 var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a){a.classList.add('on');var p=a.parentNode;p.scrollTo&&p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.clientWidth/2,behavior:reduce?'auto':'smooth'})}}})},{rootMargin:'-40% 0px -55% 0px'});
 Object.keys(map).forEach(function(id){so.observe(D.getElementById(id))});
}

/* القطاعات */
var secBoxes=$$('[data-sectors]');
if(secBoxes.length){
 var draw=function(S){
  if(!S||!S.length)return;
  secBoxes.forEach(function(b){
   var mode=b.getAttribute('data-sectors'),sp=EN?'sector-en.html':'sector.html';
   var list=mode==='rail'?S.filter(function(s){return s.home}):S;
   if(mode==='names'){b.innerHTML=list.map(function(s){var id=safeId(s.id);return id?'<a href="'+sp+'#'+id+'">'+esc(s.name)+'<span class="arrow" aria-hidden="true">←</span></a>':''}).join('');return}
   b.innerHTML=list.map(function(s){var id=safeId(s.id);if(!id)return'';
    var img=/^[\w\/.-]+\.(webp|jpg|png)$/.test(s.image||s.img||'')?(s.image||s.img):'img-'+id+'.webp';
    return '<a class="sec" href="'+sp+'#'+id+'"><img src="'+img+'" alt="" loading="lazy" width="800" height="600"><span class="t"><b>'+esc(s.name)+'</b><span class="arrow" aria-hidden="true">←</span></span>'+(mode==='grid'&&s.description?'<p>'+esc(s.description)+'</p>':'')+'</a>'}).join('');
  });
  $$('[data-sec-count]').forEach(function(c){c.textContent=S.length});
 };
 var fb=window.GH_SECTORS;draw(fb&&!EN?fb.map(function(s){return{id:s.id,name:s.name,home:s.home,image:s.img||s.image,description:s.d||s.description}}):null);
 fetch(EN?'sectors-en.json':'sectors.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.sectors)draw(j.sectors)}).catch(function(){});
}
$$('.toggle[aria-controls]').forEach(function(t){var p=D.getElementById(t.getAttribute('aria-controls'));if(!p)return;var lb=$('span',t),o=lb?lb.textContent:'';
 t.addEventListener('click',function(){var h=p.hidden;p.hidden=!h;t.setAttribute('aria-expanded',h);if(lb)lb.textContent=h?T.close:o})});

/* البحث في دليل الدورات */
var fd=$('#finder');
if(fd&&window.GH_COURSES){
 var CATS=window.GH_CATS||[],K=window.GH_KINDS||[],C=window.GH_COURSES,q=$('#fq',fd),fs=$('#ffs',fd),ff=$('#fft',fd),out=$('#fres',fd),ct=$('#fcnt',fd),mo=$('#fmore',fd),lim=10;
 var norm=function(t){return String(t).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ً-ْ]/g,'').replace(/اوراكل/g,'oracle')};
 var N=C.map(function(c){return norm(c[0])}),cn=CATS.map(function(_,k){return C.filter(function(c){return c[1]===k}).length});
 fs.innerHTML='<option value="">'+T.all+'</option>'+CATS.map(function(x,k){return'<option value="'+k+'">'+esc(x)+' ('+cn[k].toLocaleString('en')+')</option>'}).join('');
 ff.innerHTML='<option value="">'+T.allk+'</option>'+K.map(function(x,k){return'<option value="'+k+'">'+esc(x)+'</option>'}).join('');
 var pre=new URLSearchParams(location.search);if(pre.get('q'))q.value=pre.get('q').slice(0,60);
 var render=function(){
  var w=norm(q.value.trim()).split(/\s+/).filter(Boolean),s=fs.value,f=ff.value,r=[];
  C.forEach(function(c,k){if(s!==''&&c[1]!==+s)return;if(f!==''&&c[2]!==+f)return;if(w.length&&!w.every(function(x){return N[k].indexOf(x)>-1}))return;r.push(c)});
  ct.textContent=r.length?r.length.toLocaleString('en')+T.res:'';
  out.innerHTML=r.length?r.slice(0,lim).map(function(c){return'<div class="cr"><b>'+esc(c[0])+'</b><div class="m"><span>'+esc(CATS[c[1]])+'</span><span>'+esc(K[c[2]])+(c[3]?' · '+c[3]+T.hrs:'')+'</span></div></div>'}).join(''):'<div class="empty">'+T.none+' <a class="link" href="'+T.req+'">→</a></div>';
  mo.hidden=r.length<=lim;
 };
 var tq;q.addEventListener('input',function(){clearTimeout(tq);tq=setTimeout(function(){lim=10;render()},160)});
 [fs,ff].forEach(function(x){x.addEventListener('input',function(){lim=10;render()})});
 mo.addEventListener('click',function(){lim+=10;render()});
 $$('[data-fq]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();q.value=a.getAttribute('data-fq');fs.value='';ff.value='';lim=10;render();fd.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})})});
 render();
}

/* مستكشف مجالات التدريب */
var ab=$('#areas');
if(ab&&window.GH_AREAS){
 var A=window.GH_AREAS,tabs=$('.tabs',ab),pn=$('.panel',ab);
 tabs.innerHTML=A.map(function(a,k){return'<button role="tab" aria-selected="'+(k===0)+'" data-k="'+k+'">'+esc(a.s)+'<small>'+a.n+'</small></button>'}).join('');
 var paint=function(k){var a=A[k];
  pn.innerHTML='<h3>'+esc(a.s)+'</h3><p class="lede" style="margin-top:6px;font-size:15.5px">'+a.n.toLocaleString('en')+T.crs+' · '+a.a.length+T.areaN+'</p><div class="ar">'+a.a.map(function(x){return'<div><b>'+esc(x[0])+'<span>'+x[1]+'</span></b><small>'+x[2].map(esc).join(' · ')+'</small></div>'}).join('')+'</div>';
  $$('button',tabs).forEach(function(b){b.setAttribute('aria-selected',+b.dataset.k===k)});
 };
 tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(b)paint(+b.dataset.k)});
 paint(0);
}

/* نموذج طلب برنامج (بريد إلكتروني فقط) */
var fm=$('#req');
if(fm){
 var p=new URLSearchParams(location.search),tv=p.get('t');
 if(tv){var sel=$('#rt',fm);$$('option',sel).forEach(function(o){if(o.value===tv)o.selected=true})}
 var ob=$('#rout'),pre2=$('pre',ob),mail=$('#rmail'),cp=$('#rcopy');
 fm.addEventListener('submit',function(e){e.preventDefault();
  if(!fm.reportValidity())return;
  var v=function(id){var x=D.getElementById(id);return x?x.value.trim():''},lab=function(id){var x=fm.querySelector('label[for="'+id+'"]');return x?x.firstChild.textContent.replace('*','').trim():id};
  var txt=['rn','ro','re','rp','rt','rc','rd'].filter(function(id){return v(id)}).map(function(id){return lab(id)+': '+v(id)}).join('\n');
  pre2.textContent=txt;ob.classList.add('show');
  mail.href='mailto:info@ghgroup.tr?subject='+encodeURIComponent(T.subj+v('ro'))+'&body='+encodeURIComponent(txt);
  ob.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
 });
 cp.addEventListener('click',function(){var t=pre2.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent=T.copied}).catch(function(){var r=D.createRange();r.selectNodeContents(pre2);var s=getSelection();s.removeAllRanges();s.addRange(r)})});
}

$$('[data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});
})();
