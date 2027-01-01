'use strict';
// The selected subjects and completed steps stay in this browser. No personal answers.
const navigatorAW = (() => {
 const subjects = [
  {
   key:'career', title:'Карьера', image:'career', date:'2026-12-28', next:'#consult/1',
   question:'Куда двигаться в работе?', description:'Какие результаты стоит показать руководителю или клиенту?',
   context:'В новогоднем прогнозе найдите фрагмент о работе и признании. Какое из своих достижений вы обычно оставляете за рамками разговора?',
   task:'Назовите свой вклад', instruction:'Запишите один результат, которым гордитесь. Продолжите фразу «Благодаря моей работе удалось…». Добавьте конкретный пример или цифру.',
   focus:'О чём стоит поговорить?', focusText:'Выберите человека, с которым хотели бы обсудить следующий шаг. Сформулируйте одну просьбу и назначьте себе день для разговора.',
   lines:['Какой свой успех','я недооцениваю?'], reminder:'Расскажите об одном результате своей работы тому, с кем хотите сделать следующий шаг.',
   more:'Обсудите с Мариной, что вам ближе сейчас — развитие в компании, частная практика или свой проект.',
   points:[[17,62],[34,50],[43,59],[54,34],[65,42],[82,21]],color:'#a0572c'
  },{
   key:'love', title:'Отношения', image:'family', date:'2026-12-14', next:'#consult/2',
   question:'Как услышать друг друга?',description:'Как начать разговор, который вы откладываете?',
   context:'Обратите внимание на то, как Марина описывает отношения и ценности. Что для вас особенно важно сейчас?',
   task:'Сформулируйте просьбу',instruction:'Вспомните одну невысказанную претензию. Попробуйте сказать о том, что вы чувствуете и чего хотите попросить, без обобщений «всегда» и «никогда».',
   focus:'О чём вы готовы спросить?',focusText:'Запишите один открытый вопрос, который поможет понять другого человека. Решите, когда вам обоим было бы удобно поговорить.',
   lines:['Что мне важно','сказать вслух?'],reminder:'Назовите свою потребность и превратите её в одну конкретную просьбу.',
   more:'На встрече с Мариной можно рассмотреть, как вы выбираете партнёра и какие ситуации повторяются в отношениях.',
   points:[[15,37],[31,25],[49,43],[67,23],[83,40],[70,55],[49,70],[29,53],[15,37]],color:'#9a4959'
  },{
   key:'year', title:'Планы на год', image:'time', date:'2026-12-21',next:'#consult/6',
   question:'Куда направить силы?',description:'Что оставить в прошлом году, а что продолжить?',
   context:'Марина предлагает оглянуться на прошедший год. Отметьте одну цель, которая осталась важной, даже когда планы изменились.',
   task:'Выберите один приоритет',instruction:'Закончите фразу «К концу года я хочу…». Представьте, по какому результату вы поймёте, что продвинулись. Оставьте только один такой признак.',
   focus:'Когда вы сверитесь с планом?',focusText:'Выберите действие, которое займёт до получаса. Отметьте в своём календаре дату первого шага и день, когда вы проверите результат.',
   lines:['Чему я хочу','дать время?'],reminder:'Выберите один приоритет. Найдите полчаса для первого шага и дату для проверки результата.',
   more:'В личном прогнозе Марина рассматривает ваш год по месяцам. Можно обсудить подходящие периоды для конкретных планов.',
   points:[[17,58],[27,36],[44,45],[54,24],[68,41],[81,52],[61,68],[44,45]],color:'#835933'
  },{
   key:'learn', title:'Астрология', image:'instrument',date:'2026-12-07', next:'#school/2',
   question:'Как читать прогноз?',description:'Как связать положение планет и авторскую трактовку?',
   context:'Найдите в тексте фрагмент о Венере и Плутоне. Марина разбирает их квадратуру — положение под углом около 90 градусов.',
   task:'Разделите факт и трактовку',instruction:'Разделите лист на две колонки. Слева выпишите дату и название аспекта. Справа перескажите своими словами, как Марина его объясняет.',
   focus:'Что хочется изучить дальше?',focusText:'Откройте подборку материалов о Венере. Выберите ещё один заголовок и сформулируйте вопрос, на который вы хотите найти ответ.',
   lines:['Что я замечаю','впервые?'],reminder:'Отделите дату и положение планет от их трактовки. Сформулируйте один новый вопрос.',
   more:'В записи лекции о цикле Венеры 2026 года можно разобрать примеры в своём темпе. Для просмотра карта не нужна. Для практической части понадобятся своя натальная карта и базовые навыки её чтения.',
   points:[[15,53],[31,36],[42,50],[36,66],[57,56],[61,29],[81,40],[71,61],[57,56],[42,50]],color:'#40598e'
  }
 ];
 // Only public titles and publication dates. Closed materials open on the member site.
 const examples={
  career:['2026-12-01','Какие результаты вы хотите закрепить в следующем месяце?'],
  love:['2026-09-12','С какой привычной ролью в отношениях вы готовы расстаться?'],
  year:['2026-12-16','Что в вашем плане зависит от вас, а для чего нужна помощь?'],
  learn:['2026-10-22','Как отличить общее описание аспекта от разбора конкретной карты?']
 };
 const key='aw-paths-v1';
 const find=k=>subjects.find(s=>s.key===k);
 const state=new Map();
 const entry=s=>state.get(s.key)||0;
 const number=s=>[1,2,4].filter(n=>(entry(s)&n)!==0).length;
 const active=()=>find(Array.from(state.keys()).at(-1));
 const get=()=>find(location.hash.split('/')[1]);
 // Someone can start with the practice. Keep going before returning to unread material.
 const missing=s=>(entry(s)===2?[2,0,1]:[0,1,2]).find(n=>(entry(s)&(1<<n))===0)??2;
 let durable=true;
 try{
  const stored=JSON.parse(localStorage.getItem(key)||'[]');
  if(Array.isArray(stored))for(const a of stored)if(Array.isArray(a)&&find(a[0])&&Number.isInteger(a[1])&&a[1]>=0&&a[1]<8)state.set(a[0],a[1]);
 }catch{durable=false}
 function store(s,bits){
  state.delete(s.key);if(bits!==null)state.set(s.key,bits);
  try{localStorage.setItem(key,JSON.stringify([...state]));durable=true}catch{durable=false}
 }
 function pathButton(){
  const s=active();
  return link(s?'#path/'+s.key:'#path',s?(entry(s)===7?'Мой маршрут':'Продолжить'):'Выбрать тему','btn gold main-go');
 }
 function mapIcon(s){
  return '<svg viewBox="0 0 100 90" class="skyline" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.2" points="'+s.points.join(' ')+'"/>'+
    s.points.map(([x,y],i)=>'<circle fill="currentColor" cx="'+x+'" cy="'+y+'" r="'+(i%3===1?3.9:2.5)+'"/>').join('')+'</svg>';
 }
 function choices(){
  return '<div class="path-choices">'+subjects.map(s=>
   '<a href="#path/'+s.key+'" class="topic-link">'+pic(s.image+'.webp','',false)+'<div class="topic-map">'+mapIcon(s)+'<span class="circle">'+icon('right')+'</span></div><div><h2>'+s.title+'</h2><p>'+s.description+'</p>'+
   (state.has(s.key)?'<small>Мой маршрут · '+number(s)+' из 3</small>':'')+'</div></a>'
  ).join('')+'</div>';
 }
 function picker(){
  return '<section class="wrap trail-picker">'+breadcrumbs('path')+
    '<div class="trail-heading"><h1>Что вас <em>волнует?</em></h1><p>Выберите тему. Внутри — открытый прогноз Марины, два задания и карточка недели для телефона. Начать можно бесплатно, без регистрации.</p></div>'+
    choices()+'<div class="path-more">'+link('#compare','Сравнить форматы и цены')+link('#mine','Сохранённые маршруты')+link('#month/21','Заглянуть в клуб')+'</div></section>';
 }
 function mine(){
  const cards=Array.from(state.keys()).reverse().map(k=>{
   const s=find(k),n=number(s);
   return '<a class="trail-mini" href="#path/'+s.key+'">'+pic(s.image+'.webp')+'<div><h3>'+s.title+'</h3><span>'+(n===3?'Готово · Карточка недели':'Выполнено '+n+' из 3')+'</span></div>'+icon('right')+'</a>';
  }).join('');
  return '<section class="mine-shelf trail-saved"><div class="sectionbar"><h2>Мои <em>маршруты</em></h2>'+link('#path',cards?'Выбрать ещё тему':'Выбрать тему')+'</div>'+
    (cards?'<div class="my-paths">'+cards+'</div>':'<p>Выберите тему, сохраните маршрут и возвращайтесь сюда за следующим шагом.</p>')+'</section>';
 }
 const progress=s=>'<span>'+number(s)+' из 3</span><div class="trail-meter">'+[1,2,4].map(b=>'<i class="'+(entry(s)&b?'lit':'')+'"></i>').join('')+'</div>';
 const saveText=s=>state.has(s.key)?icon('check')+'Сохранено'+(durable?'':' до перезагрузки'):icon('mark')+'Сохранить маршрут';
 function detail(s){
  const post=lib.find(a=>a.date===s.date&&a.access==='open');
  const [date,question]=examples[s.key];
  const example=lib.find(a=>a.date===date && a.access==='club');
  const practice=location.hash.split('/')[2]==='practice';
  const start=practice && !(entry(s)&2)?1:missing(s);
  if(!post)return picker();
  const product=s.key==='learn'?school[1]:consult[Number(s.next.split('/')[1])-1];
  const steps=[
   [post.title.split(': ').at(-1),'Открытый прогноз · '+editions[s.date][0],s.context,link(post.url,'Читать у Марины')+markButton(post)],
   [s.task,'Практика · 2 минуты',s.instruction,''],
   [s.focus,'Один шаг на неделю',s.focusText,s.key==='learn'?link('#library?topic=Венера','Подборка о Венере'):'']
  ];
  document.title=s.title+' · Мой маршрут — Astro Woman';
  return `<section class="wrap trail-detail">${breadcrumbs('path',s.title)}
   <div class="trail-layout"><div class="trail-plan">
   <div class="trail-bar">${kicker(s.title)}<a href="#path" class="inline">Сменить тему</a></div>
   <h1>${s.question}</h1>
   <div class="trail-bar controls"><div id="pathCount" aria-live="polite">${progress(s)}</div>
   <button id="keepPath" aria-pressed="${state.has(s.key)}">${saveText(s)}</button></div>
   <div class="trail-steps">${steps.map(([name,meta,description,to],index)=>
   `<details class="trail-step" ${index===start?'open':''}><summary><span class="trail-num"></span><span><small>${meta}</small><strong>${name}</strong></span>${icon('plus')}</summary>
    <div class="trail-body"><p>${description}</p>
    <div class="trail-links">${to}${practice&&index===1?'<button id="confirmRead" class="inline">Отметить прочтение</button>':''}<button class="trail-done" data-done="${index}"></button></div></div></details>`).join('')}</div>
   <p id="trailFoot"></p><div id="completePath" hidden>${icon('sparkle')} Все три шага пройдены. Сохраните карточку на неделю или выберите ещё одну тему.</div></div>
   <div class="trail-poster"><canvas width="1080" height="1512" id="poster" role="img" aria-label="${s.lines.join(' ')} ${s.reminder}"></canvas>
    <button class="btn" id="getCard">${icon('download')} Скачать карточку</button>
    <p>PNG · Для экрана телефона</p>
    <button id="weekReminder" class="inline">Напомнить через неделю</button></div></div>
   </section>
   <section class="panel"><div class="wrap pad">
    <div class="sectionbar trail-heading-next"><h2>Как <em>продолжить?</em></h2>${link('#compare','Сравнить все форматы')}</div>
    <div class="trail-next">
     <div>${kicker('Подписка · 35 € в месяц')}<h3>Astro Woman Club</h3>
      <p>Читайте прогнозы на месяц и задавайте Марине вопросы на закрытых эфирах. Общение участников продолжается в Telegram.</p>
      ${example?`<details class="trail-example"><summary>${pic('eclipse.webp')}<span>Пример из клуба<small>${h(example.title)}</small></span>${icon('plus')}</summary>
       <p>Вопрос для размышления</p><p>${question}</p>
       ${link(example.url,'Открыть по подписке')}</details>`:''}
      ${link('#club','Как устроен клуб','btn')}</div>
     <div>${kicker(s.key==='learn'?'Школа · Цена по запросу':'Личная встреча · '+product.price)}
      <h3>${h(product.title)}</h3><p>${s.more}</p>
      <p class="trail-length">${s.key==='learn'?'Лекция в записи':'Zoom · '+product.duration}</p>
      ${link(s.next,s.key==='learn'?'О программе':'О консультации','btn outline')}</div>
    </div>
    <div class="trail-extras"><a class="textlink" id="continueChat" href="bot.html#${s.key}">Продолжить в демо бота ${icon('right')}</a>${link('#mine','Моя страница')}</div>
   </div></section>`;
 }
 function reminder(s){
  const when=new Date();when.setDate(when.getDate()+7);when.setHours(12,0,0,0);
  const day=when.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
  modal('<h2 id="boxtitle">Вернуться к вопросу</h2><p>'+day+' в 12:00 по вашему времени. Скачайте файл и откройте его в календаре. Напоминание появится после импорта, если в календаре разрешены уведомления.</p><p>В событии будет ссылка на маршрут «'+s.title+'». Ваши отметки остаются в браузере.</p><div class="actions"><button class="btn" id="exportPath">Скачать .ics '+icon('download')+'</button><button id="dismissReminder" class="inline">Отмена</button></div>');
  byId('dismissReminder').onclick=()=>box.close();
  byId('exportPath').onclick=()=>{
   const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
   const start=stamp(when);
   const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Astro Woman//Practice//RU','BEGIN:VEVENT',
    'UID:path-'+s.key+'-'+start+'@astro-woman.local','DTSTAMP:'+stamp(new Date()),'DTSTART:'+start,
    'DURATION:PT10M','TRANSP:TRANSPARENT','SUMMARY:Astro Woman · Карточка недели',
    'DESCRIPTION:https://nastasya.space/demos/astro-woman/#path/'+s.key,
    'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:Astro Woman','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
   const url=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));
   const a=document.createElement('a');a.href=url;a.download='Astro-Woman-'+s.key+'-'+start.slice(0,8)+'.ics';
   document.body.append(a);a.click();a.remove();box.close();setTimeout(()=>URL.revokeObjectURL(url),30000);
   message('Откройте файл в календаре, чтобы добавить событие');
  };
 }
 function mount(){
  const s=get(),canvas=byId('poster');
  if(!s||!canvas)return;
  const button=byId('keepPath'),steps=all('.trail-step');
  function paint(){
   button.innerHTML=saveText(s);button.setAttribute('aria-pressed',String(state.has(s.key)));
   button.title=state.has(s.key)?'Убрать маршрут и отметки':'Сохранить маршрут';
   button.setAttribute('aria-label',button.title);
   byId('pathCount').innerHTML=progress(s);
   byId('trailFoot').textContent=durable?'Отметки сохраняются в разделе «Моё» в этом браузере. Ответы остаются у вас.':'Хранилище браузера недоступно. Отметки сохраняются до обновления страницы.';
   byId('completePath').hidden=entry(s)!==7;
   if(byId('confirmRead'))byId('confirmRead').hidden=!!(entry(s)&1);
   const next=entry(s)===7?'/reflect':['','/practice','/week'][missing(s)];
   byId('continueChat').href='bot.html#'+s.key+next;
   steps.forEach((step,i)=>{
    const done=!!(entry(s)&(1<<i));
    step.classList.toggle('is-done',done);
    step.querySelector('.trail-num').innerHTML=done?icon('check'):'0'+(i+1);
    const btn=step.querySelector('.trail-done');
    btn.setAttribute('aria-pressed',String(done));
    btn.textContent=done?'Снять отметку':i===0?'Прочитано':i===1?'Задание выполнено':'Завершить шаг';
   });
  }
  if(byId('confirmRead'))byId('confirmRead').onclick=()=>{
   store(s,entry(s)|1);paint();
   steps[1].querySelector('.trail-done').focus({preventScroll:true});
   message('Прогноз отмечен как прочитанный');
  };
  button.onclick=()=>{
   if(!state.has(s.key)){
     store(s,entry(s));paint();message(durable?'Маршрут сохранён в разделе «Моё»':'Сохранено до перезагрузки страницы');
   }else{
     modal('<h2 id="boxtitle">Убрать маршрут?</h2><p>Отметки по теме «'+s.title+'» исчезнут. Ваши закладки останутся.</p><div class="actions"><button id="eraseTrail" class="btn">Убрать маршрут</button><button class="inline" id="stayTrail">Отмена</button></div>');
     byId('stayTrail').onclick=()=>box.close();
     byId('eraseTrail').onclick=()=>{store(s,null);box.close();paint();message('Маршрут убран')};
   }
  };
  steps.forEach((step,i)=>{
   step.querySelector('.trail-done').onclick=()=>{
    const before=entry(s);
    store(s,before^(1<<i));paint();
    if(before&(1<<i))return;
    if(entry(s)===7){
     byId('completePath').scrollIntoView({block:'nearest'});message('Маршрут пройден');
    }else{
     const next=steps[missing(s)];step.open=false;next.open=true;
     next.querySelector('summary').focus({preventScroll:true});next.scrollIntoView({block:'nearest'});
    }
   };
  });
  paint();
  byId('weekReminder').onclick=()=>reminder(s);
  const dl=byId('getCard');
  const draw=()=>makeWeekCard(canvas,s);
  draw();
  const ready=document.fonts?Promise.all([document.fonts.load('500 91px CG','Я'),document.fonts.load('italic 500 91px CG','Я'),document.fonts.load('600 32px MR','Я')]).then(draw).catch(draw):Promise.resolve();
  dl.onclick=async()=>{
   await ready;
   const a=document.createElement('a');
   a.download='Astro-Woman-'+s.key+'-'+almanac.today()+'.png';
   a.href=canvas.toDataURL('image/png');document.body.append(a);a.click();a.remove();
  };
 }
 return {page:()=>get()?detail(get()):picker(),mount,mine,pathButton,active};
})();

