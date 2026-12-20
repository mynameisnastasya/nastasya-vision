(() => {
  'use strict';
  const film=document.querySelector('.film video');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const frame=film.closest('.film');
  const eye=film.parentElement;
  const player=document.createElement('dialog');
  let presentation=null, active=false, automatic=!reduce.matches&&!navigator.connection?.saveData;
  // Keep user pauses across scrolling, dialog changes and background tabs.
  const visible=()=>!document.hidden&&!presentation&&(player.open||(active&&!document.querySelector('dialog[open]')));
  function playback(){
    if(!visible())film.pause();
    else if(automatic)film.play().catch(()=>{});
  }
  film.addEventListener('pause',()=>{
    if(film.paused&&visible())automatic=false;
  });
  film.addEventListener('play',()=>{automatic=true});
  const watch=new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;playback();
  });
  watch.observe(eye);
  document.addEventListener('visibilitychange',playback);
  document.querySelector('.sheet')?.addEventListener('toggle',playback);
  reduce.addEventListener('change',()=>{
    automatic=!reduce.matches&&!navigator.connection?.saveData;
    if(!automatic)film.pause();
    else playback();
  });

  // Enhance the existing video only if the native modal is available.
  if(typeof player.showModal==='function'){
    const toggle=frame.querySelector('.film-toggle'), bar=document.createElement('div');
    bar.className='film-tools';
    bar.innerHTML=`
      <input class="film-seek" type="range" min="0" step=".1" value="0" aria-label="Позиция видео" disabled>
      <span class="film-time"></span>
      <button class="film-expand" type="button" aria-haspopup="dialog" aria-label="Развернуть видео на весь экран">На весь экран
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>
      </button>`;
    const seek=bar.querySelector('input'),time=bar.querySelector('.film-time'),expand=bar.querySelector('button');
    bar.prepend(toggle);
    frame.append(bar);
    toggle.hidden=false;
    film.controls=false;
    function label(){
      toggle.classList.toggle('stopped',film.paused);
      toggle.setAttribute('aria-label',film.paused?'Воспроизвести видео':'Приостановить видео');
    }
    const stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
    function sync(){
      if(!Number.isFinite(film.duration)||!film.duration)return;
      const now=film.currentTime;
      // Some static servers do not support byte ranges. There the bar is display-only.
      seek.disabled=!film.seekable.length||!film.seekable.end(film.seekable.length-1);
      seek.max=film.duration;
      seek.value=now;
      seek.style.setProperty('--progress',100*now/film.duration+'%');
      time.textContent=stamp(now)+' / '+stamp(film.duration);
      seek.setAttribute('aria-valuetext',stamp(now)+' из '+stamp(film.duration));
    }
    film.addEventListener('play',label);
    film.addEventListener('pause',label);
    film.addEventListener('timeupdate',sync);
    film.addEventListener('durationchange',sync);
    film.addEventListener('canplay',sync);
    toggle.onclick=()=>film.paused?film.play().catch(()=>{}):film.pause();
    seek.oninput=()=>{film.currentTime=seek.valueAsNumber;sync()};
    label();sync();

    player.className='film-player';
    player.setAttribute('aria-label',film.getAttribute('aria-label'));
    player.innerHTML=`<div class="film-player-head">
      <span></span>
      <button class="film-close" type="button" autofocus>Закрыть
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>
      </button>
    </div>`;
    player.querySelector('span').textContent=document.querySelector('.dock-all b').textContent;
    document.body.append(player);
    // Keep one stream and the exact playhead. Older browsers pause on reparenting.
    function moveFilm(target){
      const playing=!film.paused;
      if(target.moveBefore)target.moveBefore(film,null);
      else target.append(film);
      film.controls=target===player;
      if(playing&&film.paused)film.play().catch(()=>{});
    }
    function open(){
      if(player.open)return;
      player.showModal();
      moveFilm(player);
    }
    expand.onclick=open;
    eye.addEventListener('click',open);
    player.querySelector('button').onclick=()=>player.close();
    // A separate, on-demand vertical cut can share the accessible player.
    const reel=document.querySelector('.reel-link');
    if(reel){
      reel.setAttribute('aria-haspopup','dialog');
      reel.addEventListener('click',event=>{
        if(event.ctrlKey||event.altKey||event.metaKey||event.shiftKey||player.open)return;
        event.preventDefault();
        presentation=document.createElement('video');
        presentation.controls=true;
        presentation.playsInline=true;
        presentation.src=reel.href;
        presentation.setAttribute('aria-label','Видеопрезентация каталога L’YUB');
        player.setAttribute('aria-label',presentation.getAttribute('aria-label'));
        player.querySelector('span').textContent='L’YUB · Reels';
        player.append(presentation);
        player.showModal();
        film.pause();
        presentation.play().catch(()=>{});
      });
    }
    player.addEventListener('close',()=>{
      if(presentation){
        presentation.pause();
        presentation.removeAttribute('src');
        presentation.load();
        presentation.remove();
        presentation=null;
        player.querySelector('span').textContent=document.querySelector('.dock-all b').textContent;
        player.setAttribute('aria-label',film.getAttribute('aria-label'));
        reel.focus({preventScroll:true});
        playback();
        return;
      }
      moveFilm(eye);
      expand.focus({preventScroll:true});
      sync();
    });
  }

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

  const dialog=document.querySelector('.zoom');
  if(typeof dialog.showModal!=='function')return;
  const inner=dialog.querySelector('.inner');
  document.querySelectorAll('.view').forEach(view=>{
    view.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      const large=view.querySelector('img').cloneNode();
      large.removeAttribute('srcset');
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
