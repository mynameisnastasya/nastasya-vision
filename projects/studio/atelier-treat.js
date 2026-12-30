(() => {
  'use strict';
  const {mount,render,zones,choose,option,show,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,minutes,word,rub}=window.atelier;
  const palettes={
    'Ежевика':'#a34373','Фисташка':'#b5d47a','Молоко':'#f8f1df',
    'Апельсин':'#ff972a','Лайм':'#c8e04d','Грейпфрут':'#f66d72',
    'Базилик':'#84bf57','Кинза':'#b1dd69','Петрушка':'#52a65c','Тимьян':'#9da65c','Укроп':'#88b953'
  };
  document.querySelectorAll('.options span').forEach(el=>{
    const hex=palettes[el.textContent];
    if(!hex)return;
    const chip=document.createElement('i');
    chip.style.setProperty('--swatch',hex);
    el.prepend(chip);
  });
  mount({
    freddo([pack,a,b,guests]) {
      const grams=[120,400,800][pack],per=Math.round(grams/guests);
      const colours=['#ac487f','#c5d88b','#fff7e0'];
      const flavours=a===b?option(1,a):option(1,a)+' + '+option(2,b);
      const scoops=loop(2,i=>group(dot(i?197:143,44,35,colours[i?b:a])+path(i?'M185 22q10-6 22 0':'M126 26q11-10 22-8','stroke="white" opacity=".8" stroke-width="3"'),''));
      const glass=path('M97 55H243L228 117H112Z','fill="var(--ink)"')+label(170,98,grams+' г','big');
      render(per+' г на человека',flavours+'. '+(a===b?'Один вкус на всю упаковку.':'По '+(grams/2)+' г каждого вкуса.')+
        ([a,b].includes(1)?' Содержит фисташку.':'')+([a,b].some(i=>i>0)?' Содержит молоко.':''),
        [['Всего',grams+' г'],['Шариков по 60 г',Math.floor(grams/60)+' полных']],svg(scoops+glass,125));
    },
    pulp([size,frequency,greens]) {
      const times=[4,2,1][frequency],weight=[1.5,3,5][size],tomatoes=[1450,2100,3200][size],cucumbers=[0,800,1650][size];
      const herb=weight*1000-tomatoes-cucumbers;
      const crate=loop(3+size*2,n=>group(dot(0,0,18,'#ef594c')+path('M-7-11 0-15 7-11M0-15v-8','stroke="#b1df55" stroke-width="4"'),'transform="translate('+(170+(n-1-size)*36)+' '+(47+6*Math.cos(n*2))+')"'))+
        rect(33,48,274,57,4,ink)+path('M34 66H306M34 85H306')+rect(125,55,90,44,1,accent)+group(label(170,82,fmt(weight)+' кг'),'style="color:var(--ink)"');
      render(fmt(weight*times)+' кг за 4 недели',times+' '+word(times,'ящик','ящика','ящиков')+' по '+fmt(weight)+' кг. В каждом ящике:',
        [['Томаты',fmt(tomatoes)+' г'],...(cucumbers?[['Огурцы',fmt(cucumbers)+' г']]:[]),[option(2,greens),herb+' г']],svg(crate,112));
    },
    sunny([toast,drink,slot,count]) {
      const food=[540,460,380][toast],cup=[0,170,240][drink],when=minutes(option(2,slot));
      const cooking=[8,9,10][toast]+drink+Math.ceil((count-1)/2);
      const begin=time(when-cooking);
      const dish=rect(80,19,104,83,19,'#f9c783')+path('M95 59C76 28 108 14 135 34 203 25 166 98 139 92 115 103 90 88 95 59Z','fill="#fff9e1"')+dot(136,61,21,'#ffbf2a')+
        (drink?dot(232,59,32,fg)+dot(232,59,26,drink===1?'#4a221c':'#ac6338')+path('M262 54h11v15h-11'):path('M209 19v83M225 19v35h18V19M234 19v83'));
      const timeline=path('M30 126H310')+dot(30,126,6,accent)+dot(310,126,6,accent)+
        rect(128,113,84,26,12,ink)+label(170,131,cooking+' мин')+label(30,154,begin)+label(310,154,time(when));
      render('Начало в '+begin,'К '+time(when)+' можно успеть к окну со стороны парка. Это расчёт времени приготовления. Для заказа обратитесь в кафе.',
        [['Тосты',count+' × '+rub(food)],...(cup?[['Напитки',count+' × '+rub(cup)]]:[]),['Всего',rub(count*(food+cup))]],svg(dish+timeline,162));
    },
    zest([box,...flavours]) {
      show(2,box>0);show(3,box>1);
      const count=(box+1)*4,price=[190,180,170][box],colours=['#ff972a','#c8e04d','#f66d72','none'];
      const names=['Апельсин','Лайм','Грейпфрут'];
      const pack=flavours.slice(0,box+1),free=pack.filter(f=>f===3).length*4;
      const bottles=loop(count,i=>{
        const fruit=pack[Math.floor(i/4)];
        const outline=path('M-4 5h8v14q0 5 6 12v42q0 4-10 4t-10-4V31q6-7 6-12Z','fill="'+colours[fruit]+'"'+(fruit===3?' stroke-dasharray="4 4"':''));
        const mark=fruit===3?path('M-5 50H5M0 45V55'):path('M-6 2H6M-10 40h20M-10 64h20','stroke="var(--paper)"')+dot(0,52,5,'none');
        return group(outline+mark,'transform="translate('+(170+(i-(count-1)/2)*27)+' 6)"');
      });
      const tally=names.map((n,i)=>[n,pack.filter(f=>i===f).length*4]).filter(([,v])=>v>0).map(([n,v])=>[n,v+' шт.']);
      render(free?'Свободно '+free+' из '+count:rub(price*count),
        'Коробка из '+count+' бутылок по '+rub(price)+' стоит '+rub(price*count)+'. Нажмите на четвёрку, чтобы сменить вкус.',
        [['Выбрано вкусов',tally.length],...tally,['Заполнено',fmt((count-free)*.33)+' л из '+fmt(count*.33)+' л']],svg(bottles,90));
      zones(pack.map((fruit,i)=>['Четвёрка '+(i+1)+' · '+(names[fruit]||'пустая')+'. Сменить вкус',
        (170-count*13.5+i*108)/3.4,0,108/3.4,100,null,()=>choose(i+1,(fruit+1)%4)]));
    },
    usuha([cups,milk,style,jar]) {
      const count=jar?30:15,green=2*cups;
      const image=loop(cups,i=>group(path('M-17 8h34l-4 55h-26Z','fill="#e9ebca"')+
        path('M-17 8h34l-1 18Q5 45-15 31Z','fill="#84ad36" stroke="none"')+
        (style?path('M-7 2q4-5 1-11M6 0q5-5 1-11'):rect(-8,8,13,13,2,'none')),
        'transform="translate('+(170+(i-(cups-1)/2)*41)+' 16)"'));
      render(green+' г матча',style?'Взбейте чай и добавьте тёплое молоко.':'Взбейте чай, наполните стакан льдом, добавьте молоко и влейте чай.',
        [['Вода 75 °C',fmt(cups*50)+' мл'],[option(1,milk)+' молоко',fmt(cups*150)+' мл'],['Из банки '+option(3,jar),count+' чашек'],['Останется в банке',count*2-green+' г']],svg(image,86));
    },
    forest([kind,n,herbs]) {
      const data=[
        ['Эринги на гриле','Нарежьте грибы вдоль пластинами по 5 мм. Смажьте маслом, подрумяньте с обеих сторон и доведите до готовности. В конце сбрызните лимоном.',[['Эринги',150,'г'],['Оливковое масло',10,'мл'],['Лимонный сок',5,'мл']]],
        ['Крем из шампиньонов','Запеките лук до мягкости. Обжарьте шампиньоны до готовности, добавьте бульон и лук. Проварите 10 минут и взбейте со сливками.',[['Шампиньоны',140,'г'],['Овощной бульон',180,'мл'],['Лук',40,'г'],['Сливки',30,'мл']]],
        ['Тёплая вешенка','Разберите грибы на полоски, обжарьте в масле до полной готовности. Вмешайте соевый соус и прогрейте ещё минуту.',[['Вешенка',170,'г'],['Растительное масло',10,'мл'],['Соевый соус',12,'мл']]]
      ][kind];
      const caps=loop(11,i=>group(path('M0 0Q-12-28-2-69Q12-37 0 0Z','fill="var(--ink)" stroke="var(--accent)"')+path('M-1-1V-48','opacity=".55"'),
        'transform="translate(170 86) rotate('+((i-5)*[9,13,16][kind])+') scale('+(1+Math.sin(i)*.09)+')"'));
      render(data[0],data[1]+' Посыпьте зеленью.',data[2].map(([title,v,u])=>[title,fmt(v*n)+' '+u]).concat([[option(2,herbs),n*3+' г']]),svg(caps,98));
    }
  });
})();
