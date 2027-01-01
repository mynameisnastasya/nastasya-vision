'use strict';

const byId = id => document.getElementById(id);
const header = document.querySelector('.site-header');
const menu = byId('menu');
const burger = header.querySelector('.burger');
const narrow = matchMedia('(max-width: 740px)');

function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.classList.toggle('open', open);
  // The links precede the toggle in the desktop tab order.
  if (open) menu.querySelector('a').focus({preventScroll: true});
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!burger.contains(event.target) && menu.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    burger.focus();
  }
});
document.addEventListener('focusin', event => {
  if (menu.classList.contains('open') && !header.contains(event.target)) setMenu(false);
});
matchMedia('(max-width: 940px)').addEventListener('change', () => setMenu(false));
header.classList.add('has-menu');

// The visitor can edit the draft in Telegram. Nothing is sent here.
document.querySelectorAll('.inquiry').forEach(link => {
  const service = link.dataset.service;
  const message = 'Таня, привет! Я с сайта. ' + (service
    ? 'Меня интересует «' + service + '». Подскажешь, сколько это стоит и когда можно начать?'
    : 'Хочу обсудить ');
  link.href += '?text=' + encodeURIComponent(message);
});

const picker = document.querySelector('.picker');
const story = byId('case');
const dialog = byId('reading');
const choices = [...picker.querySelectorAll('.choice')];
const cases = [...story.querySelectorAll('.switcher button')];
const panelId = button => button.getAttribute('aria-controls');

function select(buttons, selected, attribute) {
  for (const button of buttons) {
    const active = selected === button;
    button.setAttribute(attribute, String(active));
    byId(panelId(button)).hidden = !active;
  }
}

function choose(button) {
  select(choices, button, 'aria-expanded');
}

function chooseCase(button) {
  select(cases, button, 'aria-pressed');
}

function remember(id) {
  const hash = '#' + id;
  if (location.hash !== hash) history.pushState(null, '', hash);
}

function reveal(button, navigate = false) {
  const isChoice = choices.includes(button);
  if (isChoice) choose(button);
  else chooseCase(button);

  // Keep the controls in view, including after a taller answer closes.
  if (navigate) button.focus({preventScroll: true});
  if (isChoice && narrow.matches) {
    button.scrollIntoView({block: 'start'});
  } else if (navigate) {
    (isChoice ? byId('formats') : story).scrollIntoView({block: 'start'});
  }
}

for (const button of [...choices, ...cases]) {
  button.addEventListener('click', () => {
    if (narrow.matches && button.getAttribute('aria-expanded') === 'true') {
      remember('formats');
      choose(null);
      return;
    }
    remember(panelId(button));
    reveal(button);
  });
}
choose(narrow.matches ? null : choices[0]);
chooseCase(cases[0]);
picker.classList.add('ready');
story.classList.add('ready');
narrow.addEventListener('change', () => {
  if (!narrow.matches && !choices.some(b => b.getAttribute('aria-expanded') === 'true')) {
    choose(choices[0]);
  }
});

const destinations = new Map([...choices, ...cases].map(button => [panelId(button), button]));
for (const link of document.querySelectorAll('a[href^="#"]')) {
  const id = link.hash.slice(1);
  const target = destinations.get(id);
  if (!target) continue;
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    remember(id);
    reveal(target, true);
  });
}

function restorePanel() {
  if (dialog.open) dialog.close();
  const id = location.hash.slice(1);
  const target = destinations.get(id);
  if (target) reveal(target, true);
  else if (id === 'formats') choose(narrow.matches ? null : choices[0]);
  else if (id === 'case') chooseCase(cases[0]);
}
window.addEventListener('hashchange', restorePanel);
if (destinations.has(location.hash.slice(1))) {
  // Initial browser fragment scrolling runs after deferred scripts.
  window.addEventListener('load', restorePanel, {once: true});
}

// Short answers become an editable Telegram draft. Nothing leaves the page.
const letter = document.querySelector('.letter');
const wishes = {
  blog: 'Хочу найти свой стиль и темы для Reels',
  strategy: 'Хочу запустить продукт через блог',
  matrix: 'Хочу разобраться в своих талантах',
  session: 'Хочу решить один конкретный вопрос',
  support: 'Хочу работать вместе каждую неделю'
};

function writeDraft() {
  const {now, want, job} = letter.elements;
  const about = job.value.trim().replace(/[.!\s]+$/, '');
  const format = wishes[want.value] && byId(want.value + '-name').textContent;
  const text = ['Таня, привет! Я с сайта.', now.value, about && 'О себе: ' + about + '.',
    format
      ? wishes[want.value] + '. Думаю про формат «' + format + '». Подскажешь, сколько это стоит и когда можно начать?'
      : 'Подскажешь, какой формат мне подойдёт, сколько это стоит и когда можно начать?'
  ].filter(Boolean).join(' ');
  letter.querySelector('.draft').textContent = text;
  byId('send').href = letter.action + '?text=' + encodeURIComponent(text);
}

