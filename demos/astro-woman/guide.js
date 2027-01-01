'use strict';
// The catalogue is the single source for the displayed range. Keep currencies separate.
function minimumPrice(group){
 const amount=item=>Number(item.price.replace(/[^0-9]/g,''));
 return group.reduce((best,item)=>amount(best)<=amount(item)?best:item).price;
}
function clubOffer(){
 const now=Date.now();
 return now>=Date.parse('2026-12-01T00:00:00+05:00')&&now<Date.parse('2027-01-01T00:00:00+05:00');
}
function compareFormats(){
 const promo=clubOffer();
 const formats=[
  ['club','Клуб','Прогнозы и эфиры','Для тех, кто хочет следить за событиями месяца и задавать вопросы на эфирах.','eclipse.webp','35 € в месяц','350 € за год'],
  ['school','Школа','Лекции в записи','Чтобы изучить одну тему в своём темпе. Доступность записи уточните у школы.','instrument.webp','Цена по запросу',''],
  ['consult','Консультации','Личная встреча','Чтобы обсудить с Мариной свою ситуацию и разобрать личную карту в Zoom.','chair.webp','от '+minimumPrice(consult),'за 1,5 часа']
 ];
 return `<section class="panel choices" id="compare"><div class="wrap pad">
 <div class="sectionbar"><div>${kicker('Сравнение форматов')}<h2>Что вам <em>подойдёт?</em></h2></div>
 <button class="textlink" data-start>Помочь с выбором ${icon('right')}</button></div>
 <div class="formats">${formats.map(([id,name,tag,desc,img,price,unit])=>
 `<a class="format" href="#${id}">
 <div class="format-image">${pic(img)}<span class="circle">${icon('right')}</span></div>
 <div class="format-copy"><small>${tag}</small><h3>${name}</h3><p>${desc}</p></div>
 <div class="basis"><strong>${price}</strong><span>${unit}</span></div></a>`).join('')}</div>
 <div class="compare-note"><p>${promo?'До 31 декабря 2026 года по промокоду первый месяц клуба стоит 29 €, первый год стоит 290 €. ':'В клубе действует подписка. '}Лекции и консультации оплачиваются отдельно.</p>
 ${link('#plans','Условия подписки')}</div></div></section>`;
}

