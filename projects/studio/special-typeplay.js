(() => {
  'use strict';
  const {$,group,reduced,picture}=Studio;
  const poster=$('#poster'),c=poster.getContext('2d',{alpha:false});
  const input=$('#word'),speed=$('#rate');
  const palettes=[['#dcff38','#171811','#222bf4'],['#1923de','#fff4de','#a4ff89'],['#ffc3dd','#970d38','#e23923']];
  let phase=.7,palette=0,effect=0,playing=!reduced.matches,visible=false,frame=0,last=0;
  let letters=[];
  // Read glyph bounds once for each edit. Cyrillic letters may have overshoot or descenders.
  function measure(){
    const text=input.value.trim().toUpperCase()||'ВОЛНА';
    $('#length').textContent=input.value.length+'/10';
    poster.setAttribute('aria-label','Постер со словом '+text);
    c.font='400 215px "Dela Gothic One",sans-serif';
    c.textAlign='left';
    c.textBaseline='alphabetic';
    letters=Array.from(text).map(letter=>{
      const m=c.measureText(letter);
      return {letter,offset:m.actualBoundingBoxLeft,top:m.actualBoundingBoxAscent,w:Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h:Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)};
    });
    draw();
  }
  function draw(){
    const [paper,ink,spot]=palettes[palette];
    c.fillStyle=paper;c.fillRect(0,0,1080,1350);
    const stride=1040/letters.length;
    for(let row=0;row<6;row++){
      c.fillStyle=row===1||row===4?spot:ink;
      const skew=effect===1?Math.sin(phase+row*1.33)*.44:0;
      const shift=Math.abs(skew)*215;
      const width=(1040-shift)/letters.length;
      letters.forEach((m,i)=>{
        if(!m.letter.trim())return;
        const boundary=j=>{
          const normal=20+j*1310/6;
          if(!j||j===6)return normal;
          if(effect===0)return normal+77*Math.sin(phase+j*1.14+i*.85);
          if(effect===2)return normal+81*Math.sin(phase+j*1.56);
          return normal;
        };
        const y=boundary(row),height=boundary(row+1)-y-8;
        const x=20+i*(effect===1?width:stride)+(skew<0?shift:0);
        c.save();c.translate(x,y);c.transform(1,0,skew,1,0,0);
        c.scale((width-7)/m.w,height/m.h);c.fillText(m.letter,m.offset,m.top);c.restore();
      });
    }
  }
  function step(t){
    if(t-last>=32){
      phase+=Math.min(55,t-last)*Number(speed.value)*.00048;
      last=t;draw();
    }
    frame=requestAnimationFrame(step);
  }
  function sync(){
    cancelAnimationFrame(frame);
    $('#pause').textContent=playing?'Пауза':'Запуск';
    if(visible&&playing&&!document.hidden){last=performance.now();frame=requestAnimationFrame(step)}
  }
  group('.motions button',i=>{effect=i;draw()});
  group('.palettes button',i=>{
    palette=i;
    document.documentElement.style.setProperty('--accent',palettes[i][i===1?2:0]);
    draw();
  });
  $('#pause').onclick=()=>{playing=!playing;sync()};
  $('#frame').onclick=()=>{playing=false;phase+=Number(speed.value)*.016;sync();draw()};
  $('#save').onclick=()=>picture(poster,'typeplay.png');
  speed.oninput=()=>$('#tempo').textContent=speed.value+' из 12';
  input.oninput=measure;
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(poster);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{if(reduced.matches){playing=false;sync()}});
  measure();sync();
  document.fonts.ready.then(measure);
})();
