(() => {
  'use strict';
  const {mount,render,bands,zones,choose,option,button,set,radio,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,minutes,pad,word}=window.atelier;
  const pace=secs=>Math.floor(secs/60)+':'+pad(secs%60);
  mount({
    clay([type,after,available,level]) {
      const [times,lengths,names,courts]=[
        [[1020,1065,1110],[30,45,60],['Анна','Ника','Марк'],[2,1,2]],
        [[1020,1110,1140],[45,60,90],['Марина','Лев','Саша'],[1,3,4]],
        [[1080,1125,1170],[45,60,110],['Стас','Таня','Женя'],[4,1,2]]
      ][level];
      const fits=i=>times[i]>=minutes(after)&&lengths[i]<=available;
      const next=times.findIndex((t,i)=>fits(i));
      const suggestion=next<0?'Попробуйте более раннее начало или увеличьте время игры.':'Можно успеть на формат «'+option(0,next)+'» в '+time(times[next])+'.';
      const court=rect(62,8,216,116)+path('M62 24H278M62 108H278M110 24v84M230 24v84M110 66H230M170 4V128')+
        dot(89,35+type*25,6,fg)+dot(248,91-type*25,6,accent)+path('M89 '+(35+type*25)+'L248 '+(91-type*25),'stroke-dasharray="3 5"');
      render(names[type]+' · Корт '+courts[type],fits(type)?['Спокойная игра с паузами и подсказками. ','Клубная встреча. ','Высокий темп, как на турнире. '][level]+'До выхода на корт согласуйте игру с партнёром.':suggestion,
        [['Встреча',time(times[type])],['Окончание',time(times[type]+lengths[type])],['Статус',fits(type)?'Успеваете':'Время не подходит']],svg(court,134));
    },
    pool([slot,secs,rest]){
      const places=[3,6,0,2][slot],lanes=['№ 2','№ 3 и 4','—','№ 1'][slot];
      const count=Math.floor((45-rest)*60/(secs/4));
      const pool=loop(5,i=>path('M26 '+(7+i*28)+'h288','stroke-dasharray="6 4" opacity=".7"'))+
        loop(4,i=>label(13,26+i*28,i+1)+path('M30 '+(21+i*28)+'h276','stroke-width="9" opacity="'+(lanes.includes(i+1)?'.88':'.15')+'" stroke="var(--accent)"'));
      render(places?fmt(count*25)+' м':'Мест нет',places?'Ориентир за '+(45-rest)+' мин плавания — '+count+' '+word(count,'отрезок','отрезка','отрезков')+' по 25 м. Уточните наличие мест в бассейне.':'На 19:00 группа заполнена. В 20:00 есть вариант на первой дорожке.',
        [['Дорожки',lanes],['Мест по расписанию',places],['Темп на 100 м',pace(secs)],['Окончание',time(minutes(option(0,slot))+45)]],svg(pool),{invalid:!places});
      zones([3,0,1,1].map((target,i)=>['Дорожка '+(i+1)+' в '+option(0,target),0,2+i*23,100,23,slot===target,()=>choose(0,target)]));
    },
    grip([level,line],s){
      if(!s.log) {
        s.log=Array.from({length:9},()=>({tries:0,sent:false}));
        s.add=button('Ещё попытка',()=>s.entry.tries++);
        s.top=button('Трасса пройдена',()=>{s.entry.sent=!s.entry.sent;if(!s.entry.tries)s.entry.tries=1;});
        s.less=button('Убрать попытку',()=>{if(s.entry.tries>0)s.entry.tries--;if(!s.entry.tries)s.entry.sent=false;});
      }
      const names=['A','C','D'];
      const title=i=>'Сектор '+names[Math.floor(i/3)]+' / '+pad(i%3+1);
      const n=level*3+line;
      s.entry=s.log[n];
      s.less.disabled=s.entry.tries===0;
      s.top.setAttribute('aria-pressed',s.entry.sent);
      s.top.textContent=s.entry.sent?'Снять отметку':'Трасса пройдена';
      const points=Array.from({length:7},(_,i)=>[Math.round(170+Math.sin(i*(1+line*.5)+n)*[34,64,99][level]),144-21*i]);
      const grid=loop(7,j=>loop(11,i=>dot(20+i*30,14+j*21,1,fg,'opacity=".25"')));
      const route=path('M'+points.map(p=>p.join(' ')).join('L'),'stroke-dasharray="3 5"')+points.map(([x,y],i)=>dot(x,y,level===0?10:7,i===6&&s.entry.sent?fg:accent)).join('');
      const more=s.log.flatMap((entry,i)=>entry.tries?[title(i)+': '+entry.tries+' '+word(entry.tries,'попытка','попытки','попыток')+(entry.sent?', пройдена':'')]:[]).join('\n');
      render(title(n),['Пологая стена с крупными зацепами.','Вертикаль с переходом на мелкие опоры.','Нависание и дальние перехваты.'][level]+' Записи сохраняются до закрытия страницы.',
        [['Попыток',s.entry.tries],['Трасса',s.entry.sent?'Пройдена':'В работе'],['Всего пройдено',s.log.filter(e=>e.sent).length+' из 9']],svg(grid+route,160),{more});
    },
    glisse([part,km,runs,snow,note],state,changed){
      state.day??=[[4.2,3,0,''],[7.8,5,1,''],[3.1,2,2,'']];
      if(changed===0) {
        set(1,state.day[part][0]);set(2,state.day[part][1]);
        radio(3,state.day[part][2]);set(4,state.day[part][3]);
      } else {
        if((changed===1 && km===0)||(changed===2 && runs===0)){
          km=0;runs=0;set(1,0);set(2,0);
        } else if(changed===1 && !runs && km){runs=1;set(2,runs);}
        else if(changed===2 && runs && !km){km=.1;set(1,km);}
        state.day[part]=[km,runs,snow,note];
      }
      const distance=state.day.reduce((v,[d])=>v+d,0);
      const count=state.day.reduce((v,[,n])=>v+n,0);
      const max=Math.max(.1,...state.day.map(([d])=>d));
      const bars=loop(3,i=>{
        const h=state.day[i][0]*75/max;
        return rect(35+110*i,102-h,50,h,3,i===part?accent:fg,'stroke="none"')+label(60+i*110,121,option(0,i))+label(60+i*110,94-h,fmt(state.day[i][0]));
      });
      render(fmt(distance)+' км за день',count+' '+word(count,'спуск','спуска','спусков')+(count?', в среднем '+fmt(distance/count)+' км.':'.')+' Выбран отрезок «'+option(0,part)+'».',
        state.day.map(([d,n,condition,memo],i)=>[option(0,i),fmt(d)+' км · '+n+' '+word(n,'спуск','спуска','спусков')+' · '+option(3,condition)+(memo?' · '+memo:'')]),svg(bars));
      bands(0);
    },
    taktrun([route,when,pause,team]) {
      const km=[3,5,8][route],paceByTeam=[[510,600],[390,480],[300,450]][route],seconds=paceByTeam[team];
      const start=minutes(when),elapsed=km*seconds+pause*60;
      const finish=speed=>{
        const stamp=start*60+km*speed+pause*60;
        return time(Math.floor(stamp/60)%1440)+':'+pad(stamp%60)+(stamp>=86400?' (+1 день)':'');
      };
      const track=loop(4,i=>rect(6+i*11,5+i*11,328-i*22,124-i*22,62-i*11,'none','stroke="'+(i===route?accent:fg)+'" stroke-width="'+(i===route?5:1)+'"'))+
        dot(195,5+route*11,4)+label(170,77,option(0,route),'big');
      render('Финиш в '+finish(seconds),
        ['Встречаемся у озера. Бег чередуется с ходьбой.','Старт у фонтана. Ровный темп по парковому кольцу.','Старт от пешеходного моста. Бежим вдоль реки.'][route],
        [['Сбор',time(start-10)],['Темп',pace(seconds)+' мин/км'],['С паузами',Math.floor(elapsed/60)+' мин '+pad(elapsed%60)+' с'],
         ['Группа «'+option(3,1-team)+'»',pace(paceByTeam[1-team])+' мин/км · '+finish(paceByTeam[1-team])]],svg(track,138));
    }
  });
})();
