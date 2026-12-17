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
// Keep the separate training service in the visitor's supported language.
if(L==='en'||L==='tr')$$('a[href^="https://training.ghgroup.tr/"]').forEach(function(a){
 var u=new URL(a.href);if(u.origin==='https://training.ghgroup.tr'){u.searchParams.set('lang','en');a.href=u.href}
});
var normalizeSearch=function(t){return String(t||'').normalize('NFKD').replace(/\p{M}/gu,'').replace(/ـ/g,'').replace(/ى/g,'ي').toLowerCase().trim()};
H.classList.add('js');
requestAnimationFrame(function(){H.classList.add('load')});

/* الترويسة */
var top=$('.top');
if(top){
 var solidAlways=D.body.hasAttribute('data-solid');
 var onScroll=function(){top.classList.toggle('solid',solidAlways||scrollY>30)};
 onScroll();addEventListener('scroll',onScroll,{passive:true});
 var bg=$('.burger',top);
 var sheet=$('.sheet',top),languageLinks=sheet&&$('.langs2',sheet);
 if(sheet&&languageLinks)sheet.insertBefore(languageLinks,sheet.firstChild);
 if(sheet)sheet.inert=true;
 var mobileQuery=matchMedia('(max-width:1180px)');
 var setMobile=function(on){on=Boolean(on&&mobileQuery.matches);top.classList.toggle('open',on);D.body.classList.toggle('lock',on);if(sheet)sheet.inert=!on;if(bg)bg.setAttribute('aria-expanded',String(on));D.dispatchEvent(new Event('gh:menuchange'))};
 var syncMobile=function(){if(!mobileQuery.matches)setMobile(false)};
 if(mobileQuery.addEventListener)mobileQuery.addEventListener('change',syncMobile);else if(mobileQuery.addListener)mobileQuery.addListener(syncMobile);
 if(bg)bg.addEventListener('click',function(){setMobile(!top.classList.contains('open'))});
 $$('.mm',top).forEach(function(m){
  var b=$('button',m),t;
  var set=function(on){m.classList.toggle('on',on);b.setAttribute('aria-expanded',on)};
  b.addEventListener('click',function(e){e.stopPropagation();set(!m.classList.contains('on'))});
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   m.addEventListener('mouseenter',function(){clearTimeout(t);set(true)});
   m.addEventListener('mouseleave',function(){t=setTimeout(function(){set(false)},180)});
  }
  D.addEventListener('click',function(e){if(!m.contains(e.target))set(false)});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on')){clearTimeout(t);var restore=m.contains(D.activeElement);set(false);if(restore&&b.focus)b.focus()}});
 });
 D.addEventListener('keydown',function(e){
  if(!top.classList.contains('open'))return;
  if(e.key==='Escape'){setMobile(false);if(bg&&bg.focus)bg.focus();return}
  if(e.key==='Tab'){
   var items=[bg].concat($$('.sheet a, .sheet button',top)).filter(Boolean);
   var first=items[0],last=items[items.length-1];
   if(e.shiftKey&&D.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&D.activeElement===last){e.preventDefault();first.focus()}
  }
 });
 $$('.sheet a',top).forEach(function(a){a.addEventListener('click',function(){setMobile(false)})});
}
/* الصفحات الداخلية المنقولة: تكفيها الترويسة والتذييل، ولسكربتاتها القديمة عملها الخاص */
if(D.body.hasAttribute('data-legacy')){$$('.foot [data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});return}

/* الواجهة السينمائية — مصدر واحد لحالة الشريحة، وتحميل آمن، وتحكم يدوي ومتوافق مع اتجاه اللغة. */
var cine=$('.cine');
if(cine){
 var slides=$$('.slide',cine),dots=$$('.dots button',cine),th=$('.theme .t',cine),i=0,target=0,timer=null,dur=6000,N=slides.length,serial=0,pending=false;
 var pb=$('.pause',cine),userPaused=Boolean(reduce),hovered=false,focused=false;
 var pv=$('.nav-p',cine),nx=$('.nav-n',cine);
 // The headline and description belong to the very same active slide as its photograph.
 var heroTitle=$('h1',cine),heroCopy=$('.sub',cine),heroKicker=$('.en',cine);
 var originalCopy=heroCopy&&heroCopy.textContent,originalKicker=heroKicker&&heroKicker.textContent;
 var paintHero=function(n,d){
  if(!heroTitle||!d||!d.hasAttribute('data-hero-first'))return;
  var first=d.getAttribute('data-hero-first'),second=d.getAttribute('data-hero-second');
  var accent=D.createElement('span');accent.textContent=second||'';
  heroTitle.textContent=first+' ';heroTitle.appendChild(accent);
  var caption=th&&$('span',th),themeCode=th&&$('i',th);
  if(heroCopy)heroCopy.textContent=n===0?originalCopy:(caption?caption.textContent:originalCopy);
  if(heroKicker)heroKicker.textContent=n===0?originalKicker:(themeCode?themeCode.textContent.replace(/^\s*\d+\s*·\s*/,''):originalKicker);
  cine.classList.toggle('hero-topic',n!==0);
 };
 cine.style.setProperty('--dur',dur/1000+'s');
 var wrapIndex=function(n){return (n%N+N)%N};
 var load=function(n){var im=$('img',slides[n]);if(im&&im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}return im};
 var suspended=function(){return userPaused||D.hidden||hovered||focused||(top&&top.classList.contains('open'))||pending};
 var resetProgress=function(){var d=dots[i],sp=d&&$('span',d);if(sp){var c=sp.cloneNode(true);sp.parentNode.replaceChild(c,sp)}};
 var arm=function(){
  clearTimeout(timer);cine.classList.toggle('auto-suspended',Boolean(suspended()));
  if(!suspended()&&N>1){resetProgress();timer=setTimeout(function(){cshow(i+1,false)},dur)}
 };
 var setPause=function(p){userPaused=Boolean(p);cine.classList.toggle('paused',userPaused);if(pb)pb.setAttribute('aria-pressed',String(userPaused));arm()};
 var paint=function(n,manual){
  pending=false;i=target=n;
  slides.forEach(function(s,k){s.classList.toggle('on',k===n)});
  dots.forEach(function(d,k){d.classList.toggle('on',k===n);d.classList.toggle('done',k<n);if(k===n)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});
  if(th&&dots[n]){
   th.setAttribute('aria-live',manual?'polite':'off');
   th.innerHTML=dots[n].getAttribute('data-theme')||'';
  }
  paintHero(n,dots[n]);
  resetProgress();if(N>1)load(wrapIndex(n+1));arm();
 };
 var cshow=function(n,manual){
  if(!N)return;
  target=wrapIndex(n);var requested=target,token=++serial,im=load(requested),done=false,timeout;
  pending=true;arm();
  var finish=function(ok){
   if(done)return;done=true;clearTimeout(timeout);
   if(im){im.removeEventListener('load',onLoad);im.removeEventListener('error',onError)}
   if(token!==serial)return;
   if(ok){paint(requested,manual);return}
   // Keep the last valid picture and caption; automatic cycling tries the next slide.
   pending=false;target=i;arm();
   if(!manual&&!suspended()&&N>1){clearTimeout(timer);timer=setTimeout(function(){cshow(requested+1,false)},dur)}
  };
  var onLoad=function(){finish(Boolean(im.naturalWidth))},onError=function(){finish(false)};
  if(!im||im.complete){finish(Boolean(im&&im.naturalWidth));return}
  im.addEventListener('load',onLoad,{once:true});im.addEventListener('error',onError,{once:true});
  timeout=setTimeout(function(){finish(Boolean(im.complete&&im.naturalWidth))},5000);
 };
 if(N){
  if(th){th.setAttribute('aria-live','off');th.setAttribute('aria-atomic','true');if(th.parentNode)th.parentNode.removeAttribute('aria-live')}
  dots.forEach(function(d,k){d.addEventListener('click',function(){cshow(k,true)})});
  if(pv)pv.addEventListener('click',function(){cshow(target-1,true)});
  if(nx)nx.addEventListener('click',function(){cshow(target+1,true)});
  if(pb)pb.addEventListener('click',function(){if(userPaused){hovered=false;focused=false;setPause(false)}else setPause(true)});
  D.addEventListener('visibilitychange',arm);D.addEventListener('gh:menuchange',arm);
  cine.addEventListener('focusin',function(){focused=true;arm()});
  cine.addEventListener('focusout',function(e){focused=Boolean(e.relatedTarget&&cine.contains(e.relatedTarget));arm()});
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   cine.addEventListener('mouseenter',function(){hovered=true;arm()});
   cine.addEventListener('mouseleave',function(){hovered=false;arm()});
  }
  var x0=null,y0=null;
  cine.addEventListener('touchstart',function(e){if(e.touches.length!==1||(e.target.closest&&e.target.closest('a,button,input,select,textarea'))){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  cine.addEventListener('touchcancel',function(){x0=null},{passive:true});
  cine.addEventListener('touchend',function(e){
   if(x0==null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){var fwd=RTL?dx>0:dx<0;cshow(target+(fwd?1:-1),true)}
  },{passive:true});
  cine.addEventListener('keydown',function(e){
   if(e.target.closest&&e.target.closest('input,select,textarea,[contenteditable]'))return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();cshow(target+((e.key==='ArrowRight')!==RTL?1:-1),true)}
  });
  setPause(userPaused);cshow(0,false);
 }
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
 var pv=p.get('p'),rd=D.getElementById('rd');if(pv&&rd&&!rd.value)rd.value=pv.slice(0,140)+' — ';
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

/* الواجهة الرئيسية: إظهار الشارة وزرَّي التواصل بعد تجاوز شريط الأسواق */
if(cine){H.classList.add('has-cine');var past=function(){H.classList.toggle('past',(window.scrollY||0)>cine.offsetHeight*0.55)};addEventListener('scroll',past,{passive:true});past()}

/* صور متعاقبة في واجهة كل بوابة */
$$('.ghero .gs.multi').forEach(function(gs){
 var im=$$('img',gs),k=0;if(reduce||im.length<2)return;
 var prep=function(x){if(x&&x.getAttribute('data-src')){x.src=x.getAttribute('data-src');x.removeAttribute('data-src')}};
 addEventListener('load',function(){prep(im[1])});
 setInterval(function(){if(D.hidden)return;var n=(k+1)%im.length,x=im[n];prep(x);
  var go=function(){im[k].classList.remove('on');x.classList.add('on');k=n;prep(im[(n+1)%im.length])};
  if(x.complete&&x.naturalWidth)go();else x.addEventListener('load',go,{once:true})},7000);
});

/* البحث السريع في واجهة بوابة التدريب */
$$('.hx-find').forEach(function(f){f.addEventListener('submit',function(e){
 var fq=$('#fq'),i=$('input[name=q]',f);if(!fq||!i)return;e.preventDefault();
 fq.value=i.value.slice(0,60);try{fq.dispatchEvent(new Event('input'))}catch(_){}
 var b=$('#finder-box')||fq;b.scrollIntoView&&b.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})})});

/* التصفية والبحث: مستكشف التخصصات ودليل الجامعات */
$$('[data-flt]').forEach(function(box){
 var items=$$('[data-item]',box),q=$('[data-xq]',box),cnt=$('[data-fcount]',box),emp=$('.xempty',box),st={};
 var run=function(){var t=normalizeSearch(q&&q.value),words=t?t.split(/\s+/):[],n=0;
  items.forEach(function(it){var hay=normalizeSearch(it.getAttribute('data-s'));var ok=words.every(function(w){return hay.indexOf(w)>=0});
   Object.keys(st).forEach(function(g){var v=st[g];if(v&&((it.getAttribute('data-'+g)||'').split(' ').indexOf(v)<0))ok=false});
   it.hidden=!ok;if(ok)n++});
  if(cnt)cnt.textContent=EN?(n+' of '+items.length+' shown'):('يظهر '+n+' من '+items.length);
  if(emp)emp.hidden=n>0};
 $$('[data-fg]',box).forEach(function(g){var name=g.getAttribute('data-fg');
  $$('button[data-f]',g).forEach(function(b){b.addEventListener('click',function(){
   $$('button[data-f]',g).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});st[name]=b.getAttribute('data-f');run()})})});
 if(q){var tq2;q.addEventListener('input',function(){clearTimeout(tq2);tq2=setTimeout(run,120)})}
 run();
});

