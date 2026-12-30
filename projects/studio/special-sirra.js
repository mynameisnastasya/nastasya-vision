(() => {
  'use strict';
  const {$,all,pad,fmt,pressed,textFile,animate}=Studio;
  const now=new Date();
  // Treat local calendar labels as UTC dates to keep all-day events stable across DST.
  const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
  const day=86400000;
  const month=time=>new Date(time).getUTCFullYear()*12+new Date(time).getUTCMonth();
  const first=index=>Date.UTC(Math.floor(index/12),index%12,1);
  const format=(time,options={day:'numeric',month:'short',year:'numeric'})=>new Date(time).toLocaleDateString('ru',{...options,timeZone:'UTC'});
  const compact=time=>{const d=new Date(time);return d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())};
  const days=$('#days');
  const start=month(today);
  let current=start,arrive=0,leave=0;
  function show(){
    $('#prev').disabled=current===start;
    $('#next').disabled=current===start+24;
    $('.month h3').textContent=format(first(current),{year:'numeric',month:'long'}).replace(' г.','');
    const offset=(new Date(first(current)).getUTCDay()+6)%7;
    days.replaceChildren();
    for(let time=first(current);time<first(current+1);time+=day){
      const date=document.createElement(time>=today?'button':'span');
      if(time===first(current))date.style.gridColumnStart=1+offset;
      date.textContent=new Date(time).getUTCDate();
      if(time>=today){
        if(time===today)date.setAttribute('aria-current','date');
        date.dataset.day=time;
        date.onclick=()=>{
          if((!arrive||leave)&&time===first(start+25)-day){Studio.flash('Последний доступный день можно выбрать только для отъезда.');return}
          if(!arrive||leave||time<arrive){arrive=time;leave=0}
          else if(time===arrive){arrive=0}
          else leave=time;
          update();
        };
      }
      days.append(date);
    }
    update();
    animate(days,[{opacity:.3},{opacity:1}],230);
  }
  function update(){
    all('button',days).forEach(b=>{
      const time=Number(b.dataset.day);
      pressed(b,time===arrive||time===leave);
      b.className=leave&&time===arrive?'start':time===leave?'end':time>arrive&&time<leave?'inside':'';
      const state=time===arrive?', заезд':time===leave?', отъезд':'';
      b.setAttribute('aria-label',format(time,{day:'numeric',month:'long',year:'numeric'})+state);
    });
    $('#guide').textContent=!arrive?'Укажите дату заезда, затем дату отъезда.':!leave?'Выберите дату отъезда. Можно перейти к следующему месяцу.':'Поездка рассчитана. Чтобы начать заново, выберите новый день заезда.';
    const count=(leave-arrive)/day;
    const nights=new Intl.PluralRules('ru').select(count);
    $('#length').textContent=leave?count+' '+({one:'ночь',few:'ночи',many:'ночей'})[nights]:'Ночь';
    $('#cost').textContent=fmt((leave?count:1)*140)+' €';
    $('#arrive').textContent=arrive?format(arrive):'—';
    $('#leave').textContent=leave?format(leave):'—';
    $('#summary').hidden=!leave;
    $('#summary').textContent=$('#length').textContent+' · '+$('#cost').textContent+' ↓';
    $('#save').disabled=!leave;$('#reset').disabled=!arrive;
  }
  $('#prev').onclick=()=>{current--;show()};
  $('#next').onclick=()=>{current++;show()};
  $('#reset').onclick=()=>{arrive=leave=0;current=start;show()};
  $('#save').onclick=()=>{
    const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const event=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SIRRA//Trip Planner//RU','CALSCALE:GREGORIAN','BEGIN:VEVENT',
      `UID:sirra-${compact(arrive)}-${compact(leave)}@trip.local`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${compact(arrive)}`,`DTEND;VALUE=DATE:${compact(leave)}`,
      'SUMMARY:Марракеш · План поездки в SIRRA','STATUS:TENTATIVE',`DESCRIPTION:Двое гостей · ${(leave-arrive)/day*140} €\\nБез брони`,'END:VEVENT','END:VCALENDAR',''];
    textFile(event.join('\r\n'),'sirra-'+compact(arrive)+'.ics','text/calendar');
  };
  show();
})();
