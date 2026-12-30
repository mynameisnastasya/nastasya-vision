(() => {
  'use strict';
  const {$,all,group,pressed,canvas,picture}=Studio;
  const patterns=['100010000010001010101010','100101000010001011011011','100100100010010110101101'];
  const names=['Бочка','Малый','Хай-хэт'],rowEnabled=[true,true,true];
  const padButtons=[],marks=[],trackButtons=[];
  const grid=$('.sequencer'),tempo=$('#bpm'),swing=$('#swing');
  let pattern=[],ctx,timer,step=0,playing=false;
  function draw(){
    padButtons.forEach((button,id)=>pressed(button,pattern[id]));
    trackButtons.forEach((button,lane)=>pressed(button,rowEnabled[lane]));
  }
  function select(value){
    pattern=Array.from({length:24},(_,i)=>value[i]==='1');
    rowEnabled.fill(true);draw();
  }
  const choose=group('.patterns button',i=>select(patterns[i]));
  grid.innerHTML='<span class="spacer"></span>';
  for(let i=1;i<=8;i++){
    const marker=document.createElement('span');marker.textContent=i;marks.push(marker);grid.append(marker);
  }
  names.forEach((name,lane)=>{
    const btn=document.createElement('button');
    btn.textContent=name;
    btn.className='track';
    btn.title='Включить или выключить дорожку';
    btn.onclick=()=>{rowEnabled[lane]=!rowEnabled[lane];draw()};
    grid.append(btn);trackButtons.push(btn);
    for(let i=0;i<8;i++){
      const pad=document.createElement('button'),id=lane*8+i;
      pad.className='pad';
      pad.setAttribute('aria-label',name+', шаг '+(i+1));
      pad.onclick=()=>{pattern[id]=!pattern[id];choose(-1);draw()};
      pad.onkeydown=e=>{
        const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:8,ArrowUp:-8}[e.key];
        if(!delta)return;
        e.preventDefault();padButtons[(id+delta+24)%24].focus();
      };
      grid.append(pad);padButtons.push(pad);
    }
  });
  // The original project synthesises individual percussion hits locally.
  function hit(lane){
    const start=ctx.currentTime,gain=ctx.createGain();
    let src;
    if(lane===0){
      src=ctx.createOscillator();
      src.frequency.setValueAtTime(155,start);
      src.frequency.exponentialRampToValueAtTime(46,start+.12);
      src.connect(gain);
    }else{
      const noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.21),ctx.sampleRate);
      const channel=noise.getChannelData(0);
      for(let j=0;j<channel.length;j++)channel[j]=Math.random()*2-1;
      src=ctx.createBufferSource();src.buffer=noise;
      const filter=ctx.createBiquadFilter();
      filter.type=lane===1?'bandpass':'highpass';
      filter.frequency.value=lane===1?1400:7300;
      src.connect(filter);filter.connect(gain);
    }
    gain.gain.setValueAtTime([.27,.18,.08][lane],start);
    gain.gain.exponentialRampToValueAtTime(.0001,start+[.2,.145,.065][lane]);
    gain.connect(ctx.destination);
    src.start(start);src.stop(start+.21);
  }
  let deadline;
  function tick(){
    if(!playing)return;
    marks.forEach((m,i)=>m.classList.toggle('current',i===step));
    padButtons.forEach((p,i)=>{
      const active=i%8===step,lane=Math.floor(i/8);
      p.classList.toggle('now',active);
      if(active&&rowEnabled[lane]&&pattern[i])hit(lane);
    });
    const delay=30000/tempo.valueAsNumber*(1+(step%2?-1:1)*swing.valueAsNumber/100);
    step=(step+1)%8;
    deadline=Math.max(deadline,performance.now()-30)+delay;
    timer=setTimeout(tick,Math.max(1,deadline-performance.now()));
  }
  function stop(){
    clearTimeout(timer);playing=false;
    $('.rim').classList.remove('playing');
    $('.start').textContent='Играть';$('#status').textContent='Пауза';
    marks.forEach(m=>m.classList.remove('current'));
    padButtons.forEach(p=>p.classList.remove('now'));
  }
  async function toggle(){
    if(playing){stop();return}
    try{
      ctx??=new AudioContext();
      playing=true;await ctx.resume();
      if(!playing)return;
      $('.rim').classList.add('playing');
      $('.start').textContent='Пауза';$('#status').textContent='Играет';
      deadline=performance.now();tick();
    }catch{stop();Studio.flash('Звук недоступен в этом браузере. Схему можно сохранить.')}
  }
  $('.start').onclick=toggle;
  document.addEventListener('keydown',e=>{
    if(e.code==='Space'&&!e.repeat&&!e.target.closest('input,button,a')){
      e.preventDefault();toggle();
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
  $('#clear').onclick=()=>{if(playing)stop();step=0;choose(-1);select('');$('#status').textContent='Пустая сетка'};
  tempo.oninput=()=>$('#speed').value=tempo.value+' BPM';
  swing.oninput=()=>$('#delay').value=swing.value+'%';
  $('#export').onclick=async()=>{
    await document.fonts.ready;
    const c=canvas(1520,920);
    c.fillStyle='#1d1b1b';c.fillRect(0,0,1520,920);
    c.fillStyle='#ff7016';c.font='850 100px Unbounded';c.fillText('RYTM 08',60,152);
    c.font='500 31px "Martian Mono"';c.fillStyle='#fff3db';
    c.fillText(tempo.value+' BPM     /     SWING '+swing.value+'%',840,135);
    names.forEach((name,lane)=>{
      c.globalAlpha=rowEnabled[lane]?1:.45;
      c.fillStyle='#fff0d0';c.fillText(name,65,350+lane*180);
      if(!rowEnabled[lane])c.fillText('ВЫКЛ',65,393+lane*180);
      for(let i=0;i<8;i++){
        c.fillStyle=pattern[8*lane+i]?'#ff7113':'#433c36';
        c.fillRect(300+i*147,270+lane*180,130,130);
      }
    });
    c.globalAlpha=1;c.fillStyle='#fff3db';
    for(let i=0;i<8;i++)c.fillText('0'+(i+1),340+i*147,850);
    picture(c.canvas,'rytm-08.png');
  };
  select(patterns[0]);
})();
