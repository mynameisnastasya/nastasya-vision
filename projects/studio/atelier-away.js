(() => {
  'use strict';
  const {mount,render,option,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,minutes,word,rub,escape}=window.atelier;
  mount({
    float([people,name,wish,tone],state) {
      const n=[1,2,4][people],text=n+' '+word(n,'место','места','мест');
      const colour=['#d36a60','#797ccb','#1e3661'][tone];
      const illustration=rect(0,0,340,230,0,colour,'stroke="none"')+
        dot(236,69,44,'#ffe2ac','stroke="none"')+
        path('M0 144 64 67 124 108 173 82 238 113 307 51 340 81V230H0Z','fill="#354b70" stroke="none"')+
        path('M0 103 91 130 194 97 269 132 340 111V230H0Z','fill="#142947" stroke="none"')+
        path('M141 46a29 29 0 0 1 58 0q0 19-22 40h-14q-22-21-22-40Z','fill="#fd927b"')+
        path('M170 17q-32 26 0 69 32-43 0-69ZM163 87l2 7m12-7-2 7','fill="#fbd092"')+rect(165,94,10,7,1,'#d36a60');
      // Keep the same line lengths if the downloaded card opens with another serif font.
      state.measure??=document.createElement('canvas').getContext('2d');
      const textline=(txt,y,sz)=>{
        const font='italic '+sz+'px Georgia,serif';
        let width=txt.length*sz*.6;
        if(state.measure){
          state.measure.font=font;
          width=state.measure.measureText(txt).width;
        }
        const fit=Math.min(304,Math.ceil(width));
        return '<text x="170" y="'+y+'" text-anchor="middle" textLength="'+fit+'" lengthAdjust="spacingAndGlyphs" stroke="none" fill="#fff0e4" style="font:'+font+';fill:#fff0e4">'+escape(txt)+'</text>';
      };
      const design=illustration+textline(name||'Выше облаков',152,name.length>18?16:20)+textline(wish||'На рассвете над землёй',181,wish.length>26?11:14)+textline('Полёт на воздушном шаре · '+text,212,11);
      const file='<svg xmlns="http://www.w3.org/2000/svg" width="1360" height="920" viewBox="0 0 340 230" fill="none" stroke="#ffe3cc" stroke-width="1.4">'+design+'</svg>';
      render('Приглашение · '+text,'Именная открытка сохранится в формате SVG. Билет и дату полёта нужно согласовать отдельно.',[],svg(design,230),{file});
    },
    marina([course,departure,people]) {
      const start=minutes(departure),len=[120,240,480][course];
      const map=loop(6,i=>path('M15 '+(6+24*i)+'h310','opacity=".16"'))+loop(14,i=>path('M'+(15+24*i)+' 6v120','opacity=".16"'))+
        path('M12 116 42 108 54 69 122 65 157 9 15 6Z','fill="currentColor" opacity=".16"')+
        path(['M36 121 102 83 142 83 121 106 36 121','M36 121Q201 138 273 38L145 78Z','M36 121L141 85 191 47 286 20 321 71 216 104 36 121'][course],'stroke="var(--accent)" stroke-width="3"')+
        dot(36,121,5)+dot([142,273,286][course],[83,38,20][course],5)+
        label(22,30,'Марина','','start')+label([155,244,260][course],[68,26,47][course],['Бухта','Маяк','Скалы'][course]);
      render('Возвращение в '+time(start+len),
        ['Обойдём восточную бухту и вернёмся вдоль берега.','Возьмём курс на маяк, по погоде остановимся для купания.','Пройдём вдоль скал с двумя остановками.'][course]+' Курс и время уточняет капитан.',
        [['Встреча у причала',time(start-15)],['Под парусом',(len/60)+' ч'],['Гостей',people]],svg(map,136));
    },
    tiholes([nights,guests,extras]) {
      const lodging=nights*9000,bath=extras.includes(0)?3000:0,breakfast=extras.includes(1)?guests*nights*600:0;
      const total=lodging+bath+breakfast;
      const veranda=path('M76 95V33L170 8 264 33V95Z')+
        loop(6,i=>rect(82+i*30,43,26,48,0,(i+1<=guests*2 || (i===5&&bath))?'#eec289':'none','opacity=".9"'))+
        path('M48 96H292M17 108H234M125 116H318M92 124H251','opacity=".5"')+
        loop(2,i=>group(path('M0 0v70M-18 25 0-5 18 25M-22 48 0 12 22 48'),'transform="translate('+(41+i*258)+' 27)"'));
      render(rub(total),nights+' '+word(nights,'ночь','ночи','ночей')+' в доме «Сосны». В среднем '+rub(total/guests)+' на человека. Расчёт без проверки свободных дат.',
        [['Дом · '+nights+' × 9 000 ₽',rub(lodging)],...(bath?[['Баня · 2 ч',rub(bath)]]:[]),...(breakfast?[['Завтраки · '+nights*guests+' шт.',rub(breakfast)]]:[])],svg(veranda,133));
    },
    swellist([level,part,extras]) {
      const lesson=['Как вставать на доску на мелководье','Выход в белую воду и работа с балансом','Чтение волны и выбор момента старта'][level];
      const detail=['На террасе инструктор расскажет о ветре и плане занятия.','Урок с тренером. '+lesson+'. Фактическое время зависит от океана.','На экране — ваши проезды. Разберём одну главную задачу для следующего выхода.'][part];
      const day=[...(extras.includes(0)?[['07:45','Растяжка']]:[]),['08:30','Завтрак'],['10:00',lesson],['17:00','Разбор видео'],...(extras.includes(1)?[['19:00','Прогулка']]:[])];
      const sun=dot([70,171,276][part],[49,27,64][part],19,accent,'stroke="none"');
      const waves=loop(3,i=>group(path('M0 80Q42 62 84 80T168 80T252 80T336 80'),'transform="translate(2 '+(i*13)+')"'));
      render(option(1,part)+' · '+['Завтрак','Урок в океане','Разбор видео'][part],detail,day,svg(sun+waves,117));
    },
    horizon([kind,level,when]) {
      const actual=kind===2&&level<2?1:kind;
      const begin=minutes(when),length=[20,45,90][actual],end=begin+length;
      const tune=kind!==actual?'Для прогулки требуется самостоятельная езда. Сначала выберите занятие в манеже. ' : '';
      const agenda=[['Приветствие','Уход и общение'],['Подбор шлема','Посадка и равновесие'],['Проверка навыков','Выезд с проводником']][actual];
      const clock=dot(170,65,55,'none')+
        loop(12,i=>group(path('M170 12v5'),'transform="rotate('+i*30+' 170 65)"'))+
        group(path('M170 65V26','stroke="var(--accent)" stroke-width="4"'),'transform="rotate('+(begin%60*6)+' 170 65)"')+
        group(path('M170 65V39','stroke="var(--accent)" stroke-width="5"'),'transform="rotate('+(begin%720*.5)+' 170 65)"')+dot(170,65,4);
      render(option(0,actual)+' · '+length+' мин',tune+'План занятия с инструктором. Наденьте удобные длинные брюки и закрытую обувь.',
        [['Встреча',time(begin-15)],[agenda[0],time(begin)],[agenda[1],time(begin+(actual===0?5:10))],['Завершение',time(end)]],svg(clock));
    }
  });
})();
