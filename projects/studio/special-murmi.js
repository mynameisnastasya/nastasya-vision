(() => {
  'use strict';
  const {$,all,group,pressed,animate,showModal,textFile,flash}=Studio;
  const today=new Date();
  const days=Array.from({length:7},(_,n)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()+n-6,12));
  const moods=all('.moods button').map(b=>$('span',b).textContent);
  const colors=['#ff625f','#9aced0','#aaa7ef'];
  const questions=['Что тебя порадовало?','Какой момент запомнился?','Что сегодня забрало силы?'];
  const formatter=(i,options={day:'numeric',month:'long'})=>days[i].toLocaleDateString('ru',options);
  const entries=new Map(),drafts=new Map();
  let index=6,feeling=0;
  const note=$('#note');
  const icon=i=>all('.moods svg')[i].cloneNode(true);
  const calendar=days.map((date,i)=>{
    const btn=document.createElement('button');
    const title=document.createElement('span');title.textContent=formatter(i,{weekday:'short'});
    const number=document.createElement('b');number.textContent=date.getDate();
    btn.append(title,document.createElement('i'),number);
    btn.onclick=()=>{
      index=i;
      select();
      $('#use').scrollIntoView({block:'start'});
      all('.moods button')[feeling].focus({preventScroll:true});
    };
    $('#dates').append(btn);
    return btn;
  });
  function mark(){
    calendar.forEach((b,i)=>{
      const entry=entries.get(i);
      const dirty=drafts.has(i);
      pressed(b,i===index);
      b.classList.toggle('draft',dirty);
      b.setAttribute('aria-label',formatter(i)+(entry?', '+moods[entry.feeling]:', нет записи')+(dirty?', есть черновик':''));
      b.children[1].replaceWith(entry?icon(entry.feeling):document.createElement('i'));
    });
    $('#count').textContent='Записано дней · '+entries.size+' из 7'+(drafts.size?'　Черновиков · '+drafts.size:'');
    $('#export').hidden=!entries.size;
  }
  function update(){
    $('#use').style.setProperty('--tone',colors[feeling]);
    $('#hint').textContent=questions[feeling];
    $('#length').value=note.value.length+' / 350';
    $('#save').textContent=entries.has(index)?'Сохранить изменения':'Записать день';
    $('#delete').hidden=!entries.has(index);
  }
  function remember(){
    const current=entries.get(index);
    if(current&&current.feeling===feeling&&current.text===note.value)drafts.delete(index);
    else drafts.set(index,{feeling,text:note.value});
    update();mark();
  }
  const setMood=group('.moods button',(i,b)=>{
    feeling=i;
    animate($('svg',b),[{rotate:'-6deg',scale:.96},{rotate:'5deg',scale:1.04},{rotate:'0deg',scale:1}]);
    remember();
  });
  function select(){
    const data=drafts.get(index)||entries.get(index);
    feeling=data?.feeling??0;
    note.value=data?.text??'';
    $('#which').textContent=(index===6?'Сегодня · ':index===5?'Вчера · ':'')+formatter(index);
    $('#prompt').textContent=index===6?'Как ты сегодня?':'Как прошёл день?';
    setMood(feeling);
    update();mark();
  }
  note.oninput=remember;
  $('#save').onclick=()=>{
    entries.set(index,{feeling,text:note.value.trim()});
    drafts.delete(index);select();
    $('#week').scrollIntoView({block:'nearest'});
    calendar[index].focus({preventScroll:true});
    animate(calendar[index],[{scale:.85},{scale:1.06},{scale:1}],380);
    flash('Запись за '+formatter(index)+' сохранена в этой вкладке.');
  };
  $('#delete').onclick=()=>{
    $('#warning').textContent='Запись за '+formatter(index)+' исчезнет из дневника.';
    showModal($('dialog'));
  };
  $('#remove').onclick=()=>{
    entries.delete(index);drafts.delete(index);
    $('dialog').close();select();$('#save').focus({preventScroll:true});
    flash('Запись удалена.');
  };
  $('#export').onclick=()=>{
    const lines=['MURMI · Моя неделя'];
    days.forEach((day,i)=>{
      const item=entries.get(i);
      if(!item)return;
      lines.push('',formatter(i,{day:'numeric',month:'long',year:'numeric'})+' · '+moods[item.feeling]);
      if(item.text)lines.push(item.text);
    });
    textFile(lines.join('\n'),'murmi-'+days[6].toLocaleDateString('sv-SE')+'.txt');
    if(drafts.size)flash('В файл вошли только сохранённые записи.');
  };
  select();
})();
