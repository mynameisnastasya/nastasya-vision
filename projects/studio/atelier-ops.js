(() => {
  'use strict';
  const {mount,render,bands,zones,table,option,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,minutes,pad,duration,word}=window.atelier;
  mount({
    axis([line,speed]) {
      const lines=[[96,100],[32,64],[64,80]];
      const [made,goal]=lines[line],left=goal-made,remaining=Math.ceil(left*60/speed);
      const graphics=loop(3,i=>{
        const ratio=lines[i][0]/lines[i][1],x=60+i*110;
        return dot(x,47,36,'none','opacity=".3" stroke-width="6"')+
          dot(x,47,36,'none','stroke="'+(line===i?accent:fg)+'" stroke-width="6" pathLength="100" stroke-dasharray="'+ratio*100+' 100" transform="rotate(-90 '+x+' 47)"')+
          label(x,52,fmt(ratio*100)+'%')+label(x,110,option(0,i),line===i?'highlight':'');
      });
      render(line===1?'Пауза до 15:40':made+' из '+goal,
        (line===1?'Перед продолжением — плановый осмотр. ':'')+'При темпе '+speed+' шт/ч потребуется ещё '+duration(remaining)+'.',
        [['Сделано',made+' из '+goal],['Остаток',left+' шт.'],['Расчётный финиш',time((line===1?940:920)+remaining)]],svg(graphics,119));
      bands(0);
      table([['Участок','План','Выпущено','Осталось','Темп, шт/ч','Прогноз завершения'],
        ...lines.map(([done,plan],i)=>[option(0,i),plan,done,plan-done,speed,time((i===1?940:920)+Math.ceil((plan-done)*60/speed))])]);
    },
    bort([driver,road,deadline]) {
      const waits=[4,11,0],free=driver!==2;
      const warehouse=924+waits[driver],start=warehouse+1,arrival=start+road;
      const budget=minutes(deadline)-arrival;
      const trip=path('M25 20H308V95H182V54H91V95H25ZM25 54H299M57 20V95M138 20V95M254 20V95','opacity=".25"')+
        path('M25 20H91V54H182V95H308','stroke="var(--accent)" stroke-width="3" stroke-dasharray="'+(free?'10 0':'5 5')+'"')+
        dot(25,20,7)+dot(182,95,7)+dot(308,95,7)+label(25,120,'Старт')+label(182,120,'Склад')+label(308,120,'Дом');
      render(!free?'Олег П. занят':(budget>=0?'В срок · ':'Позже · ')+time(arrival),
        !free?'До завершения предыдущей доставки время выезда неизвестно. Илья К. ближе всего к складу.':
        option(0,driver)+' через '+waits[driver]+' мин у склада. Одна минута на погрузку, затем '+road+' мин до Лесной, 12.',
        free?[['На складе',time(warehouse)],['Отправление',time(start)],[budget<0?'Опоздание':'Запас',duration(Math.abs(budget))]]:[['До склада у Ильи','4 мин'],['До склада у Веры','11 мин']],svg(trip,130),{invalid:!free});
    },
    nordwind([sector,filter],s,changed,refresh) {
      const site=[[],[2,6],[7]],offline=site[sector];
      if(changed===0 || changed===1) s.current=null;
      const state=i=>offline.includes(i)?(sector===1?'Плановый осмотр':'Нужен выезд бригады'):'В работе';
      const buttons=[];
      const diagram=loop(8,i=>{
        const stopped=offline.includes(i+1);
        const x=47+i%4*82,y=i<4?30:115;
        if(filter&&!stopped)return '';
        buttons.push(['Турбина '+pad(i+1)+' · '+state(i+1),2+(i%4)*24,Math.floor(i/4)*50,24,50,s.current===i+1,()=>{
          s.current=i+1;
          refresh(-2);
        }]);
        return group((s.current===i+1?rect(-35,-28,70,76,6,'none','stroke="var(--accent)"'):'')+path('M0 0v22')+loop(3,n=>group(path('M0 0-3-13 0-23 3-13Z','fill="'+(stopped?accent:'none')+'"'),'transform="rotate('+(120*n+sector*13)+')"'))+
          dot(0,0,3)+label(0,41,pad(i+1)+(stopped?(sector===1?' · ТО':' · !'):''),stopped?'highlight':''),
          'transform="translate('+x+' '+y+')"');
      });
      const rows=offline.map(n=>['Турбина '+pad(n),sector===1?'Плановый осмотр':'Нужен выезд бригады']);
      if(s.current && !offline.includes(s.current)) rows.unshift(['Турбина '+pad(s.current),state(s.current)]);
      render((8-offline.length)+' из 8 в работе',[
        'Север работает по плану. Внеочередных осмотров нет.','Запад. Две установки на плановом осмотре, бригада уже на участке.','Юг. Седьмая установка ожидает выезда.'
      ][sector]+(s.current?' Выбрана турбина '+pad(s.current)+' — '+state(s.current).toLowerCase()+'.':''),rows.length?rows:[['К осмотру','0 турбин']],diagram?svg(diagram,166):'');
      zones(buttons);
      table([['Сектор','Турбина','Состояние'],...site.flatMap((list,i)=>list.map(n=>[option(0,i),pad(n),i===1?'Плановый осмотр':'Нужен выезд бригады']))]);
    },
    prism([channel,leads]) {
      const results=[[24,6],[18,9],[8,6]];
      const [count,meetings]=results[channel];
      const ratio=meetings/count;
      const chart=loop(3,i=>{
        const [all,yes]=results[i],y=21+i*43;
        return label(0,y+6,option(0,i),'','start')+rect(92,y-5,187,10,5,fg,'opacity=".18" stroke="none"')+
          rect(92,y-5,187*yes/all,10,5,channel===i?accent:fg,'stroke="none"')+label(330,y+6,fmt(100*yes/all)+'%',channel===i?'highlight':'','end');
      });
      render(fmt(ratio*100)+'% · '+option(0,channel),
        'Из '+count+' '+word(count,'заявки','заявок','заявок')+' до встречи дошли '+meetings+' клиентов. Если конверсия сохранится, можно оценить результат новых обращений.',
        [['Май · встречи / заявки',meetings+' / '+count],['Новые обращения',leads],['Прогноз встреч',fmt(leads*ratio)]],svg(chart,124));
      bands(0,true);
      table([['Источник','Заявки за май','Встречи за май','Конверсия, %','Новые заявки','Прогноз встреч'],
        ...results.map(([all,yes],i)=>[option(0,i),all,yes,100*yes/all,leads,leads*yes/all])]);
    }
  });
})();
