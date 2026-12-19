(() => {
  'use strict';
  const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>Array.from(el.querySelectorAll(q));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const thrifty=!!navigator.connection?.saveData;
  const cap=n=>Math.min(1,Math.max(0,n)), mix=(a,b,t)=>a+(b-a)*t, soft=t=>t*t*(3-2*t);

  /* The eyelid from the logo, scaled to the frame. p opens it to a rectangle. */
  function almond(w,h,p,lid=1){
    const a=mix(w*.475,w*.9,p), b=mix(h*.43*lid,h*1.02,p), x=w/2, y=h/2;
    return `M${x-a} ${y}Q${x} ${y-2*b} ${x+a} ${y}Q${x} ${y+2*b} ${x-a} ${y}Z`;
  }
  function eye(box,svg){
    const path=$('path',svg);let last='';
    return (p,lid=1)=>{
      const w=box.clientWidth,h=box.clientHeight,d=almond(w,h,p,lid);
      if(d===last)return;last=d;
      box.style.clipPath=p>=1?'none':`path("${d}")`;
      svg.setAttribute('viewBox',`0 0 ${w} ${h}`);path.setAttribute('d',d);
      svg.style.opacity=cap((1-p)*2.6);
    };
  }

  const film=$('.film'), filmEye=$('.film-eye'), video=$('.film video');
  const draw=eye(filmEye,$('.film .film-lid'));
  const door=$('.door'), doorBox=$('.door-eye div'), drawDoor=eye(doorBox,$('.door .film-lid'));
  const phones=$('.phones:not(.cabinet)');
  let lid=reduce.matches||document.documentElement.classList.contains('arrived')?1:0, frame=0;
  function paint(){
    frame=0;
    const vh=innerHeight, box=film.getBoundingClientRect();
    const top=box.top+scrollY, rest=Math.max((vh-box.height)/2,0);
    const p=reduce.matches?1:soft(cap(scrollY/Math.max(200,(top-rest)*.94)));
    draw(p,lid);film.classList.toggle('open',p>.8);
    // The cover holds still inside the eye. The film starts as the lid lifts.
    if(p>.3&&!film.dataset.lifted){film.dataset.lifted='';film.dispatchEvent(new Event('lift'))}
    const d=door.getBoundingClientRect();
    if(d.top<vh*1.2)drawDoor(reduce.matches?.03:.04*cap((vh-d.top)/(d.height*.95)),reduce.matches?1:mix(.12,1,soft(cap((vh-d.top-d.height*.25)/(d.height*.6)))));
    if(phones&&!reduce.matches){
      const r=phones.getBoundingClientRect();
      if(r.top<vh&&r.bottom>0)phones.style.setProperty('--drift',((r.top+r.height/2-vh/2)/vh*Math.min(70,innerWidth*.07)).toFixed(1));
    }
  }
  const queue=()=>{frame||=requestAnimationFrame(paint)};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
  reduce.addEventListener('change',()=>{lid=1;queue()});
  paint();
  if(!lid){
    let start;
    requestAnimationFrame(function open(now){
      start??=now+140;
      const t=cap((now-start)/1050);lid=1-Math.pow(1-t,3.4);paint();
      if(t<1)requestAnimationFrame(open);
    });
  }

  /* One quiet control instead of the browser's own bar. */
  const toggle=$('.film-toggle');
  video.controls=false;toggle.hidden=false;
  const label=()=>{toggle.classList.toggle('stopped',video.paused);toggle.setAttribute('aria-label',video.paused?'Воспроизвести видео':'Приостановить видео')};
  video.addEventListener('play',label);video.addEventListener('pause',label);label();
  toggle.onclick=video.onclick=()=>video.paused?video.play().catch(()=>{}):video.pause();

  /* The next cover grows into the next film. */
  const film2next=on=>{filmEye.style.viewTransitionName=on?'none':'';doorBox.style.viewTransitionName=on?'film':''};
  door.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey)film2next(true)});
  addEventListener('pageshow',e=>{if(e.persisted)setTimeout(film2next,900,false)});

  /* Lens */
  const wide=$('.solution .wide');
  if(wide){
    const img=$('img',wide), lens=document.createElement('b'), glass=document.createElement('i');
    lens.className='lens';lens.append(glass);lens.setAttribute('aria-hidden','true');wide.append(lens);wide.classList.add('has-lens');
    const rest=wide.dataset.rest.split(' ').map(Number);
    let x=rest[0],y=rest[1],tx=x,ty=y,loop=0,w,h,d,zoom;
    const place=()=>{
      lens.style.transform=`translate(${x*w}px,${y*h}px)`;
      glass.style.backgroundPosition=`${d/2-x*w*zoom}px ${d/2-y*h*zoom}px`;
    };
    const measure=()=>{
      w=wide.clientWidth;h=wide.clientHeight;d=glass.clientWidth;zoom=w<520?3:2.1;
      glass.style.backgroundSize=`${w*zoom}px ${h*zoom}px`;place();
    };
    const glide=()=>{
      const k=reduce.matches?1:.16;x+=(tx-x)*k;y+=(ty-y)*k;place();
      loop=Math.abs(tx-x)+Math.abs(ty-y)>.0006?requestAnimationFrame(glide):0;
    };
    const to=(a,b)=>{tx=cap(a);ty=cap(b);loop||=requestAnimationFrame(glide)};
    const follow=e=>{const r=wide.getBoundingClientRect();
      // Keep the glass above the finger.
      to((e.clientX-r.left)/r.width,(e.clientY-r.top-(e.pointerType==='touch'?d*.55:0))/r.height)};
    wide.addEventListener('pointermove',follow);
    wide.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')to(...rest)});
    wide.addEventListener('dragstart',e=>e.preventDefault());
    new ResizeObserver(measure).observe(wide);
    const load=()=>{glass.style.backgroundImage=`url("${img.currentSrc||img.src}")`;measure()};
    img.complete&&img.naturalWidth?load():img.addEventListener('load',load,{once:true});
    // Glide in from the corner once, so it reads as something to move.
    if(!reduce.matches){
      x=tx=.06;y=ty=.1;
      const watch=new IntersectionObserver(([e])=>{if(e.isIntersecting){watch.disconnect();setTimeout(to,250,...rest)}},{threshold:.6});
      watch.observe(wide);
    }
  }

  /* Live site */
  const live=$('.live');
  if(live){
    const rig=$('.rig',live),device=$('.device',live),pane=$('.pane',live),grip=$('.grip',live),
      size=$('output',live),buttons=$$('.sizes button',live);
    let frameEl,v,maxV,unit,touched=false,anim=0;
    const limits=()=>{const c=rig.clientWidth;maxV=Math.max(1280,c);unit=c>=720?c/maxV:0;return c};
    function set(width){
      const c=limits();v=Math.round(Math.min(maxV,Math.max(360,width)));
      const k=unit||Math.min(1,c/v), tall=Math.min(unit?820:v<600?780:v*.64,innerHeight*(unit?.84:.74)/k);
      device.style.cssText=`width:${v*k}px;height:${tall*k}px;aspect-ratio:auto`;
      if(frameEl)frameEl.style.cssText=`width:${v}px;height:${tall}px;transform:scale(${k})`;
      size.textContent=v+' px';
      grip.setAttribute('aria-valuemax',maxV);grip.setAttribute('aria-valuenow',v);grip.setAttribute('aria-valuetext',v+' пикселей');
      const active=v<600?2:v<1100?1:0;
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    }
    function glideTo(goal,time=750,done){
      cancelAnimationFrame(anim);
      if(reduce.matches){set(goal);return}
      const from=v;let start;
      anim=requestAnimationFrame(function step(now){
        start??=now;const t=cap((now-start)/time);set(mix(from,goal,soft(t)));
        if(t<1)anim=requestAnimationFrame(step);else done?.();
      });
    }
    const target=i=>[maxV,820,390][i];
    buttons.forEach((b,i)=>b.onclick=()=>{touched=true;limits();glideTo(target(i))});
    grip.addEventListener('pointerdown',e=>{
      if(e.button)return;
      touched=true;cancelAnimationFrame(anim);grip.setPointerCapture(e.pointerId);live.classList.add('pulling');
      const x=e.clientX,from=v;
      grip.onpointermove=m=>set(from+(m.clientX-x)*2/unit);
      grip.onpointerup=grip.onpointercancel=()=>{grip.onpointermove=null;live.classList.remove('pulling')};
    });
    grip.addEventListener('keydown',e=>{
      const step={ArrowLeft:-40,ArrowRight:40,PageDown:-200,PageUp:200}[e.key];
      const goal=step?v+step:e.key==='Home'?360:e.key==='End'?maxV:null;
      if(goal===null)return;e.preventDefault();touched=true;cancelAnimationFrame(anim);set(goal);
    });
    // A demo must never scroll or replace the page it lives in.
    function tame(){
      const win=frameEl.contentWindow,doc=frameEl.contentDocument;
      if(!doc){frameEl.classList.add('ready');return}
      if(live.dataset.mode==='external'){frameEl.classList.add('ready');return}
      const glide=el=>win.scrollTo({top:el.getBoundingClientRect().top+win.scrollY-12,behavior:reduce.matches?'auto':'smooth'});
      win.Element.prototype.scrollIntoView=function(){glide(this)};
      doc.addEventListener('click',e=>{
        const a=e.target.closest?.('a[href]');
        if(!a||a.hasAttribute('download')||/^(blob|data|mailto|tel):/.test(a.href))return;
        const url=new URL(a.href);
        if(url.pathname===win.location.pathname){
          if(!url.hash||e.defaultPrevented)return;
          const el=doc.getElementById(url.hash.slice(1));e.preventDefault();if(el)glide(el);
        }else if(!a.target)a.target='_top';
      });
      doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&!doc.querySelector('dialog[open]'))lock(true)});
      frameEl.classList.add('ready');
    }
    function load(){
      if(frameEl)return;
      frameEl=document.createElement('iframe');frameEl.title=live.dataset.title;frameEl.tabIndex=-1;
      frameEl.onload=tame;frameEl.src=live.dataset.src;pane.append(frameEl);set(v);
    }
    function lock(focus){
      if(!live.classList.contains('unlocked'))return;
      live.classList.remove('unlocked');if(frameEl)frameEl.tabIndex=-1;
      if(focus)$('.enter',live).focus({preventScroll:true});
    }
    $('.enter',live).onclick=()=>{touched=true;load();live.classList.add('unlocked');frameEl.tabIndex=0;frameEl.focus({preventScroll:true})};
    $('.leave',live).onclick=()=>lock(true);
    limits();set(unit?maxV:390);
    let width=rig.clientWidth;
    addEventListener('resize',()=>{if(rig.clientWidth===width)return;const full=v>=maxV-2;width=rig.clientWidth;limits();set(full&&unit?maxV:unit?v:Math.min(v,390))},{passive:true});
    if(!thrifty)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();load()}},{rootMargin:'500px'}).observe(rig);
    // Show once by itself that the page really reflows.
    new IntersectionObserver(([e],o)=>{
      if(!e.isIntersecting)return;o.disconnect();
      setTimeout(()=>{if(!touched&&unit&&!reduce.matches&&frameEl?.classList.contains('ready'))glideTo(700,1300,()=>setTimeout(()=>{if(!touched)glideTo(maxV,1100)},500))},700);
    },{threshold:.65}).observe(rig);
    new IntersectionObserver(([e])=>{if(!e.isIntersecting)lock()}).observe(rig);
  }

  /* Lettering tester */
  const trial=$('.trial');
  if(trial){
    const input=$('input',trial),ruler=document.createElement('span'),row=$('.name',trial);
    ruler.className='display';ruler.setAttribute('aria-hidden','true');
    ruler.style.cssText='position:absolute;visibility:hidden;white-space:pre;font-size:100px;left:0;top:0;transform:none';
    trial.style.position='relative';trial.style.overflow='hidden';trial.append(ruler);
    const fit=()=>{
      ruler.textContent=input.value||input.placeholder;
      const wide=row.clientWidth, most=Math.min(innerWidth<800?wide*.3:wide*.19,300);
      input.style.fontSize=Math.max(24,Math.min(most,wide*.95/(ruler.offsetWidth/100+.16)))+'px';
    };
    input.addEventListener('input',fit);new ResizeObserver(fit).observe(row);document.fonts.ready.then(fit);
    input.addEventListener('focus',()=>input.select());
    const swatches=$$('.swatches button',trial);
    swatches.forEach(b=>b.onclick=()=>{
      swatches.forEach(s=>s.setAttribute('aria-pressed',String(s===b)));
      trial.style.backgroundColor=b.style.backgroundColor;trial.style.color=b.style.color;
    });
  }
})();