// The date a recording is published can differ from the live meeting date.
const clubSchedule=[
 {day:1, post:'2026-12-01', kind:'Прогноз месяца', image:'eclipse.webp', action:'Выберите одну задачу на декабрь. Какую дату стоит отметить для проверки своих планов?'},
 {day:18,post:'2026-12-16',kind:'Запись эфира', image:'club4.webp', action:'Сравните первоначальный план с тем, что успели сделать. Какой вопрос вы бы задали Марине на встрече?'},
 {day:21,post:'2026-12-21',kind:'Прогноз недели', image:'compass.webp',action:'Загляните в открытый прогноз. Выберите одну цель, на которую у вас уже есть время и силы.'},
 {day:25,post:'2026-12-24',kind:'Запись эфира',image:'club3.webp', action:'Вернитесь к вопросу, с которого начали месяц. Что из декабрьских наблюдений стоит взять в январь?'}
];
function monthExample(){
 return `<section class="panel" id="month"><div class="wrap pad">
 <div class="sectionbar"><div>${kicker('Пример за декабрь 2026')}<h2>Месяц <em>в клубе</em></h2></div>${link('#plans','Сравнить тарифы')}</div>
 <div class="timeline" role="group" aria-label="Выберите день декабря">
 ${clubSchedule.map(({day,kind},i)=>`<button data-stop="${i}" aria-pressed="false" aria-controls="journey"><b>${day} <span>дек</span></b><small>${kind}</small></button>`).join('')}</div>
 <div id="journey" aria-live="polite" aria-atomic="true"></div>
 </div></section>`;
}
function showStop(index,update=false){
 const stage=byId('journey');
 if(!stage)return;
 const stop=clubSchedule[index] || clubSchedule[0];
 const post=lib.find(a=>a.date===stop.post);
 if(!post){stage.innerHTML=link('#library','Открыть библиотеку');return;}
 const active=clubSchedule.indexOf(stop), open=post.access==='open';
 const label=stop.kind+' · '+(open?'Без подписки':'Для участников клуба');
 const title=open?post.title.split(': ').at(-1):post.title;
 const cta=open?'Читать бесплатно':post.kind==='Эфиры'?'К записи в клубе':'К прогнозу в клубе';
 all('[data-stop]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.stop===active)));
 stage.innerHTML=`<div class="journey-art">${pic(stop.image,'',false)}${markButton(post)}</div>
 <div class="journey-copy"><div class="meta">${label}</div><h3>${h(title)}</h3>
 <p>${stop.action}</p><div class="actions">${link(post.url,cta,'btn')}${open?link('#path/year/practice','Практика по теме'):link('#month/21','Бесплатный пример')}</div></div>`;
 if(update){
   try{history.replaceState(null,'','#month/'+stop.day)}catch{}
 }
}
function mountMonth(){
 if(!byId('journey'))return;
 const day=Number(location.hash.split('/')[1]);
 showStop(clubSchedule.findIndex(s=>s.day===day));
 const buttons=all('[data-stop]');
 buttons.forEach((b,i)=>{
   b.onclick=()=>showStop(i,true);
   b.onkeydown=e=>{
     const n=buttons.length;
     const to={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
     if(Number.isInteger(to)){e.preventDefault();buttons[to].focus({preventScroll:true});showStop(to,true)}
   };
 });
}

// A shareable destination for a video description, without a login or a messenger.
function readingGuide(){
 const article=lib.find(a=>a.date==='2026-12-21' && a.access==='open');
 if(!article)return lead('guide','Прогнозы <em>Марины</em>','Откройте подборку прогнозов.')+'<div class="wrap pad">'+link('#forecasts','К открытым прогнозам')+'</div>';
 return `<div class="wrap guide-page">${breadcrumbs('guide')}
 <section class="guide-hero"><div>${kicker('Открытый прогноз на 21–27 декабря 2026')}
 <h1>Что взять с собой <em>в 2027 год?</em></h1>
 <p>Какие планы выдержали проверку временем? В прогнозе «Большие итоги и план на 2027 год» Марина предлагает оглянуться на прошедший год.</p>
 <div class="actions">${link(article.url,'Читать бесплатно','btn')}${markButton(article)}</div>
 <p class="read-hint">Статья откроется на сайте Марины. ${persist?'Закладка останется в этом браузере.':'Закладка доступна до перезагрузки страницы.'}</p></div>
 ${pic('compass.webp','',false)}</section></div>
 <section id="practice" class="panel"><div class="wrap pad reflection">
 <div>${kicker('Пример практики на две минуты')}<h2>Ваша цель <em>на год</em></h2></div>
 <div><p>Вспомните одну цель, которую вы ставили в январе. Что уже получилось? Какое действие вы сможете повторить на этой неделе?</p>
 <p>Запишите ответ у себя. Делиться им на сайте не нужно.</p>
 <div class="actions">${link('#path/year/practice','Выбрать один приоритет','btn')}${link('#month/18','Пример встречи в клубе')}</div></div></div></section>
 <div class="wrap pad guide-more"><h2>Куда дальше?</h2>${link('#compare','Сравнить форматы')}${link('#forecasts','Другие прогнозы')}${link('bot.html#yt','Пример диалога в боте')}</div>`;
}

// Questions are editorial examples. We only store the UI state in this dialog.
const questionsByFormat={
 consult:[
  ['Остаться в компании или начать своё дело?', 'Марина обсудит с вами профессиональные роли и условия, в которых вам легче работать. Финансовое решение остаётся за вами.'],
  ['Почему в отношениях повторяется похожая ситуация?', 'Разговор о ваших ожиданиях, потребностях и сценариях отношений. Если хочется разобрать конкретную пару, выберите «Совместимость партнёров».'],
  ['В чём мои сильные стороны?', 'Общий разбор натальной карты помогает сформулировать вопросы о характере, способностях и привычных ролях в семье.'],
  ['Как мы с партнёром влияем друг на друга?', 'В центре встречи две карты и взаимодействие в паре. Для разговора только о своих отношениях подойдёт «Любовь и семья».'],
  ['Не получается решить один вопрос. С чего начать?', 'Вы разберёте один конкретный вопрос, уже принятые решения и доступные варианты. Описывать ситуацию здесь не нужно.'],
  ['Как распределить планы на ближайший год?', 'Марина рассмотрит год с учётом вашей карты. Если интересуют общие события месяца, можно начать с открытого прогноза.']
 ],
 school:[
  ['Как разбирать Нептун в своей карте?', 'В записи Марина показывает, как рассматривать Нептун в домах, аспектах и транзитах.'],
  ['Хочу изучить ретроградную Венеру на примерах', 'В комплекте есть видеолекция и PDF с датами и схемами. Тема выпуска относится к циклу 2026 года.'],
  ['Что означает Чёрная Луна в моей карте?', 'Вебинар знакомит с положением Лилит в карте рождения. К записи прилагается презентация с практиками.']
 ]
};
function pickTopic(type,index){
 if(!['school','consult'].includes(type))return;
 const study=type==='school',group=study?school:consult,choices=questionsByFormat[type];
 const choice=choices[index],item=group[index];
 if(!choice||!item){
  modal(`<h2 id="boxtitle">${study?'Что хотите изучить?':'Что хотите обсудить?'}</h2>
    <p>${study?'Выберите тему, чтобы найти запись и уточнить её стоимость у школы.':'Выберите близкий вам вопрос. Личные данные и подробности ситуации не нужны.'}</p>
    ${choices.map(([q],i)=>`<button class="hit ask" data-match="${type}" data-option="${i}">${h(q)}${icon('right')}</button>`).join('')}
    ${link('#compare','Сравнить с другими форматами')}`);
 }else{
  modal(`<button class="inline" data-match="${type}">Другой вопрос</button>
   <img class="picked-cover" src="assets/${images[type][index]}" alt="">
   <small>${study?'Лекция в записи':'Личная встреча в Zoom · '+item.duration} · ${study?'Цена по запросу':item.price}</small>
   <h2 id="boxtitle">${h(item.title)}</h2><p>${choice[1]}</p>
   ${link('#'+type+'/'+(index+1),study?'Посмотреть программу':'Как проходит встреча','btn')}`);
 }
 const target=byId('boxtitle');target.tabIndex=-1;target.focus({preventScroll:true});
}

// Personal space is local to this browser. The members area stays on WordPress.
function minePage(){
 const phase=almanac.nextPhase(new Date()), date=phase&&almanac.iso(phase.date);
 const day=(new Date().getDay()+6)%7;
 return `<div class="wrap mine">
 ${breadcrumbs('mine')}
 <div class="mine-top"><div><h1>Моя <em>страница</em></h1>
 <p>${persist?'Закладки и практики хранятся в этом браузере.':'Браузер ограничил сохранение. Закладки доступны до перезагрузки страницы.'} Для материалов клуба войдите в кабинет на сайте Марины.</p></div>
 ${link(acct,'Войти в кабинет клуба')}</div>
 <section class="today">
 <div class="today-copy"><div class="kicker">Вопрос на сегодня · ${almanac.display(new Date())}</div>
 <h2>${practices[day][1]}</h2>${link('#week','Открыть «Мою неделю»')}</div>
 ${phase?`<a class="mine-phase" href="#calendar?date=${date}">${almanac.moon(date)}<div>
 <small>Ближайшая фаза</small><h3>${phase.name}</h3><p>${almanac.display(phase.date)} · ${almanac.time(phase.date)} по вашему времени</p>
 <span class="textlink">К календарю ${icon('right')}</span></div></a>`:link('#calendar','К лунному календарю')}</section>
 ${navigatorAW.mine()}
 <section class="mine-shelf"><div class="sectionbar"><h2>Мои <em>закладки</em></h2>${link('#bookmarks','Все закладки')}</div>
 <div id="latest" aria-live="polite"></div></section>
 <section class="mine-shelf"><div class="sectionbar"><h2>Сохранённые <em>практики</em></h2>${link('#week','Вся неделя')}</div>
 ${favoriteDays().map(d=>`<a class="practice-link" href="#week?day=${d}"><span>${practices[d][0]}</span><strong>${practices[d][1]}</strong>${icon('right')}</a>`).join('')||`<p>Сохраните день в разделе «Моя неделя». Здесь появится его вопрос.</p>`}</section>
 <section class="mine-shelf"><h2>Участникам <em>клуба</em></h2>
 <div class="member-links">${link(base+'club-main/','Материалы клуба')}${link('#events','Записи эфиров')}${link(acct+'subscriptions/','Моя подписка')}${link('#help','Помощь со входом')}</div></section></div>`;
}
function refreshMine(){
 const el=byId('latest');if(!el)return;
 const posts=Array.from(saved).reverse().map(u=>lib.find(p=>p.url===u)).filter(Boolean).slice(0,3);
 el.innerHTML=posts.length?posts.map(row).join(''):`
 <div class="shelf-empty"><p>Нажмите на значок закладки у прогноза или эфира. Здесь появятся три последних материала, которые вы сохранили.</p>
 ${link('#forecasts','Выбрать открытый прогноз')}</div>`;
}
let temporaryDays;
function favoriteDays(){
 if(temporaryDays)return temporaryDays.slice();
 try{
  const days=JSON.parse(localStorage.getItem(weekKey)||'[]');
  return Array.from(new Set(days.filter(n=>Number.isInteger(n)&&n>=0&&n<7))).sort((a,b)=>a-b);
 }catch{return []}
}
