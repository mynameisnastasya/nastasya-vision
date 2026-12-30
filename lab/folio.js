(() => {
  'use strict';
  const $=(s,scope=document)=>scope.querySelector(s);
  const group=$('.gallery'), gallery=$('.photo'), modal=$('dialog');
  const frames=Array.from(gallery.querySelectorAll('.folio-slide'));
  if(!frames.length)return;
  const enlarge=$('.expand'), screen=$('.screen',modal), view=$('.viewer',modal), zoom=$('.magnify');
  let at=0;
  const num=n=>String(n).padStart(2,'0');
  function magnify(on,x=.5,y=.5){
    zoom.setAttribute('aria-pressed',String(on));
    view.classList.toggle('zoom',on);
    requestAnimationFrame(()=>{
      view.scrollLeft=view.scrollWidth*x-view.clientWidth/2;
      view.scrollTop=view.scrollHeight*y-view.clientHeight/2;
    });
  }
  function select(index){
    at=(index+frames.length)%frames.length;
    frames.forEach((node,i)=>node.hidden=i!==at);
    $('.count span').textContent=num(at+1);
    $('.caption').textContent=frames[at].dataset.caption;
    $('.expand').setAttribute('aria-label',(document.documentElement.lang==='ru'?'Увеличить · ':'Enlarge · ')+frames[at].dataset.caption);
    const bar=$('.rail i');
    bar.style.width=(100/frames.length)+'%';
    bar.style.transform='translateX('+(100*at)+'%)';
    if(!modal.open)return;
    magnify(false);
    const active=frames[at], visible=active.cloneNode(true);
    $('img',visible).loading='eager';
    screen.style.setProperty('--ar',active.style.getPropertyValue('--ratio'));
    screen.replaceChildren(visible);
    $('.status',modal).textContent=num(at+1)+' / '+num(frames.length);
  }
  $('.switch').hidden=false;
  for(const root of [group,modal]){
    $('.next',root).onclick=()=>select(at+1);
    $('.prev',root).onclick=()=>select(at-1);
    root.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      const next={ArrowRight:at+1,ArrowLeft:at-1,Home:0,End:frames.length-1};
      if(Object.hasOwn(next,e.key)){e.preventDefault();select(next[e.key])}
    });
  }
  if(typeof modal.showModal==='function'){
    enlarge.hidden=false;
    enlarge.onclick=()=>{modal.showModal();select(at)};
    $('.close',modal).onclick=()=>modal.close();
    modal.addEventListener('close',()=>{screen.replaceChildren();magnify(false);enlarge.focus({preventScroll:true})});
    zoom.onclick=()=>magnify(!view.classList.contains('zoom'));
    screen.onclick=e=>{
      const r=screen.getBoundingClientRect();
      magnify(!view.classList.contains('zoom'),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    };
    view.onclick=e=>{if(e.target===view)modal.close()};
  }
  for(const area of [gallery,view]){
    let origin,block=false;
    area.addEventListener('touchstart',e=>{
      origin=e.touches.length===1&&!view.classList.contains('zoom')?e.touches[0]:null;
      block=false;
    },{passive:true});
    area.addEventListener('touchend',e=>{
      if(!origin)return;
      const end=e.changedTouches[0],dx=end.clientX-origin.clientX,dy=end.clientY-origin.clientY;
      if(Math.abs(dx)>48&&Math.abs(dx)>1.6*Math.abs(dy)){block=true;select(at+(dx<0?1:-1))}
      origin=null;
    },{passive:true});
    area.addEventListener('touchcancel',()=>{origin=null;block=false},{passive:true});
    area.addEventListener('click',e=>{
      if(block&&e.detail){e.stopImmediatePropagation();e.preventDefault()}
      block=false;
    },true)
  }
  if(location.hash==='#demo'){
    history.replaceState(history.state,'',location.pathname+location.search+'#story');
    $('#story').scrollIntoView({behavior:'instant'});
  }
  select(0);
})();
