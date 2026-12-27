'use strict';
const byId = id => document.getElementById(id);
const base = 'https://astrowoman.me/';
const toggle = document.querySelector('.toggle');
function menu(open) {
  byId('nav').classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
}
toggle.onclick = () => menu(!byId('nav').classList.contains('open'));
document.addEventListener('click',e => { if(!toggle.contains(e.target)) menu(false); });
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && byId('nav').classList.contains('open')) {menu(false);toggle.focus();}
});
const directions = [
 ['Открытый прогноз · Из архива','Большие итоги и план на год','Как понять, для каких целей уже хватает ресурсов? Начните с прогноза Марины на 21–27 декабря 2026 года. Статья доступна без подписки.','Прочитать на сайте Марины →',base+'2026/12/21/astroprognoz-na-nedelyu-21-27-dekabrya-bolshie-itogi-i-plan-na-2027-god/'],
 ['Материалы школы','Одна тема в своём темпе','Если хочется понять, как Марина читает натальную карту, начните с лекции в записи. Для более глубокой работы с темой посмотрите программу интенсива.','Выбрать тему ↓','#school'],
 ['Персональная работа','Один вопрос к Марине','Сменить сферу или начать частную практику? Для такого разговора подойдёт встреча «Карьера и финансы». Можно выбрать и другую тему.','Подобрать консультацию ↓','#consult'],
 ['Для участников клуба','Вернуться в кабинет','Войдите на сайте под тем же аккаунтом, на который оформлена подписка. Откройте публикацию нужного эфира или новый прогноз. Если не получается войти, обратитесь в поддержку клуба.','Перейти в кабинет →',base+'my-account/']
];
function choose(i) {
  const [type,title,body,link,url]=directions[i];
  for(const [key,value] of Object.entries({type,name:title,description:body,next:link})) byId(key).textContent=value;
  byId('next').href=url;
  byId('next').target=url.startsWith('#')?'_self':'_blank';
  byId('next').rel='noopener';
  document.querySelector('.cover img').style.transform='rotate('+i*30+'deg)';
  document.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.choice===i)));
}
document.querySelectorAll('[data-choice]').forEach(b=> b.onclick=()=>choose(+b.dataset.choice));
choose(0);
const practices=[
 ['Пн','Что важнее всего на этой неделе?','Оставьте в списке одно дело, которое хочется завершить к пятнице. Выделите для него полчаса сегодня.'],
 ['Вт','На что уже хватает сил?','Вспомните задачу, которую вы откладываете. Выберите часть, с которой можете справиться за десять минут.'],
 ['Ср','Чей совет вам пригодится?','Сформулируйте один вопрос к человеку, которому доверяете. Запишите, что хотите понять из его ответа.'],
 ['Чт','Что можно упростить?','Перечитайте планы на оставшиеся дни. Освободите время для главного дела, убрав один необязательный пункт.'],
 ['Пт','Что получилось на этой неделе?','Назовите один результат и отметьте, какие действия помогли к нему прийти. Что из этого стоит повторить?'],
 ['Сб','Как вы восстанавливаете силы?','Оставьте час без заранее составленного плана. Вечером отметьте, что помогло отдохнуть.'],
 ['Вс','Что взять с собой в новую неделю?','Вернитесь к записям за семь дней. Выберите одно наблюдение, которое важно сохранить.']
];
const key='astro-woman-week-v1';
let favorites=[],day=(new Date().getDay()+6)%7,only=false;
try {favorites=Array.from(new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<7)));}catch{}
function draw() {
  if(only&&!favorites.includes(day)) day=favorites[0]??0;
  const empty=only&&!favorites.length;
  byId('days').replaceChildren();
  practices.forEach(([title],i)=>{
    if(only&&!favorites.includes(i)) return;
    const b=document.createElement('button');
    b.textContent=title;
    b.classList.toggle('favorite',favorites.includes(i));
    b.setAttribute('aria-pressed',String(i===day));
    b.setAttribute('aria-label',title+(favorites.includes(i)?', сохранено':''));
    b.onclick=()=>{day=i;draw();byId('days').querySelector('[aria-pressed=true]').focus({preventScroll:true});};
    byId('days').append(b);
  });
  byId('question').textContent=empty?'Пока ничего нет':practices[day][1];
  byId('practice').textContent=empty?'Выберите день и сохраните практику, чтобы вернуться к ней позже.':practices[day][2];
  byId('save').textContent=empty?'Показать неделю':favorites.includes(day)?'Убрать из сохранённых':'Сохранить день +';
  byId('saved').textContent=only?'Вся неделя':'Сохранённые · '+favorites.length;
  byId('saved').setAttribute('aria-pressed',String(only));
}
byId('saved').onclick=()=>{only=!only;draw()};
byId('save').onclick=()=>{
  if(only&&!favorites.length){only=false;draw();return;}
  favorites=favorites.includes(day)?favorites.filter(i=>i!==day):[...favorites,day];
  try {localStorage.setItem(key,JSON.stringify(favorites))} catch{document.querySelector('.note').textContent='В этом браузере сохранение доступно только до обновления страницы. Это пример без расчёта натальной карты.'}
  draw();
};
draw();
function picker(select,caption,link,root,options){
  function update(){
    const [text,path]=options[byId(select).selectedIndex];
    byId(caption).textContent=text;
    byId(link).href=root+path;
  }
  byId(select).onchange=update;update();
}
picker('topic','course','study','https://school.astrowoman.me/',[
 ['«Великий Мистификатор Нептун». Роль Нептуна в натальной карте и транзитах.','Neptune'],
 ['«Ретропетля Венеры 2026». Видеолекция с комплектом материалов.','retro_venus_2026'],
 ['«Чёрная Луна». Практика работы с Тенью в натальной карте и транзитах.','rabota-s-tenyu']
]);
picker('area','advice','meet',base,[
 ['Обсудите выбор между карьерой в компании, своим делом и частной практикой.','karera-i-finansy/'],
 ['Разберите привычный сценарий отношений и ваши ожидания от партнёрства.','lyubov-i-semya/'],
 ['Исследуйте свои способности и возможные направления развития.','natalkarta/'],
 ['Посмотрите на отношения с конкретным партнёром и на причины разногласий.','prognoz-otnoshenij/'],
 ['Разберите одну сложную ситуацию и возможные варианты решения.','reshenie-problemy-2/'],
 ['Обсудите ключевые периоды вашего года и вопросы, к которым хочется подготовиться.','personalnyj-prognoz/']
]);
