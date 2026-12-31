'use strict';

const menu = document.getElementById('menu');
const burger = document.querySelector('.burger');

function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!burger.contains(event.target) && menu.classList.contains("open")) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    burger.focus();
  }
});
document.querySelector('.site-header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(max-width: 940px)').addEventListener('change', () => setMenu(false));

// Telegram only opens a draft. The visitor decides whether to send it.
document.querySelectorAll('.inquiry').forEach(link => {
  const message = 'Таня, привет! Меня интересует формат «' + link.dataset.service
    + '». Подскажешь, пожалуйста, стоимость и ближайшие даты?';
  link.href += '?text=' + encodeURIComponent(message);
});

const tabs = document.querySelectorAll('.switcher button');
function selectCase(selected) {
  tabs.forEach(tab => {
    const active = selected === tab;
    tab.setAttribute('aria-pressed', String(active));
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}
tabs.forEach(tab => tab.addEventListener('click', () => selectCase(tab)));
selectCase(tabs[0]);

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

const dialog = document.getElementById('reading');
const modal = dialog.querySelector('.modal');
const cards = document.querySelectorAll('.deck button');
let cardIndex = 0;
let ideaIndex = 0;
function showIdea() {
  const [title, script, hook] = ideas[cardIndex][ideaIndex];
  const name = cards[cardIndex].querySelector('.card-name').textContent;
  modal.dataset.card = cardIndex;
  document.getElementById('chosen').textContent = name + ' · ' + (ideaIndex + 1) + ' / ' + ideas[cardIndex].length;
  document.getElementById('idea').textContent = title;
  document.getElementById('script').textContent = script;
  document.getElementById('hook').textContent = '«' + hook + '»';
}
cards.forEach((card, index) => card.addEventListener('click', () => {
  cardIndex = index;
  ideaIndex = Math.floor(Date.now() / 86400000) % ideas[index].length;
  showIdea();
  dialog.showModal();
  dialog.scrollTop = 0;
}));
document.getElementById('more').addEventListener('click', () => {
  ideaIndex = (ideaIndex + 1) % ideas[cardIndex].length;
  showIdea();
  if (dialog.scrollHeight > dialog.clientHeight) document.getElementById('chosen').scrollIntoView({block:'start'});
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

// Closing a long previous panel can move the chosen heading off the screen.
document.querySelectorAll('.list details').forEach(panel => {
  panel.addEventListener('toggle', () => {
    if (panel.open && panel.matches(':focus-within') && panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView({block: 'start'});
    }
  });
});
