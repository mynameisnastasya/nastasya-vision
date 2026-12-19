// Generated from engine.mjs for the local file copy
window.Lepestok=(()=>{
// The dialogue is a deterministic state machine. No DOM, storage, network or user identifiers.
const fields = ['recipient', 'mood', 'palette', 'budget', 'note'];
const labels = {
  recipient:'Кому', mood:'Настроение', palette:'Палитра', budget:'Бюджет', note:'Открытка'
};
const people = {
  'to-mum': ['Маме', 'Мам, ', 'маме'],
  'to-love': ['Любимому человеку', '', 'любимому человеку'],
  'to-friend': ['Другу или подруге', '', 'другу или подруге'],
  'to-self': ['Себе', '', 'себе']
};
const moods = {
  'mood-tender': ['Нежность','Мягкая округлая форма, короткие стебли и свободная лента.','За те маленькие моменты, в которых так много любви.'],
  'mood-thanks': ['Благодарность','Соберите букет чуть выше в центре, оберните матовой бумагой и перевяжите репсовой лентой.','Спасибо, что рядом. С тобой даже обычный день становится теплее.'],
  'mood-cheer': ['Радость','Пусть бутоны будут на разной высоте. Несколько веточек оставьте свободно выступать по краям.','Пусть сегодня случится что-то хорошее. Начнём с цветов!'],
  'mood-care': ['Поддержка','Лёгкая, немного асимметричная сборка с воздухом между цветами. Оставьте стебли открытыми.','Я рядом. Даже когда не хватает слов, чтобы об этом сказать.']
};
const tones = {
  'tone-milk': {
    name:'Молоко и румянец', image:'milk', title:'Нежный свет', colours:['#f5e9da','#ecc3bb','#bc777b'],
    range:'молочно-белые и пудрово-розовые оттенки',
    flower:'светло-розовые кустовые розы', focal:'белые ранункулюсы', fine:'душистый горошек', stem:'кустовую розу цвета пудры'
  },
  'tone-coral': {
    name:'Коралл и персик', image:'coral', title:'Летний полдень', colours:['#ffc49d','#f87b61','#c4413d'],
    range:'персиковые и коралловые оттенки',
    flower:'персиковые ранункулюсы', focal:'коралловые пионы', fine:'яркие маки', stem:'коралловый пион'
  },
  'tone-lilac': {
    name:'Сирень и лаванда', image:'lilac', title:'Сумерки в саду', colours:['#e2d4e5','#ad91bf','#725380'],
    range:'сиреневые и лавандовые оттенки',
    flower:'сиреневые розы', focal:'лиловые дельфиниумы', fine:'душистый горошек', stem:'сиреневую розу'
  }
};
const headings = {
  recipient:['Для кого','цветы?'],
  mood:['Что передать','букетом?'],
  palette:['Какие оттенки','ближе?'],
  budget:['На какую сумму','рассчитывать?'],
  note:['Что написать','на открытке?'],
  edit:['Что хотите','изменить?'],
  restart:['Собрать другой','букет?']
};
const copies = {
  recipient:'Подберу букет к вашему случаю и помогу подписать открытку.',
  mood:'Подберу форму букета и ленту под ваше настроение.',
  palette:'Выберите сочетание, которое хочется увидеть в букете. Подстрою под него цветы и оформление.',
  budget:'Укажите верхнюю границу. Подберу состав, который можно обсудить с флористом.',
  note:'Напишите несколько слов от себя или выберите мой вариант.',
  edit:'Остальные ответы сохранятся.',
  restart:'Текущая подборка очистится. Перед этим можно вернуться и сохранить её.'
};
const byId = (items) => Object.entries(items).map(([id, value]) => ({id,text:value[0] || value.name}));
const button = (id,text) => ({id,text});
const price = n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽';
const noteLimit=120;
function suggestion(a){
  if(a.recipient==='to-self')return {
    'mood-thanks':'Спасибо себе за всё, что уже получилось. Сегодня можно просто любоваться цветами.',
    'mood-care':'По одному дню за раз. И пусть в нём найдётся минута для себя.',
    'mood-tender':'Мне, с нежностью. Без повода и без спешки.',
    'mood-cheer':'Сегодня у меня праздник. Просто потому, что так хочется!'
  }[a.mood];
  let line=moods[a.mood][2];
  if(a.recipient==='to-mum')line='Мам, '+line.slice(0,1).toLowerCase()+line.slice(1);
  return line;
}
function formatAnswers(a) {
  const values = {
    recipient:people[a.recipient]?.[0], mood:moods[a.mood]?.[0], palette:tones[a.palette]?.name,
    budget:a.budget?'До '+price(a.budget):undefined,
    note:a.note==null?undefined:(a.note || 'Без открытки')
  };
  return fields.filter(id=>values[id]!==undefined).map(id=>({id,label:labels[id],value:values[id]}));
}
function compose(a){
  const t=tones[a.palette], n=a.budget;
  const name=t.title;
  const flowers=n<1000?'Предлагаю '+t.stem+' на длинном стебле.'
    :n<=3000?'За основу возьмём '+t.flower+'. Оставим немного зелени между бутонами.'
    :n<=5000?'В центре — '+t.focal+'. К ним подберём '+t.flower+'.'
    :'Сочетаем '+t.focal+' и '+t.flower+'. По краям добавим '+t.fine+'.';
  const style=n<1000?'Достаточно тонкой ленты в тон бутону.':moods[a.mood][1];
  const ribbon={
    'to-mum':'Для мамы', 'to-love':'Для любимого человека', 'to-friend':'В подарок другу или подруге', 'to-self':'Для себя'
  }[a.recipient];
  const summary=ribbon+' · до '+price(n);
  const brief=[
    '«'+name+'»', summary, '', 'Настроение — '+moods[a.mood][0].toLowerCase()+'.',
    'Палитра — '+t.range+'.', flowers, style, '',
    a.note?'На открытке напишем «'+a.note+'»':'Без открытки.',
    '', 'Состав и стоимость можно уточнить у флориста с учётом сезона.'
  ].join('\n');
  return {name,summary,flowers,style,brief,range:t.range};
}

function start(){
  return {stage:'recipient',answers:{}};
}

function view(state){
  const {stage,answers:a,returnTo,error}=state;
  const context=formatAnswers(a);
  const tone=tones[a.palette] || tones['tone-coral'];
  const base={stage,context,image:tone.image,tone:tone.name,note:a.note,noteLimit};
  if(stage==='done'){
    const result=compose(a);
    return {...base,...result,text:result.brief,rows:[
      [button('edit','Изменить ответы')],[button('reset','Новый букет')],[button('back','Назад')]
    ]};
  }
  const [lead,accent]=headings[stage];
  let rows=[],input,tip;
  let body=copies[stage];
  if(stage==='recipient'||stage==='mood'){
    const list=byId(stage==='recipient'?people:moods);
    rows=[[list[0],list[1]],[list[2],list[3]]];
    if(stage==='mood'&&a.recipient==='to-self')body='Какое чувство хочется оставить у себя дома? От него зависят силуэт букета и оформление.';
  }
  if(stage==='palette')rows=byId(tones).map(item=>[{...item,colours:tones[item.id].colours}]);
  if(stage==='budget'){
    rows=[[3000,5000,8000].map(n=>button('sum-'+n,'До '+price(n)))] ;
    input='Своя сумма в рублях';
  }
  if(stage==='note'){
    input='До '+noteLimit+' символов';
    tip=suggestion(a);
    rows=[[button('suggest','Взять эту фразу')],[button('skip','Без открытки')]];
  }
  if(stage==='edit')rows=context.map(field=>[button('edit-'+field.id,field.label+' · '+(field.id==='note'&&a.note?'Изменить текст':field.value))]);
  if(stage==='restart')rows=[[button('restart','Да, начать заново')]];
  if(stage!=='recipient'||returnTo){
    const tools=[button('back',returnTo?'Отмена':'Назад')];
    if(!returnTo && stage!=='edit' && stage!=='restart' && context.length)tools.push(button('edit','Изменить ответы'));
    rows.push(tools);
  }
  const text=[lead+' '+accent,body,tip?'«'+tip+'»':'',input?input+'.':'',error].filter(Boolean).join('\n\n');
  return {...base,text,rows,lead,accent,body,tip,input,error,editing:!!returnTo,selected:stage==='budget'?('sum-'+a.budget):a[stage]};
}

function step(state,id,text=''){
  const {stage,answers,returnTo}=state;
  const current=fields.indexOf(stage);
  const prev=stage==='done'?'note':stage==='restart'?'done':fields[Math.max(0,current-1)];
  if(id==='back')return {stage:returnTo||state.origin||prev,answers};
  if(id==='reset'&&stage==='done')return {stage:'restart',answers};
  if(id==='restart'&&stage==='restart')return start();
  if(id==='edit'&&Object.keys(answers).length)return {stage:'edit',origin:returnTo||stage,answers};
  if(typeof id==='string'&&id.startsWith('edit-')){
    const key=id.slice(5);
    if(fields.includes(key)&&answers[key]!==undefined)return {stage:key,answers,returnTo:state.origin||returnTo||stage};
    return state;
  }
  const fail=error=>({...state,error});
  const clean=String(text??'').replace(/\s+/g,' ').trim();
  let value;
  if(stage==='recipient'&&Object.hasOwn(people,id))value=id;
  if(stage==='mood'&&Object.hasOwn(moods,id))value=id;
  if(stage==='palette'&&Object.hasOwn(tones,id))value=id;
  if(stage==='budget'){
    if(['sum-3000','sum-5000','sum-8000'].includes(id))value=Number(id.slice(4));
    if(id==='text'){
      const digits=clean.replace(/\s+/g,'').replace(/(₽|руб\.?|р\.?)$/i,'');
      if(!/^\d+$/.test(digits)||+digits<500||+digits>999999)return fail('Укажите сумму от 500 до 999 999 ₽ целыми рублями.');
      value=Number(digits);
    }
  }
  if(stage==='note'){
    if(id==='skip')value='';
    if(id==='suggest')value=suggestion(answers);
    if(id==='text'){
      if(!clean)return fail('Напишите фразу или выберите «Без открытки».');
      if([...clean].length>noteLimit)return fail('Сократите текст до '+noteLimit+' символов.');
      value=clean;
    }
  }
  if(value===undefined){
    if(id==='text')return fail('Выберите ответ из предложенных вариантов.');
    return state;
  }
  const updated={...answers,[stage]:value};
  if((stage==='mood'||stage==='recipient')&&answers.note && answers.note===suggestion(answers)){
    updated.note=suggestion(updated);
  }
  return {stage:returnTo||fields[current+1]||'done',answers:updated};
}


return {start,view,step};})();
