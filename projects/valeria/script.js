(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const goal=$('#goal'), format=$('#format'), notes=$('#notes'), message=$('#message'), status=$('[role=status]');
const title=document.title, description=$('meta[name=description]'), ruDescription=description.content;
let en=false, selected=0, session=0;
const t=(ru,english)=>en?english:ru;
const topics=[
 [
  ['Сменить работу','Какие задачи я хочу взять с собой в новую роль?','Откройте две вакансии, на которые хочется откликнуться. Выберите три задачи, с которыми уже справлялись, и вспомните по одному примеру для каждой.','Какие из моих навыков пригодятся в новой роли?','Как показать в резюме опыт из другой сферы?'],
  ['Change jobs','Which parts of my work would I take into a new role?','Open two job listings you like. Pick three tasks you’ve done before. Write down one example of each.','Which of my skills could transfer to a new role?','How can I present experience from another field on my CV?']
 ],
 [
  ['Получить повышение','Что я уже делаю на следующем уровне?','Вспомните случай, когда вы взяли на себя больше, чем требовала должность. Что изменилось для команды благодаря вашему решению?','Как показать, что я готова к новой ответственности?','С чего начать разговор о должности и зарплате?'],
  ['Get promoted','What am I already doing at the next level?','Think of a time you took on more than your role required. What changed for your team because of that decision?','How can I show I’m ready for more responsibility?','How do I start a conversation about my title and pay?']
 ],
 [
  ['Найти своё направление','Когда в последний раз я забывала о времени за работой?','Опишите три таких эпизода. Найдите, что их объединяет. Возможно, вам нравится объяснять сложное, собирать команду или вести переговоры.','Какие профессии подходят моим интересам?','Как попробовать новую роль до увольнения?'],
  ['Find my direction','When did I last lose track of time at work?','Write down three moments like that. What did they have in common? Perhaps it was explaining a complex idea, building a team or negotiating a deal.','Which jobs might suit my interests?','How can I try out a role before leaving my job?']
 ],
 [
  ['Запустить своё дело','Кто мог бы первым попробовать мою идею?','Выберите одного человека и опишите задачу, которую вы могли бы ему облегчить. Спросите, как он справляется с ней сейчас.','Как проверить идею до того, как я вложу в неё деньги?','Как совместить запуск с основной работой?'],
  ['Start a business','Who could be the first to try my idea?','Choose one person. Describe a problem you could solve for them and ask how they deal with it now.','How can I test my idea before investing in it?','How could I launch alongside my current job?']
 ],
 [
  ['Учиться за рубежом','Что я хочу уметь после выпуска?','Выберите программу и прочитайте требования к поступлению. Отметьте, какой проект или опыт покажет комиссии вашу готовность.','Как сравнить программы с учётом карьерной цели?','Что важно отразить в заявке на стипендию?'],
  ['Study abroad','What do I want to be able to do after graduating?','Choose a programme and read the entry requirements. Find a project or past experience that shows you’re ready.','How can I compare programmes against my career goals?','What should I highlight in a scholarship application?']
 ],
 [
  ['Уверенно говорить о себе','Что бы я рассказала о себе от лица коллеги?','Вспомните недавний успех команды. Запишите, за что отвечали именно вы, какое решение приняли и что это дало другим.','Как говорить о своём вкладе без неловкости?','Как отвечать на сложные вопросы о моём опыте?'],
  ['Speak with confidence','How might a colleague describe my work?','Think of a recent team success. What part did you own? Write down a decision you made and how it helped the team.','How do I talk about my contribution without feeling awkward?','How can I handle tough questions about my experience?']
 ]
];
const best=[0,0,1,1,0,2];
const formats=[
 ['Карьерная консультация','Career consulting','Какой материал стоит принести на консультацию?','What materials should I bring to the consultation?'],
 ['Индивидуальный коучинг','One-to-one coaching','Как мы определим цель первой сессии?','How will we set a goal for the first session?'],
 ['Малая группа','Small group','В какой группе я смогу поработать над этой задачей?','Which group would be a good fit for this goal?']
];
const row=i=>topics[i][Number(en)];
const entries=$$('[data-en]').map(el=>[el,el.innerHTML]);
const buttons=topics.map((_,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<small>0'+(i+1)+'</small><span></span><svg viewBox="0 0 32 24" aria-hidden="true"><use href="#arrow"/></svg>';
 b.setAttribute('aria-controls','question exercise recommend');
 $('.topics').append(b);
 b.onclick=()=>{
  choose(i,true);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.paper').animate([{opacity:.55,translate:'0 6px'},{opacity:1,translate:'0'}],{duration:420});
  if(matchMedia('(max-width:925px)').matches)$('.paper').scrollIntoView({block:'nearest'});
 };
 return b;
});
const journal=topics.map(()=>({answer:'',action:''}));
const reflection=$('#reflection'),nextAction=$('#next-action');
reflection.oninput=()=>{journal[selected].answer=reflection.value};
nextAction.oninput=()=>{journal[selected].action=nextAction.value};
$('#save-journal').onclick=async()=>{
 const [topic,question,exercise]=row(selected);
 const answer=journal[selected].answer.trim(),action=journal[selected].action.trim();
 const footer=t('Валерия  /  Карьерный коучинг','Valeria  /  Career coaching');
 const text=[topic,question,exercise,t('Мой ответ','My answer'),answer||'______________________',t('Мой первый шаг','My first step'),action||'______________________',footer].join('\n\n');
 const journalStatus=$('#journal-status');
 try{
   await document.fonts.ready;
   const canvas=document.createElement('canvas');
   const ctx=canvas.getContext('2d');
   const wrap=(text,font,width)=>{
     ctx.font=font;const lines=[];
     for(const para of text.split('\n')){
       let line='';
       for(const word of para.split(/\s+/)){
         if(line&&ctx.measureText(line+' '+word).width>width){lines.push(line);line=''}
         if(line)line+=' ';
         for(const char of word){
           if(ctx.measureText(line+char).width>width){lines.push(line);line=''}
           line+=char;
         }
       }
       lines.push(line);
     }
     return lines;
   };
   const heading='italic 550 78px cormorant-garamond,Georgia,serif';
   const bodyFont='500 35px Manrope,sans-serif';
   const q=wrap(question,heading,914),hint=wrap(exercise,bodyFont,904);
   const a=answer?wrap(answer,bodyFont,904):['','',''];
   const next=action?wrap(action,bodyFont,904):['',''];
   canvas.width=1080;canvas.height=556+84*q.length+52*(hint.length+a.length+next.length);
   ctx.fillStyle='#faf3e9';ctx.fillRect(0,0,1080,canvas.height);
   ctx.fillStyle='#530f1e';ctx.fillRect(0,0,1080,154);
   ctx.fillStyle='#faf3e9';ctx.font='600 32px Manrope,sans-serif';
   ctx.fillText('0'+(selected+1)+'    /    '+topic.toUpperCase(),72,91,930);
   let y=250;
   ctx.fillStyle='#530f1e';
   ctx.font=heading;for(const line of q){ctx.fillText(line,72,y);y+=84}
   ctx.font=bodyFont;for(const line of hint){ctx.fillText(line,74,y);y+=52}
   for(const [label,values] of [[t('Мой ответ','My answer'),a],[t('Мой первый шаг','My first step'),next]]){
     y+=39;ctx.font='750 27px Manrope,sans-serif';
     ctx.fillText(label.toUpperCase(),74,y);y+=58;
     ctx.font=bodyFont;
     for(const line of values){
       ctx.fillText(line,74,y);ctx.fillStyle='#530f1e35';ctx.fillRect(74,y+12,932,1);
       ctx.fillStyle='#530f1e';y+=52;
     }
   }
   ctx.font='italic 600 43px cormorant-garamond,Georgia,serif';ctx.fillText(footer,74,canvas.height-58);
   const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));
   if(!blob)throw new Error();
   Paper.download('valeria-'+(en?'exercise':'praktika')+'-'+(selected+1)+'.png',blob);
   journalStatus.textContent=t('Карточка подготовлена в PNG.','Your PNG is ready.');
 }catch{
   Paper.download('valeria.txt',text);
   journalStatus.textContent=t('Сохраните упражнение в текстовом файле.','Use the text file for this exercise.');
 }
};
function choose(i,suggest=false){
 reflection.value=journal[i].answer;
 nextAction.value=journal[i].action;
 reflection.placeholder=t('Что первым приходит на ум?','What comes to mind first?');
 nextAction.placeholder=t('Что я могу сделать завтра?','What could I do tomorrow?');
 $('#journal-status').textContent='';

 selected=i;
 if(suggest)session=best[i];
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===selected)));
 goal.value=selected;
 format.value=session;
 $('#question').textContent=row(i)[1];
 $('#exercise').textContent=row(i)[2];
 $('#recommend span').textContent=t('Мой выбор — ','I suggest ')+formats[best[i]][Number(en)].toLowerCase();
 compose();
}
let text='';
function compose(){
 status.textContent='';
 const [name,,,q1,q2]=row(selected);
 const opening=t('Хочу ','I’d like to ')+name.charAt(0).toLowerCase()+name.slice(1)+'. ';
 const formatSentence=t(['Мне интересна карьерная консультация.','Мне интересен индивидуальный коучинг.','Мне интересна работа в малой группе.'][session],'I’m interested in '+['career consulting.','one-to-one coaching.','joining a small group.'][session]);
 const parts=[t('Валерия, здравствуйте!','Hello Valeria,'),opening+formatSentence,notes.value.trim(),t('Мои вопросы','My questions'),[q1,q2,formats[session][2+Number(en)]].map((q,n)=>(n+1)+'. '+q).join('\n')].filter(Boolean);
 message.replaceChildren(...parts.map(line=>{const p=document.createElement('p');p.textContent=line;return p}));
 text=parts.join('\n\n');
}
function language(english){
 en=english;
 document.documentElement.lang=en?'en':'ru';
 document.title=t(title,'Valeria — career coach and consultant in Paris');
 description.content=t(ruDescription,'Career consulting, coaching and small groups for women. In Paris and online. Choose your goal and prepare for our first meeting.');
 entries.forEach(([e,ru])=>e.innerHTML=t(ru,e.dataset.en));
 $('#en').setAttribute('aria-pressed',en);
 $('#ru').setAttribute('aria-pressed',!en);
 $('.menu').setAttribute('aria-label',t('Меню','Menu'));
 $('.topics').setAttribute('aria-label',t('Цель встречи','Your goal'));
 $('.hero-img img').alt=t('Валерия','Valeria');
 $('#about img').alt=t('Валерия у окна','Valeria by the window');
 notes.placeholder=t('Например, мне предложили возглавить команду','For example, I’ve been asked to lead a team');
 goal.replaceChildren(...buttons.map((b,i)=>{
  const label=row(i)[0];b.querySelector('span').textContent=label;
  return new Option(label,i);
 }));
 format.replaceChildren(...formats.map((x,i)=>new Option(x[Number(en)],i)));
 choose(selected);
}
goal.onchange=()=>choose(Number(goal.value),true);
format.onchange=()=>{session=Number(format.value);compose()};
notes.oninput=compose;
$('#recommend').onclick=()=>{session=best[selected];format.value=session;compose()};
$$('#formats a').forEach((a,i)=>a.onclick=()=>{session=i;format.value=i;compose()});
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(text);
  status.textContent=t('Письмо скопировано','Message copied');
 }catch{
  const range=document.createRange();range.selectNodeContents(message);
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
  status.textContent=t('Выделила текст письма. Выберите «Копировать».','Text selected. Choose “Copy”.');
 }
};
$('#save').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));
 link.download=t('Письмо Валерии.txt','Note to Valeria.txt');
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
if(navigator.share){
 $('#share').hidden=false;
 $('#share').onclick=async()=>{
  try{await navigator.share({text})}catch(e){if(e.name!=='AbortError')status.textContent=t('Скопируйте письмо или сохраните его в файл.','Please copy the note or save it as a file.')}
 };
}
const header=$('header'), menu=$('.menu');
function expand(open){
 menu.setAttribute('aria-expanded',open);
 header.classList.toggle('open',open);
}
menu.onclick=e=>{
 const open=!header.classList.contains('open');
 expand(open);
 if(open&&e.detail===0)$('#nav a').focus({preventScroll:true});
};
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){expand(false);menu.focus()}});
header.addEventListener('focusout',e=>{if(!header.contains(e.relatedTarget))expand(false)});
const scroll=()=>header.classList.toggle('solid',scrollY>12);
window.addEventListener('scroll',scroll,{passive:true});
scroll();
$('#ru').onclick=()=>language(false);
$('#en').onclick=()=>language(true);
language(Paper.englishPortfolio);
})();
