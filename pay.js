const rates = {"audit": ["Карта продукта", 5000, 12000], "landing": ["Лендинг", 40000, 75000], "website": ["Сайт эксперта", 80000, 150000], "store": ["Интернет-магазин", 100000, 220000], "bot": ["Простой бот", 15000, 30000], "crm": ["Бот с интеграциями", 35000, 80000], "app": ["Mini App Start", 50000, 90000], "business": ["Mini App Business", 100000, 200000], "product": ["Продукт с подпиской", 180000, 350000], "ios": ["Версия для iOS", 60000, 150000], "mobile": ["Приложение с нуля", 250000, 600000], "care": ["Сопровождение", 10000, 35000]};
const serviceURL='https://nastasya-booking.marsel01042002.chatgpt.site';
const contactKey={"kty":"RSA","n":"sWd7DSh2hyfZwu3oMPmqpZEIZpMxRI8YufmVuG_nvXwrZE2z7KaG8mmdLpsn_5vK6BviAamoSf0G7T6pmGB1jVLjTDhMPMkb1pogl8hO_OXw1fA7Zn3EUft0j06J2L_qtnIe5aPkcKzNJkNdBYA37uawy5rnob6Ewfv6zvdX6BKIsurJxTLdrLNm_3ytlniG-ikXnx9XeyTiHZE4QJG1Fu8bjimRu8WK5gy-JJmTbt9Zv0S3iaLagdPtaIV1f9KgrAUbGh7lAX8b5t5U3CmebTw8v9Ye9RpgSNQolYpPrKXD42qsplwUM3L2y2CtKxakUI7QqWfiAbh71JFL9DhWHQ","e":"AQAB"};
const signatureKey={"kty":"EC","x":"aiU-MU4Ss2xj73wGHiunuvzKysdiuNxNeszdQgsl5NA","y":"9Qe0ZaSz7zE5H8Juaa0eg5Q0hr6UwTHNseCMqLxVtqY","crv":"P-256"};
const el=id=>document.getElementById(id);
const amount=n=>Number(n).toLocaleString('ru-RU',{style:'currency',currency:'RUB',minimumFractionDigits:0});
const decode=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const params=new URLSearchParams(location.search);
const hash=location.hash.slice(1);
const booking=el('booking'),offer=el('offer'),contact=el('contact');
let active,requestInProgress=false;
function paymentUrl(src){
 const url=new URL(src);
 if(url.protocol!=='https:'||url.username||url.password||url.port||!['yoomoney.ru','yookassa.ru','checkout.yookassa.ru'].includes(url.hostname))throw Error();
 return url.href
}
function display(title,detail,url){
 el('error').textContent='';
 booking.hidden=true;
 el('status').hidden=false;
 el('title').textContent=title;
 el('detail').textContent=detail;
 el('proceed').hidden=!url;
 if(url)el('proceed').href=paymentUrl(url);
 el('update').hidden=el('again').hidden=true;
 el('intro').querySelector('h1').textContent='Оплата проекта';
 el('explain').textContent='Если возник вопрос, напишите мне в Telegram. Укажите номер заказа, если он есть.';
 el('example').hidden=true
}
async function invoice(){
 try{
  const [data,sig,extra]=hash.split('.');
  if(extra!==undefined||!data||!sig||hash.length>6000)throw Error();
  const key=await crypto.subtle.importKey('jwk',signatureKey,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,decode(sig),decode(data)))throw Error();
  const row=JSON.parse(new TextDecoder().decode(decode(data)));
  if(row.expires&&Date.parse(row.expires)<=Date.now())return display('Срок счёта истёк','Запросите новую ссылку у Настасьи.');
  display(row.title,row.part+' · № '+row.code+'\nК оплате '+amount(row.sum),paymentUrl(row.url));
  el('proceed').textContent='Оплатить '+amount(row.sum)+''
 }catch{display('Не удалось проверить ссылку','Откройте полную ссылку из сообщения или попросите Настасью прислать её ещё раз.')}
}
async function send(path,body){
 const res=await fetch(serviceURL+'/'+path,{method:'POST',headers:{'Content-Type':'text/plain'},credentials:'omit',redirect:'error',body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});
 if(!res.ok)throw Error();
 return res.json()
}
function remember(key,value){
 try{if(value)sessionStorage.setItem(key,JSON.stringify(value));else sessionStorage.removeItem(key)}catch{}
}
function saved(key){try{return JSON.parse(sessionStorage.getItem(key))}catch{return null}}
function render(row,code){
 const labels={paid:['Бронь оплачена','Предоплата 5 000 ₽ получена. Я свяжусь с вами по указанному контакту в течение рабочего дня.'],
  pending:['Ждём оплату','Если деньги уже списались, не платите повторно. Проверьте статус через минуту.'],
  canceled:['Платёж отменён','Можно оформить бронь заново.'],
  refund:['По платежу есть возврат','Уточните сумму и состояние заказа у Настасьи.'],
  check:['Проверяем платёж','Если деньги списались, не платите повторно. Напишите Настасье.']};
 const [title,text]=labels[row.state]||labels.check;
 const label=rates[row.offer]?.[0]||'Бронь';
 display(title,label+' · № '+code.slice(0,12).toUpperCase()+'\n\n'+text,row.state==='pending'?row.url:null);
 el('again').hidden=row.state!=='canceled';
 el('update').hidden=['canceled','paid'].includes(row.state);
 el('update').onclick=()=>statusCheck(code);
 if(row.state==='canceled')remember('order-'+row.offer,null)
}
async function statusCheck(code){
 if(requestInProgress)return;
 requestInProgress=true;
 display('Проверяю оплату','Запрашиваю статус в ЮKassa…');
 try{render(await send('status',{code}),code)}catch{render({state:'check'},code)}
 finally{requestInProgress=false}
}
function changeOffer(){
 const [,lo,hi]=rates[offer.value];
 el('estimate').textContent='Ориентир за проект · '+amount(lo)+' – '+amount(hi)+(offer.value==='care'?' в месяц':'');
 active=null;
 el('error').textContent='';
 const last=saved('order-'+offer.value);
 if(last&&Date.now()-last.at<3600000&&/^[0-9a-f]{32}$/.test(last.code)){
  el('error').textContent='Вы недавно открывали оплату этой услуги. ';
  const a=document.createElement('a');a.href='pay.html#result='+last.code;a.textContent='Проверить платёж';el('error').append(a)
 }
}
async function submit(e){
 e.preventDefault();
 if(requestInProgress)return;
 const value=contact.value.trim();
 const phone=value.replace(/[ ()-]/g,'');
 const bytes=new TextEncoder().encode(value);
 if(bytes.length>180||!(/^@[A-Za-z][A-Za-z0-9_]{4,31}$/.test(value)||/^\+?\d{10,15}$/.test(phone)||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))){
  contact.setCustomValidity('Укажите @имя в Telegram, телефон с кодом страны или email.');contact.reportValidity();return
 }
 if(!booking.reportValidity())return;
 requestInProgress=true;
 el('error').textContent='';
 el('submit').textContent='Открываю ЮKassa…';
 for(const f of booking.elements)f.disabled=true;
 try{
  if(!active){
   const key=await crypto.subtle.importKey('jwk',contactKey,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
   const ciphertext=encode(await crypto.subtle.encrypt({name:'RSA-OAEP'},key,bytes));
   active={offer:offer.value,ciphertext,accepted:true,consent:'2026-12-28',code:crypto.randomUUID().replaceAll('-','')};
  }
  const {code}=active;
  const row=await send('open',active);
  remember('order-'+offer.value,{code,at:Date.now()});
  history.replaceState(null,'','pay.html#result='+code);
  contact.value='';
  render(row,code);
  if(row.state==='pending'&&row.url)location.assign(paymentUrl(row.url))
 }catch{
  el('error').textContent='Не удалось открыть оплату. Попробуйте ещё раз или напишите Настасье. Если деньги списались, не платите повторно.'
 }finally{
  requestInProgress=false;
  for(const f of booking.elements)f.disabled=false;
  el('submit').textContent='Внести 5 000 ₽ через ЮKassa'
 }
}
function init(){
 if(/^result=[0-9a-f]{32}$/.test(hash))return statusCheck(hash.slice(7));
 if(hash)return invoice();
 if(params.has('return'))return display('Вы вернулись из ЮKassa','Я проверю статус счёта и свяжусь с вами. Если деньги списались, не оплачивайте счёт повторно.');
 const service=params.get('service');
 if(service&&!Object.hasOwn(rates,service)){display('Услуга не найдена','Откройте список услуг и выберите нужную.');el('again').hidden=false;return}
 for(const [id,[title]] of Object.entries(rates))offer.add(new Option(id==='bot'?'Простой Telegram-бот':title,id));
 if(service)offer.value=service;
 changeOffer();offer.onchange=changeOffer;
 contact.oninput=()=>{active=null;contact.setCustomValidity('')};
 booking.onsubmit=submit;booking.hidden=false
}
addEventListener('hashchange',()=>location.reload());
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
init();
