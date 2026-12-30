// Only known source names and short editorial codes can reach the draft.
// Attribution stays in this tab and can be removed from the editable draft.
(() => {
  const key = 'portfolio-entry-v1';
  const params = new URLSearchParams(location.search);
  function clean(value, code) {
    const name = String(value || '').trim().toLowerCase();
    const source = name === 'ig' ? 'instagram' : name === 'tg' ? 'telegram' : name;
    if (!['instagram', 'telegram', 'website', 'referral', 'vk', 'search', 'check', 'other'].includes(source)) return null;
    return {source, code: /^(?:r\d{2}|w\d{2}[a-z]?)$/i.test(code || '') ? code.toUpperCase() : ''};
  }
  function remember(entry) {
    try {
      if (entry) sessionStorage.setItem(key, JSON.stringify(entry));
      else sessionStorage.removeItem(key);
    } catch { /* The current URL still works in private mode. */ }
  }
  let entry = clean(params.get('utm_source'), params.get('utm_content'));
  if (params.has('utm_source')) remember(entry);
  else {
    try {
      const previous = JSON.parse(sessionStorage.getItem(key));
      entry = clean(previous?.source, previous?.code);
    } catch { /* Storage is optional. */ }
  }
  window.portfolioEntry = {
    entry,
    choose(value) {
      this.entry = clean(value, value === this.entry?.source ? this.entry.code : '');
      remember(this.entry);
      // A refresh or a language switch must not reapply a discarded campaign.
      const url=new URL(location.href);
      if(url.searchParams.has('utm_source')||url.searchParams.has('utm_content')){
        url.searchParams.delete('utm_source');
        url.searchParams.delete('utm_content');
        history.replaceState(history.state,'',url);
      }
    }
  };
})();

