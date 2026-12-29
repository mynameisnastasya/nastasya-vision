// Dates printed on a post are editorial calendar dates. Only lunar instants
// move between days when the visitor changes time zones.
const almanac = (() => {
 const pad=n=>String(n).padStart(2,'0');
 const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 const noon=key=>new Date(key+'T12:00:00');
 const first='2026-01-01', last='2027-12-31';
 const names=['Новолуние','Первая четверть','Полнолуние','Последняя четверть'];
 const phases=phaseTimes.map(([stamp,n])=>({date:new Date(stamp),name:names[n],n}));
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 const time=d=>d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
 const today=()=>iso(new Date());
 const inRange=key=>key>=first && key<=last;
 const clamp=key=>key<first?first:key>last?last:key;
 const display=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
 const nextPhase=d=>phases.find(event=>event.date>=d && inRange(iso(event.date)));
 const getPhase=day=>phases.find(ev=>day===iso(ev.date));

 // Schematic northern-hemisphere illumination between the two bracketing
 // quarter instants. Use the event's exact instant on a marked phase day.
 function cycle(day){
   const target=getPhase(day)?.date||noon(day);
   const i=phases.findIndex(ev=>ev.date>target),a=phases[i-1],b=phases[i];
   return (a.n+(target-a.date)/(b.date-a.date))/4;
 }
 function shadow(t){
   const x=Math.cos(2*Math.PI*t), r=Math.abs(50*x);
   const waxing=t<=.5;
   const dark='M50 0A50 50 0 1 0 50 100A50 50 0 1 0 50 0Z';
   return dark+'M50 0A50 50 0 0 '+Number(waxing)+' 50 100A'+r+' 50 0 0 '+Number(waxing?x<0:x>0)+' 50 0Z';
 }
 function moon(key){
   return `<div class="lunation" aria-hidden="true">
     <div class="phase-face"><svg viewBox="0 0 100 100"><path fill-rule="evenodd" d="${shadow(cycle(key))}"/></svg></div></div>`;
 }
 function page(){
   return `<div class="wrap almanac">${breadcrumbs('calendar')}
   <div class="sectionbar"><h1>Лунный <em>календарь</em></h1>${link('#week','Моя неделя')}</div>
   <div class="lunar-grid">
   <section class="dates" aria-label="Выберите дату">
   <div class="bar"><button class="circle" id="prevMonth" aria-label="Предыдущий месяц">${icon('left')}</button>
   <div class="pickers"><select aria-label="Месяц" id="month">${Array.from({length:12},(_,m)=>'<option value="'+m+'">'+new Date(2026,m,1).toLocaleDateString('ru-RU',{month:'long'})+'</option>').join('')}</select>
   <select aria-label="Год" id="lunarYear"><option>2026</option><option>2027</option></select></div>
   <button class="circle" id="nextMonth" aria-label="Следующий месяц">${icon('right')}</button></div>
   <div class="day-grid"><div class="day-titles">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>'<span>'+d+'</span>').join('')}</div><div id="monthGrid"></div></div>
   <div class="legend"><span>Фаза Луны</span><span>Публикация</span>${inRange(today())?'<button class="inline" id="today">Сегодня</button>':''}</div>
   </section><section class="lunar-detail" id="phasePanel" aria-label="Фаза Луны" aria-live="polite"></section></div>
   <section id="dateReading" aria-live="polite"></section>
   <div class="sourceNote">Время фаз указано для вашего часового пояса (${h(zone)}). Рисунок Луны схематичный, для Северного полушария. Между основными фазами показано приближение на полдень. Даты статей соответствуют публикациям на сайте. Данные о фазах Луны за 2026–2027 годы — <a href="https://aa.usno.navy.mil/data/MoonPhases" target="_blank" rel="noopener noreferrer">US Naval Observatory</a>.</div></div>`;
 }
 function setup(){
   const query = new URLSearchParams(location.hash.split('?')[1]).get('date');
   let key=query&&/^\d{4}-\d\d-\d\d$/.test(query)&&inRange(query)&&iso(noon(query))===query?query:clamp(today());
   const postsByDate=new Map();
   for(const p of lib){
     if(!postsByDate.has(p.date))postsByDate.set(p.date,[]);
     postsByDate.get(p.date).push(p);
   }
   function monthJump(y,m){
     const end=new Date(y,m+1,0).getDate();
     choose(iso(new Date(y,m,Math.min(noon(key).getDate(),end),12)));
   }
   const month=byId('month'),year=byId('lunarYear'),prev=byId('prevMonth'),next=byId('nextMonth');
   month.onchange=year.onchange=()=>monthJump(+year.value,+month.value);
   prev.onclick=()=>monthJump(+year.value,+month.value-1);
   next.onclick=()=>monthJump(+year.value,+month.value+1);
   if(byId('today'))byId('today').onclick=()=>choose(today());
   let drawn=cycle(key), frame;
   function shade(){
     cancelAnimationFrame(frame);
     const disk=document.querySelector('#phasePanel .phase-face path');
     const target=cycle(key);
     if(document.documentElement.classList.contains('still') || drawn===target){drawn=target;return}
     // Cross the new-moon boundary in the shorter direction.
     const delta=target-drawn-Math.round(target-drawn);
     const start=drawn, began=performance.now();
     function paint(t){
       if(!disk.isConnected)return;
       const progress=Math.max(0,Math.min(1,(t-began)/540));
       drawn=(start+delta*(1-(1-progress)**3)+1)%1;
       disk.setAttribute('d',shadow(drawn));
       if(progress<1)frame=requestAnimationFrame(paint);
       else drawn=target;
     }
     paint(began);
   }
   function choose(value,focus=false){
     key=clamp(value);
     const day=noon(key),y=day.getFullYear(),m=day.getMonth();
     month.value=m;year.value=y;
     prev.disabled=key.slice(0,7)===first.slice(0,7);next.disabled=key.slice(0,7)===last.slice(0,7);
     const start=(new Date(y,m,1).getDay()+6)%7;
     const count=new Date(y,m+1,0).getDate();
     let grid='';
     for(let i=1;i<=count;i++){
       const date=new Date(y,m,i,12),k=iso(date),phase=getPhase(k),post=postsByDate.has(k);
       const label=[display(date),phase?.name,post?'Есть публикация':''].filter(Boolean).join(', ');
       grid+='<button data-date="'+k+'" aria-label="'+h(label)+'" aria-pressed="'+(k===key)+'" '+(i===1?'style="grid-column:'+(start+1)+'"':'')+(k===today()?' aria-current="date"':'')+' tabindex="'+(k===key?'0':'-1')+'">'+i+'<span>'+(phase?'<i></i>':'')+(post?'<i class="published"></i>':'')+'</span></button>';
     }
     byId('monthGrid').innerHTML=grid;
     if(focus)document.querySelector('#monthGrid [aria-pressed=true]').focus({preventScroll:true});
     const exact=getPhase(key),phase=exact||nextPhase(day);
     const t=cycle(key),name=exact?.name||(t<.5?'Растущая Луна':'Убывающая Луна');
     const subline=exact?time(exact.date)+' · '+h(zone):phase?phase.name+' · '+display(phase.date)+', '+time(phase.date):'Последние дни календаря 2027 года';
     byId('phasePanel').innerHTML=moon(key)+'<div class="phase-text"><small>'+shortDate(key)+'</small><h2>'+name+'</h2><p>'+subline+'</p>'+
       (phase&&!exact?'<button class="inline" id="jumpPhase">К ближайшей фазе '+icon('right')+'</button>':'')+
       (exact?'<button class="phase-download" id="exportPhase">Скачать событие .ics '+icon('down')+'</button>':'')+'</div>';
     shade();
     if(byId('jumpPhase'))byId('jumpPhase').onclick=()=>{choose(iso(phase.date));byId('exportPhase').focus({preventScroll:true})};
     if(exact)byId('exportPhase').onclick=()=>exportPhase(exact);
     const items=(postsByDate.get(key)||[]).slice();
     const range=openItems.find(p=>editions[p.date]&&p.date<key&&editions[p.date][2]>=key);
     const heading=items.length?'В этот день вышли материалы':range?'Прогноз на этот период':'Материалы Марины';
     byId('dateReading').innerHTML='<div class="sectionbar"><h2>'+heading+'</h2>'+link('#library','В библиотеку')+'</div>'+
       (items.length?items.map(row).join(''):'')+(range?row(range):'')+
       (!items.length&&!range?'<p>На выбранную дату в этом каталоге нет публикаций. '+link('#forecasts','Посмотреть открытые прогнозы')+'</p>':'');
     try {history.replaceState(null,'','#calendar?date='+key)} catch {}
   }
   byId('monthGrid').onclick=e=>{const b=e.target.closest('button');if(b)choose(b.dataset.date,true)};
   byId('monthGrid').onkeydown=e=>{
     const move={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
     if(!move)return;
     e.preventDefault();const d=noon(key);d.setDate(d.getDate()+move);choose(iso(d),true)
   };
   choose(key);
 }
 function exportPhase(event){
   const stamp=d=>d.toISOString().slice(0,19).replace(/[-:]/g,'')+'Z';
   const start=stamp(event.date);
   const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Astro Woman//Moon Calendar//RU','BEGIN:VEVENT',
     'UID:moon-'+start+'@astro-woman.local','DTSTAMP:'+stamp(new Date()),'DTSTART:'+start,'DURATION:PT1M','TRANSP:TRANSPARENT',
     'SUMMARY:'+event.name+' · Astro Woman','DESCRIPTION:US Naval Observatory','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-PT30M',
     'DESCRIPTION:'+event.name,'END:VALARM','END:VEVENT','END:VCALENDAR',''];
   const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
   const a=document.createElement('a');a.download='astro-woman-'+start.slice(0,8)+'.ics';a.href=url;document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),30000);
   message('При импорте в календарь проверьте напоминание за 30 минут.');
 }
 return {page,setup,iso,today,display,moon,clamp,nextPhase,time};
})();
