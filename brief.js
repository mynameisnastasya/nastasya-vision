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
  const services={
    landing:[(english ? "Website" : 'Сайт'),(english ? "One page" : 'Одна страница')],
    website:[(english ? "Website" : 'Сайт'),(english ? "Up to five pages" : 'До пяти страниц')],
    catalog:[(english ? "Website" : 'Сайт'),(english ? "Product catalogue" : 'Каталог товаров')],
    bot:[(english ? "Telegram bot" : 'Бот в Telegram'),(english ? "One conversation" : 'Один диалог')],
    crm:[(english ? "Telegram bot" : 'Бот в Telegram'),(english ? "Save answers to a spreadsheet or CRM" : 'Записывать ответы в таблицу или CRM')],
    app:['Mini App',(english ? "Up to three" : 'До трёх')],
    duo:[(english ? "Website + bot" : 'Сайт + бот')]
  };
  const catalogTask=(english ? "I need a product catalogue with ordering via Telegram." : 'Нужен сайт с каталогом товаров и заказом в Telegram.');
  const projects=new Map([
    ["soku",["catalog","Хочу обсудить магазин с подбором товара, как в SOKU 08."]],
    ["pelago",["app","Хочу обсудить мобильный аудиогид с озвучкой, как в PELAGO."]],
    ["miette",["app","Хочу обсудить конструктор заказа в Telegram, как у Miette."]],
    ["noctil",["website","Хочу обсудить похожий проект. Мне понравился пример NOCTIL — ночной музей бабочек."]],
    ["rytm",["app","Хочу обсудить похожий проект. Мне понравился пример RYTM 08 — карманная драм-машина."]],
    ["ponzu",["app","Хочу обсудить похожий проект. Мне понравился пример PONZU — раменная в Telegram."]],
    ["sirra",["website","Хочу обсудить похожий проект. Мне понравился пример SIRRA — бронирование риада."]],
    ["flux",["app","Хочу обсудить похожий проект. Мне понравился пример FLUX — билет на фестиваль."]],
    ["puff",["app","Хочу обсудить похожий проект. Мне понравился пример Puff — таймер концентрации."]],
    ["kroma",["catalog","Хочу обсудить похожий проект. Мне понравился пример KROMA — конфигуратор кресла."]],
    ["typeplay",["website","Хочу обсудить похожий проект. Мне понравился пример TYPEPLAY — редактор кинетических плакатов."]],
    ["hoyde",["app","Хочу обсудить похожий проект. Мне понравился пример HØYDE — профиль горного маршрута."]],
    ["orfe",["catalog","Хочу обсудить похожий проект. Мне понравился пример ORFÉ — примерка гравировки."]],
    ["murmi",["app","Мне понравился дневник MURMI. Хочу обсудить похожее мини-приложение с персонажами."]],
    ["ombre",["catalog","Мне понравился проект «Ombre de Sel». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["arcolume",["catalog","Мне понравился проект «Arcolume». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["swellist",["landing","Мне понравился проект «Swellist». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["taktrun",["app","Мне понравился проект «Такт.Run». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["tiholes",["landing","Мне понравился проект «Тихолес». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["frazzi",["app","Мне понравился проект «Фраззи». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["usuha",["catalog","Мне понравился проект «Usuha». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["lidera",["catalog","Мне понравился проект «Lidéra». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["pozdno",["app","Мне понравился проект «Поздно». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["bort",["website","Мне понравился проект «Борт». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["mare",["landing","Мне понравился проект «Casa Bruma». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["sunny",["app","Мне понравился проект «Глазунья». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["pas",["landing","Мне понравился проект «АНТРАКТ». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["pulp",["catalog","Мне понравился проект «Мякоть». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["nordwind",["website","Мне понравился проект «Анемо». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["timbre",["catalog","Мне понравился проект «Тембр». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["fronda",["app","Мне понравился проект «Под листом». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["tint",["app","Мне понравился проект «Lacca». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["horizon",["landing","Мне понравился проект «Вольно». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["zest",["catalog","Мне понравился проект «Цедра». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["ryzh",["app","Мне понравился проект «Усатый». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["modul",["catalog","Мне понравился проект «Ligne 04». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["pereplet",["landing","Мне понравился проект «Корешок». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["forest",["landing","Мне понравился проект «Пластинки». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["pool",["app","Мне понравился проект «Дорожка». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["chrona",["landing","Мне понравился проект «ÉCHELLE». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["freddo",["catalog","Мне понравился проект «Крошка льда». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["clay",["app","Мне понравился проект «Линия корта». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["prism",["website","Мне понравился проект «Prismatica». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["tierra",["catalog","Мне понравился проект «Сосуд». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["marina",["landing","Мне понравился проект «Киль». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["thorn",["landing","Мне понравился проект «Шип». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["axis",["website","Мне понравился проект «Ось 06». Хочу обсудить похожий сценарий для своего бизнеса."]],
    ["float",["app","Мне понравился проект «Над землёй». Хочу обсудить похожий сценарий для своего бизнеса."]],

    ['lyub',['website',catalogTask]],
    ['liza',['website','Хочу разделить услуги и обучение на сайте и добавить поиск по услугам и ценам.']],
    ['astroday',['app','Хочу сделать мини-приложение в Telegram с личным календарём.']],
    ['yulia',['duo','Нужны сайт и Telegram-бот, который поможет выбрать услугу и составить заявку.']],
    ['valeria',['landing','Хочу лендинг с подбором консультации и готовым текстом заявки.']],
    ['lepestok',['bot','Нужен Telegram-бот, который подберёт товар по пожеланиям и бюджету.']],
    ['kadr',['bot','Нужен Telegram-бот, который составит сценарий по ответам на несколько вопросов.']],
    ['05-photo',['landing','Хочу показать портфолио на одной странице в виде фотокниги.']],
    ['interior',['landing','Нужен лендинг с примерами работ и калькулятором стоимости.']],
    ['01-language',['landing','Хочу, чтобы на лендинге можно было пройти пробный урок.']],
    ['04-ceramics',['landing','Нужен лендинг, где можно выбрать занятие и узнать цену для всей группы.']],
    ['03-bicycle',['landing','Хочу, чтобы на лендинге клиент мог отметить проблему прямо на схеме.']],
    ['02-grooming',['landing','Нужен лендинг, где можно узнать длительность услуги и получить личную памятку.']],
    ['crack',['landing','Нужен сайт, который подбирает товар по вкусу и сразу считает цену.']],
    ['layer',['app','Нужно мини-приложение, где гость сам собирает торт и отправляет описание.']],
    ['rain',['landing','Хочу сайт, который объясняет товар через образы, а не через характеристики.']],
    ['beat',['landing','Нужен сайт события с программой и именным билетом, которым захотят поделиться.']],
    ['lunka',['landing','Нужен лендинг, где можно примерить услугу, узнать цену и время.']],
    ['quiet',['landing','Нужен сайт с атмосферой места, календарём и расчётом стоимости.']],
    ['vinyl',['website','Нужен магазин, где товар можно послушать или попробовать до покупки.']],
    ['level',['landing','Нужен калькулятор, который покажет изделие и цену по размерам клиента.']],
    ['window',['app','Нужно мини-приложение с бронью места на плане.']],
    ['points',['bot','Нужен Telegram-бот, который по ответам собирает личный список для клиента.']]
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
  unknown.before(duo);

  // Only a known case paired with its own service can supply a reference.
  const ids=new URLSearchParams(location.search).getAll('from');
  let example=null;
  function attachExample(id,route){
    const project=projects.get(id);
    if(!project || route!=='#brief-'+project[0])return;
    example?.banner.remove();
    const entry=document.querySelector('.project[data-id="'+id+'"]');
    if(!entry)return;
    const title=entry.querySelector('h3').textContent.trim();
    const [service,task]=project;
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
  if(ids.length===1)attachExample(ids[0],location.hash);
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
    const note=type==='duo'?(english ? "Landing page " : 'Лендинг ')+money(base.site)+(english ? "\nTelegram bot " : '\nTelegram-бот ')+money(base.bot):
      catalog?(english ? "Multi-page website " : 'Многостраничный сайт ')+money(Number(detail.dataset.fee))+(english ? ". Catalogue features are quoted separately." : '. Стоимость каталога уточним отдельно.'):'';
    // Keep the live regions quiet while the visitor types.
    if(peekKind.textContent!==label)kind.textContent=peekKind.textContent=label;
    if(peekFee.textContent!==price)fee.textContent=peekFee.textContent=price;
    if(basis.textContent!==note)basis.textContent=note;
    if(terms.textContent!==conditions)terms.textContent=conditions;

    const have=$$('input[name="have"]:checked').map(i=>low(i.value)), time=one('time')?.value;
    const lines=[example?(english ? "Hi Nastasya! I liked your project “" : 'Здравствуйте, Настасья! Мне понравился проект «')+example.title+(english?'”.':'».'):(english ? "Hi Nastasya! I’d like to discuss a project." : 'Здравствуйте, Настасья! Хочу обсудить проект.')];
    if(example)lines.push(english ? 'I’d like to discuss something similar for my business.' : example.task);
    else if(catalog)lines.push(catalogTask);
    else if(type)lines.push(wording?.[1]||{
      site:(english ? "I need a website." : 'Нужен сайт.'),bot:(english ? "I need a Telegram bot." : 'Нужен Telegram-бот.'),app:(english ? "I’m interested in a Telegram Mini App." : 'Интересует мини-приложение в Telegram.'),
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
  const picks=new Map([['duo','duo'],['Каталог','catalog']]);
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
