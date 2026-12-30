(() => {
  'use strict';
  const {$,all,group,animate,canvas,picture,flash}=Studio;
  const model=$('#pendant'),preview=$('#engraving'),input=$('#initials');
  const letters=['ND','AM'],styles=[0,1];
  const font=(i,size)=>i===2?`350 ${size}px Onest,sans-serif`:`${i===1?'italic ':''}500 ${size}px cormorant-garamond,serif`;
  let side=0;
  // Both the live rendering and saved pair use the same coordinates in the original artwork.
  function engraving(ctx,i){
    const text=letters[i];
    if(!text)return;
    const size=(text.length===3?153:210)*(styles[i]===2?.76:1);
    ctx.save();
    ctx.textAlign='center';ctx.textBaseline='alphabetic';
    ctx.font=font(styles[i],size);
    const m=ctx.measureText(text);
    const x=608,y=721+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    ctx.shadowBlur=3;ctx.shadowColor='#e6b778';
    ctx.fillStyle='rgba(255,229,168,.95)';ctx.fillText(text,x+1.5,y+2.2,483);
    ctx.shadowBlur=2;ctx.shadowColor='#682901';
    ctx.fillStyle='rgba(87,44,13,.88)';ctx.fillText(text,x,y,483);
    ctx.restore();
  }
  function render(){
    const ctx=preview.getContext('2d');
    ctx.clearRect(0,0,preview.width,preview.height);
    engraving(ctx,side);
    preview.setAttribute('aria-label',(side?'Оборот':'Лицевая сторона')+' · '+(letters[side]||'Без гравировки'));
    $('#preview').textContent='Лицевая · '+(letters[0]||'без надписи')+'　/　Оборот · '+(letters[1]||'без надписи');
  }
  function choose(i){
    const changed=side!==i;
    side=i;
    if(changed)animate($('.object'),[{transform:'rotateY(-83deg)',opacity:.2},{transform:'rotateY(0)',opacity:1}],490);
    input.value=letters[side];
    setSide(side);setStyle(styles[side]);
    $('#flip span').textContent=side?'На лицевую сторону':'На оборот';
    render();
  }
  const setSide=group('.tabs button',choose);
  const setStyle=group('.styles button',i=>{styles[side]=i;render()});
  $('#flip').onclick=()=>choose(1-side);
  all('.samples a').forEach((a,i)=>a.onclick=()=>all('.styles button')[i].click());
  input.oninput=()=>{
    const cleaned=Array.from(input.value.replace(/[^\p{L}]/gu,'').toUpperCase()).slice(0,3).join('');
    if(input.value!==cleaned)input.value=cleaned;
    letters[side]=input.value;render();
  };
  input.onfocus=()=>input.select();
  $('#download').onclick=async()=>{
    try{await model.decode();await document.fonts.ready}catch{flash('Не удалось загрузить изображение');return}
    const c=canvas(2508,1530);
    c.fillStyle='#faf6ee';c.fillRect(0,0,2508,1530);
    for(let i=0;i<2;i++){
      c.save();c.translate(i*1254,0);c.drawImage(model,0,0);engraving(c,i);c.restore();
    }
    c.fillStyle='#431610';c.textAlign='center';c.font=font(0,91);c.fillText('ORFÉ',1254,1425);
    c.font='400 42px Onest,sans-serif';
    c.fillText('Лицевая сторона',500,1410);c.fillText('Оборот',2008,1410);
    picture(c.canvas,'orfe.png');
  };
  choose(0);
  document.fonts.ready.then(render);
})();
