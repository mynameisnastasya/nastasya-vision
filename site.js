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
    ["Лиза, <em>что делать?</em>","Сайт астролога и академии","Как выбрать разбор, найти курс или задать вопрос Лизе? На одном сайте собрала три пути для людей с разными запросами.","https://liz-ty666-academy.floot.app/"],
    ["Astro<em>day</em>","Telegram-бот и мини-приложение","Утром в чат приходит личный прогноз. Из бота можно перейти в кабинет, посмотреть календарь и открыть свою натальную карту.","https://t.me/Lizty666bot"],
    ["Валерия","Сайт карьерного коуча","Две языковые версии и шесть карьерных целей. На сайте можно выбрать формат встречи и подготовить письмо Валерии."],
    ["Лепесток","Telegram-бот для подбора букета","Кому дарим цветы и что хочется сказать? Бот подберёт палитру, предложит подпись для открытки и соберёт пожелания для флориста."],
    ["Кадр <em>за</em> кадром","Telegram-бот для съёмки Reels","Из четырёх ответов бот собирает съёмочный лист с ракурсами и титрами. В веб-версии можно прорепетировать ролик с таймером."],
    ["Свет <em>и</em> тень","Портфолио фотографа","Серию из пяти портретов можно листать как фотокнигу. Встроенный редактор позволяет выбрать кадр, изменить композицию и скачать снимок."],
    ["Форма","Студия интерьера","Через план квартиры можно заглянуть в каждую комнату, рассмотреть материалы, а затем рассчитать стоимость своего проекта."],
    ["Bonjour<em>!</em>","Школа французского","Закажите кофе в парижском кафе или спросите дорогу к метро. Первый урок проходит прямо на сайте, а разговорник можно взять в поездку."],
    ["Тёплая <em>глина</em>","Гончарная мастерская","Сначала выбираете, что слепить, примеряете глазурь и собираете компанию. В конце можно сохранить план занятия в виде билета."],
    ["Спица","Веломастерская","Выберите, что мешает ехать. На схеме подсветятся детали велосипеда, а из ответов сложится список для механика."],
    ["Лапки","Студия груминга","Выберите уход и размер собаки. Сайт покажет, сколько времени займёт визит, и подготовит памятку с именем питомца."]
  ];
  const thumbs=$$('.thumbs button'), video=$('#loop-video'), still=$('#still'), screen=$('.screen'),
    pause=$('.pause'),read=$('.open-site'),open=$('.visit'),copy=$('.case-copy'),reel=$('.reel');
  const thrifty=!!navigator.connection?.saveData;
  let current=0,shown=false,manuallyPaused=reduce.matches||thrifty,loadingId='';
  let W,H,run,frame,prevTime=0,progress=0,target=0,dirty=true,contact=false;
  let motion, raf, focusDest;
  const lens=createLens(canvas,portrait,invalidate);
  const end=$('#contact'), talk=$('.talk'), jump=$('.jump-contact');
  const film=typeof createClosing==='function'?createClosing(end,invalidate):{render(){},resize(){}};
  let closeStart,closeEnd,overflow,closing=0,previousOffset=0;
  function invalidate(){dirty=true;queue()}
  function queue(){if(!frame)frame=requestAnimationFrame(paint)}
  function resize(){
    W=stage.clientWidth;H=intro.clientHeight;
    const atGallery=run && Math.abs(scrollY-run)<2;
    const atEnd=closeEnd && Math.abs(scrollY-closeEnd)<2;
    story.style.height='';
    run=story.offsetHeight-H;
    // Keep all the thumbnails reachable even on very short screens.
    overflow=Math.max(0,inside.scrollHeight-H);
    closeStart=run+overflow+Math.round(.29*H);
    closeEnd=closeStart+Math.round((reduce.matches ? .42:1.8)*H);
    end.dataset.start=closeStart;end.dataset.end=closeEnd;
    story.style.height=(H+closeEnd+Math.round(.18*H))+'px';
    lens.resize();film.resize();
    if(!motion && (atGallery || atEnd))scrollTo(0,atGallery?run:closeEnd);
    invalidate();
  }
  function markPaused(value){
    pause.classList.toggle('stopped',value);
    pause.setAttribute('aria-label',value?'Воспроизвести показ':'Приостановить показ');
  }
  function syncVideo(){
    const active=shown && !contact && !document.hidden && !catalog.open;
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
  // Show the cached thumbnail at once, then swap in a cover sized for the screen.
  const cover=id=>'projects/'+(screen.clientWidth*Math.min(devicePixelRatio||1,2)>1240?'':'medium/')+id+'.webp';
  function sharpen(id){
    const image=new Image();image.src=cover(id);
    image.decode().then(()=>{if(thumbs[current].dataset.id===id)still.src=image.src}).catch(()=>{});
  }
  function select(n,update=true){
    const index=(n+thumbs.length)%thumbs.length;
    const direction=(index===current-1 || (current===0 && index===thumbs.length-1))?-1:1;
    const btn=thumbs[index],id=btn.dataset.id,title=btn.getAttribute('aria-label');
    const [heading,type,description,external]=cases[index];
    const animate=shown && current!==index && !reduce.matches;
    current=index;
    const last=index===thumbs.length-1;
    $('.next').textContent=last?'Финал ↓':'Дальше';
    $('.next').setAttribute('aria-label',last?'Перейти к финалу и контактам':'Дальше, следующий проект');
    thumbs.forEach(t=>t.setAttribute('aria-pressed',t===btn?'true':'false'));
    $('.folio').textContent=String(index+1).padStart(2,'0')+' / '+String(thumbs.length).padStart(2,'0');
    $('h2').innerHTML=heading;$('.category').textContent=type;$('.summary').textContent=description;
    read.href='cases/'+id+'.html';
    const bot=id==='kadr'||id==='lepestok';
    screen.href=open.href=external||(bot?'projects/bots/'+id+'/index.html':id==='valeria'?'projects/valeria/index.html':'projects/web/'+id+'.html');
    for(const a of [screen,open]){
      if(external){a.target='_blank';a.rel='noopener noreferrer'}
      else {a.removeAttribute('target');a.removeAttribute('rel')}
    }
    open.textContent=bot?'Попробовать':id==='astroday'?'Открыть бота':'Открыть сайт';
    screen.setAttribute('aria-label',open.textContent+' «'+title+'»');
    const strip=btn.parentElement;
    strip.scrollTo({left:btn.offsetLeft+(btn.offsetWidth-strip.clientWidth)/2,behavior:animate?'smooth':'instant'});
    if(index!==Number(still.dataset.num)){
      still.removeAttribute('srcset');
      still.src=btn.querySelector('img').src;still.alt=title;still.dataset.num=index;
      sharpen(id);
      video.pause();video.classList.remove('loaded');pause.hidden=true;
      video.removeAttribute('src');video.load();loadingId='';
    }
    if(animate) {
      const timing={duration:570,easing:'cubic-bezier(.2,.8,.16,1)'};
      reel.animate([{transform:'perspective(1200px) translateX('+direction*36+'px) rotateY('+direction*-6+'deg) scale(.96)',opacity:.22},{transform:'none',opacity:1}],timing);
      copy.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],timing);
    }
    if(update)changeHash('#case-'+id);
    if(shown && !thrifty)for(const step of [1,-1]){
      new Image().src=cover(thumbs[(index+step+thumbs.length)%thumbs.length].dataset.id);
    }
    if(run!=null)resize();
    syncVideo();
  }
  function step(by){
    if(by===1 && current===thumbs.length-1)go('#contact');
    else select(current+by);
  }
  $('.prev').onclick=()=>step(-1);
  $('.next').onclick=()=>step(1);
  thumbs.forEach((b,i)=>b.onclick=()=>select(i));
  let startPoint=null;
  work.addEventListener('touchstart',e=>{
    if(e.target.closest('.thumbs')){startPoint=null;return}
    if(e.touches.length===1)startPoint={x:e.touches[0].clientX,y:e.touches[0].clientY}
  },{passive:true});
  work.addEventListener('touchend',e=>{
    if(!startPoint)return;
    const dx=e.changedTouches[0].clientX-startPoint.x,dy=e.changedTouches[0].clientY-startPoint.y;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.65)step(dx<0?1:-1);
    startPoint=null;
  },{passive:true});
  for(const link of [screen,open,read])link.addEventListener('click',()=>{
    changeHash('#case-'+thumbs[current].dataset.id);
  });
  screen.addEventListener('dragstart',e=>e.preventDefault());
  const catalog=$('#works-list');
  $('.catalog').onclick=()=>{
    catalog.showModal();
    syncVideo();
  };
  catalog.addEventListener('close',syncVideo);
  catalog.addEventListener('click',e=>{
    if(e.target.closest('a')){
      const idx=Array.from(catalog.querySelectorAll('a')).indexOf(e.target.closest('a'));
      if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&idx!==-1){select(idx);catalog.close()}
    }else if(e.target===catalog){
      const r=catalog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)catalog.close();
    }
  });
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
    const p=progress,oldClosing=closing;
    const dest=cap((scrollY-closeStart)/(closeEnd-closeStart));
    if(motion||reduce.matches||document.hidden||scrollY<closeStart-.1*H||scrollY>closeEnd+.12*H)closing=dest;
    else closing+=(dest-closing)*(1-Math.exp(-dt/68));
    if(Math.abs(closing-dest)<.0005)closing=dest;
    else queue();
    const q=closing,offset=Math.min(overflow,Math.max(0,scrollY-run));
    const isAbout=scrollY>about.offsetTop-H*.6;
    const atWork=p>=.967 && q<.1;
    if(contact!==isAbout || shown!==atWork){
      shown=atWork;contact=isAbout;syncVideo()
    }
    if(old!==p||oldClosing!==q||offset!==previousOffset||dirty){
      previousOffset=offset;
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
      const intoDesk=ease(0,simple ? .88:.103,q);
      work.style.visibility=emerging && intoDesk<1?'visible':'hidden';
      work.inert=p<.96||q>.06;
      end.style.visibility=q>0?'visible':'hidden';
      end.style.opacity=intoDesk;
      end.inert=q<=.06;
      if(q>0)film.render(q,simple);
      jump.classList.toggle('active',!simple&&q>.06&&q<.83);
      work.style.clipPath=simple||p>=.97?'none':'circle('+radius.toFixed(2)+'px at '+W/2+'px '+H/2+'px)';
      // Let the opening appear out of the black pupil instead of popping in as a dot.
      work.style.opacity=simple?ease(.05,.95,p):ease(.69,.79,p);
      const enter=simple?1:ease(.676,.973,p);
      inside.style.transform=enter===1?(offset?'translateY(-'+offset+'px)':'none'):'scale('+(0.23+enter*.77)+')';
      inside.style.opacity=simple?1:ease(.674,.8,p);
      intro.inert=p>.94;
    }
    const simple=reduce.matches;
    const u=simple?1:Math.max(1-ease(.015,.12,p),ease(.935,1,p))*
      Math.max(1-ease(0,.09,q),ease(.83,.97,q));
    nav.classList.toggle('over',(simple?p>.5:p>.9)&&q<.46);
    nav.classList.toggle('away',u<=.04);
    nav.classList.toggle('solid',scrollY>run+4);
    nav.classList.toggle('by-desk',q>.46 && !isAbout);
    nav.style.opacity=u;
    nav.style.transform='translateY('+((u-1)*12)+'px)';
    if((q>.8)!==talk.hasAttribute('target')){
      if(q>.8){
        talk.href=$('.message').href;talk.target='_blank';talk.rel='noopener noreferrer';
      }else{
        talk.href='#contact';talk.removeAttribute('target');talk.removeAttribute('rel');
      }
    }
    if(focusDest && progress===target && closing===dest && !motion){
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
      scrollTo(0,where);progress=cap(where/run);
      closing=cap((where-closeStart)/(closeEnd-closeStart));invalidate();return;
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
    const finale=hash==='#finale'||hash.startsWith('#finale-');
    const id=hash.replace(/^#(?:case|finale)-/,'');
    const n=thumbs.findIndex(el=>el.dataset.id===id);
    if(n!==-1)select(n,false);
    if(!auto)changeHash(hash==='#work'&&current!==0?'#case-'+thumbs[current].dataset.id:hash);
    if(hash==='#contact'||finale){
      if(!finale&&(auto||scrollY>closeEnd))move(closeEnd,auto?0:540,end);
      else{
        const direct=scrollY<run*.92||finale;
        if(direct||scrollY<closeStart)move(direct?closeStart+Math.round(.092*(closeEnd-closeStart)):closeStart);
        move(closeEnd,Math.max(280,3300*(1-closing)),end);
      }
    }
    else if(hash==='#prices'){
      const rates=$('#prices');
      const where=Math.min(document.documentElement.scrollHeight-innerHeight,scrollY+rates.getBoundingClientRect().top-nav.offsetHeight);
      move(where,auto||scrollY<closeStart?0:720,rates);
    }
    else if(hash==='#about')move(about.offsetTop,auto||scrollY<closeStart?0:720,about);
    else if(hash==='#work'||n!==-1)move(run,auto?0:scrollY>closeEnd+H*.5?0:scrollY>run?1250:Math.max(320,3650*(1-progress)),work);
    else if(hash==='#top')move(0,auto||scrollY>run+120?0:2330,$('.brand'));
  }
  $('.again').onclick=()=>{move(closeStart);go('#contact')};
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
    e.preventDefault();
    if(a===skip){changeHash('#work');move(run,0,work)}
    else if(a===jump){changeHash('#contact');move(closeEnd,0,end)}
    else go(a.getAttribute('href'));
  }));
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||catalog.open)return;
    if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(e.key))cancel();
    if(e.key==='Escape' && closing>0 && closing<1)move(closeEnd,0,end);
    if(e.key==='Escape' && progress>0 && progress<.96){cancel();move(0,0,$('.brand'))}
    if(shown && !contact && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();step(e.key==='ArrowRight'?1:-1);
      if(!motion && thumbs.includes(document.activeElement))thumbs[current].focus({preventScroll:true});
    }
  });
  ['wheel','touchstart','pointerdown'].forEach(ev=>addEventListener(ev,cancel,{passive:true}));
  addEventListener('hashchange',()=>go(location.hash,true));
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',resize,{passive:true});
  reduce.addEventListener('change',()=>{manuallyPaused=reduce.matches||thrifty;resize();syncVideo()});
  select(0,false);resize();
  if(location.hash.startsWith('#finale')&&!reduce.matches){
    // The first visit may arrive directly from the end of a project.
    // Decode the portrait before starting the camera.
    const route=location.hash;
    const startFilm=()=>{
      if(route===location.hash && !motion && scrollY<2)go(route,true);
    };
    Promise.race([$('.studio-desk img').decode().catch(()=>{}),
      new Promise(resolve=>setTimeout(resolve,1600))]).then(startFilm);
  }else if(location.hash)go(location.hash,true);
  document.fonts.ready.then(()=>{resize();if(location.hash==='#prices')go('#prices',true)});
  addEventListener('pageshow',e=>{resize();if(e.persisted)syncVideo()});
})();
