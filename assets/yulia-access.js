/* Local portfolio walkthrough. No Telegram, payment provider or account data. */
(() => {
  'use strict';
  const section = document.querySelector('[data-access-demo]');
  if (!section) return;
  const en = document.documentElement.lang === 'en';
  const say = (ru, english) => en ? english : ru;
  const screens = {
    account: {
      step: 1,
      title: say('Кому открыть доступ?', 'Whose account is it?'),
      text: say('Сверьте код на сайте и в боте. В нашем примере оба показывают 7B31. Подтвердите свой аккаунт.', 'The site and the bot show the same four characters, 7B31 in this demo. Confirm the account you’ll use to train.'),
      next: 'checkout',
      action: say('Подтвердить Telegram', 'Confirm Telegram account')
    },
    checkout: {
      step: 2,
      title: say('Месяц за 990 ₽', 'One month for ₽990'),
      text: say('В реальном заказе здесь откроется ЮКасса. В демо можно проверить успешную оплату без ввода карты.', 'Account confirmed. The live checkout will open YooKassa on the site. Here you can simulate a successful payment without a card.'),
      next: 'invite',
      action: say('Показать успешную оплату', 'Simulate payment'),
      other: 'account', alternate: say('Сменить аккаунт', 'Switch account')
    },
    invite: {
      step: 3,
      title: say('Приглашение в боте', 'Your invite has arrived'),
      text: say('Сервер сверил заказ с ЮКассой. Войдите со своего аккаунта или проверьте, что будет, если переслать ссылку подруге.', 'The server has verified the payment with YooKassa. Try joining with your account or see what happens if you forward the link to a friend.'),
      next: 'success',
      action: say('Войти со своего аккаунта', 'Join with my account'),
      other: 'wrong', alternate: say('Попробовать с чужого аккаунта', 'Try a friend’s account')
    },
    wrong: {
      step: 3,
      title: say('Другой аккаунт', 'Different account'),
      text: say('Бот отклонил чужую заявку. У покупательницы приглашение по-прежнему работает. Если она потеряла ссылку, в боте есть команда /access.', 'The bot declined the other account. The buyer can still use the invite. If she loses the link, she can request another one with /access.'),
      next: 'success',
      action: say('Войти со своего аккаунта', 'Join with my account')
    },
    success: {
      step: 3,
      title: say('Канал открыт', 'You’re in'),
      text: say('В примере оплата прошла 28 декабря в 12:00 по Москве. Доступ действует до 28 января, 12:00. Ссылка отозвана. Продлить можно вручную, без автосписаний.', 'In this example you paid on 28 December at noon in Moscow. Access ends on 28 January at noon. The invite is now revoked. Renewal is manual, with no automatic charges.'),
      next: 'account',
      action: say('Пройти ещё раз', 'Try again')
    }
  };
  const find = name => section.querySelector('[data-ya-' + name + ']');
  const first = find('primary'), second = find('other'), title = find('title');
  let state = 'account';
  function present(next, focus) {
    state = next;
    const view = screens[state];
    section.dataset.state = state;
    find('progress').querySelectorAll('li').forEach((item, index) => {
      const current = index + 1 === view.step;
      if (current) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
      item.classList.toggle('ya-done', index + 1 < view.step || state === 'success');
    });
    title.textContent = view.title;
    find('content').textContent = view.text;
    first.textContent = view.action;
    second.hidden = !view.other;
    second.textContent = view.alternate || '';
    find('again').hidden = state === 'account' || state === 'success';
    if (focus) {
      // Keep the next action in reach without recentering the whole case.
      first.focus({preventScroll:true});
      const bounds = first.getBoundingClientRect();
      if (bounds.bottom > window.innerHeight - 8 || bounds.top < 0) first.scrollIntoView({block:'center'});
    }
  }
  first.addEventListener('click', () => present(screens[state].next, true));
  second.addEventListener('click', () => {
    if (screens[state].other) present(screens[state].other, true);
  });
  find('again').addEventListener('click', () => present('account', true));
  present('account', false);
  find('actions').hidden = false;
})();
