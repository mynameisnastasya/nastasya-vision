/* Small shared helpers, all processing stays in the browser. */
const Studio = (() => {
  'use strict';
  const $ = (q,scope=document) => scope.querySelector(q);
  const all = (q,scope=document) => Array.from(scope.querySelectorAll(q));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fmt = number => number.toLocaleString('ru-RU');
  const pad = val => String(val).padStart(2,'0');
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  const pressed = (el,value) => el.setAttribute('aria-pressed',String(!!value));
  function group(selector, select){
    const buttons=all(selector);
    function set(index){
      buttons.forEach((b,i) => pressed(b,i===index));
    }
    buttons.forEach((button,index)=>{
      button.addEventListener('click',()=>{
        set(index);
        select(index,button);
      });
    });
    return set;
  }
  function animate(el,frames,duration=340){
    if (!reduced.matches && el?.animate) return el.animate(frames,{duration,easing:'cubic-bezier(.2,.7,.18,1)'});
  }
  let timer;
  function flash(text){
    const message=$('.flash');
    clearTimeout(timer);
    message.textContent=text;
    message.classList.add('on');
    timer=setTimeout(()=>message.classList.remove('on'),2900);
  }
  function save(blob,file){
    if (!blob){flash('Не удалось создать файл. Попробуйте ещё раз.');return}
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.download=file;
    anchor.href=url;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function textFile(text,file,type='text/plain'){
    save(new Blob([text],{type:type+';charset=utf-8'}),file);
  }
  function picture(canvas,file){
    try{
      canvas.toBlob(blob=>save(blob,file),'image/png');
    }catch{
      flash('Для сохранения картинки откройте страницу на сайте.');
    }
  }
  function canvas(w,h){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    const ctx=c.getContext('2d');
    ctx.imageSmoothingQuality='high';
    return ctx;
  }
  function showModal(dialog){
    if (!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    animate(dialog,[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],240);
  }
  all('dialog').forEach(d=>{
    d.addEventListener('click',e=>{
      if(e.target.closest('[data-close]')){d.close();return}
      if(e.target!==d)return;
      const r=d.getBoundingClientRect();
      if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)d.close();
    });
  });
  // Let visitors return to the controls with their keyboard, too.
  all('a[href^="#"]').forEach(a=>{
    const el=document.getElementById(a.hash.slice(1));
    if(el && !el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  });
  return {$,all,reduced,fmt,pad,clamp,pressed,group,animate,flash,save,textFile,picture,canvas,showModal};
})();

// Keep the credit linked to the same edition of the portfolio. No storage.
(() => {
  if(!document.referrer)return;
  const from=new URL(document.referrer);
  if(from.origin!==location.origin || !/\/en(?:\.html|\/[a-z0-9-]+\.html|\/(?:guides|services)\/[^/]+\.html)$/.test(from.pathname))return;
  const credit=document.querySelector('footer a[href*="/lab/"]');
  if(!credit)return;
  const dest=new URL(credit.href);
  if(dest.origin!==location.origin)return;
  dest.pathname=dest.pathname.replace('/lab/','/en/');
  credit.href=dest.href;
  credit.textContent='Design · Nastasya';
  credit.lang='en';
  credit.hreflang='en';
})();
