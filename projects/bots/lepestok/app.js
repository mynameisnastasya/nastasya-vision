(() => {
  const $ = s=>document.querySelector(s);
  const node=(tag,css='',text='')=>{
    const n=document.createElement(tag);
    n.className=css;
    if(text)n.textContent=text;
    return n;
  };
  function download(file,url) {
    const link=node('a');
    link.href=url;
    link.download=file;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function postcard(v) {
    const canvas=node('canvas');
    canvas.width=1080;
    canvas.height=1350;
    const c=canvas.getContext('2d');
    const css=getComputedStyle(document.body);
    const colour=css.getPropertyValue('--red');
    c.fillStyle=css.getPropertyValue('--paper');
    c.fillRect(0,0,1080,1350);
    const img=$('[data-photo="'+v.image+'"]');
    if(location.protocol!=='file:' && img.naturalWidth){
      c.drawImage(img,0,img.naturalHeight*.145,img.naturalWidth,img.naturalHeight*.71,35,35,1010,717);
    }else{
      c.fillStyle=colour;
      for(const [x,y,r] of [[246,416,166],[795,353,174],[541,283,142]]){
        c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x,580,540,731);
        c.strokeStyle=colour; c.lineWidth=6;c.stroke();
        c.save(); c.translate(x,y);
        for(let i=0;i<8;i++){
          c.rotate(Math.PI/4);c.beginPath();c.ellipse(0,r*.45,r*.31,r*.58,0,0,Math.PI*2);c.fill();
        }
        c.fillStyle='#FFDB99'; c.beginPath(); c.arc(0,0,r/4,0,Math.PI*2);c.fill();c.restore();
      }
    }
    c.textAlign='center';
    c.textBaseline='middle';
    c.fillStyle=css.getPropertyValue('--ink');
    let size=88,lines;
    do {
      c.font='italic 550 '+size+'px cormorant-garamond, Georgia, serif';
      lines=[];
      let line='';
      for(const word of v.note.split(' ')){
        if(line && c.measureText(line+' '+word).width>928){lines.push(line);line=''}
        if(line)line+=' ';
        for(const ch of word){
          if(c.measureText(line+ch).width>928){lines.push(line);line=''}
          line+=ch;
        }
      }
      lines.push(line);
      if(lines.length*size*1.13<=440)break;
      size-=2;
    }while(size>20);
    lines.forEach((line,i)=>c.fillText(line,540,994+(i-(lines.length-1)/2)*size*1.13,940));
    c.fillStyle=colour;
    c.font='italic 600 49px cormorant-garamond, Georgia, serif';
    c.fillText('Лепесток',540,1268);
    canvas.toBlob(blob=>download('lepestok-'+v.image+'.png',URL.createObjectURL(blob)));
  }

  function mount({view,start,step}){
    let state=start();
    const scene=$('#scene');
    const fields=['recipient','mood','palette','budget','note'];
    function showPhoto(id,name){
      document.body.dataset.tone=id;
      $('#palette-name').textContent=name;
      document.querySelectorAll('[data-photo]').forEach(img=>{
        const hidden=img.dataset.photo!==id;
        img.classList.toggle('muted',hidden);
        img.setAttribute('aria-hidden',String(hidden));
      });
    }
    function choose(id,text=''){
      const next=step(state,id,text);
      state=next;
      render(true,text);
    }
    function button(id,label,css,fn=()=>choose(id)){
      const btn=node('button',css,label);
      btn.type='button';btn.dataset.id=id;
      btn.addEventListener('click',fn);
      return btn;
    }
    function render(changed=false,draft=''){
      const v=view(state);
      const done=v.stage==='done', note=v.stage==='note';
      scene.dataset.stage=v.stage;
      scene.className=done?'result':'';
      showPhoto(v.image,v.tone);
      scene.replaceChildren();
      const index=fields.indexOf(v.stage);
      const progress=index===-1?v.context.length:index+1;
      $('.track .label').textContent=done?'Ваш букет готов':index===-1?'Ваш букет':'Шаг '+progress+' из 5';
      $('.meter').setAttribute('aria-valuenow',progress);
      document.querySelectorAll('.meter span').forEach((line,i)=>line.classList.toggle('current',i<progress));
      const title=node('h1');
      title.tabIndex=-1;
      if(done){
        const words=v.name.split(' ');
        title.append(words.shift()+' ',node('em','',words.join(' ')));
      }else title.append(v.lead+' ',node('em','',v.accent));
      scene.append(title);
      if(done) {
        scene.append(node('p','summary',v.summary),node('p','',v.flowers),node('p','',v.style));
        if(v.note)scene.append(node('blockquote','',v.note));
        scene.append(node('p','footnote','Уточните у флориста сезонное наличие цветов и стоимость букета.'));
        const row=node('div','save-row');
        if(v.note)row.append(button('card','Сохранить открытку','primary',()=>postcard(v)));
        row.append(button('brief','Скачать бриф',v.note?'secondary':'primary',()=>{
          const blob=new Blob(['\uFEFF',v.brief],{type:'text/plain;charset=utf-8'});
          download('lepestok-'+v.image+'.txt',URL.createObjectURL(blob));
        }));
        scene.append(row);
      }else scene.append(node('p','desc',v.body));
      const choices=node('div','choices'),tools=node('div','tools'), extras=node('div','note-tools');
      for(const opt of v.rows.flat()){
        const {id,text,colours}=opt;
        if(['edit','back','reset'].includes(id)){
          const btn=button(id,text,id==='reset'?'restart':id);
          if(id==='back')tools.prepend(btn);else tools.append(btn);
        }else if(note)extras.append(button(id,text,id));
        else{
          const btn=button(id,'','choice');
          btn.append(node('span','text',text));
          if(id===v.selected){btn.classList.add('selected');btn.setAttribute('aria-current','true')}
          if(colours){
            const dots=node('span','colours');
            for(const color of colours){
              const dot=node('span');dot.style.background=color;dots.append(dot);
            }
            btn.append(dots);
            btn.onpointerenter=e=>{if(e.pointerType==='mouse')showPhoto(id.slice(5),text)};
            btn.onpointerleave=()=>{if(btn.isConnected)showPhoto(v.image,v.tone)};
          }
          btn.append(node('span','ring'));
          choices.append(btn);
        }
      }
      if(choices.childElementCount)scene.append(choices);
      if(v.input){
        const form=node('form',note?'note':'form-row');
        if(note)scene.append(node('blockquote','suggestion',v.tip));
        const input=node(note?'textarea':'input');
        input.setAttribute('aria-label',note?'Текст открытки':v.input);
        input.placeholder=v.input;
        input.value=v.error?draft:state.answers[v.stage]??'';
        if(!note)input.inputMode='numeric';
        form.append(input);
        if(note)form.append(extras);
        const send=node('button','primary',note?'Подобрать букет':'Дальше');
        send.type='submit';send.dataset.id='text';
        form.append(send);
        form.onsubmit=e=>{e.preventDefault();choose('text',input.value)};
        scene.append(form);
      }
      if(v.error){
        const error=node('p','alert',v.error);
        error.setAttribute('role','alert');scene.append(error);
      }
      if(tools.childElementCount)scene.append(tools);
      if(changed){
        if(v.error){scene.querySelector('input,textarea')?.focus();return}
        title.focus({preventScroll:true});
        window.scrollTo(0,0);
        if(!matchMedia('(prefers-reduced-motion:reduce)').matches)scene.animate(
          [{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
          {duration:320,easing:'cubic-bezier(.2,.76,.22,.99)'}
        );
      }
    }
    render();
  }
  if(location.protocol==='file:'){
    const script=node('script');
    script.src='offline.js';
    script.onload=()=>mount(window.Lepestok);
    document.head.append(script);
  }else import('./engine.mjs').then(mount);
})();
