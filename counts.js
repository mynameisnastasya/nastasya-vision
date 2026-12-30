// Optional measurement for nastasya.space. No attribution, language, fields,
// URL, consent status or visitor key is sent. One integer per accepted action.
(() => {
  'use strict';
  if(window.top!==window || document.querySelector('nv-choice'))return;
  const root=new URL('.',document.currentScript.src);
  const management=document.querySelectorAll('[data-counter-settings]');
  const setting='nv-counts-1', seen='nv-action-flags-1';
  const blocked=()=>navigator.globalPrivacyControl===true || navigator.doNotTrack==='1';
  function choice(){
    if(blocked())return 'blocked';
    try{
      const state=localStorage.getItem(setting);
      sessionStorage.getItem(seen);
      return ['yes','no'].includes(state)?state:'';
    }catch{return 'unavailable'}
  }
  // Identifiers here mean actions. No whole event object goes over the network.
  const actions=new Map([
    ['case',1],['solution',2],['prices',3],['calculate',4],
    ['project_open',5],['check_result',6],
    ['brief_start',8],['open_draft',9],['copy_draft',10],
    ['contact',11],['sent_by_visitor',12]
  ]);
  const endpoint='https://nastasya-counters.marsel01042002.chatgpt.site/v1/count';
  const date=()=>new Date(Date.now()+10800000).toISOString().slice(0,10);
  function count(code){
    if(location.origin!=='https://nastasya.space'||choice()!=='yes'||management.length||document.hidden)return;
    if(!Number.isInteger(code)||code<0||code>14)return;
    const today=date();
    try{
      const [day,flags]=(sessionStorage.getItem(seen)||'').split('/');
      const mask=day===today ? Number(flags)|0 : 0;
      if(mask & (1<<code))return;
      if(code!==0 && !(mask&1))count(0);
      sessionStorage.setItem(seen,today+'/'+(mask|(1<<code)|1));
    }catch{return}
    fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',
      keepalive:true,redirect:'error',body:String(code)}).catch(()=>{});
  }
  function record(event){
    const code=actions.get(event.detail?.name);
    if(code===undefined)return;
    count(code);
    if([9,10,11].includes(code))count(13);
  }
  let observer;
  function listen(){
    observer?.disconnect();
    window.removeEventListener('nv:journey',record);
    if(choice()!=='yes'||management.length||document.hidden)return;
    window.addEventListener('nv:journey',record);
    count(0);
    const path=location.pathname.slice(root.pathname.length);
    if(/^(?:en\/)?(?:experts|schools|clubs)\//.test(path))count(2);
    if(/^(?:cases|lab)\//.test(path) || /^en\/[^/]+\.html$/.test(path)&&document.querySelector('a[href*="from="][href*="#brief-"]'))count(1);
    if(!('IntersectionObserver' in window))return;
    const watched=new Map();
    observer=new IntersectionObserver(entries=>{
      for(const row of entries)if(row.isIntersecting)count(watched.get(row.target));
    });
    for(const [selector,code] of [['#work-title',14],['#dm-title',2],['#prices h2',3],['#rates h2',3],['.budget output',3],['#ticket .ticket-label',7]]){
      const el=document.querySelector(selector);
      if(el){watched.set(el,code);observer.observe(el)}
    }
  }
  // The invitation stays in normal document flow, away from the message and
  // payment controls. Both choices are identical in size. Ignoring it means off.
  const widgets=[];
  function widget(english,box){
    const t=(ru,en)=>english?en:ru;
    const host=document.createElement('nv-choice');
    host.lang=english?'en':'ru';
    const view=host.attachShadow({mode:'open'});
    const css=document.createElement('style');
    css.textContent=`
    :host{display:block;box-sizing:border-box;color:inherit;font:400 16px/1.35 Onest,system-ui,sans-serif;letter-spacing:-.02em;max-width:1100px;min-width:0;margin:20px auto 26px;grid-column:1/-1}
    :host([hidden]){display:none!important}
    :host([data-inset]){width:calc(100% - 36px)}
    .inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;column-gap:20px;row-gap:10px;color:#1a2017;background:#eef2e8;padding:15px 18px;border-radius:18px;text-align:left}
    :host([data-dark]){width:100%;max-width:none;margin:calc(-.38 * var(--gap,54px)) auto calc(.75 * var(--gap,54px))}
    :host([data-dark]) .inner{background:#242722;color:#f0f2eb;border:1px solid #495041}
    .copy{flex:1 1 295px;min-width:0;margin:0;text-wrap:pretty}
    strong{font-weight:540;letter-spacing:-.03em}
    .fine{display:block;font-size:14px;margin-top:3px}
    a{color:inherit;text-underline-offset:3px}
    .buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    button{appearance:none;font:inherit;font-size:14px;font-weight:510;letter-spacing:-.02em;min-height:44px;padding:6px 14px;border:1px solid #71776e;background:transparent;border-radius:24px;color:inherit;cursor:pointer}
    button:hover:not(:disabled),button[aria-pressed=true]{background:#c9e5a5;color:#192116;border-color:#6c904e}
    button:disabled{cursor:default}
    :is(a,button):focus-visible{outline:3px solid currentColor;outline-offset:3px}
    @media(max-width:640px){.buttons{width:100%}.inner{padding:14px}.copy{flex-basis:100%}button{padding-inline:6px}}
    @media print{:host{display:none}}
    `;
    const region=document.createElement('div');
    region.className='inner';
    region.setAttribute('role','group');
    region.setAttribute('aria-label',t('Статистика сайта','Site statistics'));
    const p=document.createElement('p');p.className='copy';
    const title=document.createElement('strong');
    title.setAttribute('role','status');
    const note=document.createElement('span');note.className='fine';
    const buttons=document.createElement('div');buttons.className='buttons';
    const allow=document.createElement('button'), decline=document.createElement('button');
    for(const b of [allow,decline])b.type='button';
    decline.textContent=t('Отказаться','Decline');
    allow.textContent=t('Разрешить','Allow');
    buttons.append(decline,allow);p.append(title,note);region.append(p,buttons);view.append(css,region);
    function render(status){
      const disabled=['blocked','unavailable'].includes(status);
      host.hidden=!box && !!status;
      title.textContent=status==='yes'?t('Подсчёт включён','Counting is on'):status?t('Подсчёт выключен','Counting is off'):t('Разрешить подсчёт действий?','Allow action counts?');
      if(disabled)note.textContent=status==='blocked'?t('В браузере включена защита от отслеживания.','Tracking protection is enabled in your browser.'):t('Браузер не позволяет сохранить выбор.','This browser cannot save your preference.');
      else if(box)note.textContent=t('Выбор действует в этом браузере. Его можно изменить в любое время.','You can change your choice in this browser at any time.');
      else{
        note.textContent=t('Только итоги за день, без сообщений и контактов. ','Daily totals only. No messages or contact details. ');
        const policy=document.createElement('a');policy.href=new URL('privacy.html'+t('#statistics','#statistics-en'),root).href;
        policy.textContent=t('Подробнее','Details');note.append(policy);
      }
      buttons.hidden=disabled;
      buttons.style.display=disabled?'none':'';
      for(const b of [allow,decline]){
        const on=status===(b===allow?'yes':'no');
        b.setAttribute('aria-pressed',String(on));
        b.disabled=disabled||on;
      }
      if(box){
        decline.textContent=status==='no'?t('Выключено','Off'):t('Выключить','Turn off');
        allow.textContent=status==='yes'?t('Включено','On'):t('Включить','Turn on');
      }
    }
    function choose(state,e){
      if(!e.isTrusted || blocked())return;
      try{localStorage.setItem(setting,state)}
      catch{render('unavailable');return}
      refresh();
    }
    allow.onclick=e=>choose('yes',e);
    decline.onclick=e=>choose('no',e);
    widgets.push(render);
    if(box)box.append(host);
    return host;
  }
  function refresh(){
    const status=choice();
    if(status!=='yes')try{sessionStorage.removeItem(seen)}catch{}
    widgets.forEach(render=>render(status));
    listen();
  }
  if(management.length){
    management.forEach(box=>widget(box.lang==='en',box));
  }else if(!choice()){
    const host=widget(document.documentElement.lang==='en');
    const landing=document.querySelector('.work-heading');
    if(landing){
      host.setAttribute('data-dark','');
      const topCase=document.querySelector('.work-grid .project[data-id="astroday"]');
      // Respect the first portfolio cover. Keep the invitation in normal flow.
      if(topCase){
        topCase.after(host);
        host.dispatchEvent(new CustomEvent('nv:invite',{bubbles:true}));
      }else landing.after(host);
    }else{
      host.setAttribute('data-inset','');
      const first=document.querySelector('.nl-hero,main article > header,.budget,main > .cover');
      const caseStory=document.querySelector('main > .front + #story');
      const foot=document.querySelector('body > footer,main > footer');
      if(caseStory)caseStory.after(host);
      else if(first)first.after(host);
      else if(foot)foot.before(host);
      else document.body.append(host);
    }
  }
  window.addEventListener('storage',e=>{if(e.key===setting||e.key===null)refresh()});
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
  document.addEventListener('visibilitychange',listen);
  refresh();
})();
