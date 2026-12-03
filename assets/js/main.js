/* Archipreneur Mind · site behaviour */
(function(){
  var d=document;
  // mobile menu
  var menu=d.getElementById('menu'),open=d.querySelector('.burger'),close=menu&&menu.querySelector('.x');
  function set(o){if(!menu)return;menu.hidden=!o;open.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':'';(o?close:open).focus();}
  if(open)open.addEventListener('click',function(){set(true)});
  if(close)close.addEventListener('click',function(){set(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu&&!menu.hidden)set(false)});
  // work filter
  var pills=d.querySelectorAll('.pill[data-f]'),cards=d.querySelectorAll('.card[data-c]');
  pills.forEach(function(b){b.addEventListener('click',function(){
    pills.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
    cards.forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.c===b.dataset.f)});
  })});
  // enquiry form
  var f=d.getElementById('enquiry');
  if(f){
    var err=f.querySelector('.err'),sent=d.getElementById('sent');
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=true;
      ['name','email','message'].forEach(function(n){var el=f.elements[n];var v=el.value.trim();
        var good=n==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v):v.length>1;el.classList.toggle('invalid',!good);if(!good)ok=false;});
      err.hidden=ok; if(!ok)return;
      var data=new FormData(f),interest=data.getAll('interest').join(', ');
      var done=function(){f.hidden=true;sent.hidden=false;sent.focus();};
      if(f.dataset.endpoint){
        fetch(f.dataset.endpoint,{method:'POST',body:data,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;done()}).catch(function(){err.textContent='Something went wrong. Please email heba.mootassem@archi-preneur.co directly.';err.hidden=false});
      }else{
        var body=['Name: '+data.get('name'),'Email: '+data.get('email'),'Phone: '+(data.get('phone')||'-'),'Interested in: '+(interest||'-'),'Heard via: '+(data.get('source')||'-'),'',data.get('message')].join('\n');
        location.href='mailto:'+f.dataset.mailto+'?subject='+encodeURIComponent('Website enquiry from '+data.get('name'))+'&body='+encodeURIComponent(body);
        done();
      }
    });
  }
})();

/* V1.1 · reveal on scroll + timeline progress */
(function(){
  var d=document,root=d.documentElement;
  if(!root.classList.contains('js'))return;
  var els=[].slice.call(d.querySelectorAll('[data-rv]'));
  // stagger siblings
  var groups=new Map();
  els.forEach(function(el){var p=el.parentElement;var n=groups.get(p)||0;groups.set(p,n+1);if(!el.style.getPropertyValue('--d'))el.style.setProperty('--d',(Math.min(n,6)*0.09)+'s');});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.12});
  els.forEach(function(el){io.observe(el);});
  // work filter: re-show revealed cards
  d.querySelectorAll('.pill').forEach(function(b){b.addEventListener('click',function(){d.querySelectorAll('.card[data-rv]').forEach(function(c){c.classList.add('in');});});});
  // timeline progress line
  var tl=d.querySelector('.tlo');
  if(tl){var line=tl.querySelector('.tl-line');var tick=function(){var r=tl.getBoundingClientRect();var vh=innerHeight;var p=(vh*0.6-r.top)/r.height;p=Math.max(0,Math.min(1,p));line.style.setProperty('--p',p);};
    addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();}
})();
