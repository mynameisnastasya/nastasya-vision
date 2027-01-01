// A local draft, never a reservation. No client details, network requests or storage.
function prepareEnquiry(index) {
 const service=consult[index];
 if(!service) return;
 const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
 modal(`<small>ЗАПРОС НА КОНСУЛЬТАЦИЮ</small>
  <h2 id="boxtitle">${h(service.title)}</h2>
  <p>Zoom · ${h(service.duration)} · ${h(service.price)}</p>
  <form id="enquiry">
  <div class="request-fields"><label>Удобная дата<input id="preference" type="date" min="${almanac.today()}" required></label>
  <label>Время начала<input type="time" id="preferredTime" value="15:00" required></label></div>
  <p class="request-note">Ваш часовой пояс — ${h(tz)}. Это пожелание к встрече. Свободное время и стоимость подтвердит Марина.</p>
  <button class="btn" type="submit">Подготовить запрос ${icon('right')}</button>
  <button type="button" class="inline" id="flexible">Пока без даты</button>
  </form>
  <div id="draft" hidden><label>Текст для чата<textarea readonly rows="6" id="letter"></textarea></label>
  <p class="request-note" id="requestNote">Сообщение ещё не отправлено. Скопируйте текст и перейдите к записи на сайте Марины.</p>
  <div class="actions"><button type="button" class="btn" id="copyLetter">Скопировать</button>${link(service.url,'К записи на сайте')}</div>
  <button id="changeDate" class="inline">Изменить дату</button></div>`);
 const form=byId('enquiry'),draft=byId('draft'),date=byId('preference'),time=byId('preferredTime'),letter=byId('letter');
 const reset=()=>date.setCustomValidity('');
 date.oninput=time.oninput=reset;
 function preview(wish){
   letter.value='Марина, здравствуйте! Хочу записаться на консультацию «'+service.title+'». '+wish+' Как согласовать встречу и оплатить её?';
   form.hidden=true;draft.hidden=false;byId('copyLetter').textContent='Скопировать';
   byId('requestNote').textContent='Сообщение ещё не отправлено. Скопируйте текст и перейдите к записи на сайте Марины.';
   byId('copyLetter').focus({preventScroll:true});letter.scrollTop=0;
 }
 byId('flexible').onclick=()=>preview('Какие даты у вас свободны?');
 form.onsubmit=e=>{
   e.preventDefault();
   const d=new Date(date.value+'T'+time.value);
   if(!(d.getTime()>Date.now())||almanac.iso(d)!==date.value||almanac.time(d)!==time.value){
     date.setCustomValidity('Выберите доступное в вашем часовом поясе время в будущем.');
     date.reportValidity();return;
   }
   const offset=d.toLocaleTimeString('en-GB',{timeZoneName:'longOffset'}).split(' ').at(-1).replace('GMT','UTC');
   preview('Мне было бы удобно '+shortDate(date.value)+' в '+time.value+' ('+tz+', '+offset+'). Если это время занято, можно выбрать другое.');
 };
 byId('changeDate').onclick=()=>{draft.hidden=true;form.hidden=false;date.focus()};
 byId('copyLetter').onclick=async()=>{
   try{
     await navigator.clipboard.writeText(letter.value);
     byId('copyLetter').textContent='Скопировано';
     byId('requestNote').textContent='Скопировано. Вставьте текст в чат, когда будете готовы. Запись пока не подтверждена.';
   }catch{
     letter.focus();letter.select();
     byId('requestNote').textContent='Текст выделен. Скопируйте его через меню устройства.';
   }
 };
}

// Keep school enquiries usable when an external lecture page cannot take orders.
function askSchool(index){
 const item=school[index];
 if(!item)return;
 const to='info@astrowoman.me';
 const subject='Astro Woman School · '+item.title;
 const body='Здравствуйте! Меня интересует запись «'+item.title+'». Подскажите, пожалуйста, доступна ли она сейчас, сколько стоит и на какой срок открывается доступ?';
 const href='mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 modal(`<small>ASTRO WOMAN SCHOOL</small><h2 id="boxtitle">Запрос в школу</h2>
  <div id="draft"><label>Кому — ${to}<textarea id="schoolLetter" readonly rows="5">${h(body)}</textarea></label>
  <p class="request-note" id="letterNote" role="status">Откройте черновик в почте или скопируйте текст. Письмо отправляете вы.</p>
  <div class="actions">${link(href,'Открыть почту','btn')}<button class="inline" id="schoolCopy">Скопировать текст</button></div></div>`);
 const letter=byId('schoolLetter'),note=byId('letterNote');
 byId('schoolCopy').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(letter.value);
   note.textContent='Текст скопирован. Вставьте его в письмо для '+to+'.';
  }catch{
   letter.focus();letter.select();
   note.textContent='Текст выделен. Скопируйте его через меню устройства.';
  }
 };
}
