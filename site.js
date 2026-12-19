(() => {
  'use strict';
  const $=q=>document.querySelector(q);
  const $$=q=>Array.from(document.querySelectorAll(q));
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const cap=n=>Math.min(1,Math.max(0,n));
  const ease=(a,b,n)=>{const t=cap((n-a)/(b-a));return t*t*(3-2*t)};
  const nav=$('.nav'), stage=$('.stage'), story=$('.story'), intro=$('.intro'),
        word=$('.word'), extras=$('.extras'), portrait=$('.portrait'), canvas=$('#flight'),
        skip=$('.in-frame'), work=$('#work'), inside=$('.gallery-inner'), about=$('#about');
  const cases=[
    ['Свет <em>и</em> тень','Портфолио фотографа','Выберите снимок из серии и попробуйте кадрировать его для обложки сайта или фото профиля.'],
    ['Форма','Студия интерьера','Загляните в комнаты на плане квартиры. В конце маршрута можно выбрать услуги и рассчитать стоимость проекта.'],
    ['Bonjour!','Школа французского','Первый урок проходит в парижском кафе. Закажите завтрак по-французски и повторите диалог с помощью разговорника.'],
    ['Тёплая <em>глина</em>','Гончарная мастерская','Что слепим на занятии? Выберите изделие и укажите число гостей, чтобы увидеть билет на всю компанию.'],
    ['Спица','Веломастерская','Выберите, что мешает ехать. На схеме велосипеда подсветятся узлы, которые стоит проверить в мастерской.'],
    ['Лапки','Студия груминга','Подберите уход для собаки и удобное время. Сайт покажет, как пройдёт первый визит и сколько времени он займёт.']
  ];
  const thumbs=$$('.thumbs button'), video=$('#loop-video'), still=$('#still'), screen=$('.screen'),
    pause=$('.pause'),open=$('.open-site'),copy=$('.case-copy'),reel=$('.reel');
  let current=0,shown=false,manuallyPaused=reduce.matches,loadingId='';
  let W,H,run,frame,prevTime=0,progress=0,target=0,dirty=true,contact=false;
  let motion, raf, focusDest;
  const lens=createLens(canvas,portrait,invalidate);
  function invalidate(){dirty=true;queue()}
  function queue(){if(!frame)frame=requestAnimationFrame(paint)}
  function resize(){
    W=stage.clientWidth;H=intro.clientHeight;
    const wasAtEnd=run && Math.abs(scrollY-run)<2;
    story.style.height='';stage.style.height='';
    const old=run;
    run=story.offsetHeight-H;
    const tall=Math.max(H,inside.scrollHeight);
    story.style.height=(tall+run)+'px';stage.style.height=tall+'px';
    lens.resize();
    if(wasAtEnd && old!==run && !motion)scrollTo(0,run);
    invalidate();
  }
  function markPaused(value){
    pause.classList.toggle('stopped',value);
    pause.setAttribute('aria-label',value?'Воспроизвести показ':'Приостановить показ');
  }
  function syncVideo(){
    const active=shown && !contact && !document.hidden;
    if(!active){video.pause();return}
    const id=thumbs[current].dataset.id;
    if(manuallyPaused){
      video.pause();markPaused(true);pause.hidden=false;return
    }
    if(loadingId!==id){
      loadingId=id;video.src='projects/'+id+'.mp4';
    }
    video.muted=true;
    video.play().catch(e=>{
      if(loadingId!==id || e.name==='AbortError')return;
      markPaused(true);pause.hidden=!!video.error;
    });
  }
  video.addEventListener('playing',()=>{video.classList.add('loaded');pause.hidden=false;markPaused(false)});
  video.addEventListener('error',()=>{video.classList.remove('loaded');pause.hidden=true});
  document.addEventListener('visibilitychange',syncVideo);
  pause.onclick=()=>{manuallyPaused=!video.paused;syncVideo()};
  function select(n,update=true){
    const index=(n+thumbs.length)%thumbs.length;
    const direction=(index===current-1 || (current===0 && index===thumbs.length-1))?-1:1;
    const btn=thumbs[index],id=btn.dataset.id,title=btn.getAttribute('aria-label');
    const [heading,type,description]=cases[index];
    const animate=shown && current!==index && !reduce.matches;
    current=index;
    thumbs.forEach(t=>t.setAttribute('aria-pressed',t===btn?'true':'false'));
    $('.folio').textContent=String(index+1).padStart(2,'0')+' / 06';
    $('h2').innerHTML=heading;$('.category').textContent=type;$('.summary').textContent=description;
    screen.href=open.href='demos/work/'+id+'.html';
    screen.setAttribute('aria-label','Открыть демосайт «'+title+'»');
    if(index!==Number(still.dataset.num)){
      still.src=btn.querySelector('img').src;still.alt=title;still.dataset.num=index;
      video.pause();video.classList.remove('loaded');pause.hidden=true;
      video.removeAttribute('src');video.load();loadingId='';
    }
    if(animate) {
      const timing={duration:570,easing:'cubic-bezier(.2,.8,.16,1)'};
      reel.animate([{transform:'perspective(1200px) translateX('+direction*36+'px) rotateY('+direction*-6+'deg) scale(.96)',opacity:.22},{transform:'none',opacity:1}],timing);
      copy.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],timing);
    }
    if(update)changeHash('#case-'+id);
    if(run!=null)resize();
    syncVideo();
  }
  $('.prev').onclick=()=>select(current-1);
  $('.next').onclick=()=>select(current+1);
  thumbs.forEach((b,i)=>b.onclick=()=>select(i));
  let startPoint=null;
  work.addEventListener('touchstart',e=>{
    if(e.touches.length===1)startPoint={x:e.touches[0].clientX,y:e.touches[0].clientY}
  },{passive:true});
  work.addEventListener('touchend',e=>{
    if(!startPoint)return;
    const dx=e.changedTouches[0].clientX-startPoint.x,dy=e.changedTouches[0].clientY-startPoint.y;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.65)select(current+(dx<0?1:-1));
    startPoint=null;
  },{passive:true});
  for(const link of [screen,open])link.addEventListener('click',()=>{
    changeHash('#case-'+thumbs[current].dataset.id);
  });
  screen.addEventListener('dragstart',e=>e.preventDefault());
  const gaze=$('.gaze');
  addEventListener('pointermove',e=>{
    if(progress>.12 || reduce.matches || e.pointerType!=='mouse')return;
    const r=$('.seal').getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2),y=(e.clientY-r.top-r.height/2);
    const scale=Math.max(180,Math.hypot(x,y));
    gaze.style.transform='translate('+x*6/scale+'px,'+y*3/scale+'px)';
  },{passive:true});

  function paint(now){
    frame=0;
    const dt=Math.min(55,now-prevTime||16);prevTime=now;
    target=cap(scrollY/run);
    // Preserve native momentum. Smooth fast wheel input while keeping the
    // aperture locked to the document at the ends and on direct navigation.
    const old=progress;
    if(motion || reduce.matches || scrollY>run+.04*H || document.hidden)progress=target;
    else progress+= (target-progress)*(1-Math.exp(-dt/78));
    if(Math.abs(progress-target)<.00045)progress=target;
    else queue();
    const p=progress;
    const isAbout=scrollY>about.offsetTop-H*.6;
    const atWork=p>=.967 && scrollY<about.offsetTop-H*.08;
    const inAbout=scrollY>about.offsetTop-H*.11;
    if(contact!==isAbout || shown!==atWork){
      shown=atWork;contact=isAbout;syncVideo()
    }
    if(old!==p||dirty){
      dirty=false;
      const simple=reduce.matches;
      const visible=p<.97 || simple&&p<1;
      intro.style.visibility=visible?'visible':'hidden';
      const flying=!simple && p>0 && visible;
      const start=simple?1:1-ease(.01,.145,p);
      extras.style.opacity=start;
      extras.inert=start<.15;
      portrait.style.visibility=flying||!visible?'hidden':'visible';
      canvas.style.visibility=flying?'visible':'hidden';
      word.style.opacity=simple?1:1-ease(.02,.245,p);
      word.style.transform='translate(-50%,-50%) scale('+(simple?1:1+p*.89)+')';
      skip.classList.toggle('active',!simple&&p>=.13&&p<.93);
      const radius=flying?lens.render(p):0;
      const emerging=simple?p>.001:p>.67;
      work.style.visibility=emerging?'visible':'hidden';
      work.inert=p<.96;
      work.style.clipPath=simple||p>=.97?'none':'circle('+radius.toFixed(2)+'px at '+W/2+'px '+H/2+'px)';
      work.style.opacity=simple?ease(.05,.95,p):1;
      const enter=simple?1:ease(.676,.973,p);
      inside.style.transform=enter===1?'none':'scale('+(0.23+enter*.77)+')';
      inside.style.opacity=simple?1:ease(.674,.8,p);
      intro.inert=p>.94;
    }
    // Hide the navigation while crossing the seam between the two backgrounds.
    const seam=about.offsetTop-scrollY;
    const nearSeam=seam<nav.offsetHeight+16 && seam>0 && scrollY>run;
    const u=reduce.matches?1:Math.max(1-ease(.015,.12,p),ease(.935,1,p));
    nav.classList.toggle('over',(reduce.matches?p>.5:p>.9)&&!inAbout && !nearSeam);
    nav.classList.toggle('away',u<=.04 || nearSeam);
    nav.classList.toggle('solid',scrollY>run+4);
    nav.style.opacity=nearSeam?0:u;
    nav.style.transform='translateY('+((u-1)*12)+'px)';
    if(scrollY>run && !nearSeam){
      nav.classList.toggle('over',seam>nav.offsetHeight);
    }
    if(focusDest && progress===target && !motion){
      focusDest.focus({preventScroll:true});focusDest=null;
    }
  }
  function cancel(){
    if(raf)cancelAnimationFrame(raf);
    motion=false;raf=0;focusDest=null;
  }
  function changeHash(hash) {
    try{history.replaceState(null,'',hash)}catch{}
  }
  function move(where,duration=0,focus=null){
    cancel();
    const from=scrollY;
    focusDest=focus;
    if(reduce.matches || duration===0 || Math.abs(where-from)<2) {
      scrollTo(0,where);progress=cap(where/run);invalidate();return;
    }
    let start=null;
    motion=true;
    function tick(time){
      if(start===null)start=time;
      const t=Math.min(1,(time-start)/duration);
      // Short acceleration and deceleration, constant speed during the dolly.
      const v=t<.16?t*t/.32:t>.84?.84-(1-t)*(1-t)/.32:t-.08;
      scrollTo(0,from+(where-from)*v/.84);
      if(t<1)raf=requestAnimationFrame(tick);
      else {motion=false;raf=0;progress=cap(where/run);dirty=true}
      queue();
    }
    raf=requestAnimationFrame(tick);
  }
  function go(hash,auto=false){
    const id=hash.replace('#case-','');
    const n=thumbs.findIndex(el=>el.dataset.id===id);
    if(n!==-1)select(n,false);
    if(!auto)changeHash(hash==='#work'&&current!==0?'#case-'+thumbs[current].dataset.id:hash);
    if(hash==='#about')move(about.offsetTop,auto||scrollY<run*.92?0:720,about);
    else if(hash==='#work'||n!==-1)move(run,auto?0:scrollY>run?740:Math.max(320,3650*(1-progress)),work);
    else if(hash==='#top')move(0,auto||scrollY>run+120?0:2330,$('.brand'));
  }
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(a===skip){changeHash('#work');move(run,0,work)}
    else go(a.getAttribute('href'));
  }));
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(e.key))cancel();
    if(e.key==='Escape' && progress>0 && progress<.96){cancel();move(0,0,$('.brand'))}
    if(shown && !contact && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1));
      if(thumbs.includes(document.activeElement))thumbs[current].focus({preventScroll:true});
    }
  });
  ['wheel','touchstart','pointerdown'].forEach(ev=>addEventListener(ev,cancel,{passive:true}));
  addEventListener('hashchange',()=>go(location.hash,true));
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',resize,{passive:true});
  reduce.addEventListener('change',()=>{manuallyPaused=reduce.matches;resize();syncVideo()});
  select(0,false);resize();
  if(location.hash)go(location.hash,true);
  document.fonts.ready.then(resize);
  addEventListener('pageshow',e=>{resize();if(e.persisted)syncVideo()});
})();
