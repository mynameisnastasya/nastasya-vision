'use strict';
// A decorative script must never block access to the catalogue.
const backdrop=typeof sky!=='undefined'?sky:{
 scene:()=>'<div class="sky static-sky" aria-hidden="true"><div class="firmament"></div><div class="static-portrait"></div></div>',
 mount:()=>{document.documentElement.classList.add('still');const motion=document.getElementById('motion');if(motion)motion.hidden=true;}
};
const $=s=>document.querySelector(s), byId=id=>document.getElementById(id);
const all=s=>Array.from(document.querySelectorAll(s));
const lib=window.AW_LIBRARY, consult=window.AW_CONSULT, school=window.AW_SCHOOL;
const base='https://astrowoman.me/', acct=base+'my-account/';
const openItems=lib.filter(a=>a.access==='open');
const paths={
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 right:'M3 12H21m-7-7 7 7-7 7',left:'M21 12H3m7 7-7-7 7-7',
 out:'M5 19 19 5M6 5H19V18',search:'M21 21l-5.5-5.5M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a8 6 0 0 1 16 0v1',
 mark:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-4.5L5 21Z',
 close:'M5 5l14 14M19 5 5 19',menu:'M2 8h20M2 16h20',down:'M6 9l6 6 6-6',
 play:'M6 3v18l14-9Z',plus:'M4 12h16M12 4v16',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3',
 sparkle:'M12 1C13 10 14 11 23 12 14 13 13 14 12 23 11 14 10 13 1 12 10 11 11 10 12 1Z',
 compass:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM16 8l-2.4 5.6L8 16l2.4-5.6Z',
 check:'m4 12 5 5 11-11'
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="'+(k==='sparkle'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';}
const h=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(href,text,cl='textlink')=>'<a class="'+cl+'" href="'+h(href)+'" '+(href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':'')+'>'+text+icon(href.startsWith('https:')?'out':'right')+'</a>';
const kicker=text=>'<div class="kicker">'+icon('sparkle')+text+'</div>';
const pic=(file,alt='',lazy=true)=>'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' src="assets/'+file+'" alt="'+h(alt)+'">';
const faq=items=>'<div class="faq">'+items.map(([q,a])=>'<details><summary>'+q+icon('plus')+'</summary><div>'+a+'</div></details>').join('')+'</div>';
const shortDate=s=>new Date(s+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}).replace(' г.','');
const images={school:['neptune.webp','venus.webp','lilith.webp'],consult:['career.webp','family.webp','identity.webp','match.webp','turning.webp','time.webp']};
const pages={path:'Мой маршрут',mine:'Моя страница',guide:'Итоги года',month:'Месяц в клубе',compare:'Сравнить форматы',calendar:'Лунный календарь',library:'Библиотека',club:'Astro Woman Club',school:'Школа',consult:'Консультации',about:'Марина Вергелес',bookmarks:'Закладки',help:'Вопросы и ответы',week:'Моя неделя',home:'Астрология с Мариной Вергелес'};
const tabs={path:'Карьера, отношения, планы на год, астрология',mine:'Закладки и сохранённые практики',guide:'После выпуска, открытый прогноз и практика',month:'Пример декабря, прогнозы и эфиры',compare:'Клуб, школа или консультация. Цены и отличия',calendar:'Фазы Луны, даты статей, напоминания',help:'Поддержка, оплата и доступ',bookmarks:'Сохранённые публикации',library:'Прогнозы и статьи',club:'Регулярная подписка',school:'Лекции и вебинары',consult:'Личные встречи',about:'Об авторе',week:'Личная карточка'};
const breadcrumbs=(page,extra='')=>'<div class="crumb"><a href="#home">Главная</a><span>/</span>'+(extra?'<a href="#'+page+'">'+pages[page]+'</a><span>/</span>'+h(extra):pages[page])+'</div>';
const lead=(page,title,desc,extra='')=>'<div class="pagehead wrap">'+breadcrumbs(page)+'<h1>'+title+'</h1><p>'+desc+'</p>'+extra+'</div>';
const questions={
 general:[
 ['С чего начать, если я здесь впервые?','Попробуйте открытый прогноз на неделю. Если хочется изучить одну тему, загляните в школу. Для регулярных разборов есть клуб, а конкретный вопрос можно обсудить с Мариной на личной встрече. <button class="inline" data-start>Помочь с выбором</button>'],
 ['Нужно ли разбираться в астрологии?','Для знакомства с прогнозами специальная подготовка не нужна. В некоторых практиках школы понадобится натальная карта и начальные навыки её чтения. Требования есть в описании программы.'],
 ['Чем отличаются клуб, школа и консультации?','В клубе по подписке выходят прогнозы и эфиры. В школе можно изучить отдельную тему по записи. Доступность программы уточните у Марины. На консультации Марина разбирает ваш личный запрос.'],
 ['Где найти купленные материалы?','За прогнозами и эфирами входите в <a href="'+acct+'">кабинет клуба</a>. Если не открывается купленная запись в GetCourse, напишите на <a href="mailto:info@astrowoman.me">info@astrowoman.me</a> с почты, указанной при заказе.']
 ],
 club:[
 ['Кому подойдёт клуб?','Если вы хотите следить за переменами в течение месяца и возвращаться к одному вопросу несколько раз, начните с прогноза. На эфире можно обсудить свои наблюдения с Мариной. Специальных знаний по астрологии не требуется.'],
 ['Что доступно после оформления подписки?','Вам откроются аналитические статьи и прогнозы, закрытые трансляции с вопросами и разборами карт, архив и сообщество клуба. Правила доступа смотрите в описании выбранного тарифа.'],
 ['Чем клуб отличается от открытых прогнозов?','В открытом прогнозе Марина описывает главные события недели. В клубе она разбирает более длинные периоды и обсуждает с участниками, как эти события соотносятся с работой, финансами и отношениями. <a href="#forecasts">Посмотреть открытые прогнозы</a>'],
 ['Где ссылка на ближайшую трансляцию?','Войдите в кабинет клуба и откройте анонс на сайте. Ссылка размещена внутри публикации для участников. Проверьте дату и часовой пояс. Некоторые встречи длятся 2–3 часа.'],
 ['Как попасть в закрытое сообщество?','Отдельный канал в Telegram нужен для вопросов и обсуждений. Если после оплаты приглашение не пришло, напишите на <a href="mailto:info@astrowoman.me">info@astrowoman.me</a>.'],
 ['Как проверить, будет ли следующее списание?','Откройте <a href="'+acct+'subscriptions/">«Подписки»</a> в кабинете. Если клуб доступен, но раздел пуст, подтвердите срок участия и автопродление через <a href="mailto:info@astrowoman.me">поддержку</a>. Не оформляйте вторую подписку, пока статус не прояснится.'],
 ['В какой валюте спишутся деньги?','По <a href="'+base+'dogovor-oferta/">оферте клуба</a> расчёт производится в казахстанских тенге через Robokassa.kz или Proeducation.kz. Цена в евро справочная. Сумма зависит от курса. На странице клуба также указано, что при оплате российской картой система дополнительно начисляет НДС 22%. Сверьте итог до оплаты.'],
 ['Как работают продление и отмена?','В оферте автопродление указано для Robokassa.kz. Следующее списание после акции проходит по стандартной цене. Отменить подписку можно в <a href="'+acct+'">кабинете</a> или через поддержку. Доступ останется до конца оплаченного срока.'],
 ['Деньги списались, но доступ не появился. Что делать?','Проверьте аккаунт, через который оформляли подписку. Не оплачивайте повторно. Напишите на <a href="mailto:info@astrowoman.me">info@astrowoman.me</a> и укажите время и номер заказа. Данные карты и пароль не нужны. Условия возврата при ошибке или двойном списании описаны в разделе 5 оферты.']
 ],
 school:[
 ['Покупка лекции оформляет подписку?','Нет. Каждая программа оплачивается один раз, отдельно от клуба. Стоимость и способ оплаты уточните у школы.'],
 ['Где посмотреть запись?','Если у вас уже есть заказ, проверьте ссылку в письме от GetCourse. Если запись не открывается, напишите на <a href="mailto:info@astrowoman.me">info@astrowoman.me</a> с адреса покупки. Повторно оплачивать её не нужно.'],
 ['Можно ли учиться с нуля?','Начните со знакомства с темой на лекции. Если в программе есть практика по личной карте, заранее посмотрите, понадобится ли её построить.']
 ],
 consult:[
 ['Как подобрать формат?','Чтобы понять свои сильные стороны, начните с «Личности и судьбы». Для конкретной ситуации есть «Решение проблемы», а для планирования — «Прогноз на год». Если сомневаетесь, <a href="https://t.me/MarinaVergeles">спросите Марину</a>.'],
 ['Что подготовить к встрече?','Сформулируйте свой вопрос. Для работы с натальной картой обычно нужны дата, точное время и место рождения. Если время неизвестно, обсудите с Мариной возможность уточнить его по событиям жизни или работать с космограммой.'],
 ['Как проходит запись?','Откройте описание подходящей консультации. На странице записи вы можете перейти в чат Марины и согласовать задачу, дату и оплату. Стандартная встреча длится 1,5 часа в Zoom.']
 ]
};
const savedKey='aw-public-bookmarks-v1';
let saved=new Set(),persist=true;
try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]').filter(u=>lib.some(a=>a.url===u)));}catch{persist=false;}
const markButton=a=>'<button class="icon mark" data-mark="'+lib.indexOf(a)+'" aria-pressed="'+saved.has(a.url)+'" aria-label="'+(saved.has(a.url)?'Убрать из закладок':'Сохранить в закладки')+'">'+icon('mark')+'</button>';
function updateBadge(){byId('saves').classList.toggle('has',saved.size>0);byId('saves').setAttribute('aria-label','Закладки, '+saved.size)}
let messageTimer;
function message(text){
 byId('toast').textContent=text;byId('toast').classList.add('seen');clearTimeout(messageTimer);
 messageTimer=setTimeout(()=>byId('toast').classList.remove('seen'),2600);
}
function bookmark(b){
 const a=lib[+b.dataset.mark];
 if(saved.has(a.url))saved.delete(a.url);else saved.add(a.url);
 try{localStorage.setItem(savedKey,JSON.stringify([...saved]));}catch{persist=false;}
 updateBadge();
 all('[data-mark="'+b.dataset.mark+'"]').forEach(btn=>{btn.setAttribute('aria-pressed',saved.has(a.url));btn.setAttribute('aria-label',saved.has(a.url)?'Убрать из закладок':'Сохранить в закладки')});
 message((saved.has(a.url)?'В закладках':'Убрано из закладок')+(persist?'':' · до перезагрузки страницы'));
 if(route()==='bookmarks')listResults();
 if(route()==='mine'){
   const before=all('#latest [data-mark]').indexOf(b);
   refreshMine();
   const links=all('#latest [data-mark]');
   (links[Math.min(before,links.length-1)]||$('#latest a'))?.focus({preventScroll:true});
 }
}
const editions = {
 '2026-12-28':['28 декабря 2026 — 7 января 2027','door','2027-01-07'],
 '2026-12-21':['21–27 декабря 2026','compass','2026-12-27'],
 '2026-12-14':['14–20 декабря 2026','moon','2026-12-20'],
 '2026-12-07':['7–13 декабря 2026','road','2026-12-13']
};
const themeByDate={'2026-12-28':'career','2026-12-21':'year','2026-12-14':'love','2026-12-07':'learn'};
function forecast(a,front=false){
 const [period,cover]=editions[a.date];
 const title=h(a.title.split(': ').at(-1));
 return `<article class="issue ${front?'feature':'prior'}">
 <a class="issue-art" href="${h(a.url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${pic(cover+'.webp')}</a>
 <div class="issue-text"><span class="meta">${period}</span><h3>${link(a.url,title,'issue-name')}</h3>
 ${front?'<p>Как оценить свои достижения и что взять с собой в новый год? Марина разбирает период от зимнего солнцестояния до январского новолуния.</p>':''}
 ${link('#path/'+themeByDate[a.date]+'/practice',front?'Перейти к практике':'Практика','textlink issue-activity')}</div>${markButton(a)}</article>`;
}
function shelf(){
 const issues=openItems.filter(a=>editions[a.date]);
 return `<section class="wrap pad forecast" id="forecasts">
 <div class="sectionbar"><div>${kicker('Без подписки')}<h2>Открытые <em>прогнозы</em></h2></div>${link('#library','Вся библиотека · '+lib.length)}</div>
 <div class="edition">${forecast(issues[0],true)}<div class="back-issues">${issues.slice(1).map(i=>forecast(i)).join('')}</div></div>
 <div class="reading-note"><span>Хотите подвести итоги года?</span>${link('#guide','Прогноз и практика на две минуты')}</div></section>`;
}
function home(){
 const a=openItems.find(item=>editions[item.date]), until=editions[a.date][2];
 const active=Date.now()>=Date.parse(a.date+'T00:00:00+05:00')&&Date.now()<=Date.parse(until+'T23:59:59+05:00');
 const chosen=navigatorAW.active();
 const today=almanac.today();
 return `<section class="hero">${backdrop.scene()}
 <div class="wrap copy">
 ${kicker('Астрология с Мариной Вергелес')}
 <h1><span>Навигация</span> <em>во времени</em></h1>
 <p>${chosen?'Вы выбрали тему «'+chosen.title+'». Вернитесь к своим шагам или сохраните карточку недели.':'Работа, отношения или планы на год? Выберите тему и получите открытый прогноз и карточку на неделю.'}</p>
 <div class="actions">${navigatorAW.pathButton()}${chosen?link('#path','Сменить тему','faint'):link(a.url,active?'Читать прогноз':'К прогнозу','faint')}</div>
 </div>
 <div class="wrap deck">
 <a class="decklink" href="#forecasts" aria-label="К открытым прогнозам"><span class="circle">${icon('down')}</span>К прогнозам</a>
 <div class="quick"><a class="sky-date" href="#calendar">${today===almanac.clamp(today)?almanac.moon(today):''}<span><strong>Лунный календарь</strong> <span>· ${almanac.display(new Date())}</span></span></a>
 <button class="faint" data-start>${icon('compass')}С чего начать</button></div>
 <button class="icon" id="motion" aria-label="Остановить анимацию"></button>
 </div></section>
 ${shelf()}
 ${compareFormats()}
 ${lunarFeature()}
 <section class="wrap pad bio">${pic('home7.jpeg','Марина Вергелес')}<div>${kicker('Автор Astro Woman')}<h2>Марина <em>Вергелес</em></h2>
 <p>Практикующий астролог и журналист. С 2012 года Марина развивает Astro Woman, пишет прогнозы и объясняет, как соотнести общие астрологические циклы с личными вопросами.</p>
 <p>В работе с клиентами она рассматривает периоды роста, стабилизации и перемен в карьере, отношениях и личных планах.</p>
 ${link('#about','Об авторе и методе','btn')}</div></section>
 <section class="wrap splitfaq pad frontier"><div><h2>Частые вопросы</h2>${link('#help','Все ответы')}</div>${faq(questions.general)}</section>`;
}
function lunarFeature(){
 const phase=almanac.nextPhase(new Date());
 if(!phase || almanac.today()<'2026-01-01')return '';
 const when=almanac.iso(phase.date);
 return `<section class="observatory"><div class="wrap">
 <div class="watch">${almanac.moon(when)}</div>
 <div class="phase-summary">${kicker('Ближайшая фаза Луны')}<h2>${phase.name}</h2>
 <p>${shortDate(when)} · ${almanac.time(phase.date)} по вашему времени</p></div>
 ${link('#calendar?date='+when,'Открыть календарь','btn gold')}
 </div></section>`;
}
const reviewData={
 club:[['Елена Лобачева','Благодаря Вам я стала осознавать закономерности происходящего, выстроились логичные цепочки взаимосвязи всего со всем.','elena-lobacheva'],['Татьяна','Каждое видео — это библиотека знаний для меня, а я далеко не новичок в астрологии.','tatyana'],['Лилия Исакова','Я училась прогнозированию, но только после Ваших обучающих программ, статей на сайте, стала понимать объемнее эту тему.','liliya-isakova'],['Оля','Я познакомилась с Мариной и ее прогнозами через ее сайт Astrowoman.me.','olya']],
 school:[['Елена Голубева','Марина, искренне благодарю вас за вебинар по Лилит.','elena-golubeva'],['Ольга Шураева','Марина, огромная вам благодарность за вебинар по работе с тенью! Нашла наконец то, что помогает достигать любых высот.','olga-shuraeva'],['Елена Меньшикова','Сейчас есть понимание, куда двигаться, уверенность в том, что я все делаю правильно.','elena-menshikova'],['Nataliya','Марина, с такой любовью Вы говорите о Нептуне, очень вдохновляет, сердечное спасибо от нептунианки, как приятно понимать, что обладаешь даром, сокровищем, а не прибабахом, как обычно с детства воспринимают малахольность легкой и средней тяжести.','nataliya']],
 consult:[['Olga','Я получила не только профессиональный взгляд астролога, но и разговор с человеком глубоким, многогранным, мыслящим за рамками шаблонов.','olga'],['Anna','Мне с вами было очень комфортно взаимодействовать, словно мы не впервые общаемся, а уже создали кучу совместных проектов.','anna']],
 about:[['Вероника Музыка','Переслушиваю консультации и всегда нахожу что-то новое, действую по рекомендациям и вижу много положительных изменений.','veronika-muzyka'],['Olga Bronmo','Ваша преданность астрологии и великолепные знания стали источником вдохновения и света для многих, кто ищет свой путь и самопонимание.','olga-bronmo'],['明津美ちゃん','Благодаря Вашим подсказкам я смогла укрепить связи с семьёй и наметить дальнейший путь.','%e6%98%8e%e6%b4%a5%e7%be%8e%e3%81%a1%e3%82%83%e3%82%93']]
};
function reviews(key){
 return '<section class="panel"><div class="wrap pad review"><div class="sectionbar"><h2>Отзывы '+({club:'участников',school:'учеников',consult:'о консультациях',about:'о проекте'})[key]+'</h2><div class="arrows"><button class="circle" data-turn="-1" aria-label="Предыдущий отзыв">'+icon('left')+'</button><button class="circle" data-turn="1" aria-label="Следующий отзыв">'+icon('right')+'</button></div></div><div data-reviews="'+key+'" aria-live="polite"></div></div></section>';
}
function showReview(n){
 const b=$('[data-reviews]'),rows=reviewData[b.dataset.reviews],i=(n+rows.length)%rows.length;
 const [name,txt,slug]=rows[i];b.dataset.current=i;
 b.innerHTML='<blockquote>«'+txt+'»</blockquote><div class="bar"><strong>'+name+'</strong>'+ link(base+'testimonial/'+slug+'/','Весь отзыв')+'</div>';
}
const bottomFAQ=k=>'<section class="wrap pad splitfaq"><div><h2>Вопросы и ответы</h2>'+link('#help','Все вопросы')+'</div>'+faq(questions[k])+'</section>';
function clubPage(){
 const promo=clubOffer();
 const price=(year,standard,offer)=>`<div class="rate"><h3>${year?'Год':'Месяц'}</h3>
 <div class="price">${promo?offer:standard} € ${promo?'<s>'+standard+' €</s>':''}</div>
 ${promo?'<div class="code">Промокод <strong>CLUB'+offer+'</strong></div>':''}
 <p class="pay-period">${year?'Оплата за весь год сразу. В пересчёте на месяц — '+((promo?offer:standard)/12).toFixed(2).replace('.',',')+' €.':'Месяц, чтобы познакомиться с клубом и задать вопрос на эфире.'}</p>
 ${promo?`<p>При продлении — ${standard} € ${year?'в год':'в месяц'}.</p>`:''}</div>`;
 const events=[['25 декабря','2026-12-24','club3.webp'],['18 декабря','2026-12-16','club4.webp'],['25 ноября','2026-11-25','club5.webp'],['18 ноября','2026-11-17','club6.webp']];
 return `<section class="club-sky"><div class="wrap">${breadcrumbs('club')}
 <div class="club-cover" aria-hidden="true"><div class="solar"></div></div>
 <div class="club-intro">${kicker('35 € в месяц · 350 € за год')}<h1>Astro Woman <em>Club</em></h1>
 <p>Прогнозы на месяц, закрытые эфиры с ответами Марины и более 300 материалов на сайте. В Telegram можно обсудить их с участниками.</p>
 <div class="actions"><a href="#month" class="btn gold">Пример месяца ${icon('down')}</a> <a href="#plans" class="textlink">Тарифы ${icon('down')}</a>${link(base+'club-main/','Я в клубе')}</div></div>
 </div></section>
 <div class="wrap member-links">${link('#library?type=Месяц','Прогнозы месяца')}${link('#events','Записи эфиров')}${link('#calendar','Лунный календарь')}${link(acct,'Мой кабинет')}</div>
 ${monthExample()}
 <section class="wrap pad" id="events"><div class="sectionbar"><h2>Прошедшие эфиры</h2>${link('#library?type=Эфиры','Архив эфиров')}</div><div class="events">${events.map(([when,date,img])=>{
 const item=lib.find(a=>a.date===date&&a.kind==='Эфиры');
 return '<a class="event" target="_blank" rel="noopener" href="'+h(item.url)+'">'+pic(img)+'<div><small>'+when+' 2026 · Клуб</small><h3>'+h(item.title)+'</h3></div>'+icon('out')+'</a>';
 }).join('')}</div><div class="actions">${link(base+'club-main/','Материалы клуба')}<a class="textlink" href="assets/club2.png" target="_blank" rel="noopener">Архив программы за декабрь 2026 ${icon('out')}</a></div></section>
 <section id="plans" class="dark"><div class="wrap pad"><h2>Подписка на клуб</h2>
 <p>В обоих тарифах есть прогнозы, эфиры, ответы Марины и общение с участниками.</p>
 <div class="rates">${price(false,35,29)}${price(true,350,290)}</div>
 <p><strong>При базовых тарифах годовая подписка экономит 70 €.</strong> Двенадцать месяцев по базовому тарифу стоят 420 €.</p>
 ${promo?'<p>С 1 по 31 декабря 2026 года введите промокод при оформлении на сайте. Скидка действует только в первый период.</p>':''}
 <div class="before-pay"><div><h3>Перед оплатой</h3>
 <p>Платёж проходит в тенге по курсу на дату оплаты. Цены в евро даны для ориентира. Клуб указывает, что для российских карт добавляется НДС 22%.</p>
 <p>В <a href="${base}dogovor-oferta/">оферте</a> указано автопродление через Robokassa.kz. Его можно отключить в <a href="${acct}subscriptions/">кабинете</a>. Доступ сохранится до конца оплаченного срока.</p></div>
 <div>${link(base+'club/#price','К тарифам на сайте клуба','btn gold')}<p>Выберите срок на сайте Марины и проверьте итоговую сумму до оплаты.</p></div></div>
 <p>Клуб открывается, а подписка не отображается? Уточните срок доступа и следующее списание в <a href="mailto:info@astrowoman.me">службе поддержки</a> до повторной покупки.</p></div></section>
 ${bottomFAQ('club')}${reviews('club')}`;
}
function catalogue(k){
 const isSchool=k==='school', data=isSchool?school:consult;
 return lead(k,isSchool?'Astro Woman <em>School</em>':'Личные <em>консультации</em>',isSchool?'Лекции и практические вебинары Марины Вергелес в записи. Выберите тему, чтобы узнать программу и запросить у школы цену и срок доступа.':'Выберите, что хотите обсудить с Мариной. Встречи проходят в Zoom. Время и формат вы согласуете с Мариной до оплаты.',`<div class="picker-row"><button class="btn" data-match="${k}">${isSchool?'Подобрать лекцию':'Выбрать по вопросу'} ${icon('compass')}</button>${link('#compare','Сравнить форматы')}</div>`)+
 '<section class="wrap grid products">'+data.map((item,i)=>`<a class="product" href="#${k}/${i+1}">
 <div class="photobox" style="view-transition-name:cover-${k}-${i}">${pic(images[k][i])}</div><div class="bar"><small>${isSchool?'В записи':'Zoom · '+item.duration}</small><strong>${isSchool?'Цена по запросу':item.price}</strong></div>
 <h2 class="title3">${h(item.title)}</h2><p>${h(item.subtitle)}</p><span class="textlink">${isSchool?'Что в программе':'Как проходит встреча'} ${icon('right')}</span></a>`).join('')+'</section>'+
 '<div class="wrap noteRow"><p>'+(isSchool?'Лекции не входят в подписку на клуб. Если вы уже купили запись и не можете её открыть, напишите на info@astrowoman.me.':'Цены указаны в евро. Платёж проходит в тенге по курсу банка. Сумму уточните при записи.')+'</p>'+link(base+(isSchool?'astro-woman-school/':'consult/'),'Раздел на сайте Марины')+'</div>'+
 reviews(k)+bottomFAQ(k);
}
function detail(k,i){
 const isSchool=k==='school',item=(isSchool?school:consult)[i];
 if(!item)return catalogue(k);
 document.title=item.title+' — Astro Woman';
 return `<div class="wrap">${breadcrumbs(k,item.title)}
 <section class="split intro detail"><div>${kicker(isSchool?'Видеозапись':'Zoom · '+item.duration)}<h1>${h(item.title)}</h1><p>${h(item.summary)}</p>
 <div class="actions">${isSchool?'<button class="btn" data-school="'+i+'">Уточнить цену и доступ '+icon('right')+'</button>':'<strong class="money">'+item.price+'</strong><button class="btn" data-enquire="'+i+'">Предложить время '+icon('right')+'</button>'}</div>
 ${isSchool?'<p class="request-note">Запись не входит в подписку на клуб. Школа подтвердит стоимость и срок доступа по почте.</p>':'<div class="handoff">'+link(item.url,'Записаться на сайте Марины')+'</div>'}</div><img src="assets/${images[k][i]}" alt="" fetchpriority="high" style="view-transition-name:cover-${k}-${i}"></section>
 <section class="pad frontier splitfaq"><h2>${isSchool?'Что в программе':'Что входит'}</h2><ul class="checks">${item.includes.map(s=>'<li>'+icon('check')+h(s)+'</li>').join('')}</ul></section>
 <section class="pad frontier splitfaq"><div><h2>Полезно знать</h2>${link('#'+k,isSchool?'Все программы':'Все консультации')}</div>${faq(item.details.map(({q,a})=>[h(q),h(a)]))}</section></div>`;
}
function aboutPage(){
 return `<div class="wrap">${breadcrumbs('about')}
 <section class="split intro"><div>${kicker('Основатель Astro Woman')}<h1>Марина <em>Вергелес</em></h1>
 <p>Астролог, журналист и автор Astro Woman. Марина развивает проект с 2012 года. В центре её работы — вопрос о том, когда начинать новое, когда укреплять уже созданное и когда менять направление.</p>
 ${link('#consult','Выбрать консультацию','btn')}</div>${pic('author1.webp','Марина Вергелес',false)}</section></div>
 <section class="panel"><div class="wrap stats">${[['10+','лет практики'],['3 500+','консультаций'],['300+','авторских статей'],['3 млн+','просмотров на YouTube']].map(([n,t])=>'<div><span>'+n+'</span>'+t+'</div>').join('')}</div></section>
 <div class="wrap"><section class="pad bio">${pic('club1.jpeg','Марина Вергелес у моря')}<div><h2>Путь и подход</h2>
 <p>Марина окончила Литературный институт имени А. М. Горького, работала журналистом и занимала руководящие должности в Independent Media и Shkulev Holding. Состоит в Союзе писателей Москвы.</p>
 <p>Изучала позитивную психологию на курсе Пенсильванского университета, посвящённом модели PERMA. Эта модель рассматривает эмоции, вовлечённость, отношения, смысл и достижения.</p>
 <p>У Марины учились сотни слушателей Astro Woman School. В своих прогнозах она сопоставляет долгие астрологические циклы с событиями года, месяца и недели. В клубе она публикует разборы, в школе учит работать с картой, на личных встречах обсуждает работу, деньги и отношения.</p>
 ${link(base+'marinavergeles/','Биография и сертификат')}</div></section></div>${reviews('about')}${bottomFAQ('general')}`;
}
function helpPage(){
 return lead('help','Вопросы <em>и ответы</em>','Разобраться в форматах, найти материалы после оплаты или связаться с поддержкой.')+
 '<div class="wrap">'+Object.entries(questions).map(([k,items])=>'<section class="frontier pad splitfaq"><h2>'+({general:'Начало',club:'Клуб',school:'Школа',consult:'Консультации'})[k]+'</h2>'+faq(items)+'</section>').join('')+
 '<div class="noteRow">Нужна помощь? '+link('mailto:info@astrowoman.me','info@astrowoman.me')+'</div></div>';
}
function weekPage(){
 return lead('week','Моя <em>неделя</em>','Один вопрос для каждого дня. Сохраните практики, к которым хочется вернуться.')+
 `<section class="wrap gridweek">
 <div class="calendar"><div class="bar"><strong>Карточка недели</strong><button id="saved" class="inline" aria-pressed="false">Сохранённые</button></div>
 <div id="days" aria-label="Выбор дня"></div>
 <div id="dayView" aria-live="polite"><small id="practiceDate"></small><h2 class="title3" id="question"></h2><p id="practice"></p></div>
 <button class="btn" id="save"></button></div>
 <div class="weektext">${kicker('Практика на каждый день')}<h2 class="title3">Ваши ориентиры</h2><p class="note">Здесь собраны вопросы для самостоятельной работы. Выбранные практики и закладки остаются в этом браузере. Натальная карта не рассчитывается.</p>
 ${link('#path','Маршрут и карточка недели')}${link('#calendar','Открыть лунный календарь')}${link('#mine','Моя страница')}${link('bot.html','Попробовать макет бота')}${link('#consult/6','Личный прогноз на год')}</div></section>`;
}
const practices=[
 ['Пн','Что важнее всего на этой неделе?','Оставьте в списке одно дело, которое хочется завершить к пятнице. Выделите для него полчаса сегодня.'],
 ['Вт','На что уже хватает сил?','Вспомните задачу, которую вы откладываете. Выберите часть, с которой можете справиться за десять минут.'],
 ['Ср','Чей совет вам пригодится?','Сформулируйте один вопрос к человеку, которому доверяете. Запишите, что хотите понять из его ответа.'],
 ['Чт','Что можно упростить?','Перечитайте планы на оставшиеся дни. Освободите время для главного дела, убрав один необязательный пункт.'],
 ['Пт','Что получилось на этой неделе?','Назовите один результат и отметьте, какие действия помогли к нему прийти. Что из этого стоит повторить?'],
 ['Сб','Как вы восстанавливаете силы?','Оставьте час без заранее составленного плана. Вечером отметьте, что помогло отдохнуть.'],
 ['Вс','Что взять с собой в новую неделю?','Вернитесь к записям за семь дней. Выберите одно наблюдение, которое важно сохранить.']
];
const weekKey='astro-woman-week-v1';
function weekSetup(){
const preferred=new URLSearchParams(location.hash.split('?')[1]).get('day');
let favorites=favoriteDays(),day=/^[0-6]$/.test(preferred)?Number(preferred):(new Date().getDay()+6)%7,only=false;
function draw() {
  if(only&&!favorites.includes(day)) day=favorites[0]??0;
  const empty=only&&!favorites.length;
  byId('days').replaceChildren();
  practices.forEach(([title],i)=>{
    if(only&&!favorites.includes(i)) return;
    const b=document.createElement('button');
    b.textContent=title;
    b.classList.toggle('favorite',favorites.includes(i));
    b.setAttribute('aria-pressed',String(i===day));
    b.setAttribute('aria-label',title+(favorites.includes(i)?', сохранено':''));
    b.onclick=()=>{day=i;draw();byId('days').querySelector('[aria-pressed=true]').focus({preventScroll:true});};
    byId('days').append(b);
  });
  const selected=new Date();
  selected.setDate(selected.getDate()-(selected.getDay()+6)%7+day);
  byId('practiceDate').textContent=empty?'':almanac.display(selected);
  byId('question').textContent=empty?'Пока ничего нет':practices[day][1];
  byId('practice').textContent=empty?'Выберите день и сохраните практику, чтобы вернуться к ней позже.':practices[day][2];
  byId('save').textContent=empty?'Показать неделю':favorites.includes(day)?'Убрать из сохранённых':'Сохранить день +';
  byId('saved').textContent=only?'Вся неделя':'Сохранённые · '+favorites.length;
  byId('saved').setAttribute('aria-pressed',String(only));
}
byId('saved').onclick=()=>{only=!only;draw()};
byId('save').onclick=()=>{
  if(only&&!favorites.length){only=false;draw();return;}
  favorites=favorites.includes(day)?favorites.filter(i=>i!==day):[...favorites,day];
  try {localStorage.setItem(weekKey,JSON.stringify(favorites))} catch{temporaryDays=favorites.slice();persist=false;document.querySelector('.weektext .note').textContent='В этом браузере сохранение доступно только до обновления страницы. Это пример без расчёта натальной карты.'}
  draw();
};
draw();
}
const clean=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/gi,' ').trim();
const matches=(text,q)=>clean(q).split(' ').every(term=>clean(text).includes(term));
const labels={club:'В клубе',open:'Открыто',unknown:'Уточнить доступ'};
const searchBox=(id,label)=>'<label class="searchbox">'+icon('search')+'<input id="'+id+'" type="search" aria-label="'+label+'" placeholder="'+label+'" maxlength="100"></label>';
function row(a){
 return `<article class="row">
 <div class="info"><span>${shortDate(a.date)}</span><span>${a.kind}</span></div>
 <a href="${h(a.url)}" target="_blank" rel="noopener" class="liblink">${h(a.title)} ${icon('out')}</a>
 <span class="access">${a.access==='club'?icon('lock'):''}${labels[a.access]}</span>${markButton(a)}</article>`;
}
const topicList=[...new Set(lib.flatMap(a=>a.topics))].filter(t=>!['Неделя','Месяц','Год','Эфиры'].includes(t)).sort((a,b)=>a.localeCompare(b,'ru'));
const years=[...new Set(lib.map(a=>a.date.slice(0,4)))];
function options(items){return items.map(t=>'<option>'+h(t)+'</option>').join('')}
function libraryPage(bookmarks){
 const title=bookmarks?'Закладки':'Библиотека';
 return lead(bookmarks?'bookmarks':'library',title,bookmarks?'Отмеченные публикации в этом браузере.':'Прогнозы, статьи и эфиры за 2016–2026 годы. Полные материалы открываются на сайте Марины. Для части публикаций понадобится подписка.')+
 `<div class="wrap archive">
 <div class="bar toolrow">${searchBox('q','Поиск по названию или теме')}${link('#calendar','Календарь')}${link(bookmarks?'#library':'#bookmarks',bookmarks?'Вся библиотека':'Мои закладки')}</div>
 <div class="filters"><select id="type" aria-label="Тип публикации"><option value="">Все форматы</option>${options(['Неделя','Месяц','Год','Эфиры','Статьи'])}</select><select id="topic" aria-label="Тема"><option value="">Все темы</option>${options(topicList)}</select>
 <select id="year" aria-label="Год публикации"><option value="">Все годы</option>${options(years)}</select>
 <select id="access" aria-label="Доступ"><option value="">Любой доступ</option><option value="open">Открытые прогнозы</option><option value="club">В клубе</option><option value="unknown">Уточнить на сайте</option></select>
 <button id="reset" class="inline">Сбросить</button></div>
 <div class="bar count"><span role="status" id="count"></span><button class="sort" id="sort"></button></div>
 <div id="results"></div>
 <div id="pagination"></div></div>
 ${bookmarks?'':videoBlock()}`;
}
function videoBlock(){
 return '<section class="panel"><div class="wrap pad"><div class="sectionbar"><h2>Открытые видео</h2>'+link('https://www.youtube.com/c/AstroWoman','Канал Марины')+'</div><div class="grid videos">'+
 [['xkeAwcJNvQ0','school2.webp'],['3Me_c-rme6w','school3.webp'],['W-c4A_-XtNo','school4.webp']].map(([id,poster],i)=>
 '<a class="video" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener noreferrer"><div class="videopic">'+pic(poster)+'<span>'+icon('play')+'</span></div><div class="textlink">Прогноз 0'+(i+1)+' · YouTube '+icon('out')+'</div></a>').join('')+'</div></div></section>';
}
let page=1,reverse=false;
const filters=['q','type','year','topic','access'];
function listResults(){
 const isSaved=route()==='bookmarks';
 const {q,type,year,topic,access}=Object.fromEntries(filters.map(k=>[k,byId(k).value]));
 const items=lib.filter(a=>(!isSaved||saved.has(a.url))&&(!type||a.kind===type||a.topics.includes(type))&&(!topic||a.topics.includes(topic))&&a.date.startsWith(year)&&(!access||a.access===access)&&matches(a.title+' '+a.topics.join(' '),q));
 if(reverse)items.reverse();
 const N=12,max=Math.ceil(items.length/N);
 page=Math.max(1,Math.min(page,max));
 const params=new URLSearchParams();
 filters.forEach(k=>{if(byId(k).value)params.set(k,byId(k).value)});
 if(page>1)params.set('p',page);
 if(reverse)params.set('order','asc');
 try{history.replaceState(history.state,'','#'+route()+(params.toString()?'?'+params:''))}catch{}
 byId('count').textContent='Публикаций · '+items.length;
 byId('sort').innerHTML=reverse?'Сначала ранние ↑':'Сначала новые ↓';
 byId('results').innerHTML=items.slice((page-1)*N,page*N).map(row).join('')||
 '<div class="empty"><h2 class="title3">'+(isSaved&&!saved.size?'В закладках пока пусто':'Ничего не найдено')+'</h2>'+(isSaved&&!saved.size?'<p>Нажмите на значок закладки рядом с названием публикации.</p>'+link('#library','Открыть библиотеку'):'<p>Попробуйте другой запрос или сбросьте фильтры.</p><button class="btn" data-clear>Сбросить фильтры</button>')+'</div>';
 byId('pagination').innerHTML=max<2?'':'<button class="circle" data-step="-1" aria-label="Предыдущая страница" '+(page===1?'disabled':'')+'>'+icon('left')+'</button>Страница '+page+' из '+max+'<button class="circle" data-step="1" aria-label="Следующая страница" '+(page===max?'disabled':'')+'>'+icon('right')+'</button>';
}
function setupList(){
 const q=new URLSearchParams(location.hash.split('?')[1]);
 page=parseInt(q.get('p'),10)||1;reverse=q.get('order')==='asc';
 filters.forEach(k=>{
 const el=byId(k);el.value=(q.get(k)||'').slice(0,100);
 if(el.selectedIndex===-1)el.selectedIndex=0;
 el.oninput=()=>{page=1;listResults()};
 });
 byId('sort').onclick=()=>{page=1;reverse=!reverse;listResults()};
 byId('reset').onclick=()=>{filters.forEach(k=>byId(k).value='');page=1;reverse=false;listResults();byId('q').focus()};
 listResults();
}
const box=byId('box');
function modal(markup){
 menu(false);
 byId('content').innerHTML=markup;
 if(!box.open)box.showModal();
 box.scrollTop=0;
}
function showSearch(){
 modal('<h2 id="boxtitle">Поиск</h2>'+searchBox('siteSearch','Тема, вопрос или программа')+'<div id="found" aria-live="polite"></div>');
 const input=byId('siteSearch');
 input.focus();
 input.oninput=()=>{
 const term=input.value.trim();
 const routes=Object.entries(tabs).map(([k,t])=>({href:'#'+k,title:pages[k],hint:t}));
 const list=routes.concat(...[school,consult].map((group,j)=>group.map((a,i)=>({href:'#'+(j?'consult':'school')+'/'+(i+1),title:a.title,hint:a.subtitle,extra:a.summary}))));
 if(term)list.push(...[['career','Карьера','Работа, рост, профессия'],['love','Отношения','Любовь, пара, семья'],['year','Планы на год','Цели и приоритеты'],['learn','Астрология','Учиться читать карту']].map(([k,t,desc])=>({href:'#path/'+k,title:'Маршрут · '+t,hint:desc})));
 const hits=(term?list:routes).filter(a=>matches(a.title+' '+a.hint+' '+(a.extra||''),term));
 const posts=term?lib.filter(a=>matches(a.title+' '+a.topics.join(' '),term)):[];
 byId('found').innerHTML=hits.map(a=>link(a.href,h(a.title)+'<small>'+h(a.hint)+'</small>','hit')).join('')+
 posts.slice(0,6).map(a=>link(a.url,h(a.title)+'<small>'+shortDate(a.date)+' · '+labels[a.access]+'</small>','hit')).join('')+
 (posts.length?link('#library?q='+encodeURIComponent(term),'Все публикации · '+posts.length,'btn'):'')+
 (!posts.length&&!hits.length?'<p>Ничего не нашли. Попробуйте «Венера», «Карьера» или «Полнолуние».</p>':'');
 };
 input.oninput();
}
const startOptions=[
 ['Почитать открытый прогноз','Бесплатно, без регистрации','Начните с одного материала','Откройте прогноз на неделю. Отметьте одну дату, к которой хочется вернуться, и сохраните статью в закладках.','#forecasts','Показать открытые прогнозы'],
 ['Получать регулярные разборы','Подписка на месяц или год','Astro Woman Club','Посмотрите, как связаны прогноз на месяц, открытая статья и две встречи с Мариной. Полные записи эфиров доступны участникам.','#month','Посмотреть пример месяца'],
 ['Научиться читать карту','Лекции и вебинары в записи','Школа Astro Woman','Выберите тему и посмотрите, что входит в программу. Стоимость и доступность записи можно уточнить у школы.','#school','Выбрать программу'],
 ['Обсудить свою ситуацию','Встреча в Zoom от '+minimumPrice(consult),'Личный разбор с Мариной','Определите, с каким вопросом вы идёте на встречу. Сравните направления, стоимость и то, что получите после разговора.','#consult','Подобрать встречу'],
 ['Я уже в клубе','Найти эфир или войти в кабинет','Вход для участников','В разделе «Моя страница» найдутся ваши закладки, записи эфиров и вход в кабинет клуба. Для закрытых материалов войдите на сайт под своей учётной записью.','#mine','Моя страница']
];
function start(i){
 const v=startOptions[i];
 modal(v?'<button class="inline" data-start>← Другой вариант</button><h2 id="boxtitle">'+v[2]+'</h2><p>'+v[3]+'</p>'+link(v[4],v[5],'btn'):
 '<h2 id="boxtitle">С чего начать?</h2><p>Что вам хочется сделать сейчас?</p>'+link('#path','Собрать свой маршрут<small>Открытый прогноз, практика и карточка недели</small>','hit')+startOptions.map(([title,desc],n)=>'<button class="hit" data-path="'+n+'">'+title+'<small>'+desc+'</small>'+icon('right')+'</button>').join('')+link('#compare','Сравнить форматы и цены'));
 const el=$('#content button, #content a');if(el)el.focus({preventScroll:true});
}
function menu(show){
 byId('nav').classList.toggle('open',show);byId('toggle').setAttribute('aria-expanded',show);byId('toggle').innerHTML=icon(show?'close':'menu');
}
function route(){return location.hash.slice(1).split(/[/?]/)[0]||'home'}
function render(){
 menu(false);
 if(box.open)box.close();
 let current=route(),id=parseInt(location.hash.split('/')[1],10)-1;
 if(['plans','events','month'].includes(current))current='club';
 if(current==='compare')current='home';
 if(!Object.prototype.hasOwnProperty.call(pages,current))current='home';
 document.title=pages[current]+' — Astro Woman';
 document.body.className=current==='home'?'home':'inner';
 all('#nav a').forEach(el=>{if(el.hash==='#'+current)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 const main=byId('main');
 document.body.dataset.page=current;
 main.innerHTML=({home,path:navigatorAW.page,mine:minePage,guide:readingGuide,calendar:almanac.page,club:clubPage,about:aboutPage,week:weekPage,school:()=>detail('school',id),consult:()=>detail('consult',id),help:helpPage,library:()=>libraryPage(false),bookmarks:()=>libraryPage(true)})[current]();
 if(current==='path')navigatorAW.mount();
 if(current==='calendar')almanac.setup();
 if(current==='club')mountMonth();
 if(current==='week')weekSetup();
 if(current==='mine')refreshMine();
 if(['bookmarks','library'].includes(current))setupList();
 if($('[data-reviews]'))showReview(0);
 const target=['plans','events','forecasts','compare','month'].includes(route())?byId(route()):null;
 main.focus({preventScroll:true});window.scrollTo(0,0);if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView()}
 backdrop.mount();
 if(route()==='start')start();
 if(current==='path'){
   const part=location.hash.split('/')[2];
   const focus=part==='card'?byId('getCard'):part==='practice'?$('.trail-step[open] summary'):null;
   if(focus){
     focus.focus({preventScroll:true});
     (part==='card'?$('.trail-poster'):$('.trail-step[open]')).scrollIntoView({block:'center'});
   }
 }
 // Restore the actual reading position after a visit to another section.
 if(!target && history.state?.awPosition && history.state.section===location.hash){
   window.scrollTo(0,history.state.awPosition);
 }
}
$('[data-search]').innerHTML=icon('search');byId('saves').innerHTML=icon('mark');
$('.account').insertAdjacentHTML('afterbegin',icon('user'));
$('.close').innerHTML=icon('close');$('.close').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if((!b||b.id!=='toggle')&&$('#nav.open'))menu(false);
 if(!b)return;
 if(b.classList.contains('skip')){e.preventDefault();byId('main').focus();byId('main').scrollIntoView();return;}
 if(b.id==='toggle'){
   const show=!byId('nav').classList.contains('open');
   menu(show);
   if(show)$('#nav a').focus({preventScroll:true});
 }
 if(b.hasAttribute('data-match'))pickTopic(b.dataset.match,Number(b.dataset.option));
 if(b.hasAttribute('data-school'))askSchool(+b.dataset.school);
 if(b.hasAttribute('data-enquire'))prepareEnquiry(+b.dataset.enquire);
 if(b.hasAttribute('data-search'))showSearch();
 if(b.hasAttribute('data-start'))start();
 if(b.hasAttribute('data-path'))start(+b.dataset.path);
 if(b.hasAttribute('data-clear'))byId('reset').click();
 if(b.hasAttribute('data-mark'))bookmark(b);
 if(b.hasAttribute('data-turn'))showReview(+$('.review [data-reviews]').dataset.current + +b.dataset.turn);
 if(b.hasAttribute('data-step')){page+=+b.dataset.step;listResults();$('.archive').scrollIntoView();$('.count button').focus({preventScroll:true})}
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   if(b.hash==='#month/21' && byId('journey')){
     e.preventDefault();showStop(2,true);byId('journey').querySelector('a').focus();return;
   }
   if(box.open)box.close();
   if(location.hash!==b.hash){
     try{history.replaceState({awPosition:window.scrollY,section:location.hash},'',location.href)}catch{}
   }
   if(['#forecasts','#events','#plans','#compare','#month'].includes(b.hash)&&byId(b.hash.slice(1))){
     e.preventDefault();
     const section=byId(b.hash.slice(1));if(b.hash==='#month')showStop(0);
     if(location.hash!==b.hash)history.pushState(null,'',b.hash);
     section.tabIndex=-1;
     section.focus({preventScroll:true});
     section.scrollIntoView({behavior:document.documentElement.classList.contains('still')?'instant':'smooth'});return;
   }
   if(b.hash===location.hash&&b.hash!=='#main'){e.preventDefault();render()}
 }
});
document.addEventListener('focusin',e=>{
 if($('#nav.open')&&!e.target.closest('#nav,#toggle'))menu(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav.open')){menu(false);byId('toggle').focus()}});
// Let the same cover travel between the collection and its detail page.
window.addEventListener('hashchange',event=>{
 const from=new URL(event.oldURL).hash, to=location.hash;
 const pair=/^#(school|consult)(?:\/\d+)?$/;
 if(document.startViewTransition&&!document.documentElement.classList.contains('still')&&
    pair.test(from)&&pair.test(to)&&from.split('/')[0]===to.split('/')[0]){
    document.startViewTransition(render);
 }else render();
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
updateBadge();render();
