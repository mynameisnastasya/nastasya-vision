(() => {
  'use strict';
  const root = new URL('art/', document.currentScript.src);
  const tracks = [{"name": "Пульс купола", "text": "Выберите одну медузу и проследите за краем её купола. Видите, как он собирается в складки, а потом плавно расправляется? Попробуйте поймать ритм. Сосчитайте три таких движения. А теперь переведите взгляд на соседнюю медузу. У неё тот же темп?", "duration": 24.97, "amps": [43, 44, 44, 80, 87, 90, 88, 83, 83, 86, 79, 71, 50, 34, 39, 84, 90, 92, 88, 82, 78, 81, 93, 88, 81, 86, 75, 43, 41, 89, 86, 93, 84, 77, 81, 90, 98, 84, 83, 64, 37, 40, 42, 42, 43, 43, 42, 87, 89, 87, 85, 93, 86, 84, 82, 77, 79, 81, 77, 35, 40, 39, 33, 31, 26, 22]},
    {"name": "Нити в воде", "text": "Посмотрите чуть ниже купола. Вниз тянутся тонкие, почти невидимые нити. Выберите одну и ведите за ней взглядом до самого кончика. Медуза уже сменила направление, а нить ещё хранит след поворота. На что похож этот рисунок в воде?", "duration": 22.472, "amps": [45, 44, 43, 97, 93, 88, 93, 88, 76, 97, 97, 96, 94, 86, 88, 91, 88, 80, 58, 39, 38, 90, 89, 93, 97, 92, 91, 92, 89, 89, 87, 82, 67, 40, 39, 40, 43, 88, 85, 87, 84, 92, 80, 93, 88, 89, 88, 85, 75, 43, 45, 45, 94, 96, 98, 90, 96, 91, 42, 43, 40, 38, 35, 30, 26, 20]},
    {"name": "Свет и тень", "text": "Задержитесь у стекла ещё на несколько секунд. Дождитесь, пока медуза проплывёт под лучом света. Сначала вспыхивает тонкий ободок. Потом свет разливается по всему куполу. Вы заметили, в какой момент медуза снова стала прозрачной?", "duration": 22.513, "amps": [40, 42, 41, 82, 90, 71, 98, 86, 85, 86, 70, 48, 37, 38, 90, 84, 88, 92, 87, 89, 83, 81, 80, 54, 40, 40, 39, 69, 88, 85, 88, 88, 87, 87, 74, 82, 90, 86, 84, 82, 84, 88, 71, 39, 40, 42, 44, 79, 82, 71, 93, 87, 78, 84, 77, 80, 85, 68, 41, 39, 36, 35, 32, 28, 26, 20]}];
  const pad = num => String(num).padStart(2,'0');
  const time = val => '0:' + pad(Math.round(val));
  const skip = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5q0-1.8 1.6-.7l9.3 6.6q1.4 1.1 0 2.2l-9.3 6.6Q5 20.8 5 19Z"/><rect x="17.5" y="4" width="2.5" height="16" rx="1.25"/></svg>';
  class PelagoPlayer extends HTMLElement {
    connectedCallback(){
      if(this.player) return;
      this.innerHTML = `
        <div class="pl-photo" aria-hidden="true"></div>
        <div class="pl-head"><span>PELAGO</span><span>Зал 04　/　Медузы</span></div>
        <div class="pl-body">
          <div aria-live="polite" aria-atomic="true"><span class="pl-counter"></span><strong class="pl-title"></strong></div>
          <div class="pl-timeline">
            <div class="pl-wave" aria-hidden="true"></div>
            <input type="range" class="pl-seek" min="0" value="0" step="0.1" aria-label="Позиция в записи">
          </div>
          <div class="pl-times" aria-hidden="true"><span>0:00</span><span></span></div>
          <div class="pl-transport">
            <button type="button" class="pl-prev" aria-label="Предыдущая запись">${skip}</button>
            <button type="button" class="pl-start" aria-label="Слушать"><svg width="34" height="34" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M8 6Q8 3 11 4.6L26 14q3 2 0 4L11 27.4Q8 29 8 26Z"/>
              <path d="M8 6h5v20H8ZM19 6h5v20h-5Z"/></svg></button>
            <button type="button" class="pl-next" aria-label="Следующая запись">${skip}</button>
          </div>
          <div class="pl-notice" role="status"></div>
          <details class="pl-copy"><summary>Текст записи</summary><p></p></details>
          <audio preload="metadata"></audio>
        </div>`;
      const el=q=>this.querySelector(q), audio=this.player=el('audio'), slider=el('input');
      const list=this.closest('.sample')?.querySelector('.pl-index');
      let index=0, duration=0;
      function display(at){
        el('.pl-times span').textContent=time(at);
        slider.value=at;
        el(".pl-wave").querySelectorAll("i").forEach((bar,i,bars)=>bar.style.backgroundColor=i/bars.length<at/duration?"#ffbc93":"");
        slider.setAttribute('aria-valuetext',time(at)+' из '+time(duration));
        el('.pl-timeline').style.setProperty('--pos',(100*at/duration)+'%');
      }
      const state=()=>{
        const playing=!audio.paused && !audio.ended;
        this.classList.toggle('pl-sounding',playing);
        el('.pl-start').setAttribute('aria-label',playing?'Пауза':'Слушать');
      };
      const play=()=>{
        el('.pl-notice').textContent='';
        if(audio.error)audio.load();
        audio.play().catch(err=>{
          if(err.name!=='AbortError') {
            el('.pl-notice').textContent='Звук не загрузился. Попробуйте ещё раз или откройте текст.';
            state();
          }
        });
      };
      const select=(id, resume=!audio.paused)=>{
        index=(id+tracks.length)%tracks.length;
        this.dataset.track=index+1;
        const clip=tracks[index];
        el('.pl-counter').textContent='Запись '+pad(index+1)+'  /  '+pad(tracks.length);
        el('.pl-title').textContent=clip.name;
        el('.pl-copy p').textContent=clip.text;
        el('.pl-notice').textContent='';
        el('.pl-wave').innerHTML=clip.amps.map(n=>'<i style="height:'+Math.round(n*n/100)+'%"></i>').join('');
        duration=clip.duration;
        slider.max=duration;
        el('.pl-times span:last-child').textContent=time(duration);
        display(0);
        audio.src=new URL('pelago-'+(index+1)+'.mp3',root).href;
        if(list)Array.from(list.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
        if(resume)play();
        state();
      };
      if(list){
        tracks.forEach((item,i)=>{
          const button=document.createElement('button');
          button.type='button';
          button.innerHTML='<span>'+pad(i+1)+'</span> '+item.name+' <span>'+time(item.duration)+'</span>';
          button.onclick=()=>select(i,true);
          list.append(button);
        });
      }
      audio.ontimeupdate=()=>display(audio.currentTime);
      audio.onloadedmetadata=()=>{
        if(Number.isFinite(audio.duration) && audio.duration>0){
          duration=audio.duration;
          slider.max=duration;
          display(audio.currentTime);
        }
      };
      audio.onplay=audio.onpause=audio.onended=state;
      slider.onkeydown=e=>e.stopPropagation();
      slider.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true});
      slider.oninput=()=>{
        audio.currentTime=Number(slider.value);
        display(audio.currentTime);
      };
      el('.pl-start').onclick=()=>audio.paused?play():audio.pause();
      el('.pl-next').onclick=()=>select(index+1);
      el('.pl-prev').onclick=()=>select(index-1);
      select(0,false);
    }
    disconnectedCallback(){this.player?.pause()}
  }
  customElements.define('pelago-player',PelagoPlayer);
  const page=document.querySelector('body.pelago-case');
  if(!page) return;
  const dialog=page.querySelector('dialog');
  page.querySelector('#zoom').onclick=()=>{dialog.showModal();dialog.scrollTo(0,0)};
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  page.querySelector('a[href="#demo"]').addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    history.replaceState(history.state,'','#demo');
    page.querySelector('#demo').scrollIntoView({block:'start'});
    page.querySelector('.pl-start').focus({preventScroll:true});
  });
  page.querySelector('.back').onclick=e=>{
    if(history.length>1&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&document.referrer.split('#')[0]===new URL('../',location.href).href){e.preventDefault();history.back()}
  };
  window.addEventListener('pagehide',()=>page.querySelector('audio')?.pause());
})();
