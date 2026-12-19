(() => {
  'use strict';
  const form=document.querySelector('.brief-form');
  if(!form)return;
  const $=q=>form.querySelector(q), $$=q=>Array.from(form.querySelectorAll(q));
  const kind=$('.ticket-kind'),fee=$('.ticket-fee'),text=$('.ticket-text'),send=$('.ticket-send'),copy=$('.ticket-copy'),hint=$('.ticket-hint');
  const peekKind=$('.peek-kind'),peekFee=$('.peek-fee');
  const address='https://t.me/April1Joke', calm=hint.textContent;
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
  let message='',timer;
  function update(){
    const chosen=one('kind')?.value,type=branch[chosen];
    for(const t of ['site','bot','app'])$('.when-'+t).hidden=t!==type;
    const detail=type&&one(type);
    const wording=descriptions[detail?.value];
    kind.textContent=wording?.[0]||names[type]||(chosen?'Подберём вместе':'Новый проект');
    fee.textContent=money(Number(detail?.dataset.fee)||base[type]||15000);
    peekKind.textContent=kind.textContent;peekFee.textContent=fee.textContent;
    const have=$$('input[name="have"]:checked').map(i=>low(i.value)),time=one('time')?.value,about=$('textarea').value.trim().replace(/\s+/g,' ');
    const lines=['Здравствуйте! Хочу обсудить проект.'];
    if(type)lines.push(wording?.[1]||{site:'Нужен сайт.',bot:'Нужен Telegram-бот.',app:'Интересует мини-приложение в Telegram.'}[type]);
    else if(chosen)lines.push('Пока не знаю, что подойдёт, сайт или бот.');
    if(about)lines.push(about+(/[.!?…]$/.test(about)?'':'.'));
    if(have.length)lines.push('Уже есть '+have.join(', ')+'.');
    if(time)lines.push(time==='Не спешу'?'Со сроками не спешу.':'Хотелось бы запустить '+low(time)+'.');
    message=lines.join('\n');
    text.textContent=message;
    send.href=address+'?text='+encodeURIComponent(message);
  }
  form.addEventListener('input',update);
  form.addEventListener('submit',e=>e.preventDefault());
  copy.onclick=async()=>{
    clearTimeout(timer);
    try{await navigator.clipboard.writeText(message);hint.textContent='Текст скопирован.'}
    catch{
      const range=document.createRange();range.selectNodeContents(text);
      const s=getSelection();s.removeAllRanges();s.addRange(range);hint.textContent='Текст выделен, его можно скопировать.';
    }
    timer=setTimeout(()=>hint.textContent=calm,3200);
  };
  // "Собрать заявку" next to a price carries the choice into the form.
  const pick={'Лендинг':['Сайт','Одна страница'],'Многостраничный сайт':['Сайт','До пяти страниц'],'Telegram-бот':['Бот в Telegram','Один диалог'],'Бот с интеграциями':['Бот в Telegram','Записывать ответы в таблицу или CRM'],'Telegram Mini App':['Mini App','До трёх']};
  document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{
    for(const value of pick[a.dataset.pick])$$('input').find(i=>i.value===value).checked=true;
    update();
  }));
  update();
})();
