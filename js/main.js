(function(){
  var cards=[].slice.call(document.querySelectorAll('.card')),lb=document.getElementById('lb'),img=document.getElementById('lbimg'),i=0;
  function show(n){i=(n+cards.length)%cards.length;var s=cards[i].querySelector('img'),v=cards[i].closest('.vid');img.src=s.currentSrc||s.src;img.alt=s.alt;document.getElementById('lbt').textContent=v.dataset.title;document.getElementById('lbd').textContent=v.dataset.desc;document.getElementById('lbdur').textContent=v.dataset.time}
  cards.forEach(function(c,n){c.addEventListener('click',function(){show(n);lb.showModal()})});
  lb.querySelector('.x').onclick=function(){lb.close()};
  lb.querySelector('.prev').onclick=function(e){e.stopPropagation();show(i-1)};
  lb.querySelector('.next').onclick=function(e){e.stopPropagation();show(i+1)};
  lb.addEventListener('click',function(e){if(e.target===lb||e.target===img.parentNode&&e.target!==img)lb.close()});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  var grid=document.getElementById('grid'),note=document.getElementById('note');
  [].forEach.call(document.querySelectorAll('.toggle button'),function(b){b.addEventListener('click',function(){
    var yt=b.dataset.mode==='yt';grid.classList.toggle('yt',yt);note.hidden=!yt;
    [].forEach.call(b.parentNode.children,function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})})});
  var els=[].slice.call(document.querySelectorAll('.section h2,.section>p,.vid,.toggle,.price,.offer li,.cmp,.contact .btn'));
  els.forEach(function(e,n){e.classList.add('rv');e.style.setProperty('--d',(n%2)*.08+'s')});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('show')})}
  var RM2=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* autoplay controller: a CSS progress bar runs 10s; when it ends we advance.
     It pauses on hover/hold/keyboard focus, when off-screen, or via the button. */
  function mkAuto(sec,bar,n,getI,go,hovEls){
    var pp=bar.querySelector('.pp'),fill=bar.querySelector('.auto-track i'),cnt=bar.querySelector('.auto-count'),nm=bar.querySelector('.auto-name');
    var playing=true,hov=false,hold=false,foc=false,vis=false;
    function upd(){var run=playing&&!hov&&!hold&&!foc&&vis;bar.classList.toggle('paused',!run);pp.setAttribute('aria-pressed',playing?'false':'true');pp.setAttribute('aria-label',T(playing?'pauseAria':'playAria'))}
    pp.addEventListener('click',function(){playing=!playing;upd()});
    hovEls.forEach(function(el){
      el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hov=true;upd()}});
      el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hov=false;upd()}});
      el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'){hold=true;upd()}});
      el.addEventListener('focusin',function(e){try{if(e.target.matches(':focus-visible')){foc=true;upd()}}catch(x){}});
      el.addEventListener('focusout',function(){foc=false;upd()})});
    addEventListener('pointerup',function(){if(hold){hold=false;upd()}});
    addEventListener('pointercancel',function(){if(hold){hold=false;upd()}});
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;upd()},{threshold:.3}).observe(sec)}else{vis=true}
    fill.addEventListener('animationend',function(){go((getI()+1)%n)});
    return {sync:function(i,label){cnt.textContent=(i+1)+' / '+n;nm.textContent=label;fill.style.animation='none';void fill.offsetWidth;fill.style.animation='';upd()}}}
  /* invisible autoplay (code only): advances every `ms`, pauses on hover/touch/keyboard focus/off-screen */
  function mkTimer(sec,n,getI,go,hovEls,ms){
    var hov=false,hold=false,foc=false,vis=false,t=0,left=ms,start=0;
    function upd(){var run=!RM2&&!hov&&!hold&&!foc&&vis;
      if(run&&!t){start=Date.now();t=setTimeout(function(){t=0;left=ms;go((getI()+1)%n)},left)}
      else if(!run&&t){clearTimeout(t);t=0;left=Math.max(0,left-(Date.now()-start))}}
    hovEls.forEach(function(el){
      el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hov=true;upd()}});
      el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hov=false;upd()}});
      el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'){hold=true;upd()}});
      el.addEventListener('focusin',function(e){try{if(e.target.matches(':focus-visible')){foc=true;upd()}}catch(x){}});
      el.addEventListener('focusout',function(){foc=false;upd()})});
    addEventListener('pointerup',function(){if(hold){hold=false;upd()}});
    addEventListener('pointercancel',function(){if(hold){hold=false;upd()}});
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;upd()},{threshold:.3}).observe(sec)}else{vis=true}
    return {sync:function(){clearTimeout(t);t=0;left=ms;upd()}}}
  function keep(t){var p=t.parentNode;if(p.scrollWidth>p.clientWidth+2)p.scrollTo({left:t.offsetLeft-(p.clientWidth-t.offsetWidth)/2,behavior:RM2?'auto':'smooth'})}
  /* before / after */
  var ba=document.getElementById('ba'),rg=document.getElementById('baRange'),procTabs=[].slice.call(document.querySelectorAll('#process .tab')),procI=0,swT=0,sw=0;
  function setP(v){ba.style.setProperty('--p',v+'%')}
  rg.addEventListener('input',function(){cancelAnimationFrame(sw);setP(rg.value)});
  function sweep(){cancelAnimationFrame(sw);if(RM2){rg.value=50;setP(50);return}
    var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1000),v=100-50*(1-Math.pow(1-k,3));rg.value=v;setP(v);if(k<1)sw=requestAnimationFrame(f)})(t0)}
  var baCtl=mkTimer(document.getElementById('process'),procTabs.length,function(){return procI},function(k){baSel(k)},[ba,procTabs[0].parentNode],10000);
  function baSel(k){
    procI=k;var t=procTabs[k],n=t.dataset.n,lab=t.getAttribute('aria-label'),a=document.getElementById('baAfter'),b=document.getElementById('baBefore');
    procTabs.forEach(function(x,j){var on=j===k;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
    keep(t);baCtl.sync();clearTimeout(swT);cancelAnimationFrame(sw);ba.classList.add('swap');
    swT=setTimeout(function(){a.src='images/thumb-'+n+'.webp';b.src='images/before-'+n+'.webp';
      a.alt=T('finalAlt')+': '+lab;b.alt=T('sketchAlt')+': '+lab;ba.classList.remove('swap');sweep()},RM2?0:170)}
  procTabs.forEach(function(t,k){t.addEventListener('click',function(){baSel(k)})});
  baCtl.sync();
  addEventListener('load',function(){for(var q=1;q<=procTabs.length;q++){new Image().src='images/thumb-'+q+'.webp';new Image().src='images/before-'+q+'.webp'}});
  var soc=document.getElementById('socials'),any=false;
  [].forEach.call(soc.querySelectorAll('a'),function(a){var h=a.getAttribute('href');if(!h||h==='#'){a.parentNode.hidden=true}else{any=true;a.target='_blank';a.rel='noopener'}});
  soc.hidden=!any;
  /* small-size test */
  var vids=[].slice.call(document.querySelectorAll('.vid')),stT=document.getElementById('stTabs'),pnl=document.getElementById('stPanel'),stI=0;
  function pop(e){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
  function stSel(k){stI=k;var v=vids[k],im=v.querySelector('.card img');
    [].forEach.call(pnl.querySelectorAll('.st-img'),function(e){e.src=im.getAttribute('src');e.alt=T('smallAlt')+': '+v.dataset.title;pop(e)});
    [].forEach.call(pnl.querySelectorAll('.st-t'),function(e){e.textContent=v.dataset.title;pop(e)});
    [].forEach.call(pnl.querySelectorAll('.dur'),function(e){e.textContent=v.dataset.time});
    [].forEach.call(stT.children,function(b,j){b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',j===k)});
    keep(stT.children[k]);stCtl.sync()}
  vids.forEach(function(v,k){var b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('aria-label',v.dataset.title);
    b.innerHTML='<img src="'+v.querySelector('.card img').getAttribute('src')+'" alt="" width="160" height="90" loading="lazy">';
    b.onclick=function(){stSel(k)};stT.appendChild(b)});
  var stCtl=mkTimer(document.getElementById('sizetest'),vids.length,function(){return stI},function(k){stSel(k)},[pnl,stT],10000);
  stSel(0);
  [].forEach.call(document.querySelectorAll('#stTheme button'),function(b){b.onclick=function(){pnl.dataset.theme=b.dataset.t;
    [].forEach.call(b.parentNode.children,function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})}});
  var bl=document.getElementById('stBlur');bl.onclick=function(){var on=pnl.classList.toggle('blur');bl.classList.toggle('on',on);bl.setAttribute('aria-pressed',on)};
  
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover: hover) and (pointer: fine)').matches,root=document.documentElement,pre=document.getElementById('pre');
  var h1=document.querySelector('.hero h1');
  if(h1&&!RM){var words=h1.textContent.trim().split(/\s+/);h1.setAttribute('aria-label',h1.textContent.trim());h1.innerHTML=words.map(function(w,k){return '<span class="w" aria-hidden="true"><span style="--i:'+k+'">'+w+'</span></span>'}).join(' ');h1.classList.add('wsplit')}
  var done=false;function go(){if(done)return;done=true;root.classList.add('ready');if(pre){pre.classList.add('out');setTimeout(function(){pre.remove()},1000)}}
  if(RM){go()}else{var t0=Date.now();function after(){setTimeout(go,Math.max(0,1500-(Date.now()-t0)))}
    if(document.readyState==='complete')after();else addEventListener('load',after);setTimeout(go,4000)}
  var nav=document.getElementById('nav'),prog=document.getElementById('prog'),tick=false;
  function onScroll(){nav.classList.toggle('scrolled',scrollY>10);var m=document.documentElement.scrollHeight-innerHeight;prog.style.scale=(m>0?Math.min(1,scrollY/m):0)+' 1';tick=false}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
  var links=[].slice.call(document.querySelectorAll('.nav nav a[href^="#"]'));
  if('IntersectionObserver' in window){var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    ['work','process','sizetest','about','services','contact'].forEach(function(id){var el=document.getElementById(id);if(el)spy.observe(el)})}
  if(FINE&&!RM){
    var hero=document.querySelector('.hero'),col=document.querySelector('.collage');
    hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();col.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*-24);col.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*-16)});
    hero.addEventListener('pointerleave',function(){col.style.setProperty('--px',0);col.style.setProperty('--py',0)});
    [].forEach.call(document.querySelectorAll('.card'),function(c){
      c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*7).toFixed(2)+'deg');c.style.setProperty('--rx',(((e.clientY-r.top)/r.height-.5)*-7).toFixed(2)+'deg')});
      c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
    [].forEach.call(document.querySelectorAll('.btn'),function(b){
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px');b.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px')});
      b.addEventListener('pointerleave',function(){b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')})})}
  document.getElementById('y').textContent=new Date().getFullYear();
})();
