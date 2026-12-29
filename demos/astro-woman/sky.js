/* Ornamental astrolabe. The moving rings are an illustration, not an ephemeris.
   The portrait stays still, in a responsive frame around the original photograph. */
const sky = (() => {
  const glyphs = [
    'M0 12C0-6-4-10-8-10C-13-10-13-3-10 0M0 12C0-6 4-10 8-10C13-10 13-3 10 0',
    'M-11-11C-8-11-7-4 0-4S8-11 11-11M8 4A8 8 0 1 1-8 4A8 8 0 1 1 8 4',
    'M-10-11Q0-7 10-11M-10 11Q0 7 10 11M-5-9V9M5-9V9',
    'M12-6C4-12-11-9-11-2a4 4 0 1 0 4-4M-12 6C-4 12 11 9 11 2a4 4 0 1 0-4 4',
    'M-4 1a4 4 0 1 0 0 5C-1 3-8-3-4-9C0-14 10-11 7-3L4 6C2 13 9 13 11 7',
    'M-13-10Q-10-11-10-6V6M-10-7Q-4-14-4-6V6M-4-7Q2-14 2-6V4Q2 10 10 11M2-1Q11-12 10-3Q10 7 0 11',
    'M-11 5H-4C-15-13 15-13 4 5H11M-11 10H11',
    'M-13-10Q-10-11-10-6V6M-10-7Q-4-14-4-6V6M-4-7Q2-14 2-6V4Q2 11 12 6L8 5M12 6L10 10',
    'M-10 10L10-10H1M10-10V-1M-9-2L2 9',
    'M-12-6Q-6-18-5 4L1-8Q4-14 4 2Q4 10 9 8A4 4 0 1 0 4 3C3 7 0 11-6 11',
    'M-12-1l6-5 3 5 6-5 3 5 6-5M-12 7l6-5 3 5 6-5 3 5 6-5',
    'M-8-11Q2 0-8 11M8-11Q-2 0 8 11M-10 0H10'
  ];
  const star = 'M0-16Q1-1 12 0Q1 1 0 16Q-1 1-12 0Q-1-1 0-16Z';
  function dial() {
    const ticks=Array.from({length:360},(_,i)=>
      '<path transform="rotate('+i+')" d="M0-394v'+(i%30===0?58:i%5===0?11:5)+'"/>'
    ).join('');
    return `<svg class="dial" viewBox="-465 -465 930 930" fill="none" stroke="currentColor" aria-hidden="true">
      <defs>
        <radialGradient id="light"><stop stop-color="#fffce5"/><stop offset=".09" stop-color="#ffcf85"/><stop offset=".29" stop-color="#ff9833" stop-opacity=".33"/><stop offset="1" stop-color="#ff9833" stop-opacity="0"/></radialGradient>
        <radialGradient id="pearl" cx=".2" cy=".25" r=".85"><stop stop-color="#fff7d9"/><stop offset=".42" stop-color="#edb07c"/><stop offset="1" stop-color="#5e3327"/></radialGradient>
        <g id="spark" stroke="none"><circle r="44" fill="url(#light)"/><path fill="#fff4ce" d="${star}"/></g>
      </defs>
      <circle r="433" opacity=".43" stroke-dasharray="2 8"/>
      <circle r="413" opacity=".5"/><circle r="397" opacity=".86"/>
      <g class="degrees">
        <g opacity=".8">${ticks}</g>
        <circle r="338" opacity=".85"/><circle r="332" opacity=".4"/>
        ${glyphs.map((d,i)=>`<path d="${d}" transform="rotate(${i*30+15}) translate(0 -362) scale(1.09)" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"/>`).join('')}
      </g>
      <g class="precession">
        <circle r="276" stroke-dasharray="1 5" opacity=".9"/>
        <g opacity=".48"><path d="M0-332L288 166H-288ZM0 332L-288-166H288Z"/>
        <ellipse rx="185" ry="332" transform="rotate(45)"/><ellipse rx="185" ry="332" transform="rotate(-45)"/></g>
        ${[0,60,120,180,240,300].map(i=>`<circle transform="rotate(${i})" cy="-332" r="4" fill="#f7d7a5"/>`).join('')}
      </g>
      <g class="transit"><use href="#spark" x="-413"/><use href="#spark" x="413"/>
      <circle cy="-413" r="10" fill="url(#pearl)"/><circle cy="413" r="6" fill="#ffe2a5"/></g>
      <g class="satellite"><circle cy="-276" r="14" fill="url(#pearl)"/><use href="#spark" y="276"/></g>
    </svg>`;
  }
  function scene(){
    return `<div class="sky" aria-hidden="true">
      <div class="firmament"></div>
      <div class="stage">
        <div class="wheel">${dial()}</div>
        <svg class="marina" viewBox="0 0 520 690" aria-hidden="true">
        <defs><clipPath id="portrait-frame">
          <path transform="translate(-574 -78)" d="M582 768L609 738L612 719L597 715Q609 675 613 624C615 566 628 523 638 468Q646 392 672 363Q667 361 662 362Q667 356 657 350Q666 355 664 349Q656 335 676 323Q670 318 681 312Q694 307 702 296Q695 281 706 255C706 240 719 219 725 192Q731 163 751 136Q771 95 814 88Q821 86 831 89Q852 86 871 96Q908 109 933 164Q950 194 949 220Q951 237 968 256Q993 272 972 294Q966 313 987 322Q983 326 992 324L988 330Q1000 328 1004 336L997 337Q1012 349 1011 364Q1014 372 1017 377Q1030 411 1037 460C1040 506 1067 553 1070 614L1072 670L1086 722L1074 730L1082 768Z"/>
        </clipPath></defs>
        <image href="assets/author1.webp" x="-574" y="-78" width="1344" height="768" clip-path="url(#portrait-frame)"/>
        </svg>
      </div>
      <div class="glints">${Array.from({length:30},(_,i)=>`<i style="left:${(i*31.67+4)%100}%;top:${(i*i*13.73+12)%92}%;--tw:${-(i%12)*.5}s;--size:${i%7===0?4:2}px"></i>`).join('')}</div>
    </div>`;
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let stopped;
  try { stopped = localStorage.getItem('aw-still'); } catch {}
  function reflect(){
    const pause = reduced.matches || stopped==='yes';
    document.documentElement.classList.toggle('still',pause);
    if(pause){
      const scene=document.querySelector('.hero');
      scene?.style.removeProperty('--dx');scene?.style.removeProperty('--dy');
      scene?.querySelector('.wheel')?.style.removeProperty('rotate');
      scene?.querySelector('.firmament')?.style.removeProperty('transform');
    }
    const btn = document.getElementById('motion');
    if (!btn) return;
    btn.hidden = reduced.matches;
    btn.setAttribute('aria-label',pause?'Включить анимацию':'Остановить анимацию');
    btn.title=btn.getAttribute('aria-label');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+(pause?'M7 4L20 12 7 20Z':'M7 5H10V19H7ZM14 5H17V19H14Z')+'"/></svg>';
  }
  reduced.addEventListener('change', reflect);
  const Observer = window.IntersectionObserver || class {observe(){} unobserve(){} disconnect(){}};
  const onScreen = new Observer(entries=>entries.forEach(e=>{
    if (e.isIntersecting) {
      e.target.classList.add('arrived');
      onScreen.unobserve(e.target);
    }
  }), {rootMargin:'0px 0px 14% 0px'});
  const visibility = new Observer(entries=>entries.forEach(e=>{
    e.target.classList.toggle('rest',!e.isIntersecting);
  }));
  let detach=()=>{};
  function mount(){
    detach();
    onScreen.disconnect();visibility.disconnect();reflect();
    document.querySelectorAll('.stories,.formats,.observatory,.bio,.journey-art').forEach((el,i)=>{
      if(el.getBoundingClientRect().top < window.innerHeight*.88) return;
      el.style.setProperty('--delay',(i%3)*65+'ms');
      el.classList.add('approach');onScreen.observe(el);
    });
    const hero = document.querySelector('.hero');
    if (!hero) return;
    visibility.observe(hero);
    // Use composited transforms around the stationary portrait. Do no work
    // while the scene is outside the viewport or motion is disabled.
    const wheel=hero.querySelector('.wheel'),skyLayer=hero.querySelector('.firmament');
    let scrollFrame=0;
    function parallax(){
      if(scrollFrame||document.documentElement.classList.contains('still')||hero.classList.contains('rest')&&scrollY>hero.clientHeight)return;
      scrollFrame=requestAnimationFrame(()=>{
        if(document.documentElement.classList.contains('still')){scrollFrame=0;return}
        const progress=Math.min(1,Math.max(0,scrollY/hero.clientHeight));
        wheel.style.rotate=(progress*42)+'deg';
        skyLayer.style.transform='translateY('+progress*9+'%) scale('+(1+progress*.06)+')';
        scrollFrame=0;
      });
    }
    window.addEventListener('scroll',parallax,{passive:true});
    detach=()=>{window.removeEventListener('scroll',parallax);cancelAnimationFrame(scrollFrame)};
    document.getElementById('motion').onclick=()=>{
      stopped=stopped==='yes'?'no':'yes';
      try {localStorage.setItem('aw-still',stopped);} catch {}
      reflect();
      if(stopped==='no')parallax();
    };
    let raf = 0;
    hero.onpointermove=e=>{
      if(e.pointerType!=='mouse'||document.documentElement.classList.contains('still')||raf)return;
      raf=requestAnimationFrame(()=>{
        const rect=hero.getBoundingClientRect();
        hero.style.setProperty('--dx',(e.clientX/rect.width-.5)*24+'px');
        hero.style.setProperty('--dy',((e.clientY-rect.top)/rect.height-.5)*18+'px');
        raf=0;
      });
    };
    hero.onpointerleave=()=>{hero.style.setProperty('--dx','0px');hero.style.setProperty('--dy','0px')};
  }
  return {scene, mount};
})();
