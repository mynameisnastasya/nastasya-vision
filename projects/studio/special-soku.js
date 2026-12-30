(() => {
  'use strict';
  const {$,all,fmt,pressed,animate,textFile,showModal}=Studio;
  const lengths=[230,237,244,250,257,264,270,277,284,290];
  const range=$('#length'),cart=$('dialog');
  const bag=new Map();
  const suggested=()=>36+lengths.findIndex(n=>n>=range.valueAsNumber);
  const amount=n=>fmt(16900*n)+' ₽';
  const qty=()=>Array.from(bag.values()).reduce((sum,n)=>sum+n,0);
  let selected=suggested(),editing=0;
  function paint(){
    const cm=(range.valueAsNumber/10).toFixed(1).replace('.',',')+' см';
    $('#length-value').value=cm;
    range.setAttribute('aria-valuetext',cm);
    $('#minus').disabled=range.value===range.min;
    $('#plus').disabled=range.value===range.max;
    const size=suggested();
    $('#advice').textContent='Подойдёт '+size;
    all('#sizes button').forEach(b=>{
      const current=Number(b.dataset.eu);
      pressed(b,current===selected);
      b.classList.toggle('best',current===size);
      b.setAttribute('aria-label','EU '+current+(current===size?', рекомендуемый размер':''));
    });
    $('#add').textContent=(editing?'Сохранить размер':'В корзину')+' · EU '+selected;
    $('#cancel').hidden=!editing;
    $('#bag b').textContent=qty();
  }
  all('#sizes button').forEach(b=>b.onclick=()=>{selected=Number(b.dataset.eu);paint()});
  range.oninput=()=>{
    const prev=selected;
    selected=suggested();paint();
    if(prev!==selected)animate(all('#sizes button')[selected-36],[{translate:'0 -6px'},{translate:'0 0'}],210);
  };
  $('#minus').onclick=()=>{range.valueAsNumber--;range.oninput()};
  $('#plus').onclick=()=>{range.valueAsNumber++;range.oninput()};
  $('#look').onclick=async()=>{
    if(!$('#detail')){
      // Fetch the full texture only on demand.
      $('.photo').append($('#macro').content.cloneNode(true));
      $('#look').disabled=true;
      $('#look span').textContent='Загрузка…';
      try{
        await $('#detail').decode();
      }catch{
        $('#detail').remove();
        $('#look span').textContent='Материал';
        Studio.flash('Не удалось открыть крупный план. Попробуйте ещё раз.');
        return;
      }finally{
        $('#look').disabled=false;
      }
    }
    const detail=$('.gallery').classList.toggle('expanded');
    pressed($('#look'),detail);
    $('#shoe').setAttribute('aria-hidden',String(detail));
    $('#detail').setAttribute('aria-hidden',String(!detail));
    $('#page').textContent=detail?'02 — 02':'01 — 02';
    $('#look span').textContent=detail?'Вся модель':'Материал';
    $('#look b').textContent=detail?'−':'+';
  };
  function adjust(size,delta){
    const n=(bag.get(size)||0)+delta;
    if(n>0)bag.set(size,n);else bag.delete(size);
    if(!bag.has(editing))editing=0;
    paint();renderCart();
  }
  function edit(size){
    cart.close();
    selected=editing=size;
    paint();
    $('#sizes').scrollIntoView({block:'center'});
    all('#sizes button')[size-36].focus({preventScroll:true});
  }
  function renderCart(){
    const list=$('#list');
    const focused=document.activeElement.id;
    list.replaceChildren();
    bag.forEach((n,size)=>{
      const item=document.createElement('li');
      item.innerHTML=`<img width="1536" height="1024" alt="" src="../../lab/art/soku.webp"><div>
        <h3>SOKU 08 · EU ${size}</h3>
        <div class="quantity"><div class="stepper"><button class="down" id="down-${size}" aria-label="Уменьшить количество EU ${size}">−</button><span>${n}</span><button class="up-count" id="up-${size}" aria-label="Увеличить количество EU ${size}">+</button></div><span>${amount(n)}</span></div>
        <div class="controls"><button class="edit">Изменить размер</button><button class="remove">Убрать</button></div>
      </div>`;
      $('.down',item).disabled=n===1;
      $('.down',item).onclick=()=>adjust(size,-1);
      $('.up-count',item).onclick=()=>adjust(size,1);
      $('.edit',item).onclick=()=>edit(size);
      $('.remove',item).onclick=()=>{adjust(size,-n);($('.edit',cart)||$('#more')).focus()};
      list.append(item);
    });
    $('#empty').hidden=!!bag.size;
    $('#download').hidden=$('.sum').hidden=!bag.size;
    $('#cost').textContent=amount(qty());
    if(focused.startsWith('up-')||focused.startsWith('down-'))document.getElementById(focused)?.focus({preventScroll:true});
  }
  function open(){renderCart();showModal(cart)}
  $('#bag').onclick=()=>{editing=0;paint();open()};
  $('#cancel').onclick=()=>{selected=editing;editing=0;paint();open()};
  $('#add').onclick=()=>{
    const count=editing?bag.get(editing):1;
    if(editing)bag.delete(editing);
    editing=0;
    adjust(selected,count);
    showModal(cart);
  };
  $('#download').onclick=()=>{
    const rows=Array.from(bag,([size,n])=>'EU '+size+' · '+n+' × 16 900 ₽ = '+amount(n));
    textFile(['SOKU 08 · Серебро / Киноварь','',...rows,'','Итого '+amount(qty())].join('\n'),'soku-08.txt');
  };
  paint();
})();
