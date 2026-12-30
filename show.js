/* A short tour uses the same real screens and destinations as the gallery.
   Full-size images are fetched only for the open viewer. */
function createShowcase(options){
  'use strict';
  const english = document.documentElement.lang === 'en';
  const {cards,reduce,remember,current,request}=options;
  const show=document.getElementById('show'),zoom=document.getElementById('inspect');
  if(!show?.showModal||!zoom?.showModal)return;
  const find=s=>show.querySelector(s);
  const featured=['astroday','liza','yulia','lyub','lepestok'];
  const stories={
    lyub:['Каталог украшений','Покупательница ищет кольцо по цвету камня.','Выбирает размер и добавляет кольцо в корзину.'],
    liza:['Сайт астролога','На главной можно выбрать консультацию или обучение.','Для заказа достаточно одного контакта.'],
    astroday:['Мини-приложение в Telegram','Вверху можно выбрать день прогноза.','В календаре видны фазы Луны на месяц.'],
    yulia:['Сайт и бот для тренера','Три тренировки можно посмотреть на сайте.','В боте можно подобрать формат за три вопроса.'],
    valeria:['Сайт карьерного коуча','Посетитель выбирает, с чем хочет разобраться.','Сайт готовит сообщение коучу на основе ответов.'],
    lepestok:['Бот цветочного магазина','Бот спрашивает, для кого нужен букет.','Предлагает цветы и даёт сохранить карточку букета.'],
    kadr:['Бот для авторов коротких видео','Автор выбирает тему ролика.','Получает план съёмки и таймер для каждого кадра.'],
    '05-photo':['Сайт фотографа','Снимки листаются как страницы фотокниги.','В редакторе можно примерить свет и кадрирование.'],
    interior:['Студия интерьера','На обложке можно пролистать комнаты квартиры.','На плане — материалы и детали каждой комнаты.'],
    '01-language':['Школа французского','Пробный урок начинается с прогулки по Парижу.','Прочитайте диалог и выберите перевод реплики.'],
    '04-ceramics':['Гончарная мастерская','Посетитель выбирает, что хочет слепить.','В конце можно сохранить билет с выбранной глазурью.'],
    '03-bicycle':['Веломастерская','Путь к записи начинается с осмотра велосипеда.','На схеме подсвечиваются узлы для проверки.'],
    '02-grooming':['Студия груминга','Хозяин подбирает уход для питомца.','В памятке — время визита и советы по подготовке.'],
    'crack':['Обжарочная кофе', 'На обложке три пачки и одна кнопка, найти свой вкус.', 'Точка на карте вкуса подбирает сорт.'],
    'layer':['Конструктор тортов', 'Торт уже собран, можно менять любой слой.', 'Новые коржи, крем и цена на нужное число гостей.'],
    'rain':['Сайт ароматов', 'Флакон стоит под дождём, капли падают рядом.', 'Дождь выбран, ноты раскрываются по часам.'],
    'beat':['Сайт ночи электроники', 'Три цифры и одна кнопка, нарисовать билет.', 'Билет рисуется из букв имени.'],
    'lunka':['Студия маникюра', 'На обложке образцы и лаки.', 'Каждый ноготь красится отдельно, цена считается сразу.'],
    'quiet':['Домики в лесу', 'Один кадр, в окне горит свет.', 'Утро вместо вечера, меняется весь лес.'],
    'vinyl':['Магазин пластинок', 'Сначала послушать, потом купить.', 'Пластинка крутится, музыка играет в браузере.'],
    'level':['Стеллажи на заказ', 'Стеллаж под вашу стену.', 'Размеры, дверцы и цена на одном чертеже.'],
    'window':['Бронь столика в Telegram', 'План зала и подсказка, что видно от стола.', 'Другое время, другие свободные столы.'],
    'points':['Бот для договоров', 'Бот спрашивает, кто вы в сделке.', 'Список подстроился, опасные пункты подсвечены.']
  };
  const teaser=document.querySelector('.teaser'),cinema=document.getElementById('cinema');
  const rail=find('.show-progress'),title=find('h2'),label=find('.show-kind');
  const phone=find('.show-phone'),stage=find('.show-stage'),caption=find('.show-detail p');
  const controls=[...show.querySelectorAll('.show-duo button')],timer=find('.show-play');
  const read=find('.show-read'),quote=find('.show-quote'),announce=find('.show-alert');
  const duration=3000;
  let list=[],frame=0,segments=[],elapsed=0,auto=false,finished=false,ready=false;
  let raf=0,stamp=0,revision=0,origin,visitedLink=false;
  const card=()=>list[Math.floor(frame/2)];
  const source=n=>list[Math.floor(n/2)].querySelector(n%2?'.action-shot img':'.home-shot img');
  const name=c=>c.querySelector('h3').textContent.replace(/\s+/g,' ').trim();
  const pad=n=>String(n).padStart(2,'0');
  const simple=e=>e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey;
  function paintProgress(){
    segments[Math.floor(frame/2)].style.setProperty('--pct',((frame%2)+elapsed/duration)/2);
  }
  function tick(time){
    raf=0;
    if(!auto||!ready||!show.open||document.hidden||zoom.open)return;
    if(stamp)elapsed=Math.min(duration,elapsed+time-stamp);
    stamp=time;
    paintProgress();
    if(elapsed>=duration){
      if(frame+1<list.length*2)draw(frame+1);
      else{finished=true;playing(false)}
    }else raf=requestAnimationFrame(tick);
  }
  function playing(value){
    cancelAnimationFrame(raf);
    stamp=0;
    auto=value;
    timer.dataset.state=finished?'repeat':auto?'pause':'play';
    const action=finished?(english ? "Replay" : 'Повторить подборку'):auto?(english ? "Pause" : 'Пауза'):(english ? "Resume" : 'Продолжить показ');
    timer.setAttribute('aria-label',action);
    timer.title=action;
    if(auto&&ready)raf=requestAnimationFrame(tick);
  }
  async function draw(number){
    const token=++revision;
    const direction=number<frame?-1:1;
    frame=(number+list.length*2)%(list.length*2);
    elapsed=0;ready=false;finished=false;
    playing(auto);
    const item=card(),id=item.dataset.id,detail=stories[id],side=frame%2;
    const project=Math.floor(frame/2),projectTitle=name(item);
    const alt=english ? (side ? item.querySelector('.description p').textContent : name(item)+' · Mobile preview') : detail[1+side];
    const src=source(frame);
    const image=new Image(src.width||780,src.height||1688);
    image.alt=projectTitle+'. '+alt;
    image.decoding='async';
    image.src=src.src;
    show.classList.add('pending');
    try{await image.decode()}catch{
      if(!image.naturalWidth&&src.currentSrc&&src.currentSrc!==image.src){
        image.src=src.currentSrc;
        try{await image.decode()}catch{}
      }
    }
    if(token!==revision||!show.open)return;
    show.classList.remove('pending');
    show.style.setProperty('--dye',item.style.getPropertyValue('--tint'));
    show.classList.toggle('missing',!image.naturalWidth);
    title.replaceChildren(...Array.from(item.querySelector('h3').childNodes,n=>n.cloneNode(true)));
    label.textContent=english ? item.querySelector('.kind').lastChild.textContent.trim() : detail[0];
    const projectType=item.dataset.group.split(' ').includes('clients')
      ? (english ? 'Client work' : 'Для клиента') : (english ? 'Concept' : 'Концепт');
    find('.show-counter').textContent=pad(project+1)+' / '+pad(list.length)+' · '+projectType;
    caption.textContent=image.naturalWidth?alt:(english ? "Image unavailable. Try the case study." : 'Экран не загрузился. Попробуйте открыть кейс.');
    read.href=item.querySelector('.project-link').href;
    const miniApp=english ? "Get a Mini App" : 'Хочу Mini App';
    const actions={
      catalog:english ? "Get a catalogue" : 'Хочу каталог',
      app:miniApp, business:miniApp, product:miniApp,
      bot:english ? "Request a bot" : 'Хочу такого бота',
      duo:english ? "Website + bot" : 'Хочу сайт и бота'
    };
    quote.firstElementChild.textContent=actions[item.dataset.service] || (english ? "Get a website" : 'Хочу такой сайт');
    quote.href='?from='+id+'#brief-'+item.dataset.service;
    const old=phone.querySelector('img');
    old.replaceWith(image);
    phone.disabled=!image.naturalWidth;
    phone.title=(english ? "Zoom in" : 'Увеличить экран');
    if(!image.naturalWidth)playing(false);
    if(!reduce.matches&&image.naturalWidth){
      image.animate([{opacity:.45,transform:'translateX('+direction*5+'%) scale(1.035)'},{opacity:1,transform:'none'}],
        {duration:340,easing:'cubic-bezier(.2,.75,.16,1)'});
      caption.animate([{opacity:.12,translate:'0 6px'},{opacity:1,translate:'none'}],{duration:240});
    }
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===side)));
    segments.forEach((b,i)=>{
      b.toggleAttribute('data-current',i===project);
      if(i===project)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      b.style.setProperty('--pct',i<project?1:0);
    });
    if(!auto)announce.textContent=projectTitle+'. '+caption.textContent;
    paintProgress();
    ready=true;
    if(auto&&frame+1<list.length*2&&!navigator.connection?.saveData){
      const next=new Image();
      next.src=source(frame+1).src;
    }
    playing(auto);
  }
  function select(number){
    playing(false);
    draw(number);
  }
  function open(entry,trigger,quick=false){
    if(show.open)return;
    list=quick?featured.map(id=>cards.find(c=>c.dataset.id===id)).filter(Boolean):cards.filter(c=>!c.hidden);
    if(!list.length)return;
    origin=trigger;
    visitedLink=false;
    segments=list.map((item,i)=>{
      const b=document.createElement('button');
      b.type='button';
      b.setAttribute('aria-label',name(item));
      b.title=name(item);
      b.onclick=()=>select(2*i);
      return b;
    });
    rail.replaceChildren(...segments);
    auto=quick&&!reduce.matches&&!document.hidden;
    announce.textContent='';
    show.showModal();
    draw(Math.max(0,list.indexOf(entry))*2);
  }
  const fullLink=()=>location.hash==='#show';
  function close(){
    if(zoom.open)zoom.close();
    show.close();
  }
  show.addEventListener('close',()=>{
    revision++;
    playing(false);
    ready=false;
    phone.querySelector('img').removeAttribute('src');
    if(fullLink())history.replaceState(history.state,'',location.pathname+location.search);
    if(!visitedLink&&origin?.isConnected)origin.focus({preventScroll:true});
    origin=null;
  });
  timer.onclick=()=>{
    if(finished){auto=true;draw(0)}
    else playing(!auto);
  };
  find('.show-back').onclick=()=>select(frame-1);
  find('.show-forward').onclick=()=>select(frame+1);
  find('.show-close').onclick=close;
  controls.forEach((btn,i)=>btn.onclick=()=>select(frame-frame%2+i));
  quote.onclick=e=>{
    if(!simple(e))return;
    e.preventDefault();
    visitedLink=true;
    close();
    request(card());
  };
  read.onclick=e=>{
    if(!simple(e))return;
    visitedLink=true;
    remember(e,card());
    close();
  };
  show.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();
    select(e.key==='Home'?0:e.key==='End'?list.length*2-1:frame+(e.key==='ArrowRight'?1:-1));
  });
  let down=null,dragged=false;
  stage.addEventListener('touchcancel',()=>{down=null});
  stage.addEventListener('touchstart',e=>{dragged=false;down=e.touches.length===1?e.touches[0]:null},{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!down)return;
    const x=e.changedTouches[0].clientX-down.clientX,y=e.changedTouches[0].clientY-down.clientY;
    down=null;
    if(Math.abs(x)>40&&Math.abs(x)>1.35*Math.abs(y)){
      dragged=true;
      if(e.cancelable)e.preventDefault();
      select(frame+(x<0?1:-1));
    }
  },{passive:false});
  phone.onclick=e=>{
    if(dragged&&e.detail){dragged=false;return}
    if(!ready)return;
    playing(false);
    const large=zoom.querySelector('img');
    large.alt=phone.querySelector('img').alt;
    large.src=phone.querySelector('img').src;
    zoom.showModal();
    zoom.scrollTop=0;
  };
  zoom.onclick=e=>{if(e.target===zoom||e.target.tagName==='IMG')zoom.close()};
  zoom.onclose=()=>zoom.querySelector('img').removeAttribute('src');
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&show.open)playing(false)});
  reduce.addEventListener('change',()=>{if(reduce.matches&&show.open)playing(false)});
  cards.forEach(item=>{
    const b=document.createElement('button');
    b.className='inspect';
    b.type='button';
    b.setAttribute('aria-haspopup','dialog');
    b.setAttribute('aria-controls','show');
    b.setAttribute('aria-label',(english ? "View mobile screens for “" : 'Посмотреть экраны проекта «')+name(item)+(english?'”':'»'));
    b.title=(english ? "Zoom in on mobile screens" : 'Увеличить мобильные экраны');
    b.append(find('.enlarge-sign svg').cloneNode(true));
    b.onclick=()=>open(item,b);
    item.querySelector('.project-art').append(b);
  });
  const mobile=cinema.querySelector('.player-phone');
  mobile.hidden=false;
  mobile.onclick=()=>{
    const item=current();
    cinema.close();
    open(item,item.querySelector('.watch'));
  };
  const introLink=document.querySelector('.lead-reel');
  introLink?.addEventListener('click',e=>{
    if(!simple(e))return;
    e.preventDefault();
    open(null,introLink,true);
  });
  teaser.hidden=false;
  teaser.onclick=()=>open(null,teaser,true);
  const checkLink=()=>{if(fullLink())open(null,teaser,true)};
  window.addEventListener('hashchange',checkLink);
  checkLink();
}
