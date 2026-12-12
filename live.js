/* GH Group — شريط مباشر متحرك: أسعار الدينار (موازي + مركزي) والليرة التركية + الساعة + الطقس
   المصادر: market.json (الدينار، يُحدَّث يوميًا بمهمة تلقائية) و open.er-api.com (الليرة) و open-meteo.com (الطقس). بلا مفاتيح.
   الاستعمال: <div id="gh-live" data-lang="ar|en"></div> ثم <script src="live.js" defer></script> */
(function(){
  var box=document.getElementById('gh-live');if(!box)return;
  var L=box.getAttribute('data-lang')==='en'?'en':'ar';
  var T={
    ar:{live:'مباشر',par:'السوق الموازي',off:'المصرف المركزي',usd:'دولار',eur:'يورو',cash:'نقدًا',chq:'صكوك',lyd:'د.ل',try_:'ل.ت',upd:'آخر تحديث للدينار',trp:'طرابلس',ist:'إسطنبول',err:'جارٍ تحميل الأسعار…'},
    en:{live:'Live',par:'Parallel market',off:'Central Bank',usd:'USD',eur:'EUR',cash:'cash',chq:'cheques',lyd:'LYD',try_:'TRY',upd:'LYD updated',trp:'Tripoli',ist:'Istanbul',err:'Loading rates…'}
  }[L];
  var rtl=L==='ar';
  var css='#gh-live{background:#1d1a3a;color:#e9edf1;border-block:1px solid #ffffff14;font-size:15px;display:flex;align-items:stretch;overflow:hidden}'+
  '#gh-live .tag{flex:none;display:flex;align-items:center;gap:8px;padding:0 16px;background:#e4bd51;color:#282446;font-weight:700;z-index:1}'+
  '#gh-live .dot{width:9px;height:9px;border-radius:50%;background:#1f9d55;box-shadow:0 0 0 0 #1f9d5599;animation:ghp 2s infinite}'+
  '@keyframes ghp{70%{box-shadow:0 0 0 8px #1f9d5500}100%{box-shadow:0 0 0 0 #1f9d5500}}'+
  '#gh-live .vp{flex:1;overflow:hidden;position:relative;padding:10px 0}'+
  '#gh-live .track{display:flex;width:max-content;animation:ghm var(--d,60s) linear infinite}'+
  '#gh-live:hover .track{animation-play-state:paused}'+
  '@keyframes ghm{from{transform:translateX(0)}to{transform:translateX(var(--x,-50%))}}'+
  '#gh-live .run{display:flex;align-items:center;flex:none}'+
  '#gh-live .it{white-space:nowrap;padding-inline:18px;border-inline-start:1px solid #ffffff1f}'+
  '#gh-live .h{color:#e4bd51;font-weight:600}'+
  '#gh-live b{color:#fff;font-variant-numeric:tabular-nums;font-weight:600}#gh-live .k{color:#aab3bd}'+
  '@media (prefers-reduced-motion:reduce){#gh-live .track{animation:none;flex-wrap:wrap;width:auto}#gh-live .run+.run{display:none}#gh-live .dot{animation:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  box.setAttribute('role','region');box.setAttribute('aria-label',T.live);
  box.innerHTML='<span class="tag"><span class="dot"></span>'+T.live+'</span><div class="vp"><div class="track"><div class="run"></div><div class="run" aria-hidden="true"></div></div></div>';
  var track=box.querySelector('.track'),runs=box.querySelectorAll('.run');
  track.style.setProperty('--x',rtl?'50%':'-50%');
  var nf=function(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})};
  var it=function(k,v){return '<span class="it"><span class="k">'+k+'</span> <b>'+v+'</b></span>'};
  var hd=function(t){return '<span class="it h">'+t+'</span>'};
  var M=null,X=null,wx={};
  var cities=[{n:T.trp,tz:'Africa/Tripoli',lat:32.89,lon:13.19},{n:T.ist,tz:'Europe/Istanbul',lat:41.01,lon:28.98}];
  function render(){
    var h='';
    if(M){
      h+=hd(T.par)+it(T.usd+' '+T.cash,nf(M.parallel.usd_cash,2)+' '+T.lyd)+it(T.usd+' '+T.chq,nf(M.parallel.usd_cheque,2)+' '+T.lyd)+
        hd(T.off)+it(T.usd,nf(M.official.usd,3)+' '+T.lyd)+it(T.eur,nf(M.official.eur,3)+' '+T.lyd);
    }
    if(X){h+=it('1 '+T.usd+' =',nf(X.TRY,2)+' '+T.try_)+it('1 '+T.eur+' =',nf(X.TRY/X.EUR,2)+' '+T.try_);}
    if(!M&&!X)h+='<span class="it k">'+T.err+'</span>';
    h+=cities.map(function(c){
      var t=new Date().toLocaleTimeString(rtl?'ar-LY':'en-GB',{timeZone:c.tz,hour:'2-digit',minute:'2-digit'});
      return it(c.n,t+(wx[c.tz]!=null?' · '+Math.round(wx[c.tz])+'°':''));
    }).join('');
    if(M){var d=new Date(M.date+'T12:00:00');h+='<span class="it k">'+T.upd+': '+d.toLocaleDateString(rtl?'ar-LY':'en-GB')+' · '+(rtl?M.source_ar:M.source_en)+'</span>';}
    runs[0].innerHTML=h;runs[1].innerHTML=h;
    var w=runs[0].offsetWidth||1200;track.style.setProperty('--d',Math.max(30,Math.round(w/45))+'s');
  }
  function rates(){
    Promise.all([
      fetch('market.json',{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return null}),
      fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.json()}).catch(function(){return null})
    ]).then(function(a){M=a[0]||M;if(a[1]&&a[1].result==='success')X=a[1].rates;render()});
  }
  function weather(){
    cities.forEach(function(c){
      fetch('https://api.open-meteo.com/v1/forecast?latitude='+c.lat+'&longitude='+c.lon+'&current=temperature_2m')
        .then(function(r){return r.json()}).then(function(d){wx[c.tz]=d.current.temperature_2m;render()}).catch(function(){});
    });
  }
  render();rates();weather();
  setInterval(render,60000);setInterval(weather,1800000);setInterval(rates,3600000);
})();
