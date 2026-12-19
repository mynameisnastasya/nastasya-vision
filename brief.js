(() => {
  'use strict';
  const form=document.querySelector('.brief-form');
  if(!form)return;
  const $=q=>form.querySelector(q), $$=q=>Array.from(form.querySelectorAll(q));
  const kind=$('.ticket-kind'), fee=$('.ticket-fee'), text=$('.ticket-text');
  const copy=$('.ticket-copy'), hint=$('.ticket-hint'), reset=$('.ticket-reset');
  const peekKind=$('.peek-kind'), peekFee=$('.peek-fee'), about=$('#about-you');
  const one=name=>$('input[name="'+name+'"]:checked');
  const money=n=>'от '+n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
  const low=s=>s[0].toLowerCase()+s.slice(1);
  const branch={'Сайт':'site','Бот в Telegram':'bot','Mini App':'app','Сайт + бот':'duo'};
  const base={site:30000,bot:15000,app:80000};
  const names={site:'Сайт',bot:'Telegram-бот',app:'Telegram Mini App',duo:'Сайт + бот'};
  const descriptions={
    'Одна страница':['Лендинг','Нужен сайт на одной странице.'],
    'До пяти страниц':['Сайт до пяти страниц','Нужен сайт до пяти страниц.'],
    'Больше или с каталогом':['Сайт с каталогом или от шести страниц','Хочу обсудить большой сайт или каталог.'],
    'Один диалог':['Telegram-бот с одним диалогом','Нужен Telegram-бот с одним диалогом.'],
    'Записывать ответы в таблицу или CRM':['Бот с интеграциями','Нужен Telegram-бот, который передаёт ответы в таблицу или CRM.'],
    'До трёх':['Mini App до трёх экранов','Интересует мини-приложение в Telegram до трёх экранов.'],
    'Больше трёх':['Mini App от четырёх экранов','Интересует мини-приложение в Telegram на четыре экрана или больше.']
  };
  const services={
    landing:['Сайт','Одна страница'],
    website:['Сайт','До пяти страниц'],
    catalog:['Сайт','Больше или с каталогом'],
    bot:['Бот в Telegram','Один диалог'],
    crm:['Бот в Telegram','Записывать ответы в таблицу или CRM'],
    app:['Mini App','До трёх'],
    duo:['Сайт + бот']
  };
  const catalogTask='Нужен сайт с каталогом товаров и заказом в Telegram.';
  const projects=new Map([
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
    ['02-grooming',['landing','Нужен лендинг, где можно узнать длительность услуги и получить личную памятку.']]
  ]);

  // Leave the plain chat link intact when JavaScript is unavailable.
  const link=$('.ticket-send'), address=link.href;
  const send=document.createElement('button');
  send.type='button';
  send.className=link.className;
  send.append(link.querySelector('svg'),'Открыть черновик в Telegram');
  const privacy=document.createElement('p');
  privacy.className=privacy.id='ticket-privacy';
  privacy.textContent='Сайт не сохраняет ответы. Не указывайте пароли и данные клиентов. При открытии черновика Telegram получит текст. Отправить его в чат с @April1Joke сможете только вы.';
  send.setAttribute('aria-describedby',privacy.id);
  link.replaceWith(privacy,send);
  const basis=document.createElement('p');
  basis.className='ticket-basis';
  fee.after(basis);
  const unknown=$('input[value="Пока не знаю"]').parentElement;
  const duo=unknown.cloneNode(true);
  duo.querySelector('input').value=duo.querySelector('span').textContent=names.duo;
  unknown.before(duo);

  // Only a known case paired with its own service can supply a reference.
  const ids=new URLSearchParams(location.search).getAll('from');
  const id=ids.length===1?ids[0]:null;
  const project=projects.get(id);
  let example=null, catalog=false;
  if(project && location.hash==='#brief-'+project[0]){
    const title=document.querySelector('.project[data-id="'+id+'"] h3').textContent.trim();
    const [service,task]=project;
    const [choice,detail]=services[id==='lyub'?'catalog':service];
    const banner=document.createElement('div');
    banner.className='brief-example';
    const cover=new Image();
    cover.alt='';
    cover.src='projects/small/'+id+'.webp';
    const label=document.createElement('p');
    label.id='brief-example-name';
    label.textContent='По примеру «'+title+'»';
    const remove=document.createElement('button');
    remove.type='button';
    remove.textContent='Убрать пример';
    remove.setAttribute('aria-describedby',label.id);
    banner.append(cover,label,remove);
    $('.asks').prepend(banner);
    example={service,task,title,choice,detail,banner};
    remove.onclick=()=>{
      clearExample();
      update();
      one('kind')?.focus();
    };
  }
  function clearExample(){
    if(!example)return;
    example.banner.remove();
    const url=new URL(location.href);
    url.searchParams.delete('from');
    if(url.hash==='#brief-'+example.service)url.hash='#brief';
    example=null;
    history.replaceState(history.state,'',url);
  }

  const customHint='Вы правите текст вручную. Чтобы включить новые ответы, соберите сообщение заново.';
  let generated='', timer;
  function refreshDraft(){
    clearTimeout(timer);
    const empty=!text.value.trim(), edited=text.value!==generated;
    reset.hidden=!edited;
    copy.disabled=send.disabled=empty;
    const status=empty?'Введите сообщение или соберите его заново из ответов.':edited?customHint:'';
    if(hint.textContent!==status)hint.textContent=status;
  }
  function update(){
    const chosen=one('kind')?.value, type=branch[chosen];
    for(const t of Object.keys(base)){
      const field=$('.when-'+t);
      field.hidden=field.disabled=t!==type;
    }
    const detail=type && one(type);
    if(example && (chosen!==example.choice || detail?.value!==example.detail))clearExample();
    if(type!=='site' || detail?.value!==services.catalog[1])catalog=false;
    const wording=descriptions[detail?.value];
    const label=catalog?'Каталог с заказом в Telegram':wording?.[0]||names[type]||(chosen?'Подберём вместе':'Новый проект');
    const price=base[type] && !catalog?money(Number(detail?.dataset.fee)||base[type]):'По задаче';
    const note=type==='duo'?'Лендинг '+money(base.site)+'\nTelegram-бот '+money(base.bot):
      catalog?'Многостраничный сайт '+money(Number(detail.dataset.fee))+'. Стоимость каталога уточним отдельно.':'';
    // Keep the live regions quiet while the visitor types.
    if(peekKind.textContent!==label)kind.textContent=peekKind.textContent=label;
    if(peekFee.textContent!==price)fee.textContent=peekFee.textContent=price;
    if(basis.textContent!==note)basis.textContent=note;
    $('.peek').setAttribute('aria-label','К черновику. '+label+'. '+price);

    const have=$$('input[name="have"]:checked').map(i=>low(i.value)), time=one('time')?.value;
    const lines=[example?'Здравствуйте, Настасья! Мне понравился проект «'+example.title+'».':'Здравствуйте, Настасья! Хочу обсудить проект.'];
    if(example)lines.push(example.task);
    else if(catalog)lines.push(catalogTask);
    else if(type)lines.push(wording?.[1]||{
      site:'Нужен сайт.',bot:'Нужен Telegram-бот.',app:'Интересует мини-приложение в Telegram.',
      duo:'Хочу связать сайт и Telegram-бота.'
    }[type]);
    else if(chosen)lines.push('Помогите выбрать подходящий формат.');
    if(about.value.trim())lines.push(about.value.trim());
    if(have.length)lines.push('Уже есть '+have.join(', ')+'.');
    if(time)lines.push(time==='Не спешу'?'Со сроками не спешу.':'Хотелось бы запустить '+low(time)+'.');

    // A custom draft belongs to the visitor, even after the service changes.
    const custom=text.value!==generated;
    generated=lines.join('\n');
    if(!custom)text.value=generated;
    refreshDraft();
  }
  form.addEventListener('input',e=>e.target===text?refreshDraft():update());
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
  send.onclick=e=>{
    const message=text.value.trim();
    if(!e.isTrusted || !message)return;
    const url=new URL(address);
    url.searchParams.set('text',message);
    window.open(url.href,'_blank','noopener,noreferrer');
    clearTimeout(timer);
    hint.textContent='Если черновик не открылся, скопируйте текст и вставьте его в чат @April1Joke.';
  };
  copy.onclick=async()=>{
    clearTimeout(timer);
    try{
      await navigator.clipboard.writeText(text.value.trim());
      hint.textContent='Текст скопирован.';
    }catch{
      text.focus();
      text.select();
      hint.textContent='Выберите «Копировать» в меню выделенного текста.';
    }
    timer=setTimeout(refreshDraft,4000);
  };

  // site.js routes the initial deep link twice, before and after fonts load.
  function choose(service){
    const selection=services[service];
    if(!selection)return;
    if(example && example.service!==service)clearExample();
    catalog=service==='catalog' || (example!==null && id==='lyub');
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
