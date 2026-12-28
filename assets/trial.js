// This is a self-contained portfolio walkthrough. It has no account, payment,
// astrology or Telegram backend. Changing step never navigates away.
(() => {
  'use strict';
  const demo = document.getElementById('demo');
  if (!demo) return;
  const en = document.documentElement.lang === 'en';
  const t = (ru, eng) => en ? eng : ru;
  const mount = demo.querySelector('.nv-mount');
  const stages = demo.querySelector('.nv-demo-steps');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const days = en ? [
    ['Mon', '28', 'December', 'Choose one thing for yourself', 'Picture an ordinary morning. Which of the things on your wish list would you actually use?', 'Set a spending limit and leave the final decision until tomorrow.'],
    ['Tue', '29', 'December', 'Give the evening some space', 'Keep a gap between your last meeting and your plans for the evening.', 'Try setting aside a little time for a walk or a quiet dinner.'],
    ['Wed', '30', 'December', 'Tell someone what mattered', 'A short voice note can mean more than a long holiday message.', 'Think of one thing a friend did this year and tell them why it stayed with you.'],
    ['Thu', '31', 'December', 'Make the celebration yours', 'Choose a tradition that makes you happy and let someone else take care of a small task.', 'A familiar song, a favourite dish or a call might be enough.'],
    ['Fri', '1', 'January', 'Start with a slow morning', 'Keep the first morning of the year free from plans. See how you feel after breakfast.', 'Pick just one thing you want to try this month.'],
    ['Sat', '2', 'January', 'Call a friend', 'If you’ve been meaning to catch up, suggest a walk and name a time.', 'A walk around the block may be easier to arrange than a big night out.']
  ] : [
    ['Пн','28','декабря','Что купить для себя?','Представь обычное утро после праздников. Какая вещь из списка желаний всё ещё будет тебя радовать?', 'Выбери одну вещь, запиши цену и вернись к решению завтра.'],
    ['Вт','29','декабря','Оставь вечер свободным','Саша, попробуй оставить паузу между последней встречей и вечерними планами.', 'В это время можно пройтись пешком или спокойно поужинать дома.'],
    ['Ср','30','декабря','Вспомни, за что ты благодарна','Вместо длинного поздравления запиши подруге короткое голосовое.', 'Вспомни один её поступок за этот год и скажи, почему он оказался для тебя таким важным.'],
    ['Чт','31','декабря','Как ты хочешь встретить год?','Выбери любимую праздничную традицию. Одно из оставшихся дел предложи взять на себя кому-то из близких.', 'Это может быть любимое блюдо, знакомая песня или звонок родителям.'],
    ['Пт','1','января','Начни год без спешки','Оставь утро свободным. После завтрака будет проще понять, чего хочется в первый день года.', 'Выбери что-то одно, что тебе интересно попробовать в январе.'],
    ['Сб','2','января','Кого давно хотелось увидеть?','Саша, если вы с подругой всё никак не встретитесь, предложи ей прогуляться сегодня.', 'Назови место и время. Договориться о короткой прогулке обычно проще, чем спланировать целый вечер.']
  ];
  const profile = t('Саша','Sasha');
  const chevron='<svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
  const emblem='<svg width="29" height="29" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="15" stroke="currentColor" opacity=".55"/><path d="M8 17c-7-16 15-11 15 2C19 5 0 7 13 19" stroke="currentColor"/><path d="m22 14 1 5 5 2-5 1-2 5-1-5-5-2 5-1Z" fill="currentColor"/></svg>';
  let day=0, screen='day', expanded=false, active=false;
  const label = i => en ? days[i][2]+' '+days[i][1] : days[i][1]+' '+days[i][2];
  const currentStep=()=>screen==='day'?'day':['checkout','success','cancel','expire'].includes(screen)?'outcome':'access';
  const button=(action, text, quiet=false)=>'<button type="button" data-action="'+action+'" class="'+(quiet?'nv-secondary':'nv-primary')+'">'+text+(quiet?'':chevron)+'</button>';
  const dayScreen=()=>{
    const item=days[day];
    const dates=days.map((d,i)=>'<button type="button" data-index="'+i+'" aria-label="'+label(i)+'" aria-pressed="'+(i===day)+'"><span>'+d[0]+'</span><b>'+d[1]+'</b></button>').join('');
    return '<div class="nv-dates" role="group" aria-label="'+t('Дата прогноза','Forecast date')+'">'+dates+'</div>'+
      '<div class="nv-forecast"><div class="nv-sky" style="--shade:'+day+'"><span>'+label(day)+'</span><b>'+t('Убывающая<br>Луна','Waning<br>Moon')+'</b><i aria-hidden="true"></i></div>'+
      '<div class="nv-reading"><h3 tabindex="-1">'+item[3]+'</h3><p>'+item[4]+'</p>'+(expanded?'<p>'+item[5]+'</p>':'')+
      '<button type="button" data-action="expand" aria-expanded="'+expanded+'">'+(expanded?t('Свернуть','Show less'):t('Читать дальше','Read more'))+'</button></div></div>'+
      button('access',active?t('Мой доступ','My membership'):t('Попробовать подписку','Try a subscription'));
  };
  const cards={
    access:[t('Пробный период','Trial period'),t('Три дня закончились','Your three days are up'),
      t('Подписка открывает прогнозы и календарь. Сначала проверь, к какому Telegram привязать доступ.','Subscribe to reopen your forecasts and calendar. First check which Telegram account to use.'),
      ['verify',t('Подтвердить профиль','Check profile')],['day',t('Назад к прогнозу','Back to forecast')]],
    verify:[t('Профиль Telegram','Telegram profile'),profile+' · '+t('демо','demo'),
      t('В этом примере сайт уже получил подтверждение из Telegram. Доступ откроется именно в этом профиле.','In this example Telegram has confirmed your account. Access will open for this profile only.'),
      ['checkout',t('Всё верно','This is my profile')],['switch',t('Это другой аккаунт','This is a different account')]],
    switch:[t('Смена профиля','Switch account'),t('Проверь аккаунт','Check your account'),
      t('Если в Telegram открыта другая учётная запись, переключись на нужную и подтверди вход ещё раз. В демо мы вернёмся к профилю Саши.','Switch to the right account in Telegram and confirm it again. This demo will return to Sasha’s sample profile.'),
      ['verify',t('Вернуться к профилю','Return to profile')],['day',t('К прогнозу','Back to forecast')]],
    checkout:[t('Оплата на сайте','Website checkout'),t('Подписка для Саши','Sasha’s subscription'),
      t('Какой результат оплаты показать? В демо можно проверить оба варианта. Денег не спишем.','Choose a payment outcome. You can try both paths without entering payment details.'),
      ['success',t('Оплата прошла','Payment succeeds')],['cancel',t('Оплату отменили','Payment cancelled')]],
    success:[t('Подписка активна','Membership active'),t('Доступ открыт','Access granted'),
      t('После подтверждения оплаты Саша возвращается в Telegram. Выбранная дата сохранилась.','Once payment is confirmed, Sasha returns to Telegram. The selected date is still there.'),
      ['day',t('Мой прогноз','My forecast')],['expire',t('Показать окончание подписки','Simulate expiry')]],
    cancel:[t('Оплата отменена','Payment cancelled'),t('Доступ пока закрыт','Access is still locked'),
      t('Оплата не подтверждена. Можно повторить попытку для того же аккаунта или вернуться к демо.','There’s no confirmed payment. Retry for the same account or go back to the demo.'),
      ['checkout',t('Попробовать ещё раз','Try again')],['day',t('Вернуться в демо','Back to demo')]],
    expire:[t('Срок доступа','Access period'),t('Подписка закончилась','Membership expired'),
      t('В Telegram приходит напоминание со ссылкой на продление через сайт. В демо откроется проверка профиля.','A Telegram reminder links to renewal on the website. In the demo, you’ll return to the profile check.'),
      ['verify',t('Продлить в демо','Try renewal')],['day',t('Вернуться в демо','Back to demo')]]
  };
  function accessScreen(){
    const [kicker,title,copy,primary,secondary]=cards[screen];
    return '<div class="nv-access"><div class="nv-orb" aria-hidden="true"><i></i></div><span>'+kicker+'</span><h3 tabindex="-1">'+title+'</h3><p>'+copy+'</p></div>'+
      button(primary[0],primary[1])+button(secondary[0],secondary[1],true);
  }
  const device=document.createElement('div');
  device.className='nv-device';
  device.innerHTML='<div class="nv-appbar">'+emblem+'ASTRODAY <span>'+t('Демо','Demo')+'</span></div><div class="nv-phone"></div>'+
    '<div class="nv-device-foot"><span></span><button type="button" data-action="reset">'+t('Заново','Reset')+'</button></div>';
  const phone=device.querySelector('.nv-phone');
  const status=device.querySelector('.nv-device-foot span');
  mount.replaceChildren(device);
  stages.hidden=false;
  function show(focus){
    const step=currentStep();
    for(const btn of stages.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.stage===step));
    phone.innerHTML=screen==='day'?dayScreen():accessScreen();
    status.textContent=active?t('Подписка активна','Membership active'):t('Без списаний','No charges');
    if(focus){
      const target=phone.querySelector(focus);
      target?.focus({preventScroll:true});
      if(target && (target.getBoundingClientRect().top < 95 || target.getBoundingClientRect().bottom > innerHeight-32)){
        device.scrollIntoView({block:'center',behavior:'instant'});
      }
      const view=phone.querySelector('.nv-forecast,.nv-access');
      if(!reduced.matches)view.animate?.([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
      window.nvEvent?.('demo_step',screen);
    }
  }
  demo.addEventListener('click',event=>{
    const btn=event.target.closest('button');
    if(!btn)return;
    const {index,action,stage}=btn.dataset;
    if(index!==undefined){
      day=Number(index);
      show('[data-index="'+index+'"]');
      return;
    }
    if(action==='expand'){
      expanded=!expanded;
      show('[data-action="expand"]');
      return;
    }
    if(action==='reset'){
      day=0;active=false;expanded=false;screen='day';
    }else if(stage==='outcome'){
      screen=active?'success':screen==='cancel'?'cancel':'checkout';
    }else if(action||stage){
      screen=action||stage;
      if(screen==='access'&&active)screen='success';
      if(screen==='success')active=true;
      if(screen==='expire'||screen==='cancel')active=false;
    }
    show(stage?null:'h3');
    if(stage)window.nvEvent?.('demo_step',screen);
  });
  show();
})();

(() => {
  const video=document.querySelector('#nv-walkthrough');
  if (!video) return;
  const items=[...document.querySelectorAll('.nv-chapters button')];
  let mark;
  items.forEach(button=>button.addEventListener('click',()=>{
    const position=Number(button.dataset.seek);
    video.currentTime=position;
    video.play().catch(()=>{ video.controls=true });
    const r=video.getBoundingClientRect();
    if(r.y<80 || r.bottom>innerHeight)video.scrollIntoView({block:'center',behavior:'instant'});
  }));
  video.addEventListener('timeupdate',()=>{
    const item=items.filter(b=>Number(b.dataset.seek)<=video.currentTime).pop();
    if(!item||mark===item)return;
    mark?.removeAttribute('aria-current');
    item.setAttribute('aria-current','step');
    mark=item;
  });
  video.addEventListener('play',()=>window.nvEvent?.('case_video','astroday'),{once:true});
  new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting&&!document.fullscreenElement&&!video.webkitDisplayingFullscreen&&!video.paused)video.pause();
  }).observe(video);
})();