/* المستشار الأكاديمي: توصية إرشادية في المتصفح، لا يُرسل شيئًا */
var adv=$('#adv'),advd=null;
try{advd=adv&&JSON.parse($('#adv-data').textContent)}catch(e){advd=null}
if(adv&&advd){
 adv.classList.add('on');
 var qs=$$('.q',adv),bar=$('.bar span',adv),acnt=$('.adv-top .cnt',adv),res=$('.res',adv),back=$('.back',adv),again=$('.again',adv),cur=0,ans={},X=advd.txt;
 var show=function(n){cur=n;qs.forEach(function(q,k){q.classList.toggle('cur',k===n)});adv.classList.remove('done');res.hidden=true;
  bar.style.width=(n/qs.length*100)+'%';acnt.textContent=X.step+' '+(n+1)+' / '+qs.length;back.hidden=n===0;again.hidden=true};
 var pick=function(lv){return advd.majors.filter(function(m){return(!lv||m[1]===lv)&&m[2].indexOf(ans.field)>=0})};
 var tags=function(l){return '<div class="tags">'+l.map(function(m){return '<span>'+esc(m[0])+(m[1]!=='ma'?' · '+esc(advd.lv[m[1]]):'')+'</span>'}).join('')+'</div>'};
 var finish=function(){
  var p,list=[],alt='';
  if(ans.who==='org')p='org';else if(ans.qual==='school')p='school';else if(ans.qual==='ma')p='phd';
  else p=(ans.mode==='ly'||(ans.who==='employee'&&ans.mode!=='tr'))?'pm':'ma';
  if(p==='pm'&&!pick('pm').length){p='ma';alt='<div class="alt">'+esc(X.pmnote)+'</div>'}
  if(p==='org')list=pick('ma').concat(pick('pm'));
  else if(p!=='school')list=pick(p);
  if(p==='ma'&&!alt&&pick('pm').length&&ans.mode!=='tr')alt='<div class="alt"><b>'+esc(X.alt)+':</b> '+esc(advd.lv.pm)+' — '+pick('pm').map(function(m){return esc(m[0])}).join('، ')+'</div>';
  var h=X[p];
  res.innerHTML='<small>'+esc(X.path)+'</small><h3>'+esc(h[0])+'</h3><p>'+esc(h[1])+'</p>'+
   (list.length?'<p style="margin-top:14px;color:#fff;font-weight:600">'+esc(X.pick)+' · '+esc(advd.fl[ans.field])+'</p>'+tags(list):'')+alt+
   '<div class="go"><a class="btn gold" href="'+esc(advd.req)+'">'+esc(X.ask)+'</a><a class="btn line" href="#majors">'+esc(X.see)+'</a></div><p class="why">'+esc(X.why)+'</p>';
  res.hidden=false;adv.classList.add('done');bar.style.width='100%';acnt.textContent='✓';back.hidden=false;again.hidden=false;
  if(res.scrollIntoView&&innerWidth<900)res.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});
 };
 qs.forEach(function(q,k){$$('input',q).forEach(function(i){i.addEventListener('change',function(){ans[i.name.replace('adv-','')]=i.value;setTimeout(function(){k<qs.length-1?show(k+1):finish()},200)})})});
 back.addEventListener('click',function(){show(adv.classList.contains('done')?qs.length-1:Math.max(0,cur-1))});
 again.addEventListener('click',function(){ans={};$$('input',adv).forEach(function(i){i.checked=false});show(0)});
 show(0);
}

$$('[data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});
})();