// Locally drawn artwork for a phone. Every theme has its own sky, ridge and palette.
function makeWeekCard(canvas,s){
 const c=canvas.getContext('2d');
 if(!c)return;
 let seed=s.key.charCodeAt(1)*8873;
 const rnd=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const gold='#f4cd90',ink='#07131f',white='#fff9ec';
 const dot=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()};
 const line=(x,y,w,t,col)=>{c.fillStyle=col;c.fillRect(x,y,w,t)};
 const glow=(x,y,r,color)=>{
  const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,color);gr.addColorStop(1,color.slice(0,7)+'00');dot(x,y,r,gr);
 };
 const star=(x,y,a)=>{
  glow(x,y,a*2.7,'#e99651a6');
  c.beginPath();c.moveTo(x-a*.76,y);c.quadraticCurveTo(x,y,x,y-a);c.quadraticCurveTo(x,y,x+a*.76,y);
  c.quadraticCurveTo(x,y,x,y+a);c.quadraticCurveTo(x,y,x-a*.76,y);c.fillStyle='#ffefbc';c.fill();dot(x,y,a*.19,white);
 };
 const type=(str,y,font,color=white)=>{
  c.textAlign='center';c.font=font;c.fillStyle=color;c.fillText(str,540,y,950);
 };
 line(0,0,1080,1512,ink);c.save();c.beginPath();c.rect(0,0,1080,854);c.clip();
 glow(520,625,740,'#234860ed');glow(575,685,520,s.color+'eb');glow(540,663,280,'#ffc383bc');
 for(let i=0;i<1750;i++){
  const x=rnd()*1080,y=rnd()*690;
  dot(x,y,rnd()*1.9,'rgba(255,238,202,'+(.09+rnd()*.81)+')');
  if(i%71===0&&y>154)star(x,y,3+rnd()*6);
 }
 c.save();c.translate(540,648);
 c.strokeStyle='#fed49988';c.lineWidth=1.7;
 for(const r of [266,370,396,440]){c.beginPath();c.arc(0,0,r,Math.PI,Math.PI*2);c.stroke()}
 c.rotate(-Math.PI/2);
 for(let k=0;k<180;k++){line(0,-396,1.8,k%5===0?18:8,'#fed499b3');c.rotate(Math.PI/180)}
 c.restore();
 const points=s.points.map(([x,y])=>[145+7.9*x,200+4.25*y]);
 c.strokeStyle='#ffe5abc9';c.lineWidth=2;
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.stroke();
 points.forEach(([x,y],n)=>star(x,y,n%3===1?25:13));
 glow(540,630,164,'#ffc37fc0');dot(540,630,64,'#ffe8b3');
 for(let j=0;j<5;j++){
  let jitter=0;const f=rnd()*7;
  c.beginPath();c.moveTo(0,744);
  for(let x=0;x<=1080;x+=2){
   jitter=.93*jitter+(rnd()-.5)*8;
   const y=634+j*22-Math.abs(x-540)*(.19+j*.018)+jitter+Math.cos(f+x/96)*27+Math.sin(x/36+f)*10;
   c.lineTo(x,y);
  }
  c.lineTo(1080,744);c.closePath();c.fillStyle=['#b27c67','#7d5b58','#444151','#1e3040','#0b1c29'][j];c.fill();
 }
 const water=c.createLinearGradient(0,701,0,857);water.addColorStop(0,'#354955');water.addColorStop(1,ink);line(0,701,1080,158,water);
 for(let i=0;i<950;i++){
  const y=rnd(),x=540+(rnd()-.5)*(i%3===0?1150:150+y*280);
  c.globalAlpha=(1-y)**2*rnd()*.63;line(x,702+y*153,rnd()*39,1.5+rnd()*2,i%3===0?'#83b8ca':gold);
 }
 c.restore();
 c.globalAlpha=1;
 c.strokeStyle='#f7d59b80';c.lineWidth=2;c.strokeRect(32,32,1016,1448);
 star(540,88,16);
 type('A S T R O    W O M A N',149,'600 29px MR, sans-serif',gold);
 type(s.title.toUpperCase()+'    /    7 ДНЕЙ',925,'600 31px MR, sans-serif',gold);
 type(s.lines[0],1043,'500 94px CG, serif');
 type(s.lines[1],1138,'italic 500 99px CG, serif',gold);
 const parts=[];
 for(const word of s.reminder.split(' ')){
  c.font='400 38px MR, sans-serif';
  if(!parts.length||c.measureText(parts.at(-1)+' '+word).width>870)parts.push(word);
  else parts[parts.length-1]+=' '+word;
 }
 parts.forEach((part,i)=>type(part,1234+i*53,'400 38px MR, sans-serif'));
 const a=new Date(),b=new Date();b.setDate(b.getDate()+6);
 line(144,1420,165,1,'#e4be86aa');line(771,1420,165,1,'#e4be86aa');
 type(almanac.display(a)+' — '+almanac.display(b),1431,'500 38px CG, serif',gold);
}