// Page hooks stay local. The separate, opt-in adapter accepts action names only.
(() => {
  const allowed=new Set(['home','case','solution','prices','check_start','check_result','brief_start','project_open','case_video','open_draft','copy_draft','sent_by_visitor','consultation','contact','calculate']);
  const variants=new Set(['astroday','liza','yulia','tg','wa','mail','day','access','verify','switch','checkout','cancel','success','expire','experts','schools','clubs','audit','landing','sitebiz','website','store','bot','crm','app','business','product','ios','mobile','care','duo','catalog','dashboard','suite']);
  window.nvEvent=(name,variant)=>{
    if(!allowed.has(name))return;
    const detail={name,language:document.documentElement.lang==='en'?'en':'ru'};
    if(variants.has(variant))detail.variant=variant;
    window.dispatchEvent(new CustomEvent('nv:journey',{detail}));
  };
  if (/\/(?:cases|en)\/(?:liza|astroday|yulia)\.html$/.test(location.pathname)) return;
  function personalChannel(a){
    if(a.protocol==='mailto:'&&a.pathname.toLowerCase()==='nastasyabaklykova@gmail.com')return 'mail';
    if(a.origin==='https://t.me'&&/^\/april1joke\/?$/i.test(a.pathname))return 'tg';
    if(a.origin==='https://wa.me'&&/^\/79964141253\/?$/.test(a.pathname))return 'wa';
    return '';
  }
  // An editable first question for the owner's direct links. Never put
  // form values, URL parameters, campaign tags or interaction details into these URLs.
  const topics=new Map([
    ['landing',['лендинг','a landing page']],['website',['сайт','a website']],
    ['audit',['аудит','an audit']],['mobile-app',['мобильное приложение','a mobile app']],
    ['online-store',['интернет-магазин','an online shop']],['support',['сопровождение','maintenance']],
    ['telegram-bot',['Telegram-бота','a Telegram bot']],['mini-app',['Mini App','a Mini App']]
  ]);
  const pageKey=location.pathname.match(/\/services\/([a-z-]+)\.html$/)?.[1];
  const [ru,en]=topics.get(pageKey)||['проект','a project'];
  const english=document.documentElement.lang==='en';
  // Share the public case itself. Exclude this tab's campaign and fragment.
  const reading=document.querySelector('.narrative .open-task');
  const related=document.querySelector('.edition .ex-also');
  const canonical=document.querySelector('link[rel="canonical"]');
  if((reading||related)&&canonical&&/^https:\/\/nastasya\.space\/(?:cases|lab|en)\/[a-z0-9-]+\.html$/.test(canonical.href)){
    const link=document.createElement('button');
    const label=english?'Copy case link':'Ссылка на кейс';
    const message=english?'Link copied':'Скопировано';
    link.type='button';
    link.className='case-copy';
    link.title=english?'Copy the link to this case':'Скопировать ссылку на этот кейс';
    link.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" fill="none"><path d="M10.2 13.8a5 5 0 0 1 0-7.1l3.3-3.1a5 5 0 0 1 7 7L18 13M13.8 10.2a5 5 0 0 1 0 7.1l-3.3 3.1a5 5 0 0 1-7-7L6 11"/></svg><span aria-live="polite"></span>';
    const text=link.lastElementChild;
    text.textContent=label;
    let row=related;
    if(reading){
      row=document.createElement('div');
      row.className='reading-links';
      reading.before(row);
      row.append(reading);
    }
    row.append(link);
    let timer;
    link.addEventListener('click',async()=>{
      try{
        await navigator.clipboard.writeText(canonical.href);
        text.textContent=message;
        clearTimeout(timer);
        timer=setTimeout(()=>{text.textContent=label},2800);
      }catch{
        // The browser may disable clipboard permissions. Keep a selectable URL.
        let field=row.querySelector('.case-url');
        if(!field){
          field=document.createElement('input');
          field.className='case-url';
          field.type='url';
          field.readOnly=true;
          field.value=canonical.href;
          field.setAttribute('aria-label',english?'Case link. Copy the selected URL.':'Ссылка на кейс. Скопируйте выделенный адрес.');
          field.addEventListener('focus',()=>field.select());
          field.addEventListener('keydown',e=>{
            if(e.key==='Escape'){field.remove();link.focus()}
          });
          row.append(field);
        }
        field.focus();
        field.select();
      }
    });
  }
  const greeting=english?'Hi Nastasya! I found you on nastasya.space. I’d like to discuss '+en+'. What do you need for a quote?':
    'Здравствуйте, Настасья! Пишу с nastasya.space. Хочу обсудить '+ru+'. Что нужно для оценки стоимости и сроков?';
  for(const a of document.querySelectorAll('.messengers a,.email-action a,.profile-links a,.rates-note a,.actions a[href^="https://t.me/"]')){
    const channel=personalChannel(a);
    if(!channel||!a.hasAttribute('href')||new URL(a.href).searchParams.has('text'))continue;
    if(channel==='mail'){
      if(!a.search)a.href+='?subject='+encodeURIComponent(english?'Project enquiry':'Обсуждение проекта')+'&body='+encodeURIComponent(greeting);
    }else a.href+=(a.search?'&':'?')+'text='+encodeURIComponent(greeting);
  }
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a)return;
    if(a.matches('.project-site, .player-site, [data-site]') ||
       (a.origin===location.origin && /\/projects\/(studio|web|lab|valeria|bots)\//.test(a.pathname)))window.nvEvent('project_open');
    const channel=personalChannel(a);
    if(channel)window.nvEvent('contact',channel);
    if(a.origin!==location.origin)return;
    const parts=a.pathname.split('/').filter(Boolean);
    const page=parts.at(-1)?.replace('.html','');
    if(['experts','clubs','schools'].includes(page))window.nvEvent('solution',page);
    if(['astroday','yulia','liza'].includes(page)&&a.pathname!==location.pathname)window.nvEvent('case',page);
    if(a.hash.startsWith('#price'))window.nvEvent('prices',a.hash.slice(7));
    if(a.hash.startsWith('#brief'))window.nvEvent('consultation',a.hash.slice(7));
  },{capture:true});
  if(document.querySelector('#work'))window.nvEvent('home');
  const adapter=document.createElement('script');
  adapter.src=new URL('counts.js?v=requests1',document.currentScript.src).href;
  document.head.append(adapter);
})();
