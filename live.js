/* GH Group — شريط مباشر: أسعار العملات + الساعة + الطقس
   المصادر: market.json (الدينار: موازي + مركزي، تحديث يومي) و open.er-api.com (الليرة التركية) و open-meteo.com (الطقس). بلا مفاتيح.
   الاستعمال: <div id="gh-live" data-lang="ar|en"></div> ثم <script src="live.js" defer></script> */
(function(){
  var box=document.getElementById('gh-live');if(!box)return;
  var L=box.getAttribute('data-lang')==='en'?'en':'ar';
  var T={
    ar:{live:'مباشر',rates:'أسعار الصرف',par:'السوق الموازي',off:'المصرف المركزي',cash:'نقدًا',chq:'صكوك',usd:'دولار',eur:'يورو',lyd:'د.ل',try_:'ل.ت',upd:'آخر تحديث',trp:'طرابلس',ist:'إسطنبول',err:'تعذر تحميل الأسعار الآن'},
    en:{live:'Live',rates:'Exchange rates',par:'Parallel market',off:'Central Bank',cash:'cash',chq:'cheques',usd:'USD',eur:'EUR',lyd:'LYD',try_:'TRY',upd:'Updated',trp:'Tripoli',ist:'Istanbul',err:'Rates unavailable right now'}
  }[L];
  var css='#gh-live{background:#1d1a3a;color:#e9edf1;border-bottom:1px solid #ffffff14;font-size:14px}'+
  '#gh-live .in{max-width:1240px;margin:0 auto;padding:8px max(5vw,16px);display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px}'+
  '#gh-live .tag{display:inline-flex;align-items:center;gap:6px;color:#e4bd51;font-weight:700}'+
  '#gh-live .dot{width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 0 #3ddc8499;animation:ghp 2s infinite}'+
  '@keyframes ghp{70%{box-shadow:0 0 0 8px #3ddc8400}100%{box-shadow:0 0 0 0 #3ddc8400}}'+
  '@media (prefers-reduced-motion:reduce){#gh-live .dot{animation:none}}'+
  '#gh-live .grp{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center}'+
  '#gh-live .it{white-space:nowrap}#gh-live b{color:#fff;font-variant-numeric:tabular-nums;font-weight:600}'+
  '#gh-live .k{color:#9aa6b2}#gh-live small{color:#9aa6b2;font-size:12px;flex-basis:100%}'+
  '#gh-live .sep{width:1px;height:18px;background:#ffffff26}@media(max-width:700px){#gh-live .sep{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  box.innerHTML='<div class="in"><span class="tag"><span class="dot"></span>'+T.live+'</span>'+
    '<div class="grp" id="ghl-rates"><span class="k">'+T.rates+'…</span></div><span class="sep"></span>'+
    '<div class="grp" id="ghl-city"></div><small id="ghl-src"></small></div>';
  var nf=function(v,d){return Number(v).toLocaleString(L==='ar'?'ar-LY':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d})};
  var it=function(k,v){return '<span class="it"><span class="k">'+k+'</span> <b>'+v+'</b></span>'};
  // أسعار الصرف: الدينار من market.json (يُحدَّث يوميًا)، والليرة التركية من ExchangeRate-API
  function rates(){
    Promise.all([
      fetch('market.json',{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return null}),
      fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.json()}).catch(function(){return null})
    ]).then(function(a){
      var m=a[0],x=a[1],h='';
      if(m){
        h+='<span class="it"><span class="k">'+T.par+':</span></span>'+
          it(T.usd+' '+T.cash,nf(m.parallel.usd_cash,2))+it(T.usd+' '+T.chq,nf(m.parallel.usd_cheque,2))+
          '<span class="it"><span class="k">'+T.off+':</span></span>'+
          it(T.usd,nf(m.official.usd,3))+it(T.eur,nf(m.official.eur,3));
      }
      if(x&&x.result==='success'){h+=it('1 '+T.usd+' =',nf(x.rates.TRY,2)+' '+T.try_)+it('1 '+T.eur+' =',nf(x.rates.TRY/x.rates.EUR,2)+' '+T.try_)}
      document.getElementById('ghl-rates').innerHTML=h||'<span class="k">'+T.err+'</span>';
      if(m){var d=new Date(m.date+'T12:00:00');document.getElementById('ghl-src').textContent=
        (L==='ar'?'بالدينار الليبي · ':'In LYD · ')+(L==='ar'?m.source_ar:m.source_en)+' · '+T.upd+': '+d.toLocaleDateString(L==='ar'?'ar-LY':'en-GB');}
    });
  }
  // الساعة والطقس
  var cities=[{n:T.trp,tz:'Africa/Tripoli',lat:32.89,lon:13.19},{n:T.ist,tz:'Europe/Istanbul',lat:41.01,lon:28.98}];
  var wx={};
  function clock(){
    document.getElementById('ghl-city').innerHTML=cities.map(function(c){
      var t=new Date().toLocaleTimeString(L==='ar'?'ar-LY':'en-GB',{timeZone:c.tz,hour:'2-digit',minute:'2-digit'});
      return it(c.n,t+(wx[c.tz]!=null?' · '+Math.round(wx[c.tz])+'°':''));
    }).join('');
  }
  function weather(){
    cities.forEach(function(c){
      fetch('https://api.open-meteo.com/v1/forecast?latitude='+c.lat+'&longitude='+c.lon+'&current=temperature_2m')
        .then(function(r){return r.json()}).then(function(d){wx[c.tz]=d.current.temperature_2m;clock()}).catch(function(){});
    });
  }
  rates();weather();clock();
  setInterval(clock,30000);setInterval(weather,1800000);setInterval(rates,3600000);
})();
