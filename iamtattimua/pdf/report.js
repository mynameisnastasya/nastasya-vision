'use strict';

// No external resources. Images, the captured SVG and the embedded fonts stay in this browser.
window.saveMatrixPDF = async (result, chapters, arcana, drawing) => {
  // A tab opened before this release may still have the old download handler.
  if (!window.matrixProfiles) await import('./reading.js?v=2');
  const {date, nodes:n, sky, earth, purpose} = result;
  const W=450, H=754, M=32, I=W-2*M, TOTAL=16;
  const doc = new window.jspdf.jsPDF({unit:'pt',format:[W,H], compress:true, putOnlyUsedFonts:true, precision:4});
  doc.setProperties({title:'Твоя матрица · '+date, subject:'Матрица, личный блог и три сценария для Reels', author:'iamtattimua'});
  doc.setDisplayMode('fullwidth','continuous');
  doc.setLanguage('ru-RU');
  for (const [name, content] of Object.entries(window.matrixFonts)) {
    doc.addFileToVFS(name+'.ttf',content);
    doc.addFont(name+'.ttf',name,'normal');
  }
  const P=window.matrixProfiles;
  const center=P[n.center], gift=P[n.b1], calling=P[purpose], work=P[n.money], love=P[n.love];
  const name=k=>arcana[k].name, label=k=>k+' · '+name(k);
  const nums=x=>String(x).padStart(2,'0');
  const scripts=window.planMatrixReels(result,arcana);
  const berry='#852142', plum='#361C2B', muted='#624652', gold='#955126', pale='#F9E7E6', line='#DDB5AD', cream='#FFFAF6', blush='#FFF1EE';
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const pen=(color,w=.7)=>doc.setDrawColor(color).setLineWidth(w);
  const face=(font,size)=>doc.setFont(font,'normal').setFontSize(size);
  const width=(s,font,size)=>face(font,size).getTextWidth(s);
  function text(s,x,y,font='sans',size=14,color=plum,align='left',limit=0) {
    s=String(s);
    if(limit>0)size=Math.min(size,size*limit/Math.max(1,width(s,font,size)));
    face(font,size).setTextColor(color).text(s,x,y,{align});
  }
  // Keep short Russian prepositions with the following word, including after punctuation.
  function wrap(s,max,font,size){
    face(font,size);
    const arr=String(s).trim().replace(/\s+/g,' ').replace(/(^| )((?:[вукояисза]|по|от|за|под|из|изо|до|на|не|ни|ты|мы|их|со|но|или|как|что|для|её|об|во|без|[0-9]+|·)) (?=\S)/giu,'$1$2\u00A0').split(' ');
    const rows=[];
    let row='';
    for (const word of arr) {
      const test=(row?row+' ':'')+word;
      if(row && doc.getTextWidth(test.replace(/\u00A0/g,' '))>max){
        rows.push(row.replace(/\u00A0/g,' ')); row=word;
      } else row=test;
    }
    if(row)rows.push(row.replace(/\u00A0/g,' '));
    if(rows.length>1 && rows.at(-1).length<9){
      const tokens=rows.at(-2).split(' ');
      if(tokens.length>2){
        let rest=tokens.pop()+' '+rows.at(-1);
        while(tokens.length>1 && tokens.at(-1).length<=2)rest=tokens.pop()+' '+rest;
        if(doc.getTextWidth(rest)<max){
          rows[rows.length-1]=rest;rows[rows.length-2]=tokens.join(' ');
        }
      }
    }
    return rows;
  }
  function print(rows,x,y,font,size,color,lh,align='left'){
    rows.forEach((row,i)=>text(row,x,y+i*lh,font,size,color,align));
    return y+lh*rows.length;
  }
  function block(s,x,y,max,sz=14,font='sans',color=plum,leading=1.37,align='left'){
    return print(wrap(s,max,font,sz),x,y,font,sz,color,sz*leading,align);
  }
  const rule=(y,x=M,end=W-M)=>pen(line,.63).line(x,y,end,y);
  function star(x,y,d,color=gold){
    doc.setFillColor(color);
    const b=d*.19;
    doc.lines([[b,d-b],[d-b,b],[b-d,b],[-b,d-b],[-b,b-d],[b-d,-b],[d-b,-b],[b,b-d]],x,y-d,[1,1],'F',true);
  }
  function ring(x,y,r){
    pen('#C68450',.64).circle(x,y,r);
    for(let a=0;a<8;a++){
      const t=a*Math.PI/4;
      star(x+r*Math.cos(t),y+r*Math.sin(t),a%2===0?3.5:1.7,'#C68450');
    }
  }
  function wave(y){
    pen('#C68B68',.65).moveTo(0,y-3).curveTo(132,y+32,302,y-42,W,y-1).stroke();
    pen('#DBA886',.52).moveTo(0,y+7).curveTo(98,y+13,289,y-22,W,y+15).stroke();
    star(W/2,y-4.5,6);
  }
  const loadImage = src => new Promise((resolve,reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
  const svg = drawing.cloneNode(true);
  svg.querySelector('.m-petals').remove();
  svg.setAttribute('width','1350');
  svg.setAttribute('height','1350');
  const [chart, art] = await Promise.all([
    loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))),
    loadImage(window.matrixPrintArt).catch(() => null)
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFF1EE';
  ctx.fillRect(0,0,1350,1350);
  ctx.fillStyle = '#fff8ee';
  ctx.beginPath();
  ctx.arc(675,675,614,0,Math.PI*2);
  ctx.fill();
  ctx.drawImage(chart,0,0,1350,1350);
  const diagram = canvas.toDataURL('image/jpeg',.95);
  function jewel(i,x,y,w) {
    if (!art) return;
    const half = art.naturalWidth / 2;
    canvas.width = canvas.height = half;
    ctx.drawImage(art,(i%2)*half,Math.floor(i/2)*half,half,half,0,0,half,half);
    doc.addImage(canvas.toDataURL('image/png'),'PNG',x,y,w,w,'art'+i,'FAST');
  }

  function page(i,background=cream){
    if(i>1)doc.addPage([W,H]);
    doc.setFillColor(background).rect(0,0,W,H,'F');
    text('iamtattimua',M,42,'display',22,plum);
    text(date,W-M,40,'bold',11.7,berry,'right');
    rule(55);
    rule(704);
    if(i!==2){
      text(i===1?'Открыть содержание':'К содержанию',M,729,'bold',10.8,berry);
      doc.link(20,705,144,40,{pageNumber:2});
    }else{
      text('К схеме',M,729,'bold',10.8,berry);
      doc.link(20,705,144,40,{pageNumber:1});
    }
    star(W/2,725,5);
    text(nums(i)+'   /   '+TOTAL,W-M,729,'bold',10.7,muted,'right');
  }
  function head(index,title,eyebrow,decoration=1,num=0,bg=cream){
    page(index,bg);
    text(eyebrow.toUpperCase(),M,88,'bold',10.5,gold,'left',I-83);
    text(title,M,136,'italic',42,berry,'left',I-77);
    if(num){
      ring(387,111,28);
      text(num,387,121,'display',31,berry,'center');
    }else jewel(decoration,349,71,73);
  }
  function section(id,eyebrow,title,num,rows,question,accent=2){
    head(id,title,eyebrow,accent,num,id%2===0?'#FFF8F6':cream);
    // Fit the full text as one page, with spacing proportional to the copy.
    const measure=size=>{
      const parts=rows.map(([tag,s,kind])=>{
        const quote=kind==='quote',font=quote?'italic':'sans';
        const sz=quote?size*1.36:size, lh=sz*(quote?1.13:1.39);
        const lines=wrap(s,I-(quote?17:0),font,sz);
        return {tag,quote,font,sz,lh,lines,h:16+lines.length*lh};
      });
      const q=wrap(question,I-53,'bold',size*.95);
      const qh=32+q.length*size*1.29;
      const used=parts.reduce((sum,p)=>sum+p.h,0)+qh;
      return {parts,q,qh,size,gap:(688-161-used)/parts.length};
    };
    let size=15.4,data=measure(size);
    while(data.gap<15&&size>11.6){size-=.2;data=measure(size)}
    const {parts,q,qh,gap}=data;
    let y=161;
    for(const part of parts){
      const {tag,quote,font,sz,lh,lines,h}=part;
      text(tag.toUpperCase(),M,y+9,'bold',10.7,gold,'left',I);
      if(quote)pen('#BC7246',1.25).line(M+1,y+18,M+1,y+h-1);
      print(lines,M+(quote?15:0),y+16+sz,font,sz,quote?berry:plum,lh);
      y+=h+gap;
    }
    doc.setFillColor(pale).roundedRect(M-4,688-qh,I+8,qh,12,12,'F');
    star(M+15,688-qh/2,7);
    print(q,M+32,688-qh+15+size*.95,'bold',size*.95,berry,size*1.29);
  }
  const topic=(index,title,k,rows,q)=>section(index,title,name(k),k,rows,q);
  const pair=(k,l)=>k===l?'Дважды '+k:k+' и '+l;
  const sum=(numbers,total)=>{
    let x=numbers.reduce((a,b)=>a+Number(b),0);
    let row=numbers.join(' + ')+' = '+x;
    while(x>22){
      const ds=[...String(x)];
      x=ds.reduce((acc,a)=>acc+Number(a),0);
      row+='  /  '+ds.join(' + ')+' = '+x;
    }
    if(x!==total)throw new Error('Проверь сумму');
    return row;
  };
  // 01. An actual copy of the visitor's diagram, with a short personal thesis.
  page(1,blush);
  text('ЛИЧНЫЙ РАЗБОР    /    22 АРКАНА',W/2,85,'bold',10.6,gold,'center');
  text('Твоя матрица судьбы',W/2,137,'italic',45,berry,'center',I);
  doc.addImage(diagram,'JPEG',58,156,334,334);
  jewel(3,45,168,72);
  jewel(2,327,400,92);
  wave(516);
  text('В ЦЕНТРЕ МАТРИЦЫ',W/2,553,'bold',11,gold,'center');
  text(label(n.center),W/2,596,'display',38,plum,'center',I);
  block(cap(center.key)+'.',225,630,361,20.5,'italic',berry,1.1,'center');
  doc.link(52,150,346,349,{pageNumber:3});

  // 02. Every line opens the relevant page. No external links or tracking.
  head(2,'С чего начать','Твои темы',1);
  const note=n.center===purpose?
    'Число '+purpose+' встречается в центре и в предназначении. На странице 4 посмотри, как ты воспринимаешь мир. На странице 6 проверь, кому эта особенность может пригодиться.':
    'В центре стоит '+n.center+' ('+name(n.center)+'), а в предназначении '+purpose+' ('+name(purpose)+'). Первое число подсказывает, что ты замечаешь. Второе даёт идею, где это пригодится.';
  block(note,M,175,I,14.4,'sans',plum,1.35);
  const toc=[
    [3,'Как получились числа','Схема и формулы'],
    [4,'Твой центр',label(n.center)],
    [5,'Таланты',label(n.b1)],
    [6,'Предназначение',label(purpose)],
    [7,'Деньги',label(n.money)],
    [8,'Отношения',label(n.love)],
    [9,'Принятие решений',pair(n.b,n.c)],
    [10,'Темы для блога','Три рубрики'],
    [11,'Твоя услуга','Текст предложения'],
    [12,'Сценарии Reels','Страницы 12, 13 и 14'],
    [15,'План на неделю','Семь шагов'],
    [16,'Что взять с собой','Личный ориентир']
  ];
  text('НАЖМИ НА ТЕМУ, ЧТОБЫ ПЕРЕЙТИ',M,261,'bold',10.3,gold);
  toc.forEach(([target,title,ref],i)=>{
    const y=290+i*30.2;
    rule(y-19);
    text(nums(target),M,y,'bold',11,berry);
    text(title,M+29,y,'bold',13.1,plum,'left',193);
    text(ref,W-M,y,'sans',11.5,muted,'right',156);
    doc.link(M-5,y-19,I+10,30,{pageNumber:target});
  });
  rule(634);
  block('Это автоматический демо-разбор. Нумерология даёт образы для самонаблюдения. Сверяй их со своим опытом и оставляй то, что тебе близко.',M,653,I,11.6,'sans',muted,1.35);
  // 03. Reproduce the same reductions as the calculator.
  head(3,'Как читать схему','Твоя дата в числах',3);
  const [day,month,year]=date.split('.');
  const maths=[
    ['День, месяц и год',Number(day)+(Number(day)!==n.a?' / '+sum([...day],n.a):'')+'     ·     '+n.b+'     ·     '+sum([...year],n.c)],
    ['Нижняя точка',sum([n.a,n.b,n.c],n.d)],
    ['Центр',sum([n.a,n.b,n.c,n.d],n.center)],
    ['Талант',sum([n.b,n.center],n.b1)],
    ['Небо',sum([n.b,n.d],sky)],
    ['Земля',sum([n.a,n.c],earth)],
    ['Предназначение',sum([sky,earth],purpose)],
    ['Вход в деньги',sum([n.c,n.center],n.c1)],
    ['Вход в отношения',sum([n.d,n.center],n.d1)],
    ['Баланс',sum([n.c1,n.d1],n.balance)],
    ['Деньги',sum([n.c1,n.balance],n.money)],
    ['Отношения',sum([n.d1,n.balance],n.love)]
  ];
  block('Слева на схеме день, сверху месяц, справа сумма цифр года. Если результат больше 22, складывай его цифры снова. Знак «/» отделяет следующий шаг.',M,172,I,13.8);
  maths.forEach(([what,how],i)=>{
    const y=260+i*30.6;
    rule(y-20);
    text(what,M,y,'bold',12.3,berry,'left',144);
    text(how,W-M,y,'sans',13,plum,'right',232);
  });
  rule(608);
  block('Талант ищи над центром в золотом круге, деньги и отношения — у знака доллара и сердца. Предназначение считается отдельно по двум осям. Остальные точки нужны для более глубокого чтения схемы.',M,631,I,12.5,'sans',muted,1.37);
  // Each chapter asks a different question, even if the same arcana recur.
  topic(4,'Центр матрицы',n.center,[
    ['Образ аркана',center.symbol],
    ['Что может быть тебе знакомо',center.portrait],
    ['Когда эта черта мешает',center.blind],
    ['Попробуй сегодня',center.tryIt]
  ],center.question);
  const combination=()=>{
    const handle=gift.key;
    if(n.b1===22){
      if(n.center===18)return 'Луна замечает мелочи, Шут разрешает начать с нуля. В твоём первом видео из мастерской интересен и момент неловкости, и звук глины под ладонью. Одно позволяет узнать себя, другое помогает почувствовать место.';
      return 'Возьми с собой в новый опыт умение '+center.key+'. Покажи зрителю две вещи рядом. Что видишь только ты? Какую ошибку он мог бы сделать вместе с тобой?';
    }
    if(n.b1===n.center)return 'Одно число стоит сразу в двух точках. То, что тебе кажется привычным, другому человеку бывает трудно повторить. Вспомни, за какой помощью к тебе обращаются уже в третий раз.';
    if([2,9,12,18].includes(n.center))return 'Тебе может быть привычнее сначала присмотреться. Теперь сделай своё наблюдение видимым. Здесь пригодится умение '+handle+'. Вспомни, кто просил у тебя похожей помощи.';
    if([1,4,7,11,16,19].includes(n.center))return 'Твоё первое движение может задать темп всей работе. Подумай, как добавить к нему умение '+handle+'. Что благодаря этому человек сумеет сделать уже без тебя?';
    return 'Сначала попробуй '+center.key+'. Потом дай место второму навыку, который предлагает точка таланта. Сохрани оба варианта одного небольшого дела и сравни, на каком этапе изменился результат.';
  };
  topic(5,'Твой талант',n.b1,[
    ['Как его узнать',n.b1===22?'Для Шута важна свобода быть новичком. Есть особый навык в том, чтобы при всех задать простой вопрос. Если в ответ кто-то выдохнул «наконец-то об этом спросили», ты уже помогла всей группе.':arcana[n.b1].talent],
    ['Центр и талант  /  '+n.center+' и '+n.b1,combination()],
    ['Опыт на один вечер',gift.talentTest]
  ],gift.talentSign);
  const axis=()=>{
    if(sky===13 && earth===5) return 'По вертикали у тебя 13, Трансформация. По горизонтали 5, Иерофант. Попробуй показать перемену и объяснить, как она случилась. Сними стол с двумя чашками. Пусть сначала одна будет пустой, а потом в кадр войдёт гость. Что меняется с его появлением?';
    if(sky===earth) return 'На обеих осях стоит '+label(sky)+'. Проверь один и тот же навык в двух местах. Где тебе легче '+P[sky].key+', наедине с собой или в работе с человеком?';
    return 'По вертикали '+label(sky)+'. В качестве замысла попробуй '+P[sky].key+'. По горизонтали '+label(earth)+'. Для первого видимого результата попробуй '+P[earth].key+'.';
  };
  topic(6,'Предназначение',purpose,[
    [purpose===n.center?'Чем эта точка отличается от центра':'Возможное направление',
     purpose===n.center?'В центре это число описывало твой способ замечать мир. Здесь вопрос меняется. Что получит другой человек благодаря этой особенности?':arcana[purpose].purpose],
    ['Где это может пригодиться',calling.direction],
    ['Как соединить две оси',axis()],
    ['Маленький проект',calling.project]
  ],'Закончи фразу «После моей работы человеку стало проще…» и попроси его закончить её по-своему.');
  const gateway= n.c1===n.b1?
    'Талант и вход в денежную линию совпадают. В обеих точках '+label(n.c1)+'. Вспомни опыт со страницы 5. За какой конкретный результат этого опыта другой человек захотел бы заплатить?':
    'На входе в денежную линию стоит '+label(n.c1)+'. Точка подсказывает способ показать свою работу. Попробуй '+P[n.c1].key+'. Какая часть твоего труда станет понятнее клиенту?';
  topic(7,'Деньги и работа',n.money,[
    ['С чего начать',gateway],
    ['Пример из клиентской работы',work.workExample],
    ['Что обсудить до старта',n.money===8?
      'Восьмёрка здесь про равноценный обмен. Договоритесь о пяти исходниках, двух вариантах начала и одном финальном файле. Тогда вопрос «можно ещё версию для сторис?» вы сможете обсудить как отдельную задачу.':
      arcana[n.money].money],
    ['Проверка на своей задаче','Возьми последнюю работу. Запиши время на подготовку, саму задачу и переписку. Обведи этап, которого клиент почти не видел. Добавь одну строчку о нём в описание услуги.']
  ],'Как клиент своими словами опишет, что получит в конце? На странице 11 есть пример предложения.');
  const relationship = n.d1===9 && n.balance===4?
    'На входе 9, Отшельник. Здесь можно заметить свою потребность в тишине. В середине линии 4, Император. Переведи пожелание «мне нужно больше пространства» в понятную договорённость о времени.':
    'На входе '+label(n.d1)+'. Подумай, как в этом разговоре '+P[n.d1].key+'. В середине линии '+label(n.balance)+'. Второй ориентир поможет проверить себя после разговора.';
  topic(8,'Близкие отношения',n.love,[
    ['Знакомая ситуация',(n.love===13?'У Трансформации есть очень бытовой смысл. Отношения меняются, а ваши негласные правила иногда отстают. ':'')+love.together],
    ['Две подсказки на линии',relationship],
    ['Как начать разговор','«'+love.words.replace(/\.$/,'')+'»','quote'],
    ['Как договориться','Уточни, что важно сохранить другому человеку. Согласуйте один пробный шаг и день, когда вы оба сможете сказать, удобно ли так жить. Любой из вас может предложить другой вариант.']
  ],love.ask);

  const same=n.b===n.c, start=P[n.a], shape=P[n.b], check=P[n.c], base=P[n.d];
  const planExample=()=>{
    if(same && n.b===4)return 'Четвёрка повторяется сверху и справа. Император любит порядок. Но иногда подготовка занимает всё время, которое ты отвела на саму работу. Если для первого кадра понадобились таблица на месяц и новый свет, остановись на мгновение.';
    if(same)return 'Сверху и справа повторяется '+label(n.b)+'. Возьми один ориентир в две разные ситуации. Когда выбираешь для себя и когда выполняешь просьбу другого, где легче '+shape.key+'?';
    return 'Вверху '+label(n.b)+', справа '+label(n.c)+'. Первую точку можно прочитать как желание '+shape.key+'. Вторую как просьбу '+check.key+'. Если они тянут в разные стороны, отдай каждой по одной пробе.';
  };
  section(9,'Четыре опорные точки','Когда сомневаешься',0,[
    ['Первый шаг  /  '+label(n.a),n.a===1?'В образе Мага важны инструменты, которые уже под рукой. За десять минут собери первую версию своей идеи. Для идеи о блоге хватит одного голосового и двух кадров из телефона.':'Оставь на столе одну задачу, в которой можешь '+start.key+'. '+arcana[n.a].delivery],
    [same?'Сверху и справа  /  '+pair(n.b,n.c):'Два ориентира  /  '+pair(n.b,n.c),planExample()],
    ['Как проверить выбор  /  '+label(n.d),n.d===9?
      'Нижняя точка предлагает паузу. Оставь черновик до утра, а потом пересмотри без звука. Какая сцена осталась понятной? Если можешь назвать её смысл одной фразой, начни с неё.':
      'Нижняя точка предлагает '+base.key+'. Вернись к задаче после перерыва. Что из сделанного осталось важным, а что хочется убрать?'],
    ['Правило остановки','Заранее выбери человека, которому покажешь пробу. Задай один точный вопрос. Если ответ дал тебе нужную информацию, опыт закончен. Следующую правку можно отложить.']
  ],'Что я смогу проверить за один вечер, даже если до сих пор не уверена в выборе?',3);
  const [first,second]=scripts;
  const columns=scripts.map(({number:k,source,series,idea},i)=>[
    nums(i+1)+'  /  '+source+'  ·  '+k,'«'+series+'». '+idea
  ]);
  const about=n.center===18 && n.b1===22?
    '«Пробую новое и снимаю, каково это в первый раз. Здесь можно услышать, как шуршит фартук в гончарной студии, и узнать, что я постеснялась спросить у мастера».':
    '«Здесь я учусь '+center.key+'. Показываю первые пробы, ошибки и то, что можно повторить дома. Начни с рубрики „'+first.series+'“».';
  section(10,'Личный блог','О чём снимать',0,[
    ['Как представиться в блоге',about,'quote'],...columns,
    ['Как выбрать первую рубрику','Открой последние двадцать видео в галерее. Если к одной теме уже есть два разных фрагмента, начни с неё. Сценарии на следующих страницах можно подстроить под твой материал.']
  ],'Какой из этих трёх сюжетов захотелось бы переслать конкретной подруге? Почему именно ей?',2);
  const audition=n.money===8&&n.center===18?
    'Для пробы выбери кафе. Пусть первый ролик начнётся со звона чашки, а второй со слов бариста «Вам как обычно?». В обоих покажи одну и ту же стойку. Спроси у владельца, какой вариант точнее передаёт характер его места.':
    'Подготовь одну пробу на своём материале. В начале покажи исходную задачу, затем один выбор и результат. Подумай, как здесь '+center.key+'. Покажи пример человеку, которому знакома такая задача.';
  section(11,'Идея услуги  /  '+label(n.money),'Как это предложить',0,[
    ['Пример  /  '+work.service,'«'+work.offer.replace(/\.$/,'')+'»','quote'],
    ['Где заканчивается работа',work.scope],
    ['Что показать до заказа',audition],
    ['Как перейти к цене','Уточни объём и срок. Затем подставь свои условия в сообщение «За эту работу я возьму ___ ₽. Первую версию пришлю ___. В цену входит ___. Тебе подходит такой объём?»']
  ],'Сначала попробуй выполнить услугу сама. Засеки время и проверь, что сможешь отдать всё обещанное в срок.',1);
  scripts.forEach((s,i)=>{
    const {number:k,source}=s;
    // Use separate title, sizes and pacing for each script.
    const opening=s.hook.replace(/\.$/,'');
    section(12+i,'Reels 0'+(i+1)+'  /  '+source+'  ·  '+k,s.series,0,[
      ['Первая фраза','«'+opening+'»','quote'],
      ['0-3 сек.  /  Первый кадр',s.first],
      ['3-8 сек.  /  Действие',s.action],
      ['8-19 сек.  /  Голос за кадром','«'+s.voice.replace(/\.$/,'')+'»'],
      ['19-24 сек.  /  Финал',s.finalShot]
    ],'Спроси в подписи «'+s.reply+'»', [3,1,2][i]);
  });
  head(15,'План на неделю','От первой пробы до ответа',2);
  const days=[
    ['Выбери историю','Начни с рубрики «'+first.series+'». Замени пример в сценарии на то, что с тобой действительно произошло.'],
    ['Сними первые три кадра',arcana[n.a].delivery+' Сохрани общий план, действие и одну деталь.'],
    ['Собери и опубликуй','Прочти слова со страницы 12 вслух. Убери чужие тебе обороты. Оставь вопрос «'+first.reply+'»'],
    ['Послушай зрителя','Спроси у одной знакомой, что она запомнила. Запиши её ответ дословно. Это пригодится для следующего начала.'],
    ['Попробуй вторую подачу','Открой сценарий «'+second.series+'». Запиши два начала одной истории. Сравни их с подругой и выбери одно.'],
    ['Покажи свою работу','Сними один этап услуги «'+work.service+'». За основу возьми третий сценарий.'],
    ['Подведи итог','Что люди цитировали или спрашивали? Какой ролик тебе самой захотелось повторить? Выбери одну рубрику на следующую неделю.']
  ];
  const weekLayout=size=>{
    const lh=size*1.32;
    const rows=days.map(([a,b])=>[a,wrap(b,I-44,'sans',size)]);
    const gap=(514-rows.reduce((h,[,r])=>h+22+lh*r.length,0))/7;
    return {size,lh,rows,gap};
  };
  let week=weekLayout(13.9);
  while(week.gap<9 && week.size>11.5)week=weekLayout(week.size-.15);
  let dy=162;
  week.rows.forEach(([title,lines],i)=>{
    rule(dy-4);
    text(nums(i+1),M,dy+19,'italic',24,berry);
    text(title,M+42,dy+14,'bold',week.size+.55,plum,'left',I-43);
    print(lines,M+42,dy+21+week.size,'sans',week.size,muted,week.lh);
    dy+=22+week.lh*lines.length+week.gap;
  });
  text('Нажми на номер дня, чтобы открыть нужную главу.',M,691,'sans',11,gold);
  let yy=162;
  week.rows.forEach(([,lines],i)=>{
    const ht=22+week.lh*lines.length+week.gap;
    doc.link(M-5,yy-4,I+10,ht,{pageNumber:[12,9,12,10,13,14,16][i]});yy+=ht;
  });

  page(16,blush);
  text('НА ПАМЯТЬ',M,92,'bold',11,gold);
  text('Что оставить себе',M,139,'italic',42,berry,'left',I-30);
  const closing=n.center===18 && n.b1===22?
    'Попробуй сохранить момент, когда ты ещё не умеешь. В нём уже есть история.':
    cap(center.key)+' и '+gift.key+'. Что тебе ближе сегодня?';
  block('«'+closing.replace(/\.$/,'')+'»',M,184,I,23,'italic',berry,1.12);
  const insights=[
    ['Моя сильная сторона  /  '+n.center,'Где за эту неделю у меня получилось '+center.key+'? Какой момент я запомнила?'],
    ['Моя работа  /  '+n.money,'Что человек получил от моей помощи? Как бы я описала это в одной строке для услуги «'+work.service+'»?'],
    ['Мои отношения  /  '+n.love,'О чём я сумела попросить прямо? Какая часть ответа близкого человека оказалась для меня неожиданной?']
  ];
  insights.forEach(([tag,question],i)=>{
    const h=274+i*98;
    text(tag.toUpperCase(),M,h,'bold',10.9,gold);
    block(question,M,h+23,I,13.7);
    rule(h+73);
  });
  wave(576);
  jewel(1,296,577,114);
  jewel(0,311,559,83);
  text('Через семь дней',M,612,'display',25,berry);
  block('Вернись к трём вопросам. Сохрани в заметках один честный ответ и первый шаг, который хочешь повторить.',M,636,254,12.6,'sans',muted,1.34);
  if (doc.getNumberOfPages()!==TOTAL) throw new Error('Неполный разбор');
  doc.save('iamtattimua-matrix.pdf');
};
