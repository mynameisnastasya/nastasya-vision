(() => {
  'use strict';
  const {mount,render,bands,shot,option,show,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,time,duration,rub}=window.atelier;
  mount({
    lidera([colour,lens,bridge,arm]) {
      shot(colour);
      const diff = (a,b) => a===b?'совпадает':(a>b?'+':'−')+Math.abs(a-b)+' мм';
      render('Forma 07 · '+option(0,colour),
        '54 □ 18 — 140. Разница указана относительно вашей пары. Даже при совпадении всех трёх мерок рекомендуем примерку.',
        [['Линза',diff(54,lens)],['Переносица',diff(18,bridge)],['Дужка',diff(140,arm)]],
        svg(path('M24 5v13m0-6h110m0-7v13M141 5v13m0-6h58m0-7v13M206 5v13m0-6h110m0-7v13')+
        label(79,37,'54 мм')+label(170,37,'18 мм')+label(261,37,'54 мм'),42));
    },
    modul([fit,w,layer]) {
      const circumference=104+fit*8;
      const diff=circumference-2*w;
      const result=diff===0?'Обхват совпадает':Math.abs(diff)+' см '+(diff>0?'свободнее':'уже');
      const advice=layer>0&&diff<=0?'Проверьте, хватит ли места для дополнительного слоя.':'Сравните объём в застёгнутом виде с привычной курткой.';
      const shape=group(path('M137 13h66l55 34-20 42-23-14v55h-90V75l-23 14-20-42Z','fill="var(--accent)"')+
        path('M137 13q33 34 66 0M170 30v100M127 49h86M127 67h86M127 85h86M127 103h86M127 121h86','stroke="var(--ink)" opacity=".55"'),
        'transform="translate(170 0) scale('+(circumference/112)+' 1) translate(-170 0)"');
      render(result,advice,[['Обхват Ligne 04',circumference+' см'],['Ваша куртка',fmt(2*w)+' см'],['Вариант','0'+(fit+1)]],svg(shape,138));
    },
    ombre([scent,size,count]) {
      const names=['Brume 04','Sable 08','Nuit 12'];
      const notes=['Смородина, инжир и ирис на сухом кедре.','Тёплая цедра мандарина, пыльная мимоза и сандал.','Чёрный перец, тёмная роза и горькое какао.'];
      const volumes=[2,10,50],prices=[690,2900,9800];
      const fill=['#c9d091','#e1b169','#b56a81'][scent];
      const bottles=loop(3,i=>{
        const w=[20,34,62][i],x=65+105*i,y=112-[47,65,83][i];
        return group(rect(x-w/2,y,w,112-y,2,fill)+dot(x,y-11,10,ink)+label(x,134,volumes[i]+' мл'),'opacity="'+(i===size?1:.45)+'"');
      });
      render(names[scent]+' · '+rub(prices[size]*count),notes[scent]+' '+['Небольшой пробник для знакомства.','Дорожный флакон.','Полный размер для ежедневного ритуала.'][size],
        [['Флаконы',count+' × '+volumes[size]+' мл'],['Один флакон',rub(prices[size])],['За 1 мл',rub(prices[size]/volumes[size])]],svg(bottles,142));
      bands(1);
    },
    tint([service,shade,add]) {
      const mins=[45,90,120][service]+(add.length?20:0),start=[720,840,1020][service];
      const colour=service?['#8846a9','#4b1638','#eec2cd','#c4b5fa'][shade]:'#eed2ba';
      const nails=loop(5,i=>group(rect(0,0,39,70,18,colour)+path('M8 29v-8q0-8 7-11','stroke="#fff" stroke-width="3" opacity=".6"')+
        (service===2?path('M2 44Q23 50 37 28M2 53Q23 59 37 37','stroke="#fff"'):''),
        'transform="translate('+(36+i*57)+' '+[31,13,5,16,34][i]+')"'));
      show(1,service>0);
      render(duration(mins),service?'Палитра «'+option(1,shade)+'». Визит можно спланировать на '+time(start)+'.':'Базовый уход без покрытия. Начало для расчёта — '+time(start)+'.',
        [['Завершение',time(start+mins)],['Снятие',add.length?'20 минут':'Не требуется']],svg(nails,110));
    },
    thorn([kind,colour,layout,focus]) {
      const [w,h]=[[108,137],[134,134],[225,127]][layout],x=170-w/2;
      const colourCode=['#d92242','#f6c6bf','#b7bdbe'][colour];
      const rose=(a,b,r) => group(path('M0 0v32')+loop(7,i=>group('<ellipse cx="0" cy="-8" rx="8" ry="12" fill="'+colourCode+'"/>','transform="rotate('+(i*360/7)+')"'))+dot(0,0,7,colourCode),'transform="translate('+a+' '+b+') scale('+r+')"');
      const plan=rect(x,6,w,h)+path('M170 6v'+h+'M'+x+' 71h'+w,'stroke-dasharray="3 5" opacity=".4"')+
        [rose(x+27,50,1.25),rose(x+22,99,.8)+rose(x+w-22,86,.9),loop(5,i=>rose(x+16+i*(w-32)/4,38-13*Math.sin(.8*i),.64))][kind];
      const outputs=['Акцент у лица','Настольная композиция','Цветочная инсталляция'];
      const requirement=['Портрет модели и цвет одежды','Размеры предмета и положение этикетки','План площадки и высота потолка'];
      render(outputs[kind],(focus?'В фокусе — '+focus+'. ':'')+'Для подготовки понадобятся дополнительные материалы.',
        [['Формат',option(2,layout)],['Палитра',option(1,colour)],['Приложить к брифу',requirement[kind]]],svg(plan,150));
    }
  });
})();
