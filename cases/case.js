(() => {
  'use strict';
  const film=document.querySelector('.film video');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const frame=film.closest('.film');
  let active=false, automatic=!reduce.matches;
  const lifted=()=>'lifted' in frame.dataset;
  frame.addEventListener('lift',()=>playback());
  function playback(){
    if(!active||!lifted()||document.hidden||document.querySelector('dialog[open]')){
      film.pause();
    }else if(automatic)film.play().catch(()=>{});
  }
  film.addEventListener('pause',()=>{
    if(active&&lifted()&&!document.hidden&&!document.querySelector('dialog[open]'))automatic=false;
  });
  film.addEventListener('play',()=>{automatic=true});
  const watch=new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;playback();
  });
  watch.observe(film);
  document.addEventListener('visibilitychange',playback);
  reduce.addEventListener('change',()=>{
    automatic=!reduce.matches;
    if(!automatic)film.pause();
    else playback();
  });

  const switcher=document.querySelector('.switcher');
  if(switcher){
    const screens=Array.from(document.querySelectorAll('.cabinet a'));
    const buttons=Array.from(switcher.children);
    switcher.hidden=false;
    document.querySelector('.cabinet').classList.add('interactive');
    const select=n=>{
      buttons.forEach((el,i)=>{
        el.setAttribute('aria-pressed',String(i===n));
        screens[i].hidden=i!==n;
      });
      if(!reduce.matches)screens[n].animate([{opacity:.55,translate:'0 8px'},{opacity:1,translate:'0'}],{duration:280});
    };
    buttons.forEach((el,i)=>el.onclick=()=>select(i));
    select(0);
  }

  const dialog=document.querySelector('dialog');
  if(typeof dialog.showModal!=='function')return;
  const inner=dialog.querySelector('.inner');
  document.querySelectorAll('.view').forEach(view=>{
    view.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      const large=view.querySelector('img').cloneNode();
      large.loading='eager';
      inner.classList.toggle('landscape',view.classList.contains('wide'));
      inner.replaceChildren(large);
      dialog.showModal();
      inner.scrollLeft=0;
      playback();
    });
  });
  inner.onclick=()=>dialog.close();
  dialog.onclose=()=>{inner.replaceChildren();playback()};
})();
