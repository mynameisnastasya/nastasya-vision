(() => {
  'use strict';
  const {$,all,pressed,pad,animate}=Studio;
  const tracks=JSON.parse($('#stories').textContent);
  const audio=$('audio'),seek=$('#seek'),play=$('#play'),list=all('.chapters button');
  const rates=[1,1.25,1.5,.75];
  const label=seconds=>Math.floor(Math.round(seconds)/60)+':'+pad(Math.round(seconds)%60);
  const times=all('.times span');
  let index=0,duration=0,bars=[],rate=0,pending=null;
  const streams=tracks.map((_,i)=>'../../lab/art/pelago-'+(i+1)+'.mp3');
  const local=new Map(),loading=new Map();
  function progress(at){
    const elapsed=Math.min(at,duration);
    times[0].textContent=label(elapsed);
    seek.value=elapsed;
    bars.forEach((bar,i)=>bar.classList.toggle('past',i/bars.length<elapsed/duration));
    seek.setAttribute('aria-valuetext',label(elapsed)+' из '+label(duration));
    $('.timeline').style.setProperty('--pos',100*elapsed/duration+'%');
  }
  function state(){
    const playing=!audio.paused&&!audio.ended;
    play.classList.toggle('playing',playing);
    play.setAttribute('aria-label',playing?'Пауза':'Слушать');
  }
  function fail(){state();$('#notice').textContent='Звук не загрузился. Попробуйте ещё раз или прочитайте текст записи.'}
  function start(){
    $('#notice').textContent='';
    if(audio.error)audio.load();
    if(audio.ended)audio.currentTime=0;
    audio.play().catch(error=>{if(error.name!=='AbortError')fail()});
  }
  function select(i,resume=!audio.paused){
    index=(i+tracks.length)%tracks.length;
    const track=tracks[index];
    $('#chapter').textContent='Запись '+pad(index+1)+' / '+pad(tracks.length);
    $('#name').textContent=track.name;
    $('#transcript p').textContent=track.text;
    $('#notice').textContent='';
    const wave=$('#wave');wave.replaceChildren();
    bars=track.amps.map(n=>{
      const bar=document.createElement('i');
      bar.style.height=Math.round(n*n/100)+'%';wave.append(bar);
      return bar;
    });
    duration=track.duration;pending=null;
    seek.max=duration;times[1].textContent=label(duration);
    list.forEach((b,k)=>pressed(b,k===index));
    progress(0);
    audio.src=local.get(index)||streams[index];
    audio.playbackRate=rates[rate];
    if(resume)start();
    state();
  }
  play.onclick=()=>audio.paused?start():audio.pause();
  $('#prev').onclick=()=>select(index-1);
  $('#next').onclick=()=>select(index+1);
  $('#speed').onclick=()=>{
    rate=(rate+1)%rates.length;
    audio.defaultPlaybackRate=audio.playbackRate=rates[rate];
    $('#speed').textContent=String(rates[rate]).replace('.',',')+'×';
    $('#speed').setAttribute('aria-label','Скорость воспроизведения '+rates[rate]);
  };
  $('#text').onclick=()=>{
    const box=$('#transcript');
    box.hidden=!box.hidden;
    $('#text').setAttribute('aria-expanded',String(!box.hidden));
    if(!box.hidden){box.scrollIntoView({block:'nearest'});animate(box,[{opacity:.3},{opacity:1}])}
  };
  list.forEach((b,i)=>b.onclick=()=>{
    if(i!==index)select(i,true);
    else if(audio.paused)start();else audio.pause();
    $('#use').scrollIntoView({block:'center'});play.focus({preventScroll:true});
  });
  // On hosts without HTTP range support the playable interval can stay at [0, 0].
  // Use a seekable, same-origin file only if the visitor actually moves the cursor.
  function applySeek(){
    if(pending===null||!audio.readyState)return;
    if(!pending||audio.src.startsWith('blob:')||audio.seekable.length&&audio.seekable.end(0)>=pending){
      audio.currentTime=pending;pending=null;
      return;
    }
    const which=index;
    if(loading.has(which))return;
    loading.set(which,fetch(streams[which],{cache:'force-cache'})
      .then(response=>{
        if(!response.ok)throw new Error('Audio unavailable');
        return response.blob();
      })
      .then(file=>{
        const url=URL.createObjectURL(file);
        local.set(which,url);
        if(which!==index||pending===null)return;
        const resume=!audio.paused;
        audio.src=url;
        audio.playbackRate=rates[rate];
        if(resume)start();
      })
      .catch(()=>{
        if(which!==index)return;
        pending=null;progress(audio.currentTime);
        $('#notice').textContent='Перемотка недоступна. Можно слушать с начала или прочитать текст.';
      })
      .finally(()=>loading.delete(which)));
  }
  seek.oninput=()=>{
    pending=seek.valueAsNumber;
    progress(pending);
    applySeek();
  };
  audio.onloadedmetadata=()=>{
    if(audio.duration>0&&Number.isFinite(audio.duration)){
      duration=audio.duration;
      seek.max=duration;
      times[1].textContent=label(duration);
    }
    applySeek();
    progress(pending??audio.currentTime);
  };
  audio.ontimeupdate=()=>progress(pending??audio.currentTime);
  audio.onplay=audio.onpause=audio.onended=state;
  audio.onerror=fail;
  select(0,false);
})();
