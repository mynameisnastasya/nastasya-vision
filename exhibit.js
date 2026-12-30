'use strict';
// Build all alternate views from the same bilingual project cards.
// The two phone views are actual screenshots from the project, loaded on request.
window.createExhibit = ({cards,english,reduce,remember,openGallery}) => {
  const $=s=>document.querySelector(s), text=(ru,en)=>english?en:ru;
  const create=(tag,cls,value)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(value)el.textContent=value;
    return el;
  };
  const cardByLink=new Map(cards.map(card=>[card.querySelector('.project-link').href,card]));
  const title=card=>card.querySelector('h3').textContent.trim();
  const picture=(src,alt='')=>{
    const im=create('img');
    im.alt=alt; im.decoding='async'; im.loading='lazy'; im.src=src;
    return im;
  };
  const devicePath=card=>'lab/displays/'+card.dataset.id+'.webp';
  // The image reveal button is separate from the card's link to the full case.
  for(const card of cards.filter(c=>c.classList.contains('concept'))){
    const cover=card.querySelector('.cover'), button=create('button','show-devices');
    const verb=create('span'), name=title(card);
    button.type='button';
    button.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="1.8" width="10.5" height="16.4" rx="2.4"/><path d="M6.7 15.4h3M16.9 4v12"/></svg>';
    button.append(verb);
    let shot;
    function display(on){
      if(on&&!shot){
        shot=picture(devicePath(card),name+text(' · мобильные экраны',' · mobile screens'));
        shot.className='device-board';
        shot.loading='eager';
        shot.addEventListener('error',()=>{display(false);button.hidden=true},{once:true});
        shot.addEventListener('load',()=>shot.classList.add('rendered'),{once:true});
        cover.append(shot);
      }
      cover.classList.toggle('with-phones',on);
      button.setAttribute('aria-pressed',String(on));
      verb.textContent=on?text('Обложка','Cover'):text('Экраны','Screens');
      button.setAttribute('aria-label',(on?text('Показать обложку','Show cover'):text('Показать экраны','Show screens'))+' · '+name);
    }
    button.addEventListener('click',()=>display(!cover.classList.contains('with-phones')));
    display(false);
    cover.after(button);
  }
  const directory=$('#all-works');
  const entries=Array.from(directory.querySelectorAll('a'));
  const thumbByCard=new Map();
  for(const entry of entries){
    const card=cardByLink.get(entry.href);
    if(!card)continue;
    const photo=entry.querySelector('img');
    const frame=create('span','art-print'+(card.classList.contains('concept')?'':' wide-view'));
    frame.style.setProperty('--mat',card.style.getPropertyValue('--tint'));
    photo.before(frame); frame.append(photo);
    thumbByCard.set(card,frame);
    if(card.dataset.action)entry.title=card.dataset.action;
    else entry.classList.add('made-for-client');
    const intro=card.querySelector('.description p');
    const fit=card.querySelector('.fit');
    entry.dataset.key=[card.dataset.id,entry.textContent,card.querySelector('.kind').textContent,card.dataset.action,intro?.textContent,fit?.textContent].filter(Boolean).join(' ');
  }
  const row=create('div','directory-view');
  const status=$('#find-status');
  status.before(row);
  row.append(status);
  const modes=create('div','directory-mode');
  modes.setAttribute('role','group');
  modes.setAttribute('aria-label',text('Вид галереи','Gallery view'));
  row.append(modes);
  for(const phones of [false,true]){
    const btn=create('button','',phones?text('Экраны','Screens'):text('Обложки','Covers'));
    btn.type='button';btn.setAttribute('aria-pressed',String(!phones));
    btn.onclick=()=>{
      if(phones){
        for(const [card,frame] of thumbByCard){
          if(frame.querySelector('.phone-pair'))continue;
          const pair=create('span','phone-pair');
          pair.setAttribute('aria-hidden','true');
          if(card.classList.contains('concept')){
            pair.append(picture(devicePath(card)));
          }else{
            pair.classList.add('paired');
            for(const mobile of card.querySelectorAll('.handset img')){
              const small=mobile.srcset.split(',')[0]?.trim().split(' ')[0];
              pair.append(picture(small||mobile.src));
            }
          }
          frame.append(pair);
        }
      }
      directory.classList.toggle('mobile-views',phones);
      for(const b of modes.children)b.setAttribute('aria-pressed',String(b===btn));
    };
    modes.append(btn);
  }
  const line=$('.lineup'),panel=$('.wall'),buttons=panel.querySelectorAll('.wall-buttons button');
  const lead=['miette','noctil','rytm','sirra','murmi','soku','tierra','pelago','ponzu','kroma','taktrun','orfe','flux','puff','level','tiholes','frazzi','thorn','bort','arcolume'];
  const order=id=>lead.includes(id)?lead.indexOf(id):lead.length;
  const lineup=cards.filter(c=>c.dataset.action).sort((a,b)=>order(a.dataset.id)-order(b.dataset.id));
  const slots=[];
  const loadThumb=img=>{if(img.dataset.src){img.src=img.dataset.src;delete img.dataset.src}};
  const monitor='IntersectionObserver' in window ? new IntersectionObserver(rows=>{
    for(const row of rows)if(row.isIntersecting){loadThumb(row.target);monitor.unobserve(row.target)}
  },{rootMargin:'350px 480px'}) : null;
  for(const card of lineup){
    const a=create('a','lineup-item');
    a.href=card.querySelector('.project-link').href;
    const frame=thumbByCard.get(card);
    if(!frame)continue;
    const thumb=create('span',frame.className);
    thumb.style.cssText=frame.style.cssText;
    const cover=create('img');
    cover.alt='';cover.loading='lazy';cover.decoding='async';
    cover.dataset.src=frame.firstElementChild.src;
    thumb.append(cover);
    const label=create('span','lineup-label');
    label.append(create('strong','',title(card)),create('span','',card.dataset.action));
    a.append(thumb,label);
    a.onclick=e=>remember(e,card);
    a.onfocus=()=>loadThumb(cover);
    line.append(a);slots.push(a);
    if(monitor)monitor.observe(cover);else loadThumb(cover);
  }
  const at=i=>slots[i].offsetLeft-slots[0].offsetLeft;
  const current=()=>Math.min(slots.length-1,Math.max(0,Math.round(line.scrollLeft/Math.max(1,at(1)))));
  const maximum=()=>line.scrollWidth-line.clientWidth;
  function displayPosition(){
    if(!line.clientWidth)return;
    const position=Math.min(1,Math.max(0,line.scrollLeft/Math.max(1,maximum())));
    const index=current();
    $('.wall-total').textContent=String(index+1).padStart(2,'0')+' / '+slots.length;
    $('.wall-rail i').style.width=((line.clientWidth+line.scrollLeft)/line.scrollWidth*100)+'%';
    buttons[0].disabled=position<.0001;
    buttons[1].disabled=line.scrollLeft>=maximum()-2;
  }
  function travel(step){
    const index=Math.min(slots.length-1,Math.max(0,current()+step));
    slots.slice(index,index+4).forEach(a=>loadThumb(a.querySelector('img')));
    line.scrollTo({left:at(index),behavior:reduce.matches?'instant':'smooth'});
  }
  buttons[0].onclick=()=>travel(-Math.max(1,Math.floor(line.clientWidth/at(1))));
  buttons[1].onclick=()=>travel(Math.max(1,Math.floor(line.clientWidth/at(1))));
  $('.wall-all').onclick=()=>openGallery('ideas');
  line.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return;
    const step={ArrowRight:1,ArrowLeft:-1,Home:-slots.length,End:slots.length}[e.key];
    if(!step)return;
    e.preventDefault();
    if(e.target===line)travel(step);
    else slots[Math.min(slots.length-1,Math.max(0,slots.indexOf(e.target)+step))]?.focus();
  });
  line.addEventListener('scroll',displayPosition,{passive:true});
  panel.hidden=false;
  if('ResizeObserver' in window)new ResizeObserver(displayPosition).observe(line);
  else window.addEventListener('resize',displayPosition);
  displayPosition();
};
