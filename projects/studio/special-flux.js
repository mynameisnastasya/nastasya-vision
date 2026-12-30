(() => {
  'use strict';
  const {$,all,pressed,group,pad,picture,canvas}=Studio;
  const nights=[
    {place:'АНГАР 04',open:'20:00',title:'Первая ночь',sets:[['20:30','NORI'],['22:15','SONAR'],['00:10','DUNE']]},
    {place:'ЗАЛ 02',open:'19:00',title:'Вторая ночь',sets:[['19:30','PANNO'],['21:20','PULSE'],['23:40','KRILL']]}
  ];
  const selected=new Set();
  let day=0,reverse=false;
  const use=$('#use');
  function turn(back){
    reverse=back;
    use.classList.toggle('flipped',back);
    $('.front').inert=back;
    $('.reverse').inert=!back;
    $('#turn span').textContent=back?'К обложке':'Смотреть программу';
    $('#turn').setAttribute('aria-expanded',String(back));
  }
  function poster(){
    const meta=nights[day];
    use.classList.toggle('second',day===1);
    $('#room').textContent=meta.place;
    $('#doors').textContent=meta.open;
    $('#number').textContent=day+12;
    $('#side').textContent=pad(day+1)+' / 02';
    $('#night').textContent=meta.title;
    $('#info').textContent=meta.place+' / ВХОД С '+meta.open;
    const line=$('#lineup');
    line.replaceChildren();
    meta.sets.forEach(([time,artist],i)=>{
      const btn=document.createElement('button');
      btn.className='act';
      btn.innerHTML=`<span class="mono">${time}</span><strong>${artist}</strong><i aria-hidden="true"></i>`;
      btn.onclick=()=>{const id=day*3+i;selected.has(id)?selected.delete(id):selected.add(id);render()};
      line.append(btn);
    });
    render();
  }
  function render(){
    all('.act').forEach((act,i)=>{
      const picked=selected.has(day*3+i);
      pressed(act,picked);
      $('i',act).textContent=picked?'−':'+';
    });
    $('#empty').hidden=!!selected.size;
    $('#export').hidden=!selected.size;
    $('#counter').textContent=selected.size;
    const list=$('#selected');
    list.replaceChildren();
    nights.forEach((n,d)=>{
      let label=false;
      n.sets.forEach(([time,artist],i)=>{
        const id=3*d+i;
        if(!selected.has(id))return;
        if(!label){
          const h=document.createElement('h3');
          h.textContent=(d+12)+' июня · '+n.place;
          list.append(h);label=true;
        }
        const row=document.createElement('button');
        row.textContent=time+'　'+artist+(time==='00:10'?' · 13 июня':'');
        row.setAttribute('aria-label','Убрать '+artist+' из расписания');
        row.onclick=()=>{selected.delete(id);render();($('#selected button')||$('#edit')).focus({preventScroll:true})};
        list.append(row);
      });
    });
  }
  group('.nights button',i=>{day=i;poster()});
  $('#turn').onclick=()=>turn(!reverse);
  $('#edit').onclick=()=>turn(true);
  $('#export').onclick=async()=>{
    await document.fonts.ready;
    const c=canvas(1080,1350);
    c.fillStyle='#000';c.fillRect(0,0,1080,1350);
    c.drawImage($('.front img'),560,0,450,450);
    c.fillStyle='#fff';c.font='950 270px "Sofia Sans Extra Condensed",sans-serif';c.fillText('FLUX',55,265,510);
    c.font='500 32px "Martian Mono",monospace';c.fillText('12—13 ИЮНЯ 2027',64,350);
    let y=485;
    nights.forEach((n,d)=>{
      let label=false;
      n.sets.forEach(([time,artist],i)=>{
        if(!selected.has(d*3+i))return;
        if(!label){
          c.fillStyle=d?'#989dff':'#ff69ec';c.font='500 34px "Martian Mono",monospace';
          c.fillText(`${d+12} ИЮНЯ / ${n.place} / ВХОД ${n.open}`,64,y);y+=72;label=true;
        }
        c.fillStyle='#fafafa';c.font='500 46px "Martian Mono",monospace';c.fillText(time,64,y);
        c.font='910 82px "Sofia Sans Extra Condensed",sans-serif';c.fillText(artist,355,y);
        if(time==='00:10'){c.font='500 28px "Martian Mono",monospace';c.fillText('13 ИЮНЯ',810,y)}
        y+=82;
      });
      if(label)y+=60;
    });
    c.fillStyle='#fff';c.font='500 27px "Martian Mono",monospace';c.fillText('ЛИЧНОЕ РАСПИСАНИЕ / FLUX',64,1290);
    picture(c.canvas,'flux-program.png');
  };
  poster();
})();
