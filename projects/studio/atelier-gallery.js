(() => {
  'use strict';
  const {mount,render,shot,option,svg,rect,dot,label,group,path,loop,accent,fg,ink,fmt,word}=window.atelier;
  // A scaled silhouette and the actual available opening share the same centimetre grid.
  function niche(shape,width,height,freeW,freeH) {
    const k=Math.min(287/Math.max(width,freeW),108/Math.max(height,freeH));
    const x=170-freeW*k/2,y=121-freeH*k;
    return svg(rect(x,y,freeW*k,freeH*k,0,'none','stroke-dasharray="4 3" opacity=".62"')+
      group(shape,'transform="translate(170 121) scale('+k+')" stroke="none"')+
      path('M10 122H330')+label(170,145,'Ширина '+fmt(width)+' см  ·  высота '+fmt(height)+' см'),153);
  }
  function gaps(w,h,d){
    return [['Ширина',w],['Высота',h],['Глубина',d]].map(([n,v])=>[n,(v>=0?'Запас ':'Не хватает ')+fmt(Math.abs(v))+' см']);
  }
  mount({
    arcolume([colour,w,h,d]) {
      const ok=w>=32 && h>=42 && d>=32;
      const lamp='<path d="M-16-26a16 16 0 0 1 32 0ZM-1-26H1Q1-3 9-1V0H-9V-1Q-1-3-1-26Z" fill="'+(colour?'#ec4833':'#dbd9d5')+'"/>';
      shot(colour?0:1);
      render(ok?'По размерам подходит':'Нужно больше места',
        'Dome 01 · '+option(0,colour)+'. Основание 18 см, диаметр плафона 32 см. Проверьте место для кабеля и зазоры из инструкции.',
        gaps(w-32,h-42,d-32),niche(lamp,32,42,w,h));
    },
    chrona([tasks,mark]) {
      const list=[['Ремешок','Фото застёжки, ширина крепления в мм'],['Механизм','Номер модели и описание хода'],['Стекло','Фото стекла сбоку и сверху']];
      const notes=['Номер модели перепишите с крышки.','Сделайте крупный снимок крышки в боковом свете.','Снимите крышку на фото, не открывая корпус.'];
      const image=svg(rect(152,2,36,125,3,'none','opacity=".5"')+dot(170,64,49,ink)+
        loop(12,i=>group(path('M170 22v6'),'transform="rotate('+i*30+' 170 64)"'))+
        path('M144 53 170 64 185 38','stroke="var(--accent)" stroke-width="3"')+dot(170,64,3)+
        loop(3,i=>dot(80+i*90,64,i===1?5:8,tasks.includes(i)?accent:ink)),130);
      render(tasks.length?tasks.length+' '+word(tasks.length,'задача','задачи','задачи')+' для мастера':'Выберите задачу',
        (tasks.length?'Подготовьте часы к осмотру. ':'Можно отметить несколько работ. ')+notes[mark],
        tasks.map(i=>list[i]),image,{invalid:!tasks.length});
    },
    pereplet([kind,fabric,title]) {
      const [pages,format,inside,spine]=[[96,'A5 · 148 × 210 мм','Плотная бумага в клетку',13],[32,'240 × 240 мм','Фотокартон, плоское раскрытие',18],[180,'A4 · 210 × 297 мм','Усиленный корешок и футляр',27]][kind];
      const width=[125,155,119][kind],left=170-width/2,cover=['#e7dac2','#94673a','#3d5843'][fabric];
      const lines=title.match(/.{1,10}/gu)||[];
      const deco=rect(left,6,width,144,3,cover)+rect(left,6,spine,144,3,ink,'opacity=".28"')+
        path('M'+(left+spine+2)+' 7v142','opacity=".65"')+
        group(loop(lines.length,i=>{
          const safeWidth=width-spine-10;
          const line=label(170+spine/2,67+i*16,lines[i]);
          return lines[i].length>6?line.replace('<text ','<text lengthAdjust="spacingAndGlyphs" textLength="'+safeWidth+'" '):line;
        }),'style="color:'+(fabric?'#f8f1da':ink)+'"')+
        path('M149 125h52','stroke="#be955c" stroke-width="3"');
      const rise=[21,0,42][kind];
      const spread=group(loop(2,i=>group(
        path('M0 0L75 -'+rise,'stroke-width="6" stroke="'+cover+'"')+
        loop(4,j=>path('M0 -4Q24 -'+(5+j*3+rise/2)+' 73 -'+(rise+6+j*4))),'transform="scale('+(i?-1:1)+' 1)"')),
        'transform="translate(255 99)"');
      const binding=['Гибкий корешок','Плоский разворот','Усиленный корешок'][kind];
      render(pages+' '+word(pages,'лист','листа','листов'),inside+'. '+(title?'Тиснение «'+title+'».':'Обложка без тиснения.'),
        [['Формат',format],['Переплётный лён',option(1,fabric)],['Раскрытие',binding]],
        svg(group(deco,'transform="translate(-85 0)"')+spread+label(255,131,'Вид с торца'),156));
    },
    tierra([kind,h,w,d]) {
      const [height,width,foot]=[[14,12,8],[28,23,13],[52,43,24]][kind];
      const form='<g transform="scale('+(width/40)+' '+(height/48)+')"><path fill="#e7a265" fill-rule="evenodd" d="M-6-48H6V-38C25-32 24-8 12 0H-12C-24-8-25-32-6-38ZM-9-19a9 9 0 1 0 18 0 9 9 0 1 0-18 0"/></g>';
      render(h>=height&&w>=width&&d>=width?'Орбита · '+height+' см':'Форме тесно',
        'Высота '+height+' см, диаметр '+width+' см, опора '+foot+' см. Для круглого сосуда проверьте свободное место по обеим сторонам.',
        gaps(w-width,h-height,d-width),niche(form,width,height,w,h));
    },
    mare([view,layer]) {
      const plans=[
        'M10 128H330M38 124V36H302V124M28 36H319V28H28ZM38 48H302M60 48V124M90 48V124M120 48V124M150 48V124M180 48V124M210 48V124M240 48V124M270 48V124M22 124H318',
        'M10 128H330M34 124V23H304V124H34M34 73H171V23M45 124V73M54 73V35H164M34 124h246M119 124H171M120 73l51 51M241 124V93h39v31M293 23V124',
        'M27 10H313V135H27ZM27 65H66M80 65H131M143 65H195M205 65H252V10M101 10V65M174 10V65M252 65H313M129 135V91H181M195 91H252V135M38 18h29v36H38ZM112 18h29v36h-29ZM185 18h29v36h-29Z'
      ];
      const overlays=[
        ['M10 112 256 52M10 112 201 96','M329 40 217 108M329 50 260 116','M75 127 106 82M95 127 126 82'],
        ['M48 108H291','M78 55H110L164 110H262','M38 113H98L123 76H218']
      ];
      const tones=['Западный фасад','Два уровня','184 м²'];
      const viewNotes=[
        ['Навес объединяет остекление и террасу по всей ширине.','Вечерний свет доходит до западной террасы сквозь ритм стоек.','Двери галереи открываются прямо на крытую террасу.'],
        ['Лестница соединяет библиотеку и двусветную гостиную.','Верхнее окно освещает обеденный стол и лестницу.','Спуститесь из библиотеки по лестнице в гостиную.'],
        ['Три спальни обращены в тихий двор. В центре — открытое патио.','Гостиная получает боковой свет от террасы на западе.','Вдоль патио проходит коридор к трём спальням.']
      ];
      const drawing=loop(16,i=>path('M'+(10+i*21)+' 2v142','opacity=".1"'))+loop(8,i=>path('M10 '+(2+i*20)+'h315','opacity=".1"'))+
        path(plans[view])+(layer?path(overlays[layer-1][view],'stroke="var(--accent)" stroke-width="4" stroke-dasharray="7 5"'):'');
      render(tones[view],viewNotes[view][layer],[['Проекция',option(0,view)],['Слой',option(1,layer)]],svg(drawing,146));
    }
  });
})();
