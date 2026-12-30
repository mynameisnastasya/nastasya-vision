(() => {
  'use strict';
  const {$,all,group,showModal,picture,animate,flash}=Studio;
  const field=$('#note'),icing=$('#icing'),card=$('#art'),base=$('#base');
  const fillings=all('.menu a').map(row=>[$('span',row).textContent,$('p',row).textContent,$('b',row).textContent]);
  const segments='Segmenter' in Intl?new Intl.Segmenter('ru',{granularity:'grapheme'}):null;
  const chars=text=>segments?Array.from(segments.segment(text),part=>part.segment):Array.from(text);
  let note='',taste=0;
  // Fit the widest line to the heart. The second line sits lower and must be narrower.
  function draw(){
    const content=chars(field.value);
    if(content.length>16)field.value=content.slice(0,16).join('');
    note=field.value.trim().replace(/\s+/g,' ');
    $('#count').value=Math.min(16,content.length)+' / 16';
    icing.setAttribute('aria-label',note?'Надпись «'+note+'»':'Без надписи');
    const c=icing.getContext('2d');
    c.clearRect(0,0,1254,1254);
    if(!note)return;
    const font=size=>`italic 700 ${size}px cormorant-garamond,Georgia,serif`;
    c.textAlign='center';c.textBaseline='middle';c.font=font(145);
    const width=text=>Math.max(1,c.measureText(text).width);
    let lines=[note],fit=Math.min(1,651/width(note));
    if(fit<.95&&note.includes(' ')){
      for(let i=1;i<note.length-1;i++){
        if(note[i]!==' ')continue;
        const pair=[note.slice(0,i),note.slice(i+1)];
        const score=Math.min(1,678/width(pair[0]),555/width(pair[1]));
        if(score>fit){fit=score;lines=pair}
      }
    }
    c.font=font(145*fit);
    c.shadowColor='#65140b4b';c.shadowBlur=2;c.shadowOffsetY=2.8;
    c.fillStyle='#8c1024';
    lines.forEach((line,i)=>c.fillText(line,623,lines.length===1?553:498+136*i));
  }
  const choose=group('.flavours button',index=>{
    taste=index;
    $('#info').value=fillings[taste][1];
    $('#review b').textContent=fillings[taste][2];
    animate($('#info'),[{opacity:.3},{opacity:1}]);
  });
  all('.menu a').forEach((a,i)=>a.onclick=()=>all('.flavours button')[i].click());
  $('#review').onclick=async()=>{
    try{await base.decode();await document.fonts.ready}catch{flash('Не удалось загрузить изображение');return}
    draw();
    const c=card.getContext('2d');c.drawImage(base,0,0);c.drawImage(icing,0,0);
    $('#summary').textContent=fillings[taste][0]+' · 450 г · '+fillings[taste][2];
    $('#message').textContent=note?'«'+note+'»':'Без надписи';
    showModal($('dialog'));
  };
  $('#save').onclick=()=>picture(card,'miette.png');
  field.onfocus=()=>field.select();
  field.oninput=draw;
  choose(0);draw();
  document.fonts.ready.then(draw);
})();
