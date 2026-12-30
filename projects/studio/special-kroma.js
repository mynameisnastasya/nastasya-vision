(() => {
  'use strict';
  const {$,all,group,clamp,canvas,picture,animate,flash}=Studio;
  const names=all('#a button').map(b=>b.title);
  const colors=all('#a button').map(b=>b.style.getPropertyValue('--sample'));
  const photo=$('.comparison img');
  const left=$('#left'),right=$('#right'),split=$('#split');
  const state=[0,1],cache=[photo];
  let ready=false;
  // Subtract only the warm chroma. Keep the shared highlights, chrome and neutral backdrop.
  function variant(index){
    if(cache[index])return cache[index];
    const pigment=[[1,0,0],[.092,.155,.95],[.045,.49,.35],[.305,.295,.285]][index];
    const c=canvas(left.width,left.height);
    c.drawImage(photo,0,0);
    const pixels=c.getImageData(0,0,left.width,left.height);
    const data=pixels.data;
    for(let i=0;i<data.length;i+=4){
      const red=data[i],green=data[i+1],blue=data[i+2];
      const delta=red-Math.max(green,blue);
      if(delta<12)continue;
      const weight=clamp((delta-12)/28,0,1);
      const common=(green+blue)*.5;
      for(let k=0;k<3;k++){
        const mixed=common+(red-common)*pigment[k];
        data[i+k]=data[i+k]+(mixed-data[i+k])*weight;
      }
    }
    c.putImageData(pixels,0,0);
    cache[index]=c.canvas;
    return c.canvas;
  }
  function position(){
    const x=split.valueAsNumber;
    $('.comparison').style.setProperty('--gap',x+'%');
    all('.percent span').forEach((el,i)=>el.textContent=(i?100-x:x)+'%');
    split.setAttribute('aria-valuetext',names[state[0]]+' '+x+'%, '+names[state[1]]+' '+(100-x)+'%');
  }
  function render(){
    [left,right].forEach((el,i)=>{
      const index=state[i];
      if(ready)el.getContext('2d').drawImage(variant(index),0,0);
      all('fieldset output')[i].textContent=names[index];
      select[i](index);
    });
    position();
  }
  function pick(side,value){
    if(state[1-side]===value)state[1-side]=state[side];
    state[side]=value;render();
  }
  const select=[group('#a button',i=>pick(0,i)),group('#b button',i=>pick(1,i))];
  $('#swap').onclick=()=>{state.reverse();render();animate($('.divider span'),[{rotate:'0deg'},{rotate:'180deg'}])};
  split.oninput=position;
  $('#save').onclick=()=>{
    if(!ready){flash('Дождитесь загрузки изображения');return}
    const c=canvas(1860,1190);
    c.fillStyle='#f4f2ed';c.fillRect(0,0,1860,1190);
    c.fillStyle='#191917';c.font='740 66px Geologica,sans-serif';c.fillText('KROMA',48,96);
    c.font='390 38px Geologica,sans-serif';c.textAlign='right';c.fillText('Кресло 01  /  Букле',1812,92);c.textAlign='left';
    state.forEach((index,i)=>{
      const x=48+894*i;
      c.drawImage(variant(index),x,145,870,870);
      c.fillStyle=colors[index];c.beginPath();c.arc(x+30,1096,30,0,Math.PI*2);c.fill();
      c.fillStyle='#191917';c.font='420 43px Geologica,sans-serif';c.fillText(names[index],x+86,1110);
    });
    picture(c.canvas,'kroma-01.png');
  };
  photo.decode().then(()=>{ready=true;render()}).catch(()=>flash('Для сравнения оттенков откройте страницу на сайте.'));
  render();
})();
