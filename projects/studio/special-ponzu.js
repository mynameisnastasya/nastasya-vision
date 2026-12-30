(() => {
  'use strict';
  const {$,all,group,fmt,pressed,textFile,showModal}=Studio;
  const broths=[
    ['Мисо',520,'Мисо-паста, куриный бульон, пшеничная лапша и зелёный лук.'],
    ['Сёю',490,'Куриный бульон, соевый соус, имбирь, пшеничная лапша и зелёный лук.'],
    ['Грибной',460,'Бульон из шиитаке и комбу, пшеничная лапша, грибы и зелёный лук.']
  ];
  const prices=[70,50,40,80],extra=all('.extra button');
  let base=0,heat=0,n=1,items=[],receipt='';
  const portions=()=>n+' '+(n===1?'порция':n<5?'порции':'порций');
  const currency=value=>fmt(value)+' ₽';
  function update(){
    const [title,price,description]=broths[base];
    $('.flavour').textContent=description;
    $('#minus').disabled=n===1;$('#plus').disabled=n===9;
    $('#count').value=portions();
    const mode=all('.heat button')[heat].textContent;
    items=[['Рамен '+title+' · '+mode.toLowerCase(),price]];
    extra.forEach((btn,i)=>{
      if(btn.getAttribute('aria-pressed')==='true')items.push([btn.firstChild.textContent.trim(),prices[i]]);
    });
    const unit=items.reduce((sum,entry)=>sum+entry[1],0);
    $('#total').value=currency(unit*n);
    const bill=$('#bill');bill.replaceChildren();
    const lines=[...items.map(([item,c])=>[item,currency(c)]),[portions(),currency(unit)+' × '+n],['Итого',currency(unit*n)]];
    receipt=['PONZU','',...lines.map(parts=>parts.join('   ')),'',description].join('\n');
    for(const parts of lines){
      const row=document.createElement('div');
      for(const part of parts){const span=document.createElement('span');span.textContent=part;row.append(span)}
      bill.append(row);
    }
  }
  function refresh(){
    const before=$('#total').value;
    update();
    if(before!==$('#total').value)Studio.animate($('#total'),[{scale:1.2},{scale:1}],260);
  }
  group('.base button',i=>{base=i;refresh()});
  group('.heat button',i=>{
    heat=i;refresh();
    Studio.animate($('.stamp'),[{rotate:'5deg',scale:1.5},{rotate:'-10deg',scale:1}],300);
  });
  extra.forEach(btn=>btn.onclick=()=>{pressed(btn,btn.getAttribute('aria-pressed')!=='true');refresh()});
  all('.menu a').forEach((a,i)=>a.onclick=()=>all('.base button')[i].click());
  $('#minus').onclick=()=>{n=Math.max(1,n-1);refresh()};
  $('#plus').onclick=()=>{n=Math.min(9,n+1);refresh()};
  $('#check').onclick=()=>{showModal($('dialog'));Studio.animate($('.receipt'),[{translate:'0 -36px'},{translate:'0 0'}],400)};
  $('#save').onclick=()=>textFile(receipt,'ponzu.txt');
  update();
})();
