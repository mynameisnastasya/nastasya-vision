import {screen} from './flow.js?v=neon';

const get = id => document.getElementById(id);
const caption=get('caption'),telegram=get('telegram'), choices=get('choices');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
function show(route,initial=false){
  const state=screen(route);
  get('card').src='cards/'+state.image+'.jpg?v=neon';
  // These captions are fixed strings from the bot's own dialogue.
  caption.innerHTML=state.caption;
  const start=route.replace(/^order_/,'');
  const payload=/^(?:club|coach|live|plan)(?:_[0-2]_[0-4])?$|^(?:free|help|prices|quiz)$/.test(start)?start:route.startsWith('quiz')?'quiz':'site';
  telegram.href='https://t.me/YuliaPeachBot?start='+payload;
  choices.replaceChildren();
  for(const controls of state.reply_markup.inline_keyboard){
    const row=document.createElement('div');
    row.className='row';
    for(const item of controls){
      const el=document.createElement(item.url?'a':'button');
      el.textContent=item.text;
      el.className=item.style||'';
      if(item.url){
        el.href=item.url;el.target='_blank';el.rel='noopener noreferrer';
      }else if(item.copy_text){
        el.onclick=async()=>{
          try{
            await navigator.clipboard.writeText(item.copy_text.text);
            el.textContent='Заявка скопирована ✓';
          }catch{
            const range=document.createRange(),sel=getSelection();
            range.selectNodeContents(caption.querySelector('code'));
            sel.removeAllRanges();sel.addRange(range);
            el.textContent='Текст выделен. Скопируй его вручную';
          }
        };
      }else{
        el.dataset.go=item.callback_data;
        el.onclick=()=>show(item.callback_data);
      }
      row.append(el);
    }
    choices.append(row);
  }
  if(!initial){
    caption.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
    if(!reduce.matches)get('bubble').animate([{opacity:.58,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:210});
  }
}
get('reset').onclick=()=>show('home');
show('home',true);
