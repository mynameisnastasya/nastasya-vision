(() => {
  'use strict';
  const english = document.documentElement.lang === 'en';
  const form=document.querySelector('.brief-form');
  if(!form)return;
  const $=q=>form.querySelector(q), $$=q=>Array.from(form.querySelectorAll(q));
  const kind=$('.ticket-kind'), fee=$('.ticket-fee'), text=$('.ticket-text');
  const copy=$('.ticket-copy'), hint=$('.ticket-hint'), reset=$('.ticket-reset');
  const peekKind=$('.peek-kind'), peekFee=$('.peek-fee'), about=$('#about-you');
  const one=name=>$('input[name="'+name+'"]:checked');
  const low=s=>s[0].toLowerCase()+s.slice(1);
  // Only a two-part selection from the calculator adds two catalogue prices.
  const t=(ru,en)=>english?en:ru;
  const options=new Map([...document.querySelectorAll('.rates-list details')].map(row=>[
    row.id.slice(6),{title:row.querySelector('.rates-ask').dataset.pick,price:row.querySelector('.rates-fee').textContent,...row.dataset}
  ]));
  const details=$$('.brief-detail');
  const services=Object.create(null);
  for(const input of $$('input[name=kind]'))services[input.value]=[input.value];
  for(const input of $$('.brief-detail input'))services[input.value]=[input.name,input.value];
  const custom={
    catalog:t('Каталог с заказом в чат','Catalogue with chat orders'),
    duo:t('Сайт и бот','Website and bot'),suite:t('Сайт, бот и подписка','Website, bot and subscription'),
    dashboard:t('Рабочая панель','Team dashboard'),unknown:t('Подберём вместе','Let’s decide together')
  };
  const summary=input=>input.nextElementSibling.textContent;
  const selected=el=>el.value?el.selectedOptions[0].textContent:'';
  // Only known page keys participate, never arbitrary URL text.
  const goals=new Map([
    ['experts',t('Предлагаю консультации. Хочу упростить выбор и запись.','I offer consultations and want to simplify bookings.')],
    ['schools',t('Планирую запуск курса. Хочу связать оплату с доступом к первому уроку.','I’m launching a course and want enrolment to follow payment.')],
    ['clubs',t('У меня клуб. Хочу связать оплату с доступом и продлением подписки.','I run a club and want to connect checkout to membership and renewals.')],
    ['check',t('После проверки сайта хочу заказать аудит с прототипом ключевого сценария и сметой по этапам.','I’ve taken the website check and would like a video review with prioritised improvements.')]
  ]);
  const goalKey=new URLSearchParams(location.search).get('goal');
  const context=goals.get(goalKey);
  // Carry the calculator choices into an editable enquiry. Never copy
  // arbitrary query text or replace anything the visitor has already written.
  function calculatorPlan() {
    const url=new URL(location.href);
    if(url.searchParams.has('from') || url.searchParams.has('goal') || url.searchParams.getAll('plan').length!==1)return;
    const code=url.searchParams.get('plan');
    const match=/^(landing|sitebiz|website|store)\.(bot|crm|app|business|product)$/.exec(code);
    if(!match || !options.has(match[1]) || !options.has(match[2]))return;
    const key=code==='landing.bot'?'duo':code==='website.product'?'suite':'pair';
    if(url.hash!=='#brief' && (key==='pair'||url.hash!=='#brief-'+key))return;
    const items=match.slice(1).map(k=>options.get(k));
    const sum=field=>items.reduce((n,o)=>n+Number(o[field]),0);
    const money=n=>english?'$'+n.toLocaleString('en-US'):n.toLocaleString('ru-RU')+' ₽';
    const price=items.some(o=>!o.min)?t('По смете','Custom quote'):
      english?money(sum('min'))+'–'+money(sum('max'))+(items.some(o=>o.plus==='1')?'+':''):
      'от '+money(sum('min'));
    const label=items.map(o=>o.title).join(' + ');
    const note=items.map(o=>o.title+' · '+o.price).join('\n');
    const terms=t('Сумма предварительная. Стоимость подключения уточню отдельно.',
                  'Estimate for both services. I’ll check overlapping work and integration costs before we start.');
    return {key,code,label,price,note,terms};
  }
  let plan=calculatorPlan();
  const bundle=$('[data-name="bundle"]');
  const recalculate=document.createElement('a');
  recalculate.className='revise-plan';
  recalculate.textContent=t('Пересчитать','Recalculate');
  if(plan){
    if(plan.key==='pair'){
      const label=document.createElement('label');
      const radio=document.createElement('input');
      radio.name='bundle';
      radio.type='radio';
      radio.value='pair';
      const title=document.createElement('span');
      title.textContent=plan.label;
      label.append(radio,title);
      bundle.querySelector('.chips').prepend(label);
    }
    $('input[name="kind"][value="bundle"]').checked=true;
    $('input[name="bundle"][value="'+plan.key+'"]').checked=true;
    recalculate.href=t('guides/cost.html','en/cost.html')+'?plan='+plan.code;
    $('.ticket-top').append(recalculate);
    form.classList.add('prepared','calculated');
  }
  function clearPlan(){
    if(!plan)return;
    plan=null;
    bundle.querySelector('[value="pair"]')?.closest('label').remove();
    recalculate.remove();
    form.classList.remove('calculated');
    const url=new URL(location.href);
    url.searchParams.delete('plan');
    history.replaceState(history.state,'',url);
  }
  const budget=$('#budget'), reply=$('#reply');
  const confirm=$('.draft-confirm');
  const chosenModules=()=>$$('input[name=modules]:checked');
  function estimate(type,detail,modules){
    const original=detail||type;
    let key=original;
    const has=(...names)=>names.some(name=>modules.includes(name));
    if(type==='app' || ((!type||type==='unknown') && has('subscription','account'))){
      if(has('subscription'))key='product';
      else if(key!=='product' && has('catalog','account','payment'))key='business';
    }else if(type==='bot'&&has('crm','payment'))key='crm';
    else if((!type||type==='unknown'||(type==='site'&&(english||!detail||detail==='catalog')))&&has('catalog')&&has('payment'))key='store';
    else if(!english&&type==='site'&&(!detail||detail==='landing')&&has('crm','payment'))key='sitebiz';
    else if((!type||type==='unknown')&&has('crm'))key='crm';
    const item=!detail && key===type && ['bot','app'].includes(type) ? null : options.get(key);
    const label=item?.title||custom[key]||(type?summary(one('kind')):t('Новый проект','New project'));
    const price=item?.price || (type||modules.length?t('По задаче','Custom quote'):t('Выберите задачу','Choose a project'));
    let note='';
    if(!item){
      const priceOf=k=>options.get(k).title+' · '+options.get(k).price;
      if(key==='duo')note=priceOf('landing')+'\n'+priceOf('bot')+'\n'+t('Оплату и автоматическую выдачу доступа оценю отдельно.','Payment integration and automated access are quoted separately.');
      if(key==='suite')note=priceOf('website')+'\n'+priceOf('product')+'\n'+t('Сценарии бота и оплату оценю отдельно.','Bot flows and payment integration are quoted separately.');
      if(key==='catalog')note=t('Зависит от фильтров и оформления заказа.','Depends on the filters and ordering flow.');
      if(key==='dashboard')note=t('Кто будет работать с панелью и откуда поступают данные?','Who will use the dashboard, and where does the data come from?');
      if(details.some(field=>field.dataset.name===type)&&!detail)note=t('Выберите формат выше, чтобы увидеть стоимость.','Choose a format to see the price range.');
    }else if(key!==original){
      note=t('По выбранным функциям ближе всего этот формат.','This is the closest match to your selected features.');
    }
    const extra=has('ai')?t('Интеграцию ИИ оценю отдельно. ','AI integration is priced separately. '):'';
    const terms=extra+(modules.length?t('Ориентир за базовый объём. Уточню стоимость функций и интеграций в смете.','Base scope only. I’ll confirm the cost of features and integrations in the quote.'):
      item?(key==='care'?t('Согласуем лимит работ на месяц.','We’ll agree a monthly limit.'):key==='audit'?t('Вы получите прототип и смету по этапам. Зачёт в разработку согласуем отдельно.','Includes a flow map and estimate.'):t('До старта согласуем полную смету и график платежей.','We’ll agree a price and timeline before work starts.')):'');
    return {label,price,note,terms,recommended:key!==original && item?label:''};
  }

  // One explicit, editable use case per portfolio entry, in both languages.
  const projects=new Map([
    ["yulia", ["duo", "Хочу показать тренировки на сайте, принимать оплату за месяц и выдавать доступ в закрытый канал через бота.", "I’d like to show sample workouts, take monthly payments on my website and let a bot manage access to a private channel."]],
    ["liza", ["website", "Хочу, чтобы клиент мог выбрать услугу, оставить один контакт и оплатить заказ на сайте.", "I’d like customers to pick a service, leave one contact detail and pay online."]],
    ["astroday", ["product", "Хочу принимать оплату на сайте и открывать доступ по подписке в Telegram Mini App.", "I’d like customers to pay on my website and unlock subscriber content in a Telegram Mini App."]],
    ["lyub", ["catalog", "Хочу, чтобы покупатель мог выбрать кольцо по цвету камня и собрать заказ для чата.", "I’d like shoppers to filter rings by stone colour and put together an order for chat."]],
    ["lepestok", ["bot", "Мне нужен бот, который подберёт букет под бюджет и передаст флористу все пожелания одним сообщением.", "I’d like a bot that suggests a bouquet within budget and puts all the details in one message for the florist."]],
    ["miette", ["app", "Хочу, чтобы при заказе торта можно было выбрать начинку и примерить надпись прямо на торте.", "I’d like customers to choose a filling and preview their message on the cake before ordering."]],
    ["sirra", ["website", "Хочу, чтобы гость выбрал даты в календаре и сразу увидел цену за всё проживание.", "I’d like guests to pick dates on a calendar and see the total cost of their stay."]],
    ["pelago", ["app", "Мне нужен аудиогид, где у каждого экспоната рассказ можно послушать или прочитать.", "I’d like visitors to choose between listening to and reading the story behind each exhibit."]],
    ["noctil", ["website", "Хочу, чтобы посетители музея могли рассмотреть экспонат под лупой и переходить к выбранным деталям.", "I’d like visitors to use a virtual magnifier and jump to selected details on an exhibit."]],
    ["rytm", ["app", "Хочу дать людям возможность собрать свой ритм и менять темп во время воспроизведения.", "I’d like people to build a beat and change the tempo while it plays."]],
    ["murmi", ["app", "Мне нужен дневник, где можно отмечать настроение персонажем и оставлять заметку в календаре.", "I’d like a journal where people pick a character to show their mood and add a note to the calendar."]],
    ["ponzu", ["app", "Хочу, чтобы гости выбирали остроту и добавки к блюду и сразу видели их в заказе.", "I’d like diners to choose a spice level and extras and see them in their order straight away."]],
    ["soku", ["catalog", "Хочу, чтобы покупатели подбирали размер по длине стопы и могли поменять его в корзине.", "I’d like shoppers to find their shoe size by foot length and change it in the basket."]],
    ["flux", ["app", "Хочу, чтобы с оборота афиши можно было выбрать выступления двух ночей и сохранить своё расписание.", "I’d like visitors to turn the poster over, choose sets from both nights and save a personal schedule."]],
    ["puff", ["app", "Мне нужен таймер с дугой прогресса вокруг персонажа и крупным обратным отсчётом.", "I’d like a focus timer with a progress ring around a character and a large countdown."]],
    ["taktrun", ["app", "Хочу, чтобы бегуны сравнили две группы по темпу и рассчитали время финиша с учётом остановок.", "I’d like runners to compare the pace of two groups and estimate finish times including breaks."]],
    ["arcolume", ["catalog", "Хочу, чтобы дизайнер мог сверить размеры светильника с местом в интерьере и сохранить спецификацию.", "I’d like designers to check whether a lamp will fit a space and save its specifications."]],
    ["kroma", ["catalog", "Хочу, чтобы покупатели двигали ползунок и сравнивали оттенки обивки на одном кресле.", "I’d like shoppers to drag a slider to compare upholstery colours on the same chair."]],
    ["frazzi", ["app", "Хочу, чтобы после ошибки ученик получал подсказку и мог сразу повторить фразу.", "I’d like learners to get a hint when they make a mistake and try the phrase again immediately."]],
    ["typeplay", ["website", "Хочу, чтобы посетитель мог оживить своё слово на афише и сохранить понравившийся кадр в PNG.", "I’d like visitors to animate their own word on a poster and save a favourite frame as a PNG."]],
    ["tiholes", ["landing", "Хочу, чтобы гости могли рассчитать стоимость проживания и отдельно увидеть доплату за баню и завтраки.", "I’d like guests to estimate their stay and see separate charges for the sauna and breakfast."]],
    ["bort", ["dashboard", "Нужна панель, где диспетчер увидит занятых курьеров и сравнит свободных по времени прибытия.", "I need a dashboard that shows who’s busy and compares arrival times for available couriers."]],
    ["pozdno", ["app", "Хочу, чтобы зрители выбрали сет и увидели время выхода из дома и стоимость входа на всю компанию.", "I’d like guests to choose a set and see when to leave home and how much entry will cost for their group."]],
    ["hoyde", ["app", "Хочу, чтобы на профиле маршрута можно было проверить высоту и оставшееся расстояние в любой точке.", "I’d like hikers to check the elevation and distance left at any point along a route profile."]],
    ["orfe", ["catalog", "Хочу, чтобы покупатели примеряли надписи на обеих сторонах медальона и выбирали шрифт.", "I’d like customers to try different lettering on both sides of a pendant and pick a font."]],
    ["ombre", ["catalog", "Хочу показать, как со временем раскрывается аромат, и предложить пробник рядом с полным флаконом.", "I’d like shoppers to see how a scent develops over time and choose a sample or a full bottle."]],
    ["clay", ["app", "Хочу, чтобы игрок выбирал цель встречи и получал подходящий вариант с кортом и временем.", "I’d like tennis players to pick a goal for the session and see a matching court and time."]],
    ["pulp", ["catalog", "Хочу, чтобы перед подпиской люди сравнивали размер наборов по весу и примерному составу на неделю.", "I’d like subscribers to compare box sizes by weight and see a sample week’s contents before signing up."]],
    ["timbre", ["catalog", "Нужен подбор наушников по тому, где человек слушает музыку, с объяснением рекомендации.", "I’d like a headphone finder that asks where people listen to music and explains its recommendation."]],
    ["layer", ["app", "Хочу, чтобы гости собрали торт из слоёв, увидели цену и сохранили карточку для кондитера.", "I’d like guests to build a cake layer by layer, check the price and save the details for the baker."]],
    ["window", ["app", "Хочу, чтобы гости выбирали стол на плане зала, зная, где тихо и откуда виден закат.", "I’d like diners to pick a table on a floor plan that shows quiet spots and sunset views."]],
    ["prism", ["dashboard", "Хочу видеть по каждому источнику, сколько было заявок и какая доля дошла до встречи.", "I’d like to see enquiry counts by source and the percentage that led to a meeting."]],
    ["lidera", ["catalog", "Хочу, чтобы покупатель мог увидеть оправу на лице и сравнить размеры со своими очками.", "I’d like shoppers to see frames on a face and compare the measurements with their own glasses."]],
    ["swellist", ["landing", "Хочу, чтобы участник выбрал свой уровень и собрал план дня в кемпе от завтрака до вечерней прогулки.", "I’d like surfers to choose their level and plan a camp day from breakfast to an evening walk."]],
    ["usuha", ["catalog", "Хочу показать, сколько матча нужно на несколько чашек латте и на сколько порций хватит банки.", "I’d like shoppers to see how much matcha they need for several lattes and how many servings a tin makes."]],
    ["thorn", ["landing", "Хочу показать флористику по типу съёмки и подсказать, какие размеры прислать для сметы.", "I’d like clients to browse floral work by shoot type and see which measurements I need for a quote."]],
    ["perron", ["app", "Мне нужен подбор поездов, который учитывает приоритеты пассажира и объясняет разницу между вариантами.", "I’d like a train planner that asks what matters to the traveller and explains the trade-offs between options."]],
    ["lunka", ["landing", "Хочу, чтобы клиентки примеряли маникюр и сразу видели цену и время окончания визита.", "I’d like clients to preview a manicure and see the price and finish time before booking."]],
    ["beat", ["landing", "Хочу, чтобы гости выбрали любимых артистов и сохранили именную афишу для сторис.", "I’d like fans to pick their favourite artists and save a personal poster to share."]],
    ["float", ["app", "Хочу, чтобы в подарок можно было сделать именную открытку о полёте и выбрать дату позже.", "I’d like people to make a personalised balloon flight card and choose a date later."]],
    ["negativ", ["app", "Хочу подбирать блок короткометражек под свободное время зрителя и показывать, сколько минут останется.", "I’d like viewers to find a set of short films that fits their schedule and see how many minutes they’ll have left."]],
    ["volt", ["app", "Хочу, чтобы водитель указал желаемый заряд и увидел, сколько энергии нужно добавить в кВт·ч.", "I’d like drivers to set a target charge and see how many kWh they need to add."]],
    ["grip", ["app", "Хочу, чтобы скалолаз нашёл подходящий сектор по своему опыту и заранее понял, какой там рельеф.", "I’d like climbers to find an area suited to their experience and preview the wall terrain."]],
    ["kadr", ["bot", "Мне нужен бот, который соберёт сценарий из четырёх ответов и даст отрепетировать ролик с таймером.", "I’d like a bot that turns four answers into a script and lets people rehearse their video with a timer."]],
    ["vinyl", ["website", "Хочу, чтобы посетитель выбирал пластинку по обложке, слушал её и добавлял в свою коллекцию.", "I’d like visitors to choose a record by its sleeve, listen to it and add it to a collection."]],
    ["mare", ["landing", "Хочу дать заказчику возможность рассмотреть дом на общем виде, в разрезе и на плане.", "I’d like clients to explore a house through an overview, a cross-section and a floor plan."]],
    ["tint", ["app", "Хочу, чтобы гостья могла примерить оттенок и увидеть время окончания визита с учётом процедуры и снятия покрытия.", "I’d like clients to preview a shade and see when a visit would finish, including the treatment and polish removal."]],
    ["nordwind", ["dashboard", "Хочу видеть по секторам, сколько турбин работает и что происходит с остальными.", "I’d like to see how many turbines are running in each sector and check the status of the rest."]],
    ["glisse", ["app", "Хочу делить день катания на части и сохранять для каждой километраж, спуски и заметки.", "I’d like skiers to log distance, runs and notes for each part of their day."]],
    ["04-ceramics", ["landing", "Хочу, чтобы гости могли выбрать изделие и глазурь и сохранить эскиз с планом занятия.", "I’d like guests to choose a piece and glaze, then save a sketch and workshop plan."]],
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
    ["kosmos", ["app", "Хочу, чтобы наблюдатель выбрал объект, рассчитал увеличение и записал, что удалось разглядеть.", "I’d like stargazers to pick an object, calculate magnification and record what they saw."]],
    ["crack", ["landing", "Хочу подбирать кофе по тому, какой баланс кислотности и плотности нравится покупателю.", "I’d like to recommend coffee based on a shopper’s preferred balance of acidity and body."]],
    ["pereplet", ["landing", "Хочу, чтобы заказчик выбрал вариант переплёта по назначению книги и увидел, как она раскроется.", "I’d like customers to choose a binding based on how they’ll use the book and preview how it opens."]],
    ["axis", ["dashboard", "Нужна панель, где видны выполнение плана по линиям, причины остановок и ожидаемое время запуска.", "I need a dashboard showing output against plan for each line, reasons for downtime and expected restart times."]],
    ["marina", ["landing", "Хочу, чтобы гости выбрали длительность прогулки на яхте и увидели, куда успеют доплыть.", "I’d like guests to pick a sailing duration and see which places they can reach in that time."]],
    ["pool", ["app", "Хочу показывать свободные дорожки и помогать пловцу оценить дистанцию за сеанс с учётом темпа и пауз.", "I’d like swimmers to find open lanes and estimate their distance for one session based on pace and rest breaks."]],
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
    mail: email.href.split('?')[0],
    wa: document.querySelector('.messengers a[href^="https://wa.me/"]').href.split('?')[0],
    tg: document.querySelector('.messengers a[href^="https://t.me/"]').href.split('?')[0]
  };
  const basis=document.createElement('p');
  basis.className='ticket-basis';
  const terms=document.createElement('p');
  terms.className='ticket-terms';
  fee.after(basis,terms);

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
    if(((ids[0]==='lyub'||migrated==='dashboard') && location.hash==='#brief-website') || (ids[0]==='astroday' && location.hash==='#brief-app')){
      history.replaceState(history.state,'','#brief-'+migrated);
    }
    attachExample(ids[0],location.hash);
  }
  const brief=document.getElementById('brief');
  const adjust=$('.adjust-brief');
  adjust.onclick=()=>{
    const open=adjust.getAttribute('aria-expanded')!=='true';
    adjust.setAttribute('aria-expanded',String(open));
    adjust.textContent=open?t('Свернуть детали','Hide details'):t('Изменить задачу','Edit project details');
  };
  // The gallery can reference a project directly, without leaving the page or
  // replacing a draft the visitor has already written.
  document.querySelectorAll('.project').forEach(card=>{
    const info=projects.get(card.dataset.id);
    if(info)card.dataset.service=info[0];
  });
  brief.addEventListener('pickexample',e=>{
    const id=e.detail;
    if(!projects.has(id))return;
    clearPlan();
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
  const removeSource=document.createElement('button');
  removeSource.className='remove-source';
  removeSource.hidden=true;
  removeSource.type='button';
  text.after(removeSource);
  removeSource.onclick=()=>{
    entrySource.value='';
    referral?.choose('');
    update();
    text.focus({preventScroll:true});
  };
  function entryLine(){
    if(!entrySource.value)return '';
    const code=referral?.entry?.source===entrySource.value ? referral.entry.code : '';
    return (english?'Source: ':'Источник: ')+entrySource.selectedOptions[0].textContent.replace('*','')+(code?' · '+code:'');
  }
  let generated='', timer;
  function offerConfirmation(){
    confirm.hidden=false;
    confirm.querySelector('button').hidden=false;
    confirm.querySelector('p').textContent='';
  }
  confirm.querySelector('button').onclick=()=>{
    confirm.querySelector('button').hidden=true;
    confirm.querySelector('p').textContent=t('Спасибо! Если сообщение дошло, я отвечу в течение рабочего дня.','Thank you! Once I receive your message, I’ll reply within one working day.');
    window.nvEvent?.('sent_by_visitor');
  };
  function refreshDraft(){
    confirm.hidden=true;
    clearTimeout(timer);
    const empty=!text.value.trim(), edited=text.value!==generated;
    removeSource.hidden=!sourceLine || !text.value.split('\n').includes(sourceLine);
    if(!removeSource.hidden)removeSource.textContent=t('Убрать источник','Remove source')+' · '+sourceLine.slice(sourceLine.indexOf(' ')+1);
    reset.hidden=!edited;
    copy.disabled=empty;
    channels.forEach(button => button.disabled=empty);
    const status=empty?(english ? "Write a message or rebuild the draft from your answers." : 'Введите сообщение или соберите его заново из ответов.'):edited?customHint:'';
    if(hint.textContent!==status)hint.textContent=status;
  }
  function update(){
    const chosen=one('kind'), type=chosen?.value;
    form.classList.toggle('chosen',!!chosen);
    for(const field of details)field.hidden=field.disabled=field.dataset.name!==type;
    const detail=type && one(type);
    if(example && (type!==example.choice || detail?.value!==example.detail))clearExample();
    const modules=chosenModules();
    if(plan && (type!=='bundle'||detail?.value!==plan.key))clearPlan();
    const result=plan || estimate(type,detail?.value,modules.map(i=>i.value));
    // Keep live regions quiet while the visitor is writing.
    if(peekKind.textContent!==result.label)kind.textContent=peekKind.textContent=result.label;
    if(peekFee.textContent!==result.price)fee.textContent=peekFee.textContent=result.price;
    if(basis.textContent!==result.note)basis.textContent=result.note;
    if(terms.textContent!==result.terms)terms.textContent=result.terms;

    const have=$$('input[name="have"]:checked').map(i=>low(i.value)), time=one('time')?.value;
    const lines=[example?t('Здравствуйте, Настасья! Мне понравился проект «'+example.title+'» на nastasya.space.','Hi Nastasya! I liked “'+example.title+'” on nastasya.space.'):t('Здравствуйте, Настасья! Пишу с nastasya.space.','Hi Nastasya! I’m getting in touch via nastasya.space.')];
    if(plan)lines.push(t('В калькуляторе выбраны ','My calculator selection is ')+plan.label+' · '+plan.price+'.',
                       t('Подскажите, что войдёт в смету и сколько времени займёт запуск?','What would the quote cover and how long would it take to launch?'));
    else if(example)lines.push(example.task);
    else if(type==='unknown'||(!type && !about.value.trim()))lines.push(t('Подскажите, с чего начать и как оценить стоимость проекта?','Where should I start and how can I estimate my project cost?'));
    else if(type)lines.push(t('Задача — ','Project — ')+summary(chosen)+(detail?' · '+summary(detail):'')+'.');
    if(!example && context && (goalKey!=='check'||type==='audit'))lines.push(context);
    if(about.value.trim())lines.push(about.value.trim());
    if(modules.length)lines.push(t('Нужны функции — ','Features — ')+modules.map(summary).join(', ')+'.');
    if(result.recommended)lines.push(t('Подойдёт ли для этого вариант «'+result.recommended+'»?','Would “'+result.recommended+'” suit these requirements?'));
    if(selected(budget))lines.push(t('Ориентир по бюджету — ','Approximate budget — ')+selected(budget)+'.');
    if(selected(reply))lines.push(t('Как ответить — ','Reply preference — ')+selected(reply)+'.');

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
  form.addEventListener('input',()=>window.nvEvent?.('brief_start'),{once:true});
  form.addEventListener('input',e=>{
    if(e.target===entrySource)referral?.choose(entrySource.value);
    if(e.target===text)refreshDraft();
    else update();
    // A language switch should keep the new service, never the previous
    // example or any free-form answers. Only use public service keys.
    if (e.target.name==='kind' || e.target.closest('.brief-detail')) {
      const type=one('kind')?.value;
      const detail=type && one(type);
      const key=detail?.value || (['audit','care'].includes(type) ? type : '');
      const url=new URL(location.href);
      url.hash=key && services[key] ? '#brief-'+key : '#brief';
      if(!example)url.searchParams.delete('from');
      history.replaceState(history.state,'',url);
    }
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
      offerConfirmation();
      window.nvEvent?.('open_draft',channel);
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
      offerConfirmation();
      window.nvEvent?.('copy_draft');
      hint.textContent=(english ? "Copied." : 'Текст скопирован.');
    }catch{
      text.focus();
      text.select();
      hint.textContent=(english ? "Choose Copy from the text selection menu." : 'Выберите «Копировать» в меню выделенного текста.');
    }
    timer=setTimeout(()=>hint.textContent='',4000);
  };

  // site.js routes the initial deep link twice, before and after fonts load.
  function choose(service){
    const selection=services[service];
    if(!selection)return;
    form.classList.add('prepared');
    if(plan && plan.key!==service)clearPlan();
    if(example && example.service!==service)clearExample();
    const [choice,detail]=selection;
    for(const input of $$('input[type="radio"]')){
      if(input.name==='kind' && input.value===choice || input.name===choice && input.value===detail)input.checked=true;
    }
    update();
  }
  brief.addEventListener('pickservice',e=>choose(e.detail));
  if(example)choose(example.service);
  else update();
  // Only replace the contact link after this form is fully interactive.
  form.classList.add('ready');
  addEventListener('pageshow',e=>{if(!e.persisted && confirm.hidden)update()});
})();
