import {start, step, view, clock, summary, sheet} from './engine.mjs';

const $=q=>document.querySelector(q);
const icons={
  left:'M20 12H4m7-7-7 7 7 7',out:'M5 19 19 5M6 5h13v13',right:'M4 12h16m-7-7 7 7-7 7',
  clap:'M3 10h18v10H3zM3 10 2 6l18-4 1 4zM6 5l4 3M12 4l4 3M8 10l-2 4m8-4-2 4m8-4-2 4M3 14h18',
  photo:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  ceramics:'M3 10h18q0 7-7 9v2h-4v-2q-7-2-7-9M8 7c-1-2 1-2 0-4m4 4c-1-2 1-2 0-4m4 4c-1-2 1-2 0-4',
  interior:'M5 10V5Q5 3 8 3h8q3 0 3 2v5M5 20v1m14-1v1M3 18v-6a2 2 0 1 1 4 0v2h10v-2a2 2 0 1 1 4 0v6H3Z',
  cafe:'M3 7h14v5q0 6-7 6t-7-6zm14 1h2q3 0 3 3t-5 3M2 21h16M7 2v2m4-2v2',
  travel:'m2 10 19-8-7 20-4-9-8-3Zm8 3L21 2',
  sport:'M3 9v6m3-9v12m12-12v12m3-9v6M1 12h2m3 0h12m3 0h2',
  edit:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',check:'m4 12 5 5L20 6',
  play:'M6 3l14 9-14 9z',pause:'M6 3h4v18H6zm8 0h4v18h-4z',
  prev:'M6 5v14m12-14L8 12l10 7z',next:'M18 5v14M6 5l10 7-10 7z',
  save:'M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5',
  copy:'M8 8h12v13H8zM4 16V3h11',
  reset:'M3 5v6h6m-6 0a9 9 0 1 1 2 7'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(n)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(2,'0');
const themes=['photo','ceramics','interior','cafe','travel','sport'];
const strip=['film0','clay','interior','street0','film3','street3'];
const labels=['Портрет','Глина','Гостиная','Терраса','Море','Велосипед'];
const player=$('.player'),thread=$('#thread'),reel=$('.reel'),track=$('#progress');
let state=start(), shots=[], elapsed=0, running=false, origin=0, animation=0, active=-1, toast;
reel.innerHTML=strip.map((image,i)=>'<button data-frame="'+i+'" aria-label="'+labels[i]+'"><img src="../../web/'+image+'.webp" alt=""><span>'+pad(i+1)+'A</span></button>').join('');
function changePhoto(i){
  const hero=$('#hero');
  if(hero.dataset.index===String(i))return;
  hero.dataset.index=i;
  $('#frame-number').textContent=pad(i+1)+'A';
  $('#frame-title').textContent=labels[i];
  hero.src='../../web/'+strip[i]+'.webp';
  [...reel.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.animate([{opacity:.2},{opacity:1}],{duration:400,easing:'ease-out'});
}
reel.onclick=e=>{
  const b=e.target.closest('button');
  if(b)changePhoto(+b.dataset.frame);
};
changePhoto(0);
function notify(text){
  clearTimeout(toast);
  $('.status').textContent=text;
  toast=setTimeout(()=>$('.status').textContent='',2800);
}
function perform(id,text){
  const old=state;
  state=step(state,id,text);
  if(id==='restart'||(old.at===0&&themes.includes(id)))changePhoto(Math.max(0,themes.indexOf(id)));
  const wasLine=old.line!=null;
  if((state.at<4&&old.at===4)||id==='restart'||(old.at===3&&state.at===4))elapsed=0;
  render();
  if(old.at<4&&state.at===4&&window.scrollY>0)window.scrollTo(0,0);
  if(wasLine&&state.line==null)$('#shot'+old.line)?.scrollIntoView({block:'nearest'});
}
function option(b,num){
  const simple=['back','cancel','new'].includes(b.id);
  const p=themes.includes(b.id)?icon(b.id):simple?icon('left'):state.at===3?'':'<small>'+pad(num+1)+'</small>';
  return '<button data-id="'+b.id+'" class="'+(simple?'plain':'choice')+'">'+p+esc(b.text)+'</button>';
}
function conversation(v){
  const current=state.at, simple=current===4, editing=state.editing;
  const history=summary(state).slice(0,current);
  const tags=['Тема','Цель','Сюжет','Длина'];
  const progress=simple?'':'<div class="steps">'+tags.map((t,i)=>'<button data-id="edit'+i+'" '+(i>=current?'disabled':'')+' class="'+(i<=current?'lit':'')+'">'+pad(i+1)+' / '+t+'</button>').join('')+'</div>';
  const transcript=history.length&&!simple?'<div class="history">'+history.map((b,i)=>'<button data-id="'+b.id+'" aria-label="Изменить '+tags[i]+', '+esc(b.text)+'">'+esc(b.text)+icon('edit')+'</button>').join('')+'</div>':'';
  const message='<div class="message"><span class="director">'+icon('clap')+'</span><div><h2>'+esc(v.title)+'</h2><p>'+esc(v.body)+'</p></div></div>';
  const answer=v.rows.flat();
  const choices=answer.filter(b=>!['cancel','back'].includes(b.id));
  const navigation=answer.filter(b=>['cancel','back'].includes(b.id));
  const input=v.input?'<form><input aria-label="'+esc(v.input)+'" placeholder="'+esc(v.input)+'" maxlength="'+v.limit+'" required autocomplete="off" value="'+esc(state.line!=null?view({...state,line:undefined}).scenes[state.line].caption:state.custom)+'"><button aria-label="Отправить">'+icon('right')+'</button></form>':'';
  const warn=editing?'<p class="warn">Изменение параметров заменит текущие титры.</p>':'';
  return progress+transcript+'<div class="turn">'+message+'<div class="choices '+(simple?'single':'')+'">'+choices.map(option).join('')+'</div>'+input+warn+navigation.map(option).join('')+'</div>';
}
function result(){
  const tags=summary(state).map(b=>'<button data-id="'+b.id+'">'+esc(b.text)+icon('edit')+'</button>').join('');
  return '<div class="sheet"><div class="summary"><h2>Съёмочный лист</h2><button data-id="new" class="plain">'+icon('reset')+' Новый</button></div><div class="tags">'+tags+'</div>'+
    '<div class="scene-list">'+shots.map((p,i)=>'<article id="shot'+i+'"><button class="jump" data-jump="'+i+'">'+icon('play')+' '+p.range+'</button><h3>'+p.name+'</h3><p>'+esc(p.direction)+'</p><button class="caption" data-id="line'+i+'" aria-label="Изменить титр сцены '+(i+1)+'">'+icon('edit')+esc(p.caption)+'</button></article>').join('')+'</div>'+
    '<div class="download"><button id="save">'+icon('save')+' План TXT</button><button id="subs">'+icon('save')+' Титры SRT</button><button id="copy">'+icon('copy')+' Копировать</button></div></div>';
}
function render(){
  const v=view(state);
  pause();
  shots=v.scenes||[];
  const done=shots.length>0;
  document.body.classList.toggle('done',done);
  player.hidden=!done;
  $('.cover').hidden=done;
  thread.innerHTML=done?result():conversation(v);
  thread.scrollTop=0;
  if(done){
    active=-2;
    track.max=shots.at(-1).end;
    $('#total').textContent='/ '+clock(+track.max);
    $('#cuts').innerHTML=shots.slice(1).map(s=>'<i style="left:'+s.start/track.max*100+'%"></i>').join('');
    update();
  }else if(state.line!=null){
    thread.querySelector('input').select();
  }
  if(window.scrollY>0&&!done&&state.line==null)thread.scrollIntoView({block:'nearest'});
}
thread.onsubmit=e=>{e.preventDefault();perform('text',e.target.querySelector('input').value)};
thread.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.id)perform(b.dataset.id);
  else if(b.dataset.jump!=null){
    pause();
    seek(shots[+b.dataset.jump].start);
    player.scrollIntoView({block:'nearest'});
  }else if(b.id==='save'){
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob(['\uFEFF',sheet(state)],{type:'text/plain;charset=utf-8'}));
    link.download='Кадр за кадром — '+state.answers.time+' сек.txt';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }else if(b.id==='subs'){
    const timecode=sec=>new Date(sec*1000).toISOString().slice(11,23).replace('.',',');
    const captions=shots.map((shot,i)=>[
      i+1,timecode(shot.start)+' --> '+timecode(shot.end),
      shot.caption.replace(/\s+/g,' ').trim().replaceAll('-->','→')
    ].join('\r\n')).join('\r\n\r\n');
    Paper.download('kadr-'+state.answers.time+'.srt',captions+'\r\n','application/x-subrip;charset=utf-8');
  }else if(b.id==='copy')copy();
};
async function copy(){
  const text=sheet(state);
  try {await navigator.clipboard.writeText(text);notify('Сценарий скопирован')}
  catch{
    const input=document.createElement('textarea');input.value=text;input.style.position='fixed';input.style.top='0';document.body.append(input);input.select();
    try {if(!document.execCommand('copy'))throw Error();notify('Сценарий скопирован')}
    catch{notify('Копирование недоступно. Скачай файл.')}
    input.remove();
  }
}
function transport(){
  $('#play').innerHTML=running?icon('pause')+' Пауза':icon('play')+(elapsed>=+track.max?' Ещё дубль':elapsed?' Продолжить':' Начать репетицию');
}
function update(){
  const end=+track.max;
  const i=shots.findIndex(s=>elapsed<s.end);
  const idx=i<0?shots.length-1:i;
  if(active!==i){
    active=i;
    $('#take').textContent=i<0?'Репетиция окончена':'Сцена '+pad(i+1)+' / '+pad(shots.length)+' · '+shots[i].name;
    $('#cue').textContent=i<0?'Можно снимать!':shots[i].caption;
    document.querySelectorAll('article').forEach((a,k)=>a.classList.toggle('active',k===i));
    if(i>=0&&matchMedia('(min-width: 861px)').matches)$('#shot'+i).scrollIntoView({block:'nearest'});
  }
  $('#prev').disabled=elapsed===0;
  $('#next').disabled=idx===shots.length-1;
  $('#counter').textContent=clock(elapsed);
  track.value=elapsed;
  track.setAttribute('aria-valuetext',clock(elapsed));
  track.parentElement.style.setProperty('--fill',elapsed/end*100+'%');
}
function tick(){
  if(!running)return;
  elapsed=Math.min(+track.max,(performance.now()-origin)/1000);
  update();
  if(elapsed>=+track.max)pause();
  else animation=requestAnimationFrame(tick);
}
function pause(){cancelAnimationFrame(animation);running=false;transport()}
function seek(x){elapsed=x;origin=performance.now()-x*1000;update();transport()}
$('#play').onclick=()=>{
  if(running)return pause();
  running=true;
  seek(elapsed>=+track.max?0:elapsed);
  tick();
};
$('#prev').onclick=()=>seek(shots[active<0?shots.length-1:Math.max(0,active-1)].start);
$('#next').onclick=()=>seek(shots[Math.min(active+1,shots.length-1)].start);
$('#mirror').onclick=()=>{
 const active=$('#cue').classList.toggle('mirror');
 $('#mirror').setAttribute('aria-pressed',active);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()});
track.oninput=e=>seek(+e.target.value);
render();
