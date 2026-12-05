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
  var ba=document.getElementById('ba'),rg=document.getElementById('baRange');
  function setP(v){ba.style.setProperty('--p',v+'%')}
  rg.addEventListener('input',function(){setP(rg.value)});
  [].forEach.call(document.querySelectorAll('.tab'),function(t){t.addEventListener('click',function(){
    var n=t.dataset.n,a=document.getElementById('baAfter'),b=document.getElementById('baBefore');
    a.src='images/thumb-'+n+'.webp';b.src='images/before-'+n+'.webp';
    a.alt=T('finalAlt')+': '+t.getAttribute('aria-label');b.alt=T('sketchAlt')+': '+t.getAttribute('aria-label');
    rg.value=50;setP(50);
    [].forEach.call(document.querySelectorAll('.tab'),function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})})});
  var soc=document.getElementById('socials'),any=false;
  [].forEach.call(soc.querySelectorAll('a'),function(a){var h=a.getAttribute('href');if(!h||h==='#'){a.parentNode.hidden=true}else{any=true;a.target='_blank';a.rel='noopener'}});
  soc.hidden=!any;
    var vids=[].slice.call(document.querySelectorAll('.vid')),stT=document.getElementById('stTabs'),pnl=document.getElementById('stPanel');
  function stSel(k){var v=vids[k],im=v.querySelector('.card img');
    [].forEach.call(pnl.querySelectorAll('.st-img'),function(e){e.src=im.getAttribute('src');e.alt=T('smallAlt')+': '+v.dataset.title});
    [].forEach.call(pnl.querySelectorAll('.st-t'),function(e){e.textContent=v.dataset.title});
    [].forEach.call(pnl.querySelectorAll('.dur'),function(e){e.textContent=v.dataset.time});
    [].forEach.call(stT.children,function(b,j){b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',j===k)})}
  vids.forEach(function(v,k){var b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('aria-label',v.dataset.title);
    b.innerHTML='<img src="'+v.querySelector('.card img').getAttribute('src')+'" alt="" width="160" height="90" loading="lazy">';
    b.onclick=function(){stSel(k)};stT.appendChild(b)});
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
