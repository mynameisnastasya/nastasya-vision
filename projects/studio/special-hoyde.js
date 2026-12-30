(() => {
  'use strict';
  const {$,all,fmt,textFile,pad}=Studio;
  const heights=[119,97,100,74,60,69,63,38,39,19,3,35,30,64,84];
  const points=heights.map((h,i)=>[i*30,h]);
  const pos=$('#km'),speed=$('#pace'),tour=$('#tour');
  const decimal=value=>value.toFixed(1).replace('.',',');
  const hours=minutes=>Math.floor(minutes/60)+' ч '+pad(minutes%60)+' мин';
  $('.line').setAttribute('points',points.join(' '));
  $('.area').setAttribute('d','M0,128L'+points.join(' ')+'L420,128Z');
  const climb=position=>points.slice(1).reduce((sum,[x,y],i)=>{
    const fraction=Studio.clamp((position-(x-30))/30,0,1);
    return sum+Math.max(0,heights[i]-y)*9*fraction;
  },0);
  $('#climb').textContent=fmt(climb(420))+' м';
  function calculate(){
    const pace=speed.valueAsNumber;
    const minutes=distance=>Math.round(60*(distance/50/pace+climb(distance)/600));
    const total=minutes(420),until=minutes(pos.valueAsNumber);
    $('#speed').value=decimal(pace)+' км/ч';
    speed.setAttribute('aria-valuetext',$('#speed').value);
    $('#until').textContent=hours(until);
    $('#rest').textContent=hours(total-until);
    $('#duration').textContent=hours(total);
  }
  function paint(){
    const distance=pos.valueAsNumber;
    const i=Math.min(13,Math.floor(distance/30)),f=distance/30-i;
    const y=heights[i]*(1-f)+heights[i+1]*f;
    $('.travel').setAttribute('points',points.slice(0,i+1).join(' ')+` ${distance},${y}`);
    const line=$('.markline');
    line.setAttribute('x1',distance);line.setAttribute('x2',distance);line.setAttribute('y1',y);
    const marker=$('.cursor');
    marker.style.left=(distance+6)*100/432+'%';marker.style.top=(y+8)*100/140+'%';
    $('#elevation').value=fmt(Math.round(2174-y*9))+' м';
    $('#current').value=decimal(distance/50)+' км';
    $('#remaining').value=decimal((420-distance)/50)+' км';
    pos.setAttribute('aria-valuetext',$('#current').value+', высота '+$('#elevation').value);
    all('.points button').forEach(b=>b.classList.toggle('selected',Number(b.dataset.at)===distance));
    calculate();
  }
  let timer=0;
  function stop(){
    clearInterval(timer);timer=0;
    tour.textContent=pos.value==='420'?'Ещё раз':'Обзор маршрута';
  }
  all('.points button').forEach(b=>b.onclick=()=>{pos.value=b.dataset.at;stop();paint()});
  pos.oninput=()=>{stop();paint()};
  speed.oninput=calculate;
  tour.onclick=()=>{
    if(timer){stop();return}
    if(pos.value==='420')pos.value=0;
    tour.textContent='Пауза';
    timer=setInterval(()=>{
      pos.valueAsNumber++;paint();
      if(pos.value==='420')stop();
    },55);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  $('#save').onclick=()=>{
    stop();
    const read=id=>$('#'+id).textContent;
    textFile(['HØYDE · Северный гребень','8,4 км · '+read('climb')+' набора','Скорость '+read('speed'),
      'Время без остановок '+read('duration'),'','Точка '+read('current')+' / '+read('elevation'),
      'До точки '+read('until'),'До финиша '+read('rest'),'','Профиль условный. Не используйте для навигации.'].join('\n'),'hoyde.txt');
  };
  paint();
})();
