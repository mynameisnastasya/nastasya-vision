(() => {
  'use strict';
  const form=document.querySelector('.brief-form');
  if(!form)return;
  const $=q=>form.querySelector(q), $$=q=>Array.from(form.querySelectorAll(q));
  const kind=$('.ticket-kind'),fee=$('.ticket-fee'),text=$('.ticket-text'),send=$('.ticket-send'),copy=$('.ticket-copy'),hint=$('.ticket-hint');
  const peekKind=$('.peek-kind'),peekFee=$('.peek-fee');
  const reset=$('.ticket-reset'), about=$('#about-you');
  const address=send.href, calm=hint.textContent;
  const branch={'Сайт':'site','Бот в Telegram':'bot','Mini App':'app'};
  const base={site:30000,bot:15000,app:80000};
  const names={site:'Сайт',bot:'Telegram-бот',app:'Telegram Mini App'};
  const descriptions={
    'Одна страница':['Лендинг','Нужен сайт на одной странице.'],
    'До пяти страниц':['Сайт до пяти страниц','Нужен сайт до пяти страниц.'],
    'Больше или с каталогом':['Сайт с каталогом или от шести страниц','Хочу обсудить большой сайт или каталог.'],
    'Один диалог':['Telegram-бот с одним диалогом','Нужен Telegram-бот с одним диалогом.'],
    'Записывать ответы в таблицу или CRM':['Бот с интеграциями','Нужен Telegram-бот, который передаёт ответы в таблицу или CRM.'],
    'До трёх':['Mini App до трёх экранов','Интересует мини-приложение в Telegram до трёх экранов.'],
    'Больше трёх':['Mini App от четырёх экранов','Интересует мини-приложение в Telegram на четыре экрана или больше.']
  };
  const one=name=>$(`input[name="${name}"]:checked`);
  const money=n=>'от '+n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
  const low=s=>s[0].toLowerCase()+s.slice(1);
  const customHint='Вы редактируете сообщение вручную. Чтобы учесть новые ответы, соберите его заново.';
  let generated='', timer;
  function refreshDraft(){
    clearTimeout(timer);
    const message=text.value.trim();
    const edited=text.value!==generated;
    reset.hidden=!edited;
    copy.disabled=!message;
    const url=new URL(address);
    if(message)url.searchParams.set('text',message);
    send.href=url.href;
    const status=edited?customHint:calm;
    if(hint.textContent!==status)hint.textContent=status;
  }
  function update(){
    const chosen=one('kind')?.value,type=branch[chosen];
    for(const t of Object.keys(base)){
      const field=$('.when-'+t);
      field.hidden=field.disabled=t!==type;
    }
    const detail=type&&one(type);
    const wording=descriptions[detail?.value];
    const label=wording?.[0]||names[type]||(chosen?'Подберём вместе':'Новый проект');
    const price=type?money(Number(detail?.dataset.fee)||base[type]):'По задаче';
    // Keep the live regions quiet when someone is typing their own description.
    peekKind.textContent=label;
    if(kind.textContent!==label)kind.textContent=label;
    peekFee.textContent=price;
    if(fee.textContent!==price)fee.textContent=price;

    const have=$$('input[name="have"]:checked').map(i=>low(i.value)),time=one('time')?.value;
    const lines=['Здравствуйте, Настасья! Хочу обсудить проект.'];
    if(type)lines.push(wording?.[1]||{site:'Нужен сайт.',bot:'Нужен Telegram-бот.',app:'Интересует мини-приложение в Telegram.'}[type]);
    else if(chosen)lines.push('Помогите выбрать подходящий формат.');
    if(about.value.trim())lines.push(about.value.trim());
    if(have.length)lines.push('Уже есть '+have.join(', ')+'.');
    if(time)lines.push(time==='Не спешу'?'Со сроками не спешу.':'Хотелось бы запустить '+low(time)+'.');

    // A custom draft belongs to the visitor, even after a different price is picked.
    const custom=text.value!==generated;
    generated=lines.join('\n');
    if(!custom)text.value=generated;
    refreshDraft();
  }
  form.addEventListener('input',e=>e.target===text?refreshDraft():update());
  form.addEventListener('submit',e=>e.preventDefault());
  reset.onclick=()=>{
    text.value=generated;
    text.focus();
    refreshDraft();
  };
  copy.onclick=async()=>{
    clearTimeout(timer);
    const status=reset.hidden?calm:customHint;
    try{
      await navigator.clipboard.writeText(text.value.trim());
      hint.textContent='Текст скопирован.';
    }catch{
      text.focus();
      text.select();
      hint.textContent='Выберите «Копировать» в меню выделенного текста.';
    }
    timer=setTimeout(()=>hint.textContent=status,4000);
  };
  // "Собрать заявку" next to a price carries the choice into the form.
  const pick={'Лендинг':['Сайт','Одна страница'],'Многостраничный сайт':['Сайт','До пяти страниц'],'Telegram-бот':['Бот в Telegram','Один диалог'],'Бот с интеграциями':['Бот в Telegram','Записывать ответы в таблицу или CRM'],'Telegram Mini App':['Mini App','До трёх']};
  function choose(name){
    const selection=pick[name];
    if(!selection)return;
    for(const value of selection){
      const option=$$('input').find(i=>i.value===value);
      if(option)option.checked=true;
    }
    update();
  }
  document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',e=>{
    if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey)choose(a.dataset.pick);
  }));
  document.getElementById('brief').addEventListener('pickservice', e=>{
    if(e.detail==='duo'){
      if(!about.value.trim())about.value='Хочу обсудить сайт и Telegram-бота, как в проекте «Юля онлайн».';
      update();
      return;
    }
    choose(e.detail);
  });
  update();
  addEventListener('pageshow',update);
})();
