(() => {
  'use strict';
  const {mount,render,shot,button,fields,inputs,radio,option,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,minutes,duration,pad,word,rub}=window.atelier;
  mount({
    frazzi([step,answer],s,changed) {
      const tasks=[
        ['Кофе с собой. Что ответить?',['For here.','To go, please.','I like it.'],1,['For here значит «здесь».','Теперь бариста знает, что нужен стакан с крышкой.','Так можно похвалить кофе, но бариста ждёт уточнения.']],
        ['Попросите овсяное молоко.',['Oat milk, please.','A cappuccino, please.','No sugar, thanks.'],0,['Oat milk — овсяное молоко.','Это название напитка. Какое молоко добавить?','Так можно отказаться от сахара.']],
        ['Нужен средний стакан.',['A large one.','A small one.','Medium, please.'],2,['Large — это большой стакан.','Small означает «маленький».','Medium означает «средний». Так можно уточнить размер стакана.']]
      ];
      if(!s.answers){
        s.answers=[-1,-1,-1];
        s.next=button('Дальше',()=>{
          const i=tasks.findIndex((t,n)=>t[2]!==s.answers[n]);
          if(i<0){s.answers.fill(-1);radio(0,0);}
          else radio(0,i);
          s.focusAnswer=true;
        });
      }
      const [question,choices,correct,feedback]=tasks[step];
      fields[1].querySelector('legend').textContent=question;
      if(changed===1)s.answers[step]=answer;
      answer=s.answers[step];
      radio(1,answer);
      inputs(1).forEach((el,i)=>el.nextElementSibling.textContent=choices[i]);
      const right=answer===correct,done=tasks.filter((t,n)=>t[2]===s.answers[n]).length;
      s.next.hidden=!right;
      s.next.textContent=done===3?'Пройти ещё раз':'К следующей ситуации';
      shot(answer<0?-1:right?1:0);
      const rows=tasks.map((t,i)=>[t[0],t[1][t[2]]]);
      render(done===3?'Три из трёх!':right?'Верно!':answer<0?['For here or to go?','What kind of milk?','What size?'][step]:'Попробуйте ещё раз',
        answer<0?'Выберите подходящую реплику. Можно вернуться к предыдущим вопросам.':feedback[answer],
        done===3?rows:[['Решено',done+' из 3']],svg(loop(3,i=>rect(5+112*i,5,104,8,4,tasks[i][2]===s.answers[i]?accent:'none')),18),
        {more:rows.map(([a,b])=>a+' '+b).join('\n')});
      if(s.focusAnswer){
        inputs(1)[Math.max(answer,0)].focus();
        s.focusAnswer=false;
      }
    },
    fronda([place,often,pets]) {
      const plants=[
        [['Нефролепис','Папоротнику нужен мягкий свет. Проверяйте верхний слой грунта, берегите от горячей батареи.'],['Хлорофитум','Подвесьте розетку у светлого окна, поливайте после подсыхания верхнего слоя грунта.']],
        [['Маранта','Поддерживайте лёгкую влажность грунта. При слишком тёмном месте перенесите ближе к окну.'],['Аспидистра','Плотные листья переносят полутень. Дайте почве частично просохнуть между поливами.']],
        [['Базилик','Выберите самое светлое место и проверяйте влажность каждый день. Защитите от полуденного перегрева.'],['Эхеверия','Приучайте к прямому солнцу постепенно. Дождитесь полного просыхания грунта и избегайте воды в розетке.']]
      ];
      const [name,care]=plants[place][often];
      const leaf=path('M170 112Q122 21 170 6Q218 21 170 112Z','fill="var(--accent)" opacity=".9"')+
        path('M170 122V18','stroke="var(--ink)"')+loop(5,i=>path('M153 '+(31+i*12)+'l17 9 17-9','stroke="var(--ink)" stroke-width="1"'));
      const illustration=loop(3,i=>group(leaf,'transform="translate(170 119) rotate('+((i-1)*(27+place*16))+') scale('+(i===1?1:.8)+') translate(-170 -119)"'));
      render(name,care+(pets.length?' Держите горшок вне доступа питомца и проверьте точный вид растения у ветеринара.':''),
        [['Свет',['Рассеянный','Полутень','Яркий'][place]],['Контроль влажности',often?'Дважды в неделю':'Ежедневно']],svg(illustration,124));
    },
    ryzh([kind,ready]){
      const data=[['Персик','Уже жил с кошками, любит компанию. Начните знакомство с обмена запахами.','#edac61'],['Луна','Жила рядом со спокойной собакой. Первые встречи лучше провести через защитную перегородку.','#989eac'],['Пломбир','Предпочитает тишину и долгий сон. Оставьте укрытие в стороне от дверей и дайте время освоиться.','#fff2d4']][kind];
      const missing=inputs(1).flatMap((_,i)=>ready.includes(i)?[]:[option(1,i)]);
      const cat=path('M124 57 122 14 151 37Q170 30 189 37L218 14 216 57Q234 115 170 115T124 57Z','fill="'+data[2]+'"')+
        group(dot(149,65,4,ink)+dot(191,65,4,ink)+path('M165 78h10l-5 5ZM170 83q-2 12-13 7M170 83q2 12 13 7M139 76l-33-5m33 12-34 6m96-13 33-5m-33 12 34 6'),'stroke="var(--ink)"')+
        loop(4,i=>dot(134+i*24,134,6,ready.includes(i)?accent:'none'));
      render(data[0],data[1],[['Подготовлено',ready.length+' из 4'],['Осталось',missing.join(', ')||'Обсудить знакомство с куратором']],svg(cat,146));
    },
    kosmos([planet,focus,eye,note]){
      const lens=[25,15,10][eye],power=focus/lens;
      const sky=loop(18,i=>dot(12+((i*47)%320),7+(i*67)%132,.5+i%3*.3,fg,'opacity=".6"'));
      const body=[
        dot(170,70,51,accent)+dot(143,52,11,'none')+dot(178,97,15,'none')+dot(189,57,6,'none'),
        dot(170,70,30,accent)+path('M145 54q22 7 50 0M141 72q30 9 58 0M147 88q24 5 46-2')+loop(4,i=>dot([65,112,241,281][i],[78,75,65,61][i],3)),
        dot(170,70,28,accent)+'<ellipse cx="170" cy="70" rx="66" ry="13" transform="rotate(-22 170 70)"/>'
      ][planet];
      const scale=.75+Math.min(power,150)/360;
      const drawing=sky+group(body,'transform="translate(170 70) scale('+scale+') translate(-170 -70)"');
      render(option(0,planet)+' · '+fmt(power)+'×',['Рассмотрите тени у края кратеров.','Ищите светлые точки по обе стороны планеты.','Обратите внимание на наклон колец.'][planet]+' Схема условная. Видимость зависит от места, времени и атмосферы.',
        [['Расчёт',focus+' мм / '+lens+' мм'],...(note?[['Наблюдение',note]]:[])],svg(drawing,144));
    },
    perron([preference,budget,people]){
      const data=[
        ['06:00','08:20',1450,'Озёрная · 18 мин'],
        ['08:15','10:45',1690,'Прямой'],
        ['09:00','12:10',1050,'Озёрная · 25 мин']
      ];
      const [start,end,price,way]=data[preference];
      const diff=budget-price;
      const route=path('M32 35H308','stroke-width="4"')+dot(32,35,9)+dot(308,35,9)+(preference===1?'':dot(170,35,9))+
        label(32,68,start)+label(308,68,end)+label(170,17,way);
      render(start+' — '+end,diff>=0?'Остаётся '+rub(diff*people)+' от общего бюджета.':'Не хватает '+rub(-diff*people)+'. '+(budget>=1050?'Сравните с экономным маршрутом.':'Среди трёх маршрутов нет подходящего по цене.'),
        [['В пути',duration(minutes(end)-minutes(start))],['Бюджет на всех',rub(budget*people)],['Стоимость',people+' × '+rub(price)+' = '+rub(price*people)],['Маршрут',way]],svg(route,78));
    },
    volt([current,desired,size,power]){
      const target=[60,80,100][desired],rate=[3.7,7.4,11,50][power];
      const delta=Math.max(target-current,0),energy=size*delta/100;
      const length=Math.ceil(energy*60/rate-1e-9);
      const charge=rect(17,10,294,77,12)+rect(316,33,9,31,3,fg)+
        rect(25,18,current*2.78,61,0,fg,'stroke="none" opacity=".42"')+rect(25+current*2.78,18,2.78*delta,61,0,accent,'stroke="none"')+
        path('M'+(25+2.78*target)+' 7v84','stroke-dasharray="3 4"')+label(170,114,current+'% → '+target+'%');
      render(fmt(energy)+' кВт·ч',delta?'Нужно добавить '+delta+' п. п. Оценка по средней мощности без учёта потерь.':'Желаемый уровень уже достигнут. Зарядка не требуется.',
        [['Время зарядки',duration(length)],['Мощность',fmt(rate)+' кВт'],['Сейчас в батарее',fmt(current*size/100)+' кВт·ч']],svg(charge,122));
    },
    timbre([task,plug,noise]){
      const closed=task===1&&noise.length>0;
      const model=closed?0:task;
      const [name,tip]=[['M01 · Закрытые','Плотные чашки подходят для записи вокала и работы рядом с микрофоном.'],['M02 · Открытые','Стереопанораму удобнее проверять в тихой комнате.'],['M03 · Складные','Съёмный кабель и поворотные чашки поместятся в дорожный чехол.']][model];
      const phones=path('M110 79V62a60 60 0 0 1 120 0v17','stroke="var(--accent)" stroke-width="4"')+
        loop(2,i=>group(rect(97,62,30,59,10,accent)+rect(125,57,12,68,6,ink)+
          (model===1?loop(5,i=>path('M102 '+(75+8*i)+'h17','stroke="var(--ink)"')):model===2?dot(111,76,7,ink):''),'transform="'+(i===1?'translate(340 0) scale(-1 1)':'')+'"'));
      render(name,closed?'Из-за шума лучше закрытая модель. Открытые чашки пропускают внешние звуки.':tip,
        [['Источник',option(1,plug)],['Потребуется',['Штатный кабель','Переходник 3,5 → 6,35 мм','Совместимый USB-C ЦАП'][plug]]],svg(phones,131));
    }
  });
})();
