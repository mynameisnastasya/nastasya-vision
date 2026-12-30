(() => {
  'use strict';
  const {mount,render,bands,zones,choose,option,inputs,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,minutes,pad,word,rub}=window.atelier;
  mount({
    negativ([slot,films,begin],state,changed) {
      const lengths=[17,10,9,20],titles=['Лестница','Мост','Эхо','Смена'];
      if(changed===0){
        films=[[0],[0,1,2],[0,1,2,3]][slot];
        inputs(1).forEach((input,i)=>input.checked=films.includes(i));
      }
      const available=(slot+1)*20,total=films.reduce((v,i)=>v+lengths[i],0);
      let cursor=minutes(begin);
      const rows=films.map(i=>{const item=[time(cursor),'«'+titles[i]+'» · '+lengths[i]+' мин'];cursor+=lengths[i];return item;});
      const strip=rect(2,5,336,105,1,'none')+
        loop(21,i=>rect(i*16+6,10,8,6,0,fg)+rect(i*16+6,99,8,6,0,fg))+
        loop(4,i=>rect(i*82+9,24,76,66,1,films.includes(i)?accent:ink,'stroke="none"')+
          group(label(i*82+47,62,lengths[i]+' мин'),films.includes(i)?'style="color:var(--ink)"':'opacity=".55"'));
      render(films.length?(total+' мин · '+films.length+' '+word(films.length,'фильм','фильма','фильмов')):'Начните с фильма',
        !films.length?'Отметьте хотя бы один фильм.':available>=total?'Окончание в '+time(cursor)+'. Останется '+(available-total)+' мин.':'Программа длиннее на '+(total-available)+' мин. Уберите фильм или увеличьте время.',
        rows,svg(strip,116),{invalid:!films.length});
      bands(1);
    },
    pas([level,side]){
      const rows=[4,1,2],current=[1,6,4][level],actual=[3,10,17][side];
      const x=30+actual*14,y=53+current*16-((actual-10)**2)*.13;
      const hall=path('M97 7Q170 26 243 7M'+x+' '+y+'L106 16L234 16Z','fill="var(--accent)" opacity=".22"')+
        label(170,13,'СЦЕНА')+
        loop(7,row=>loop(21,i=>{
          const cy=53+row*16-((i-10)**2)*.13;
          if(i===6||i===14)return '';
          return dot(30+i*14,cy,row===current&&i===actual?6:3,row===current&&i===actual?accent:fg,'opacity="'+(row===current?1:.55)+'"');
        }));
      render(option(0,level)+' · ряд '+rows[level],
        ['Крупный план и детали жестов.','Сверху виден рисунок всей группы.','Хорошо видны край сцены и задник.'][level]+' '+
        ['Ближний левый угол может быть виден не полностью.','Центральный ракурс сохраняет симметрию сцены.','Дальняя диагональ раскрывается справа налево.'][side],
        [['Сектор',option(1,side)],['Длительность','50 минут']],svg(hall,163));
      zones([0,2,1].flatMap((tier,row)=>[0,1,2].map(column=>[
        option(0,tier)+' · '+option(1,column),3+31*column,22+26*row,31,26,level===tier&&side===column,
        ()=>{choose(0,tier);choose(1,column);}
      ])));
    },
    pozdno([set,count,trip]){
      const start=[1140,1320][set],cost=[1400,1600][set];
      const wave=loop(52,i=>{
        const size=(.12+Math.abs(Math.sin(i*(set?.33:.58))*Math.cos(i/12)))*42;
        return path('M'+(12+i*6.2)+' '+(55-size)+'v'+(size*2),'stroke-width="3.5" stroke="var(--accent)"');
      });
      render(rub(cost*count),count+' '+word(count,'гость','гостя','гостей')+' · '+rub(cost)+' за вход. План вечера сохранится как текст. Вход оформляется отдельно.',
        [['Выйти из дома',time(start-30-trip)],['Двери открыты',time(start-30)],['Сет',time(start)+' — '+time(start+75)]],svg(wave,112));
    }
  });
})();
