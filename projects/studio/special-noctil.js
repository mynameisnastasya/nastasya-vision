(() => {
  'use strict';
  const { $,all,group,clamp,canvas,picture }=Studio;
  const board=$('.board'),lens=$('.lens'),zoom=$('#zoom');
  const points=[[9,36],[68,39],[38,68]];
  const hints=['Светлые точки идут вдоль тёмного края.','Тёмные линии делят синюю поверхность на небольшие участки.','Обратите внимание на зернистый узор у нижнего края.'];
  let x=9,y=36,mode=0;
  function aim(a,b){
    const r=board.getBoundingClientRect(),d=lens.offsetWidth;
    if(!r.width)return;
    x=clamp(a,3,97);y=clamp(b,4,96);
    const k=zoom.valueAsNumber;
    // Keep the lens inside the available width, including on a phone.
    const left=clamp(r.width*x/100,d/2,r.width-d/2);
    const top=clamp(r.height*y/100,d/2,r.height-d/2);
    Object.assign(lens.style,{
      left:left+'px',top:top+'px',
      backgroundSize:r.width*k+'px auto',
      backgroundPosition:(d/2-r.width*k*x/100)+'px '+(d/2-r.height*k*y/100)+'px'
    });
    $('#xy').textContent='X '+Math.round(x)+' · Y '+Math.round(y);
    $('output').value='× '+k.toFixed(1).replace('.',',');
  }
  const set=group('.targets button',i=>{
    mode=i;aim(...points[i]);$('#detail').textContent=hints[i];
  });
  all('.plates a').forEach((link,i)=>link.onclick=()=>all('.targets button')[i].click());
  function manual(a,b){
    if(mode!==-1){mode=-1;set(-1);$('#detail').textContent='Свободный просмотр. Выберите любую точку на крыле.'}
    aim(a,b);
  }
  function move(e){
    const rect=board.getBoundingClientRect();
    manual((e.clientX-rect.left)*100/rect.width,(e.clientY-rect.top)*100/rect.height);
  }
  board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);move(e)};
  board.onpointermove=e=>{if(board.hasPointerCapture(e.pointerId))move(e)};
  board.onkeydown=e=>{
    const offset={ArrowUp:[0,-3],ArrowDown:[0,3],ArrowLeft:[-3,0],ArrowRight:[3,0]}[e.key];
    if(offset){e.preventDefault();manual(x+offset[0],y+offset[1])}
  };
  zoom.oninput=()=>aim(x,y);
  new ResizeObserver(()=>aim(x,y)).observe(board);
  $('.take').onclick=async()=>{
    const img=$('.insect');
    try{await img.decode()}catch{Studio.flash('Дождитесь загрузки иллюстрации.');return}
    const ctx=canvas(1200,1420), k=zoom.valueAsNumber;
    const size=img.naturalWidth*lens.offsetWidth/board.clientWidth/k;
    ctx.fillStyle='black';ctx.fillRect(0,0,1200,1420);
    ctx.drawImage(img,img.naturalWidth*x/100-size/2,img.naturalHeight*y/100-size/2,size,size,50,50,1100,1100);
    ctx.fillStyle='#daebff';ctx.font='500 84px cormorant-garamond';ctx.fillText('NOCTIL',50,1260);
    ctx.font='36px Onest';ctx.fillText('Синий морфо  /  '+(mode<0?'Фрагмент':all('.targets button')[mode].textContent),50,1350);
    ctx.textAlign='right';ctx.fillText($('#xy').textContent,1145,1350);
    picture(ctx.canvas,'noctil.png');
  };
  aim(...points[0]);
})();
