(() => {
  'use strict';
  const {$,all,pad,group,animate,textFile}=Studio;
  const durations=[10,900,1500,300];
  const log=[];
  const title=document.title;
  let mode=2,total=durations[mode]*1000,left=total,deadline=0,timer=0;
  const clock=value=>pad(Math.floor(value/60))+':'+pad(value%60);
  function display(){
    const done=left<=0;
    const value=clock(Math.ceil(left/1000));
    if($('.clock').textContent!==value)$('.clock').textContent=value;
    document.title=timer?value+' · Puff':done?'Готово! · Puff':title;
    $('.progress').style.strokeDashoffset=100*left/total;
    $('#reset').disabled=left===total&&!timer;
    document.body.classList.toggle('running',!!timer);
    all('.presets button').forEach(b=>b.disabled=!!timer||left>0&&left<total);
    $('#task').readOnly=!!timer||left>0&&left<total;
    const message=done?mode===3?'Как вы?':'Получилось!':timer?mode===3?'Отдыхаем':'Я рядом':left<total?'Я подожду':mode===3?'Выдохнем?':'С чего начнём?';
    if($('.bubble').textContent!==message)$('.bubble').textContent=message;
    $('#run').textContent=timer?'Пауза':done?'Ещё раз':left<total?'Продолжить':'Начать';
  }
  function record(){
    const date=new Date();
    const goal=$('#task').value.trim()||(mode===3?'Перерыв':'Фокус');
    const time=date.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
    const duration=total<60000?'10 сек':total/60000+' мин';
    const label=duration+' · '+time;
    log.unshift(date.toLocaleDateString('ru')+' '+time+' — '+goal+' ('+duration+')');
    const item=document.createElement('li');
    const task=document.createElement('strong');task.textContent=goal;
    const elapsed=document.createElement('span');elapsed.textContent=label;
    item.append(task,elapsed);
    $('#done').prepend(item);
    $('#count').textContent=log.length;
    $('#intro').hidden=true;
    $('#download').hidden=false;
    animate($('.portrait'),[{scale:.95},{scale:1.045,offset:.45},{scale:1}],440);
  }
  function stop(){
    clearInterval(timer);timer=0;
  }
  function tick(){
    if(!timer)return;
    left=Math.max(0,deadline-Date.now());
    if(!left){stop();record()}
    display();
  }
  function reset(){
    stop();
    total=durations[mode]*1000;left=total;
    display();
  }
  group('.presets button',i=>{
    if(i===3||mode===3)$('#task').value='';
    mode=i;
    $('#task').placeholder=mode===3?'Например, размяться':'Например, разобрать почту';
    reset();
    animate($('.clock'),[{scale:.97,opacity:.6},{scale:1,opacity:1}],250);
  });
  $('#run').onclick=()=>{
    if(timer){tick();stop();display();return}
    if(left<=0)left=total;
    deadline=Date.now()+left;
    timer=setInterval(tick,200);
    display();
  };
  $('#reset').onclick=reset;
  $('#download').onclick=()=>textFile('Puff · Мои сеансы\n\n'+log.join('\n'),'puff.txt');
  document.addEventListener('visibilitychange',tick);
  display();
})();