/* Leafing through the cases */
(() => {
  'use strict';
  const dock=document.querySelector('.dock'),sheet=document.querySelector('.sheet'),all=dock.querySelector('.dock-all');
  const live=document.querySelector('.live'),door=document.querySelector('.door');
  if(typeof sheet.showModal==='function')all.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();sheet.showModal();
    sheet.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  });
  sheet.addEventListener('click',e=>{
    if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)sheet.close()}
    if(e.target.closest('[aria-current]')){e.preventDefault();sheet.close()}
  });
  // Step aside where the page already offers the next case, and while the demo is in use.
  const opening=document.querySelector('.opening');
  let atDoor=false,atDemo=false,reading=false,last=scrollY;
  const tidy=()=>dock.classList.toggle('away',atDoor||atDemo||reading);
  // The switcher has its own row. Once pinned, tuck it away when reading
  // down the page and recall it with a small scroll in the other direction.
  addEventListener('scroll',()=>{
    const delta=scrollY-last;
    if(Math.abs(delta)<12)return;
    last=scrollY;
    reading=delta>0 && opening.getBoundingClientRect().bottom < -48;
    tidy();
  },{passive:true});
  new IntersectionObserver(([e])=>{atDoor=e.isIntersecting||e.boundingClientRect.top<0;tidy()},{rootMargin:'0px 0px -35% 0px'}).observe(door);
  if(live)new IntersectionObserver(([e])=>{atDemo=e.isIntersecting;tidy()},{rootMargin:'-45% 0px -45% 0px'}).observe(live.querySelector('.rig'));
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||document.querySelector('dialog[open]'))return;
    if(e.target.closest?.('input,textarea,select,[role=slider],video'))return;
    if(e.key==='ArrowLeft')dock.querySelector('.dock-prev').click();
    if(e.key==='ArrowRight')dock.querySelector('.dock-next').click();
  });
})();
