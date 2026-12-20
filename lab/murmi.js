// The example stays in this document. It is never transmitted or stored.
(() => {
  'use strict';
  const find = q => document.querySelector(q);
  const emojis = [...document.querySelectorAll('.result .friend')];
  const faces = [...document.querySelectorAll('.answers button')];
  const week = [...document.querySelectorAll('.days button')];
  const notes = [
    'Вернулась домой пешком. В парке пахло хвоей.',
    'Затянулась встреча. Весь вечер слушала музыку в наушниках.',
    'Вышла на одну остановку раньше. За углом у дома открылся крошечный книжный!',
    'Подруга из другого города прислала открытку.',
    'Час тишины и чай с бергамотом.',
    'Весь день в дороге. Как же хорошо дома.',
    'Пошли за хлебом и встретили кота из соседнего двора.'
  ];
  const notesInitial = [1,2,0,0,1,2,0].map((mood,i)=>({mood,note:notes[i]}));
  let entries,day;
  const memo=find('#memo'), saved=find('#saved');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function drawDay(i) {
    const cell=week[i], image=emojis[entries[i].mood].cloneNode(true);
    cell.querySelector('svg').replaceWith(image);
    cell.setAttribute('aria-label', cell.querySelector('small').textContent+', '+(14+i)+' декабря, '+faces[entries[i].mood].textContent);
  }
  function review(index) {
    day=index;
    saved.textContent='';
    const {note,mood}=entries[day], date=(14+day)+' декабря';
    week.forEach((b,j)=>b.setAttribute('aria-pressed',j===day));
    find('#day-title').textContent=date+'　 /　 '+faces[mood].textContent;
    find('#memory').textContent=note||'В этот день осталось только настроение.';
    find('#picked').textContent=date;
    find('#character').replaceChildren(emojis[mood].cloneNode(true));
    if (!reduced.matches) find('#character svg').animate([{transform:'scale(.8) rotate(-12deg)'},{transform:'scale(1.03)',offset:.72},{transform:'scale(1)'}],{duration:430,easing:'ease-out'});
    memo.value=note;
    faces[mood].click();
  }
  function reset() {
    entries=notesInitial.map(value=>({...value}));
    week.forEach((b,i)=>drawDay(i));
    review(6);
    memo.value='';
    memo.placeholder='Например, утром встретила кота из соседнего двора.';
  }
  week.forEach((cell,i)=>cell.onclick=()=>review(i));
  faces.forEach(b=>b.addEventListener('click',()=>saved.textContent=''));
  memo.oninput=()=>saved.textContent='';
  find('#keep').onclick=()=>{
    const mood=faces.findIndex(e=>e.getAttribute('aria-pressed')==='true');
    entries[day]={mood,note:memo.value.trim()};
    drawDay(day);
    review(day);
    saved.textContent='Запись в демо обновлена';
    find('#week').scrollIntoView({block:'start'});
    week[day].focus({preventScroll:true});
  };
  find('#edit').onclick=e=>{
    e.preventDefault();
    find('#demo').scrollIntoView({block:'start'});
    faces[entries[day].mood].focus({preventScroll:true});
  };
  find('#restart').onclick=reset;
  reset();
})();