letter.addEventListener('input', writeDraft);
letter.addEventListener('submit', event => {
  event.preventDefault();
  byId('send').click();
});
// The format someone reads above is already selected in the message.
choices.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-expanded') !== 'true') return;
  letter.elements.want.value = panelId(button);
  writeDraft();
}));
document.querySelector('[data-unsure]').addEventListener('click', () => {
  letter.elements.want.value = 'any';
  writeDraft();
});
writeDraft();
letter.classList.add('ready');

const ideas = [
  [
    ['Как я решилась', 'Найди в галерее кадр, где ты только начинала. Склей его с кадром из сегодняшнего дня. Назови маленький шаг, с которого всё сдвинулось.', 'Я три месяца собиралась с духом, а первый шаг занял десять минут.'],
    ['Моё первое «нет»', 'Вспомни, от чего ты отказалась, когда выбрала своё дело. Покажи, на что теперь уходит освободившееся время.', 'Когда я перестала соглашаться на всё подряд, у меня появилось время на…'],
    ['За пределами кадра', 'Возьми любимый ролик и найди один неудачный дубль. Покажи оба и расскажи, что помогло тебе попробовать ещё раз.', 'Вот что вы увидели в блоге. А вот как это выглядело через секунду.']
  ],
  [
    ['Спроси у подруги', 'Вспомни вопрос, который подруги задают тебе снова и снова. Сними ответ в трёх кадрах. Покажи саму задачу, свой приём и результат.', 'Я думала, так делают все, пока подруга не спросила, как у меня это получается.'],
    ['Деталь решает', 'Покажи свою работу до и после одной крошечной правки. Дай зрителю секунду заметить разницу и объясни, что ты изменила.', 'В этих двух кадрах отличается только одна вещь. Видишь какая?'],
    ['Моя находка', 'Выбери вещь, которой действительно пользуешься каждый день. Покажи её в деле и назови по одному плюсу и минусу.', 'Я бы купила это ещё раз. Но вот что хорошо бы знать заранее.']
  ],
  [
    ['Моё непопулярное мнение', 'Выбери популярный совет в своей сфере, который тебе не подошёл. Расскажи, что произошло, когда ты ему последовала, и что делаешь теперь.', 'Все советуют начинать с этого. Я попробовала и больше так не делаю.'],
    ['Мой почерк', 'Покажи три узнаваемые детали своих работ. Закрой имя в кадре и предложи зрителям угадать, что объединяет эти примеры.', 'Вот как узнать мою работу без подписи.'],
    ['Идеальная коллаборация', 'Выбери любимый бренд и придумай сцену из своей жизни, где его продукт оказался бы кстати. Сними короткую концепцию и подпиши, что это твоя идея для бренда.', 'Если бы я снимала кампанию мечты, она начиналась бы так…']
  ]
];

function enableCards() {
  const modal = dialog.querySelector('.modal');
  const cards = document.querySelectorAll('.deck button');
  const notice = byId('notice');
  const manual = byId('manual');
  const copy = byId('copy');
  let cardIndex = 0;
  let ideaIndex = 0;
  let copyAttempt = 0;

  function showIdea() {
    const [title, script, hook] = ideas[cardIndex][ideaIndex];
    const name = cards[cardIndex].querySelector('.card-name').textContent;
    modal.dataset.card = cardIndex;
    byId('chosen').textContent = name + ' · ' + (ideaIndex + 1) + ' / ' + ideas[cardIndex].length;
    byId('idea').textContent = title;
    byId('script').textContent = script;
    byId('hook').textContent = '«' + hook + '»';
    notice.textContent = '';
    manual.hidden = true;
    manual.value = '';
    copyAttempt++;
  }

  cards.forEach((card, index) => card.addEventListener('click', () => {
    cardIndex = index;
    const now = new Date();
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    ideaIndex = day % ideas[index].length;
    showIdea();
    dialog.showModal();
    modal.scrollTop = 0;
    dialog.scrollTop = 0;
  }));

  byId('more').addEventListener('click', () => {
    ideaIndex = (ideaIndex + 1) % ideas[cardIndex].length;
    showIdea();
    if (modal.scrollHeight > modal.clientHeight || dialog.scrollHeight > dialog.clientHeight) {
      byId('idea-text').scrollIntoView({block: 'nearest'});
    }
  });

  copy.addEventListener('click', async () => {
    const text = ['idea', 'script', 'hook'].map(id => byId(id).textContent).join('\n\n');
    const attempt = ++copyAttempt;
    notice.textContent = '';
    manual.hidden = true;
    try {
      await navigator.clipboard.writeText(text);
      if (attempt === copyAttempt && dialog.open) notice.textContent = 'Сценарий скопирован';
    } catch {
      if (attempt !== copyAttempt || !dialog.open) return;
      notice.textContent = 'Скопируй выделенный текст вручную.';
      manual.value = text;
      manual.hidden = false;
      manual.focus();
      manual.select();
    }
  });

  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  byId('cards').classList.add('ready');
  header.classList.add('has-cards');
}

if (typeof dialog.showModal === 'function') enableCards();
