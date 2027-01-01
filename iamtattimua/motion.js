'use strict';

(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, root=document) => root.querySelector(s);
  const all = (s, root=document) => Array.from(root.querySelectorAll(s));
  const hero = $('.hero');
  const calc = $('#calculate');
  const wheel = $('.m-wheel');
  const lesson = $('#lesson');
  const bar = $('.site-header');
  const menuLinks = all('#menu a');
  const markers = menuLinks.map(a => $(a.hash));
  const gentle = 'cubic-bezier(.18,.8,.22,1)';
  const running = new Set();

  function play(node, frames, duration=670, delay=0, easing=gentle) {
    if (!node?.animate || motion.matches) return;
    const animation = node.animate(frames, {duration,delay,easing,fill:'backwards'});
    running.add(animation);
    const forget = () => running.delete(animation);
    animation.onfinish = animation.oncancel = forget;
    return animation;
  }
  function lift(node,delay=0,dy=24) {
    play(node,[{opacity:.1,transform:'translateY('+dy+'px)'},{opacity:1,transform:'none'}],660,delay);
  }

  // The thread is always laid out on the section boundary. Only its highlights travel.
  const thread = (parent, variant) => {
    const link = document.createElement('div');
    link.className = 'sky-thread ' + variant;
    link.setAttribute('aria-hidden','true');
    link.innerHTML = `<svg viewBox="0 0 1200 100" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="gold-${variant}">
          <stop stop-color="#AA5B28" stop-opacity=".12"/><stop offset=".2" stop-color="#BB7F47"/>
          <stop offset=".43" stop-color="#FFE8AD"/><stop offset=".62" stop-color="#B77346"/>
          <stop offset=".87" stop-color="#DAA460"/><stop offset="1" stop-color="#AA5B28" stop-opacity=".12"/>
        </linearGradient>
      </defs>
      <g stroke="url(#gold-${variant})">
        <path class="thread-base" d="M-15 44C182 -50 297 123 612 54S988 16 1215 57"/>
        <path d="M-15 64C184 -37 343 131 617 46S998 46 1215 43" opacity=".75"/>
        <path d="M-15 80C187 -14 359 93 619 62S1017 1 1215 72" stroke-width="2.3" stroke-dasharray="1 9" stroke-linecap="round" opacity=".8"/>
      </g>
      <path d="M-15 44C182 -50 297 123 612 54S988 16 1215 57" pathLength="100" class="thread-spark" stroke="#fff6d2" stroke-width="2.5" stroke-dasharray="9 105"/>
    </svg><span class="thread-star"><svg viewBox="0 0 40 40"><use href="#star"/></svg></span>
    <svg class="thread-starlet"><use href="#shine"/></svg>`;
    parent.append(link);
    return link;
  };
  const dawn = thread(hero,'dawn');
  const twilight = thread($('.oracle'),'twilight');

  // A hand-drawn lotus grows between the matrix and the list of consultations.
  const flower = document.createElement('div');
  flower.className = 'lotus-seam';
  flower.setAttribute('aria-hidden','true');
  flower.innerHTML = `<svg viewBox="0 0 400 94" fill="none" stroke="currentColor" stroke-width="1.3">
    <g class="petal-strokes" stroke-linejoin="round" stroke-linecap="round">
      <path d="M200 75C154 75 134 34 71 47S8 65 0 54M200 75C246 75 266 34 329 47S392 65 400 54"/>
      <path d="M200 75C169 83 138 58 102 58S43 66 35 67M200 75C231 83 262 58 298 58S357 66 365 67"/>
      <path d="M200 70Q178 43 200 21Q222 43 200 70Z" fill="#fff2f1"/>
      <path d="M200 70Q172 66 170 35Q194 41 200 70M200 70Q228 66 230 35Q206 41 200 70"/>
      <path d="M200 70Q174 77 154 50Q175 47 200 70M200 70Q226 77 246 50Q225 47 200 70"/>
    </g>
    <g fill="currentColor" stroke="none"><path d="M200 0Q200 10 209 11Q200 12 200 21Q200 12 191 11Q200 10 200 0"/>
      <circle cx="85" cy="45" r="2.7"/><circle cx="315" cy="45" r="2.7"/></g></svg>`;
  $('#formats').prepend(flower);
  const about = $('#about');
  about.insertAdjacentHTML('afterbegin', `<svg class="about-curve" aria-hidden="true" viewBox="0 0 1200 84" preserveAspectRatio="none">
    <path d="M0 19Q230 82 517 39T1200 23V84H0Z" fill="#fff1ee"/>
    <path d="M0 19Q230 82 517 39T1200 23" stroke="url(#gold-dawn)" fill="none"/>
    <path d="M0 36Q270 72 517 50T1200 31" stroke="#b77546" opacity=".5" stroke-width="1.8" stroke-linecap="round" stroke-dasharray=".2 8" fill="none"/>
  </svg>`);
  const edges = [dawn,twilight].map(container => ({
    container, ray:$('.thread-spark',container),
    charm:$('.thread-star',container)
  }));
  const threadPath = $('.thread-base',dawn);
  const threadLength = threadPath.getTotalLength();

  // Independent foreground layers. The actual portraits keep their original aspect ratio.
  const night = document.createElement('div');
  night.className = 'night-lights';
  night.setAttribute('aria-hidden','true');
  for (let i=0;i<24;i++) {
    const star = document.createElement('i');
    star.style.cssText = 'left:' + ((i*41+4)%98) + '%;top:' + ((i*i*7+12)%79) +
      '%;--size:' + (i%5 ? 2 : 4) + 'px;animation-delay:-' + (i%8)*.57 + 's';
    night.append(star);
  }
  night.append(document.createElement('b'));
  lesson.prepend(night);
  const progress = document.createElement('span');
  progress.className = 'page-progress';
  progress.setAttribute('aria-hidden','true');
  bar.append(progress);

  const clamp = x => Math.max(0,Math.min(x,1));
  let frame = 0;
  const sky = $('.sky img');
  const sun = $('h1 .sun-cut');
  const nightSky = $('img',lesson);
  const bloom = $('.picture .orchid-cut');
  const decks = $('.deck');
  const deckCards = all('.deck button');
  const portraits = all('.case .photo');
  let active = -1;
  let wasMoving = false;
  function paint() {
    frame = 0;
    const h = innerHeight;
    const track = Math.max(1, document.documentElement.scrollHeight - h);
    const marker = Math.min(h*.4,285);
    const heroRect = hero.getBoundingClientRect();
    const current = markers.findIndex(section => {
      const rect = section.getBoundingClientRect();
      return rect.top <= marker && rect.bottom > marker;
    });
    if (current !== active) {
      active = current;
      menuLinks.forEach((a,i) => {
        if (i===active) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      });
    }
    if (motion.matches) return;
    const nightRect = lesson.getBoundingClientRect();
    const wheelRect = wheel.getBoundingClientRect();
    const deckRect = decks.getBoundingClientRect();
    const bloomRect = about.getBoundingClientRect();
    const photo = portraits.find(p => p.offsetHeight);
    const photoRect = photo?.getBoundingClientRect();
    const visible = r => r && r.bottom >= -50 && r.top <= h+50;
    const positions = edges.map(({container}) => {
      const r = container.getBoundingClientRect();
      if (!visible(r)) return null;
      const t = clamp(1 - r.top/h);
      return {t, p:threadPath.getPointAtLength(threadLength * (.11 + .78*t))};
    });
    progress.style.transform = 'scaleX(' + clamp(scrollY/track) + ')';
    if (visible(heroRect)) {
      const t = clamp(-heroRect.top/heroRect.height);
      sky.style.transform = 'translateY('+(t*5)+'%) scale('+(1+t*.075)+')';
      sun.style.rotate = (t*65)+'deg';
    }
    if (visible(wheelRect) && calc.dataset.stage === 'input') {
      const t = (wheelRect.top + wheelRect.height/2 - h/2)/h;
      calc.style.setProperty('--turn', (t*37)+'deg');
      calc.style.setProperty('--drift', (t*40)+'px');
    }
    if (visible(photoRect)) {
      const t = (h-photoRect.top)/(h+photoRect.height)-.5;
      $('img',photo).style.transform = 'translateY('+(t*10)+'%) scale(1.105)';
    }
    if (visible(bloomRect)) {
      const t = (h-bloomRect.top)/(h+bloomRect.height)-.5;
      const f = Math.pow(1-clamp((h-bloomRect.top)/(h*.56)),2);
      bloom.style.translate=(-f*135)+'% calc('+(-f*72)+'% + '+(t*32)+'px)';
      bloom.style.rotate=(t*45-f*62)+'deg';
    }
    if (visible(deckRect)) {
      const t = clamp((h-deckRect.top)/Math.min(h*.4,deckRect.height*.94));
      const f = Math.pow(1-t,2);
      deckCards.forEach((card,i) => {
        const side = 1-i;
        card.style.translate = side ? (side*f*99)+'% '+(f*9)+'%' : '0 '+(f*13)+'%';
        card.style.rotate = (side*f*15)+'deg';
      });
    }
    if (visible(nightRect)) {
      const t = (h-nightRect.top)/(h+nightRect.height);
      nightSky.style.transform = 'translateY('+((t-.5)*9)+'%) scale(1.1)';
    }
    edges.forEach(({charm,ray},i) => {
      if (!positions[i]) return;
      const {t, p} = positions[i];
      charm.style.left = (p.x/12)+'%';
      charm.style.top = p.y+'%';
      charm.style.rotate = (t*144)+'deg';
      ray.style.strokeDashoffset = -(6+t*80);
    });
    wasMoving = true;
  }
  function schedule() {
    if (!frame) frame=requestAnimationFrame(paint);
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('pageshow',schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  motion.addEventListener('change',() => {
    if (motion.matches) {
      running.forEach(a => a.cancel());
      if (wasMoving) {
        [sky,nightSky,bloom,sun,...deckCards,...all('.photo img')].forEach(target => {
          for (const prop of ['translate','rotate','transform']) target.style.removeProperty(prop);
        });
        calc.style.removeProperty('--turn');
        calc.style.removeProperty('--drift');
      }
    }
    schedule();
  });
  schedule();

  if (scrollY < 20 && !location.hash) {
    all('.title-line').forEach((line,i) => play(line,[
      {clipPath:'inset(0 -30% 100% -30%)',transform:'translateY(45%)'},
      {clipPath:'inset(-35% -30% -38% -30%)',transform:'translateY(0)'}
    ],940,60+i*120));
    play($('h1 .sun-cut'), [{opacity:0,transform:'scale(.1) rotate(-70deg)'},{opacity:1,transform:'scale(1) rotate(24deg)'}],980,310);
    lift($('.intro .lede'),210,17);
    lift($('.intro .actions'),290,13);
  }
  if ('IntersectionObserver' in window) {
    const onView = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
      if (!isIntersecting) return;
      onView.unobserve(target);
      if (motion.matches || target.contains(document.activeElement)) return;
      if (target === flower) {
        all('.petal-strokes path',flower).forEach((path,i) => {
          const d = path.getTotalLength();
          play(path,[{strokeDasharray:d+' '+d,strokeDashoffset:d},{strokeDasharray:d+' '+d,strokeDashoffset:0}],1130,60*i);
        });
      } else if (target.matches('.m-wheel')) {
        if (calc.dataset.stage !== 'input') return;
        play($('.m-shrine'),[{opacity:0,transform:'translateY(12%) scale(.84)'},{opacity:1,transform:'none'}],1100);
        play($('#m-orbits'),[{opacity:.3,transform:'rotate(-46deg)'},{opacity:1,transform:'rotate(0)'}],1580);
      } else if (target.matches('.picture')) {
        play($('img',target),[{clipPath:'ellipse(10% 9% at 50% 50%)'},{clipPath:'ellipse(80% 78% at 50% 50%)'}],940);
        play($('.sticker',target),[{opacity:0,transform:'translateY(35%) rotate(-25deg)'},{opacity:1,transform:'rotate(-11deg)'}],830,215);
      } else if (target.matches('.picker,.steps,.path')) {
        all(':scope > :is(button,li,div)',target).forEach((item,i) => lift(item,i*66,16));
      } else if (target.matches('.case .photo')) {
        play(target,[{clipPath:'inset(0 0 0 65% round 60% 0 0 60%)',opacity:.3},{clipPath:'inset(0 0 0 0 round 0%)',opacity:1}],930);
      } else {
        lift(target);
      }
    }),{rootMargin:'0px 0px -4% 0px'});
    all('.m-wheel,#m-input,.lotus-seam,main section:not(.matrix-tool) h2,.picker,.case .photo,.story .path,.picture,.bio,.steps,.letter,.faq,.lesson .actions').forEach(node=>onView.observe(node));
  }

  // Move the medallion from its old position, trace the axes, then open the numbered beads.
  calc.addEventListener('matrix-reveal',({detail:{from,unlocked}}) => {
    schedule();
    if (motion.matches) return;
    if (unlocked) {
      all('#m-chapters details').forEach((node,i)=>lift(node,i*45,11));
      lift($('#m-headline'));
      return;
    }
    const to = wheel.getBoundingClientRect();
    const x = from.left - to.left + (from.width-to.width)/2;
    const y = from.top - to.top + (from.height-to.height)/2;
    const canTravel = Math.abs(y) < innerHeight*.55;
    const start = canTravel ? 'translate('+x+'px,'+y+'px) scale('+from.width/to.width+')' : 'scale(.91)';
    play(wheel,[{transform:start},{transform:'none'}],785,0,'cubic-bezier(.54,0,.18,1)');
    play($('#m-orbits'),[{transform:'rotate(-90deg)'},{transform:'rotate(0deg)'}],1070);
    play($('#m-lines > g:first-child'),[{clipPath:'circle(0 at 50% 50%)'},{clipPath:'circle(72% at 50% 50%)'}],810,150);
    all('#m-lines g[transform] circle:first-child').forEach((circle,i) => {
      play(circle.parentNode,[{opacity:0},{opacity:1}],340,260 + i*13);
      play(circle,[{transform:'scale(.1)'},{transform:'scale(1.14)',offset:.65},{transform:'scale(1)'}],445,260 + i*13);
    });
    play($('#m-math'),[{opacity:0},{opacity:1}],470,490);
    play($('#m-lines'),[{opacity:0},{opacity:1}],260,160);
    const delay = Math.abs(x) > 70 ? 415 : 180;
    play($('#m-meta'),[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],555,delay);
    play($('#m-preview'),[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],615,delay+75);
  });
  if ('MutationObserver' in window) {
    const swaps = new MutationObserver(records => {
      for (const {target} of records) {
        if (target.hidden || motion.matches) continue;
        if (target.matches('.case')) {
          lift($('.story-body',target),45,17);
          play($('.photo',target),[{opacity:.3,clipPath:'inset(0 28% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)'}],620);
        } else lift(target,0,13);
      }
      schedule();
    });
    all('.case,.answer').forEach(node => swaps.observe(node,{attributes:true,attributeFilter:['hidden']}));
  }
})();
