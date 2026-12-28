(() => {
  'use strict';
  const english = document.documentElement.lang === 'en';
  const form=document.querySelector('.brief-form');
  if(!form)return;
  const $=q=>form.querySelector(q), $$=q=>Array.from(form.querySelectorAll(q));
  const kind=$('.ticket-kind'), fee=$('.ticket-fee'), text=$('.ticket-text');
  const copy=$('.ticket-copy'), hint=$('.ticket-hint'), reset=$('.ticket-reset');
  const peekKind=$('.peek-kind'), peekFee=$('.peek-fee'), about=$('#about-you');
  // There is room for every question beside the draft on a wide screen.
  if(matchMedia('(min-width:981px)').matches)$('.extra').open=true;
  const one=name=>$('input[name="'+name+'"]:checked');
  const rubles=n=>n.toLocaleString(english?'en-US':'ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
  const money=n=>(english ? "from " : 'от ')+rubles(n);
  const low=s=>s[0].toLowerCase()+s.slice(1);
  const branch={[(english ? "Website" : 'Сайт')]:'site',[(english ? "Telegram bot" : 'Бот в Telegram')]:'bot','Mini App':'app',[(english ? "Website + bot" : 'Сайт + бот')]:'duo'};
  const base={site:30000,bot:15000,app:80000};
  const names={site:(english ? "Website" : 'Сайт'),bot:(english ? "Telegram bot" : 'Telegram-бот'),app:(english ? "Telegram Mini App" : 'Мини-приложение в Telegram'),duo:(english ? "Website + bot" : 'Сайт + бот')};
  const descriptions={
    [(english ? "One page" : 'Одна страница')]:[(english ? "Landing page" : 'Лендинг'),(english ? "I need a one-page website." : 'Нужен сайт на одной странице.')],
    [(english ? "Up to five pages" : 'До пяти страниц')]:[(english ? "Website of up to five pages" : 'Сайт до пяти страниц'),(english ? "I need a website with up to five pages." : 'Нужен сайт до пяти страниц.')],
    [(english ? "More than five pages" : 'Больше пяти страниц')]:[(english ? "Website of six or more pages" : 'Сайт от шести страниц'),(english ? "I need a website with at least six pages." : 'Нужен сайт на шесть страниц или больше.')],
    [(english ? "One conversation" : 'Один диалог')]:[(english ? "Single-flow Telegram bot" : 'Telegram-бот с одним диалогом'),(english ? "I need a Telegram bot with one conversation flow." : 'Нужен Telegram-бот с одним диалогом.')],
    [(english ? "Save answers to a spreadsheet or CRM" : 'Записывать ответы в таблицу или CRM')]:[(english ? "Bot with integrations" : 'Бот с интеграциями'),(english ? "I need a bot that sends responses to a spreadsheet or CRM." : 'Нужен Telegram-бот, который передаёт ответы в таблицу или CRM.')],
    [(english ? "Up to three" : 'До трёх')]:[(english ? "Mini App with up to three screens" : 'Мини-приложение до трёх экранов'),(english ? "I’m interested in a Telegram Mini App with up to three screens." : 'Интересует мини-приложение в Telegram до трёх экранов.')],
    [(english ? "More than three" : 'Больше трёх')]:[(english ? "Mini App with four or more screens" : 'Мини-приложение от четырёх экранов'),(english ? "I’m interested in a Telegram Mini App with at least four screens." : 'Интересует мини-приложение в Telegram на четыре экрана или больше.')]
  };
  names.dashboard=english?'Dashboard':'Рабочая панель';
  branch[names.dashboard]='dashboard';
  const services={
    dashboard:[names.dashboard],
    landing:[(english ? "Website" : 'Сайт'),(english ? "One page" : 'Одна страница')],
    website:[(english ? "Website" : 'Сайт'),(english ? "Up to five pages" : 'До пяти страниц')],
    catalog:[(english ? "Website" : 'Сайт'),(english ? "Product catalogue" : 'Каталог товаров')],
    bot:[(english ? "Telegram bot" : 'Бот в Telegram'),(english ? "One conversation" : 'Один диалог')],
    crm:[(english ? "Telegram bot" : 'Бот в Telegram'),(english ? "Save answers to a spreadsheet or CRM" : 'Записывать ответы в таблицу или CRM')],
    app:['Mini App',(english ? "Up to three" : 'До трёх')],
    duo:[(english ? "Website + bot" : 'Сайт + бот')]
  };
  const catalogTask=(english ? "I need a product catalogue with ordering via Telegram." : 'Нужен сайт с каталогом товаров и заказом в Telegram.');
  // One explicit, editable use case per portfolio entry, in both languages.
  const projects=new Map([
    ["yulia", ["duo", "Хочу, чтобы клиент мог сравнить тренировки на сайте и подобрать формат в боте за три вопроса.", "I’d like clients to compare training options on my site and pick one by answering three questions in a bot."]],
    ["liza", ["website", "Хочу, чтобы клиент мог выбрать услугу, оставить один контакт и оплатить заказ на сайте.", "I’d like customers to pick a service, leave one contact detail and pay online."]],
    ["astroday", ["app", "Хочу, чтобы из ежедневного прогноза в Telegram можно было перейти в личный календарь и натальную карту.", "I’d like readers to open their personal calendar and birth chart from a daily Telegram forecast."]],
    ["lyub", ["catalog", "Хочу, чтобы покупатель мог выбрать кольцо по цвету камня и собрать заказ для чата.", "I’d like shoppers to filter rings by stone colour and put together an order for chat."]],
    ["lepestok", ["bot", "Мне нужен бот, который подберёт букет под бюджет и передаст флористу все пожелания одним сообщением.", "I’d like a bot that suggests a bouquet within budget and puts all the details in one message for the florist."]],
    ["miette", ["app", "Хочу, чтобы при заказе торта можно было выбрать начинку и примерить надпись прямо на торте.", "I’d like customers to choose a filling and preview their message on the cake before ordering."]],
    ["sirra", ["website", "Хочу, чтобы гость выбрал даты в календаре и сразу увидел цену за всё проживание.", "I’d like guests to pick dates on a calendar and see the total cost of their stay."]],
    ["pelago", ["app", "Мне нужен аудиогид, где у каждого экспоната рассказ можно послушать или прочитать.", "I’d like visitors to choose between listening to and reading the story behind each exhibit."]],
    ["noctil", ["website", "Хочу показать детали экспоната под виртуальной лупой и отметить, на что обратить внимание.", "I’d like visitors to zoom in with a virtual magnifier and follow markers to details they might miss."]],
    ["rytm", ["app", "Хочу дать людям возможность собрать свой ритм и менять темп во время воспроизведения.", "I’d like people to build a beat and change the tempo while it plays."]],
    ["murmi", ["app", "Мне нужен дневник, где можно отмечать настроение персонажем и оставлять заметку в календаре.", "I’d like a journal where people pick a character to show their mood and add a note to the calendar."]],
    ["ponzu", ["app", "Хочу, чтобы гости выбирали остроту и добавки к блюду и сразу видели их в заказе.", "I’d like diners to choose a spice level and extras and see them in their order straight away."]],
    ["soku", ["catalog", "Хочу, чтобы покупатели подбирали размер по длине стопы и могли поменять его в корзине.", "I’d like shoppers to find their shoe size by foot length and change it in the basket."]],
    ["flux", ["app", "Хочу поместить время входа и расписание по сценам на оборот электронного билета.", "I’d like the back of a digital pass to show entry time and the line-up for each stage."]],
    ["puff", ["app", "Мне нужен таймер, где оставшееся время видно по дуге вокруг персонажа.", "I’d like a focus timer that shows time left as an arc around a character."]],
    ["taktrun", ["app", "Хочу, чтобы бегуны выбирали тренировку по темпу и дистанции, а место встречи открывали в Telegram.", "I’d like runners to choose a session by pace and distance and open the meeting point in Telegram."]],
    ["arcolume", ["catalog", "Хочу, чтобы дизайнер мог сравнить отделку светильников и забрать спецификацию из карточки товара.", "I’d like interior designers to compare lighting finishes and get the spec sheet from the product page."]],
    ["kroma", ["catalog", "Хочу, чтобы покупатели двигали ползунок и сравнивали оттенки обивки на одном кресле.", "I’d like shoppers to drag a slider to compare upholstery colours on the same chair."]],
    ["frazzi", ["app", "Хочу, чтобы после ошибки ученик получал подсказку и мог сразу повторить фразу.", "I’d like learners to get a hint when they make a mistake and try the phrase again immediately."]],
    ["typeplay", ["website", "Хочу, чтобы посетитель мог оживить своё слово на афише и сохранить понравившийся кадр в PNG.", "I’d like visitors to animate their own word on a poster and save a favourite frame as a PNG."]],
    ["tiholes", ["landing", "Хочу, чтобы при бронировании домика гости видели стоимость проживания и отдельно доплату за баню.", "I’d like guests booking a cabin to see the cost of their stay and the sauna charge separately."]],
    ["bort", ["dashboard", "Нужна панель, где диспетчер заметит задержку и сможет передать заказ свободному курьеру.", "I need a dashboard where dispatchers can spot delays and reassign a delivery to an available courier."]],
    ["pozdno", ["app", "Хочу, чтобы выбранный концерт, время начала и сумма оставались на виду до оплаты билетов.", "I’d like ticket buyers to see the selected show, start time and total all the way to checkout."]],
    ["hoyde", ["app", "Хочу, чтобы на профиле маршрута можно было проверить высоту и оставшееся расстояние в любой точке.", "I’d like hikers to check the elevation and distance left at any point along a route profile."]],
    ["orfe", ["catalog", "Хочу, чтобы покупатели примеряли надписи на обеих сторонах медальона и выбирали шрифт.", "I’d like customers to try different lettering on both sides of a pendant and pick a font."]],
    ["ombre", ["catalog", "Хочу показать, как со временем раскрывается аромат, и предложить пробник рядом с полным флаконом.", "I’d like shoppers to see how a scent develops over time and choose a sample or a full bottle."]],
    ["clay", ["app", "Хочу, чтобы игрок выбирал цель встречи и получал подходящий вариант с кортом и временем.", "I’d like tennis players to pick a goal for the session and see a matching court and time."]],
    ["pulp", ["catalog", "Хочу, чтобы перед подпиской люди сравнивали размер наборов по весу и примерному составу на неделю.", "I’d like subscribers to compare box sizes by weight and see a sample week’s contents before signing up."]],
    ["timbre", ["catalog", "Нужен подбор наушников по тому, где человек слушает музыку, с объяснением рекомендации.", "I’d like a headphone finder that asks where people listen to music and explains its recommendation."]],
    ["layer", ["app", "Хочу, чтобы заказчик собирал торт из слоёв и сразу видел, как меняется цена.", "I’d like customers to build a cake layer by layer and watch the price update."]],
    ["window", ["app", "Хочу, чтобы гости выбирали стол на плане зала, зная, где тихо и откуда виден закат.", "I’d like diners to pick a table on a floor plan that shows quiet spots and sunset views."]],
    ["prism", ["dashboard", "Хочу видеть по каждому источнику, сколько было заявок и какая доля дошла до встречи.", "I’d like to see enquiry counts by source and the percentage that led to a meeting."]],
    ["lidera", ["catalog", "Хочу, чтобы покупатель мог увидеть оправу на лице и сравнить размеры со своими очками.", "I’d like shoppers to see frames on a face and compare the measurements with their own glasses."]],
    ["swellist", ["landing", "Хочу собрать уровень подготовки, расписание, проживание и полную цену для каждой смены кемпа.", "I’d like each camp session to show the skill level, schedule, accommodation and total cost together."]],
    ["usuha", ["catalog", "Хочу, чтобы покупатель подобрал чай и по рецепту понял, на сколько порций хватит банки.", "I’d like shoppers to find a tea and use the recipe to see how many servings a tin makes."]],
    ["thorn", ["landing", "Хочу показать флористику по типу съёмки и подсказать, какие размеры прислать для сметы.", "I’d like clients to browse floral work by shoot type and see which measurements I need for a quote."]],
    ["perron", ["app", "Мне нужен подбор поездов, который учитывает приоритеты пассажира и объясняет разницу между вариантами.", "I’d like a train planner that asks what matters to the traveller and explains the trade-offs between options."]],
    ["lunka", ["landing", "Хочу, чтобы клиентки примеряли маникюр и сразу видели цену и время окончания визита.", "I’d like clients to preview a manicure and see the price and finish time before booking."]],
    ["beat", ["landing", "Хочу, чтобы гость выбрал любимых артистов и получил именной билет для сторис.", "I’d like fans to pick their favourite artists and get a personalised ticket to share in Stories."]],
    ["float", ["app", "Хочу дать возможность купить полёт в подарок на нужное число человек и выбрать дату позже.", "I’d like people to choose how many guests a gift flight covers and leave the date open."]],
    ["negativ", ["app", "Хочу подбирать блок короткометражек под свободное время зрителя и показывать, сколько минут останется.", "I’d like viewers to find a set of short films that fits their schedule and see how many minutes they’ll have left."]],
    ["volt", ["app", "Хочу, чтобы водитель указал желаемый заряд и увидел, сколько энергии нужно добавить в кВт·ч.", "I’d like drivers to set a target charge and see how many kWh they need to add."]],
    ["grip", ["app", "Хочу, чтобы скалолаз нашёл подходящий сектор по своему опыту и заранее понял, какой там рельеф.", "I’d like climbers to find an area suited to their experience and preview the wall terrain."]],
    ["kadr", ["bot", "Мне нужен бот, который соберёт сценарий из четырёх ответов и даст отрепетировать ролик с таймером.", "I’d like a bot that turns four answers into a script and lets people rehearse their video with a timer."]],
    ["vinyl", ["website", "Хочу, чтобы посетитель выбрал пластинку по обложке и послушал её прямо на сайте.", "I’d like visitors to pick a record by its sleeve and listen to it on the site."]],
    ["mare", ["landing", "Хочу дать заказчику возможность рассмотреть дом на общем виде, в разрезе и на плане.", "I’d like clients to explore a house through an overview, a cross-section and a floor plan."]],
    ["tint", ["app", "Хочу предлагать для записи только подходящие по длительности окна и показывать время окончания процедуры.", "I’d like clients to see only slots long enough for a treatment and know when it will finish."]],
    ["nordwind", ["dashboard", "Хочу видеть по секторам, сколько турбин работает и что происходит с остальными.", "I’d like to see how many turbines are running in each sector and check the status of the rest."]],
    ["glisse", ["app", "Хочу делить день катания на части и сохранять для каждой километраж, спуски и заметки.", "I’d like skiers to log distance, runs and notes for each part of their day."]],
    ["04-ceramics", ["landing", "Хочу, чтобы группа выбрала изделие и глазурь и сохранила общий план занятия до визита в мастерскую.", "I’d like groups to choose a piece and a glaze and save a shared plan before coming to the workshop."]],
    ["valeria", ["landing", "Хочу подбирать формат консультации по карьерному запросу и помогать клиенту написать мне на русском или английском.", "I’d like clients to find a session that fits their career goals and draft a message in Russian or English."]],
    ["forest", ["landing", "Хочу, чтобы гость выбирал текстуру в меню и узнавал, из чего и как приготовлено блюдо.", "I’d like diners to choose a texture on the menu and discover the ingredients and cooking method."]],
    ["zest", ["catalog", "Хочу, чтобы при сборке набора напитков были видны число вкусов, цена за штуку и общая сумма.", "I’d like customers building a drinks box to see the flavour count, unit price and total."]],
    ["level", ["landing", "Хочу, чтобы при изменении размеров стеллажа и добавлении дверец сразу обновлялись чертёж и цена.", "I’d like the drawing and price to update as shoppers resize shelving and add doors."]],
    ["ryzh", ["app", "Хочу подбирать питомцев по условиям дома и объяснять, почему подходит каждая анкета.", "I’d like a pet finder that considers the home environment and explains each match."]],
    ["pas", ["landing", "Хочу показать зрителям, как выглядит танец с разных ярусов, чтобы им было проще выбрать места.", "I’d like audiences to compare views of the dancers from different levels before choosing seats."]],
    ["fronda", ["app", "Хочу, чтобы покупатели описали комнату и увидели растения, которым подходят эти условия.", "I’d like shoppers to describe their room and see plants that suit those conditions."]],
    ["modul", ["catalog", "Хочу помочь покупателям сравнить три посадки одной модели с вещью из своего гардероба.", "I’d like shoppers to compare three fits of the same design with something they already own."]],
    ["chrona", ["landing", "Хочу, чтобы при выборе услуги мастерской клиент видел, какое фото или номер часов нужно прислать.", "I’d like clients to choose a watch service and see which photo or reference number to send."]],
    ["interior", ["landing", "Хочу, чтобы заказчики изучили комнаты на плане квартиры и рассчитали стоимость дизайн-проекта.", "I’d like clients to explore each room on a floor plan and calculate the design fee."]],
    ["sunny", ["app", "Хочу, чтобы при заказе завтрака гость выбрал время выдачи и увидел, когда кухня начнёт готовить.", "I’d like guests to pick a breakfast collection time and see when the kitchen will start cooking."]],
    ["kosmos", ["app", "Хочу, чтобы наблюдатель выбрал объект в небе и получил подсказку, как его найти.", "I’d like stargazers to choose a celestial object and get a simple pointer to help them find it."]],
    ["crack", ["landing", "Хочу подбирать кофе по тому, какой баланс кислотности и плотности нравится покупателю.", "I’d like to recommend coffee based on a shopper’s preferred balance of acidity and body."]],
    ["pereplet", ["landing", "Хочу, чтобы заказчик выбрал вариант переплёта по назначению книги и увидел, как она раскроется.", "I’d like customers to choose a binding based on how they’ll use the book and preview how it opens."]],
    ["axis", ["dashboard", "Нужна панель, где видны выполнение плана по линиям, причины остановок и ожидаемое время запуска.", "I need a dashboard showing output against plan for each line, reasons for downtime and expected restart times."]],
    ["marina", ["landing", "Хочу, чтобы гости выбрали длительность прогулки на яхте и увидели, куда успеют доплыть.", "I’d like guests to pick a sailing duration and see which places they can reach in that time."]],
    ["pool", ["app", "Хочу показывать свободные места в бассейне и предлагать другой сеанс или лист ожидания при полной записи.", "I’d like swimmers to see remaining places and choose another session or a waiting list when one is full."]],
    ["freddo", ["catalog", "Хочу помочь гостям выбрать порцию джелато по весу и по тому, на сколько человек её хватит.", "I’d like customers to choose a gelato size by weight and how many people it serves."]],
    ["points", ["bot", "Хочу, чтобы бот задал четыре вопроса и составил список пунктов договора для проверки перед подписанием.", "I’d like a bot to ask four questions and list the contract terms to check before signing."]],
    ["horizon", ["landing", "Хочу, чтобы посетители сравнивали форматы занятий с лошадьми по длительности и условиям участия.", "I’d like visitors to compare equestrian sessions by duration and participation requirements."]],
    ["05-photo", ["landing", "Хочу, чтобы посетитель выбрал снимок в фотокниге, изменил композицию и скачал результат.", "I’d like visitors to pick a photo in a digital book, adjust the composition and download the result."]],
    ["tierra", ["catalog", "Хочу помочь покупателям понять, поместится ли керамика на полке, по её высоте и глубине.", "I’d like shoppers to check whether a ceramic piece will fit by comparing shelf height and depth."]],
    ["03-bicycle", ["landing", "Хочу, чтобы велосипедист отметил неполадку на схеме и понял, какой ремонт обсудить с мастером.", "I’d like cyclists to mark a problem on a diagram and see what repair to discuss with a mechanic."]],
    ["02-grooming", ["landing", "Хочу показывать длительность груминга и давать владельцу памятку с именем питомца.", "I’d like owners to see how long grooming takes and download a care guide with their pet’s name."]]
  ]);

  // Use the same recipient links as the contact section, without sending
  // the visitor's draft anywhere until a channel is explicitly selected.
  const channels = $$('.draft-channels button');
  const email = document.querySelector('.email-action a');
  const recipients = {
    mail: email.href,
    wa: document.querySelector('.messengers a[href^="https://wa.me/"]').href,
    tg: document.querySelector('.messengers a[href^="https://t.me/"]').href
  };
  const basis=document.createElement('p');
  basis.className='ticket-basis';
  const terms=document.createElement('p');
  terms.className='ticket-terms';
  fee.after(basis,terms);
  const unknown=$((english ? "input[value=\"Not sure yet\"]" : 'input[value="Пока не знаю"]')).parentElement;
  const duo=unknown.cloneNode(true);
  duo.querySelector('input').value=duo.querySelector('span').textContent=names.duo;
  const dashboard=unknown.cloneNode(true);
  dashboard.querySelector('input').value=dashboard.querySelector('span').textContent=names.dashboard;
  unknown.before(duo,dashboard);

  // Only a known case paired with its own service can supply a reference.
  const ids=new URLSearchParams(location.search).getAll('from');
  let example=null;
  function attachExample(id,route){
    const project=projects.get(id);
    
    if(!project || route!=='#brief-'+project[0])return;
    example?.banner.remove();
    const entry=document.querySelector('.project[data-id="'+id+'"]');
    if(!entry)return;
    const title=id==='astroday'?'ASTRODAY':entry.querySelector('h3').textContent.trim();
    const [service,ru,en]=project;
    const task=english?en:ru;
    const [choice,detail]=services[id==='lyub'?'catalog':service];
    const banner=document.createElement('div');
    banner.className='brief-example';
    const cover=new Image();
    cover.alt='';
    cover.src=entry.classList.contains('concept')?'lab/art/'+id+'-cover.webp':'projects/small/'+id+'.webp';
    const label=document.createElement('p');
    label.id='brief-example-name';
    label.textContent=(english ? "Inspired by “" : 'По примеру «')+title+(english?'”':'»');
    const remove=document.createElement('button');
    remove.type='button';
    remove.textContent=(english ? "Remove example" : 'Убрать пример');
    remove.setAttribute('aria-describedby',label.id);
    banner.append(cover,label,remove);
    $('.asks').prepend(banner);
    example={id,service,task,title,choice,detail,banner};
    remove.onclick=()=>{
      clearExample();
      update();
      one('kind')?.focus();
    };
  }
  if(ids.length===1){
    const migrated=projects.get(ids[0])?.[0];
    if((ids[0]==='lyub'||migrated==='dashboard') && location.hash==='#brief-website'){
      history.replaceState(history.state,'','#brief-'+migrated);
    }
    attachExample(ids[0],location.hash);
  }
  const brief=document.getElementById('brief');
  // The gallery can reference a project directly, without leaving the page or
  // replacing a draft the visitor has already written.
  document.querySelectorAll('.project').forEach(card=>{
    const info=projects.get(card.dataset.id);
    if(info)card.dataset.service=info[0];
  });
  brief.addEventListener('pickexample',e=>{
    const id=e.detail;
    if(!projects.has(id))return;
    const hash='#brief-'+projects.get(id)[0];
    attachExample(id,hash);
    const url=new URL(location.href);
    url.hash=hash;
    url.searchParams.set('from',id);
    history.replaceState(history.state,'',url);
    choose(example.service);
  });
  function clearExample(){
    if(!example)return;
    example.banner.remove();
    const url=new URL(location.href);
    url.searchParams.delete('from');
    if(url.hash==='#brief-'+example.service)url.hash='#brief';
    example=null;
    history.replaceState(history.state,'',url);
  }

  const customHint=(english ? "You’re editing the draft. Rebuild it to include new answers." : 'Вы правите текст вручную. Чтобы включить новые ответы, соберите сообщение заново.');
  const entrySource=$('#entry-source');
  const referral=window.portfolioEntry;
  if(referral?.entry)entrySource.value=referral.entry.source;
  let sourceLine='';
  function entryLine(){
    if(!entrySource.value)return '';
    const code=referral?.entry?.source===entrySource.value ? referral.entry.code : '';
    return (english?'Source: ':'Источник: ')+entrySource.selectedOptions[0].textContent.replace('*','')+(code?' · '+code:'');
  }
  let generated='', timer;
  function refreshDraft(){
    clearTimeout(timer);
    const empty=!text.value.trim(), edited=text.value!==generated;
    reset.hidden=!edited;
    copy.disabled=empty;
    channels.forEach(button => button.disabled=empty);
    const status=empty?(english ? "Write a message or rebuild the draft from your answers." : 'Введите сообщение или соберите его заново из ответов.'):edited?customHint:'';
    if(hint.textContent!==status)hint.textContent=status;
  }
  function update(){
    const chosen=one('kind')?.value, type=branch[chosen];
    form.classList.toggle('chosen',!!chosen);
    for(const t of Object.keys(base)){
      const field=$('.when-'+t);
      field.hidden=field.disabled=t!==type;
    }
    const detail=type && one(type);
    if(example && (chosen!==example.choice || detail?.value!==example.detail))clearExample();
    const catalog=type==='site' && detail?.value===services.catalog[1];
    const wording=descriptions[detail?.value];
    const label=catalog?(english ? "Catalogue with Telegram orders" : 'Каталог с заказом в Telegram'):wording?.[0]||names[type]||(chosen?(english ? "Let’s decide together" : 'Подберём вместе'):(english ? "New project" : 'Новый проект'));
    const amount=Number(detail?.dataset.fee)||base[type];
    const price=amount && !catalog?money(amount):chosen?(english ? "Custom quote" : 'По задаче'):(english ? "Choose a project" : 'Выберите задачу');
    const duration=detail?.dataset.duration;
    const timeline=duration?duration+(english ? " business days" : ' рабочих дней'):(english ? "Timeline on request" : 'Срок после обсуждения');
    const conditions=detail&&!catalog
      ? timeline+(english ? " · 2 rounds of revisions\nFor a fee of " : ' · 2 круга правок\nПри цене ')+rubles(amount)+(english ? " the deposit is " : ' предоплата ')+rubles(amount/2)+'.'
      : '';
    const note=type==='dashboard'?(english?'Tell me who uses the dashboard and where the data comes from.':'Напишите, кто будет работать с панелью и откуда поступают данные.'):
      type==='duo'?(english ? "Landing page " : 'Лендинг ')+money(base.site)+(english ? "\nTelegram bot " : '\nTelegram-бот ')+money(base.bot):
      catalog?(english ? "Multi-page website " : 'Многостраничный сайт ')+money(Number(detail.dataset.fee))+(english ? ". Catalogue features are quoted separately." : '. Стоимость каталога уточним отдельно.'):'';
    // Keep the live regions quiet while the visitor types.
    if(peekKind.textContent!==label)kind.textContent=peekKind.textContent=label;
    if(peekFee.textContent!==price)fee.textContent=peekFee.textContent=price;
    if(basis.textContent!==note)basis.textContent=note;
    if(terms.textContent!==conditions)terms.textContent=conditions;

    const have=$$('input[name="have"]:checked').map(i=>low(i.value)), time=one('time')?.value;
    const lines=[example?(english ? "Hi Nastasya! I liked your project “" : 'Здравствуйте, Настасья! Мне понравился проект «')+example.title+(english?'”.':'».'):(english ? "Hi Nastasya! I’d like to discuss a project." : 'Здравствуйте, Настасья! Хочу обсудить проект.')];
    if(example)lines.push(example.task);
    else if(catalog)lines.push(catalogTask);
    else if(type)lines.push(wording?.[1]||{
      site:(english ? "I need a website." : 'Нужен сайт.'),bot:(english ? "I need a Telegram bot." : 'Нужен Telegram-бот.'),app:(english ? "I’m interested in a Telegram Mini App." : 'Интересует мини-приложение в Telegram.'),
      dashboard:(english?'I need a dashboard for my team.':'Нужна рабочая панель для команды.'),
      duo:(english ? "I’d like a website connected to a Telegram bot." : 'Хочу связать сайт и Telegram-бота.')
    }[type]);
    else if(chosen)lines.push((english ? "Please help me choose the right format." : 'Помогите выбрать подходящий формат.'));
    if(about.value.trim())lines.push(about.value.trim());
    if(have.length)lines.push((english ? "I already have " : 'Уже есть ')+have.join(', ')+'.');
    if(time)lines.push(time===(english ? "No rush" : 'Не спешу')?(english ? "I’m flexible on timing." : 'Со сроками не спешу.'):(english ? "I’d like to launch " : 'Хотелось бы запустить ')+low(time)+'.');

    // A custom draft belongs to the visitor, even after the service changes.
    const custom=text.value!==generated;
    const nextSource=entryLine();
    if(nextSource)lines.push(nextSource);
    if(custom && sourceLine && nextSource!==sourceLine){
      // Only change an intact, previously generated line. Manual edits win.
      const parts=text.value.split('\n');
      const i=parts.lastIndexOf(sourceLine);
      if(i>=0){
        parts.splice(i,1,...(nextSource?[nextSource]:[]));
        text.value=parts.join('\n');
      }
    }
    sourceLine=nextSource;
    generated=lines.join('\n');
    if(!custom)text.value=generated;
    refreshDraft();
  }
  form.addEventListener('input',e=>{
    if(e.target===entrySource)referral?.choose(entrySource.value);
    if(e.target===text)refreshDraft();
    else update();
  });
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('reset',()=>queueMicrotask(()=>{
    generated='';
    update();
  }));
  reset.onclick=()=>{
    text.value=generated;
    text.focus();
    refreshDraft();
  };
  function draftUrl(channel, message) {
    if (channel === 'mail') {
      const subject = english ? 'Project enquiry' : 'Обсуждение проекта';
      const body = message.replace(/\r?\n/g, '\r\n');
      return recipients.mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
    return recipients[channel] + '?text=' + encodeURIComponent(message);
  }
  channels.forEach(button => {
    button.onclick = event => {
      const message = text.value.trim();
      if (!event.isTrusted || !message) return;
      const channel = button.dataset.channel;
      const url = draftUrl(channel, message);
      clearTimeout(timer);
      if (channel === 'mail') {
        hint.textContent = (english ? 'No email app? Copy your message and email ' :
          'Если почта не открылась, скопируйте текст и напишите на ') + email.textContent.trim();
        window.location.href = url;
      } else {
        const app = button.textContent.trim();
        hint.textContent = english ? 'If ' + app + ' didn’t open, copy your message or try email.' :
          'Если ' + app + ' не открылся, скопируйте текст или выберите почту.';
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    };
  });
  copy.onclick=async()=>{
    clearTimeout(timer);
    try{
      await navigator.clipboard.writeText(text.value.trim());
      hint.textContent=(english ? "Copied." : 'Текст скопирован.');
    }catch{
      text.focus();
      text.select();
      hint.textContent=(english ? "Choose Copy from the text selection menu." : 'Выберите «Копировать» в меню выделенного текста.');
    }
    timer=setTimeout(refreshDraft,4000);
  };

  // site.js routes the initial deep link twice, before and after fonts load.
  function choose(service){
    const selection=services[service];
    if(!selection)return;
    if(example && example.service!==service)clearExample();
    const catalog=service==='catalog' || example?.id==='lyub';
    const [choice,detail]=catalog?services.catalog:selection;
    for(const input of $$('input[type="radio"]')){
      if(input.value===choice || input.value===detail)input.checked=true;
    }
    update();
  }
  const picks=new Map([['dashboard','dashboard'],['duo','duo'],['Каталог','catalog']]);
  document.querySelectorAll('.rates-list [data-pick]').forEach(a=>{
    picks.set(a.dataset.pick,a.closest('details').id.slice('price-'.length));
  });
  document.querySelectorAll('[data-pick]').forEach(a=>{
    a.addEventListener('click',e=>{
      if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey)choose(picks.get(a.dataset.pick));
    });
  });
  document.getElementById('brief').addEventListener('pickservice',e=>choose(picks.get(e.detail)));
  if(example)choose(example.service);
  else update();
  addEventListener('pageshow',update);
})();
