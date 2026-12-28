// Only known source names and short editorial codes can reach the draft.
// No cookies, external requests, referrer, or storage of answers.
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
    }
  };
})();

// Event hooks for a future consent-aware measurement adapter. They are local
// only. Keep drafts, budget, quiz answers and arbitrary URL strings out.
(() => {
  const allowed=new Set(['home','case','solution','prices','check_start','check_result','brief_start','demo_step','case_video','open_draft','copy_draft','sent_by_visitor','consultation','contact']);
  const variants=new Set(['astroday','liza','yulia','tg','wa','mail','day','access','verify','switch','checkout','cancel','success','expire','experts','schools','clubs','audit','landing','sitebiz','website','store','bot','crm','app','business','product','ios','mobile','care','duo','catalog','dashboard','suite']);
  window.nvEvent=(name,variant)=>{
    if(!allowed.has(name))return;
    const detail={name,language:document.documentElement.lang==='en'?'en':'ru'};
    if(variants.has(variant))detail.variant=variant;
    window.dispatchEvent(new CustomEvent('nv:journey',{detail}));
  };
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a)return;
    if(a.closest('.messengers,.email-action'))window.nvEvent('contact');
    if(a.origin!==location.origin)return;
    const parts=a.pathname.split('/').filter(Boolean);
    const page=parts.at(-1)?.replace('.html','');
    if(['experts','clubs','schools'].includes(page))window.nvEvent('solution',page);
    if(['astroday','yulia','liza'].includes(page)&&a.pathname!==location.pathname)window.nvEvent('case',page);
    if(a.hash.startsWith('#price'))window.nvEvent('prices',a.hash.slice(7));
    if(a.hash.startsWith('#brief'))window.nvEvent('consultation',a.hash.slice(7));
  },{capture:true});
  if(document.querySelector('#work'))window.nvEvent('home');
})();
