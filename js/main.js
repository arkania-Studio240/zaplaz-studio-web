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
  var els=[].slice.call(document.querySelectorAll('.section h2,.section>p,.vid,.toggle,.price,.offer li,.contact .btn'));
  els.forEach(function(e,n){e.classList.add('rv');e.style.setProperty('--d',(n%2)*.08+'s')});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('show')})}
  var ba=document.getElementById('ba'),rg=document.getElementById('baRange');
  function setP(v){ba.style.setProperty('--p',v+'%')}
  rg.addEventListener('input',function(){setP(rg.value)});
  [].forEach.call(document.querySelectorAll('.tab'),function(t){t.addEventListener('click',function(){
    var n=t.dataset.n,a=document.getElementById('baAfter'),b=document.getElementById('baBefore');
    a.src='images/thumb-'+n+'.jpg';b.src='images/before-'+n+'.webp';
    a.alt='Final thumbnail: '+t.getAttribute('aria-label');b.alt='Original sketch: '+t.getAttribute('aria-label');
    rg.value=50;setP(50);
    [].forEach.call(document.querySelectorAll('.tab'),function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})})});
  var soc=document.getElementById('socials'),any=false;
  [].forEach.call(soc.querySelectorAll('a'),function(a){var h=a.getAttribute('href');if(!h||h==='#'){a.parentNode.hidden=true}else{any=true;a.target='_blank';a.rel='noopener'}});
  soc.hidden=!any;
    var vids=[].slice.call(document.querySelectorAll('.vid')),stT=document.getElementById('stTabs'),pnl=document.getElementById('stPanel');
  function stSel(k){var v=vids[k],im=v.querySelector('.card img');
    [].forEach.call(pnl.querySelectorAll('.st-img'),function(e){e.src=im.getAttribute('src');e.alt='Thumbnail at small size: '+v.dataset.title});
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
  
document.getElementById('y').textContent=new Date().getFullYear();
})();
