(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const cap = n => Math.min(1, Math.max(0, n));
  function ease(a, b, n) {
    const x = cap((n-a)/(b-a));
    return x*x*(3-2*x);
  }
  const nav = $('.nav'), talk = $('.talk'), skip = $('.in-frame'), jump = $('.jump-contact');
  const intro = $('.intro'), portrait = $('.portrait'), canvas = $('#flight');
  const word = $('.word'), extras = $('.extras'), gaze = $('.gaze');
  const work = $('#work'), inner = $('.work-inner'), end = $('#contact'), outro = $('.outro');
  const about = $('#about'), catalogue = $('#works-list');
  const cards = $$('.project'), filters = $$('.filters [data-filter]');
  const cinema = $('#cinema'), video = $('#showreel');
  const lens = createLens(canvas, portrait, invalidate);
  const film = createClosing(end, invalidate);
  let height, run, closeStart, closeEnd, head, pageBottom;
  let frame, animation, focusOnArrival, progress = 0, closing = 0, dirty = true;
  let category = 'all', showing, selected, returnTo;
  function invalidate() {
    dirty = true;
    queue();
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  // Use the actual boundaries of the two scenes. No wheel, touch or scroll
  // handlers advance the gallery or convert vertical movement to slides.
  function measure() {
    height = intro.clientHeight;
    run = work.offsetTop;
    closeStart = outro.offsetTop;
    closeEnd = closeStart + outro.offsetHeight - end.offsetHeight;
    head = nav.offsetHeight;
    pageBottom = about.offsetTop;
    end.dataset.start = closeStart;
    end.dataset.end = closeEnd;
    invalidate();
  }
  function resize() {
    const onGrid = Math.abs(scrollY - run) < 2;
    const onEnd = Math.abs(scrollY - closeEnd) < 2;
    measure();
    lens.resize();
    film.resize();
    if (!animation && (onGrid || onEnd)) scrollTo(0, onGrid ? run : closeEnd);
  }
  function opening(p) {
    const simple = reduce.matches;
    const revealed = simple || p >= 1;
    const flying = !simple && p > 0 && p < .98;
    const start = simple ? 1 : 1 - ease(.01, .145, p);
    extras.style.opacity = start;
    extras.inert = start < .15;
    word.style.opacity = simple ? 1 : 1 - ease(.02, .245, p);
    word.style.transform = 'translate(-50%,-50%) scale(' + (simple ? 1 : 1+p*.89) + ')';
    intro.style.visibility = simple || p < .98 ? 'visible' : 'hidden';
    intro.inert = !simple && p > .95;
    portrait.style.visibility = flying || intro.inert ? 'hidden' : 'visible';
    canvas.style.visibility = flying ? 'visible' : 'hidden';
    skip.classList.toggle('active', flying && p >= .13 && p < .97);
    const radius = flying ? lens.render(p) : 0;
    work.classList.toggle('entering', !revealed);
    work.inert = !simple && p < .97;
    work.style.visibility = simple || p > .67 ? 'visible' : 'hidden';
    work.style.opacity = simple ? 1 : ease(.69, .79, p);
    // The first viewport follows the pupil only during the approach.
    // At the exit both transforms are identity and the list scrolls natively.
    work.style.transform = revealed || p < .67 ? '' : 'translateY(' + (scrollY-run) + 'px)';
    work.style.clipPath = simple || p >= .98 ? 'none' : 'circle(' + radius.toFixed(2) + 'px at 50% 50svh)';
    inner.style.transform = simple || p >= .977 || p < .67 ? '' : 'scale(' + (.23+ease(.676,.977,p)*.77) + ')';
  }
  function paint() {
    frame = 0;
    const y = Math.max(0, scrollY);
    const p = cap(y / Math.max(run, 1));
    // Bring up the logo while the final section enters view. The lid
    // itself moves only after the last card has completely passed.
    const approach = cap((y-closeStart+height)/height);
    const closingPart = cap((y-closeStart) / Math.max(1, closeEnd-closeStart));
    const q = reduce.matches ? 1 : .067 + .105*approach + .828*closingPart;
    if (dirty || progress !== p) opening(p);
    if (dirty || closing !== q) {
      film.render(q, reduce.matches);
      jump.classList.toggle('active', !reduce.matches && q >= .172 && q < .84);
    }
    progress = p;
    closing = q;
    dirty = false;
    const dark = y >= run - head/2 && y < closeStart - head/2;
    const alpha = reduce.matches ? 1 :
      Math.max(1-ease(.015,.12,p),ease(.95,1,p)) *
      Math.max(1-ease(.15,.172,q),ease(.85,.98,q));
    nav.classList.toggle('over', dark);
    nav.classList.toggle('away', alpha < .05);
    nav.classList.toggle('solid', y > run+1);
    nav.classList.toggle('by-desk', y >= closeStart && y < pageBottom - head);
    nav.style.opacity = alpha;
    nav.style.transform = alpha === 1 ? '' : 'translateY(' + ((alpha-1)*12) + 'px)';
    const direct = y >= closeEnd - 2;
    if (direct !== talk.hasAttribute('target')) {
      if (direct) {
        talk.href = $('.message').href;
        talk.target = '_blank';
        talk.rel = 'noopener noreferrer';
      } else {
        talk.href = '#contact';
        talk.removeAttribute('target');
        talk.removeAttribute('rel');
      }
    }
    if (focusOnArrival && !animation) {
      focusOnArrival.focus({preventScroll:true});
      focusOnArrival = null;
    }
  }
  addEventListener('pointermove', e => {
    if (progress > .12 || reduce.matches || e.pointerType !== 'mouse') return;
    const r = $('.seal').getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
    const scale = Math.max(180,Math.hypot(x,y));
    gaze.style.transform = 'translate(' + x*6/scale + 'px,' + y*3/scale + 'px)';
  }, {passive:true});

  function filter(value) {
    category = value;
    filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === value)));
    for (const card of cards) card.hidden = value !== 'all' && !card.dataset.group.split(' ').includes(value);
    $('#count').textContent = 'Показано работ — ' + cards.filter(card => !card.hidden).length;
    measure();
  }
  filters.forEach(btn => btn.addEventListener('click', () => {
    filter(btn.dataset.filter);
    changeHash('#work');
    if (scrollY > run + inner.offsetTop + $('.work-heading').offsetHeight) move(run);
  }));

  // The compact index is optional. The main list stays fully scrollable.
  function showKind(kind) {
    $$('.kinds button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.show === kind)));
    $$('#works-list .directory a').forEach(a => {
      a.hidden = !!kind && !a.dataset.kind.split(' ').includes(kind);
    });
  }
  $('.open-list').onclick = () => {
    showKind({all:'',sites:'site',telegram:'bot'}[category]);
    catalogue.showModal();
    catalogue.scrollTop = 0;
  };
  $$('.kinds button').forEach(btn => btn.onclick = () => showKind(btn.dataset.show));
  catalogue.addEventListener('click', e => {
    const link = e.target.closest('.directory a');
    if (link) {
      const card = cards.find(c => c.querySelector('.project-link').href === link.href);
      remember(e, card);
    } else if (e.target === catalogue) {
      const rect = catalogue.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) catalogue.close();
    }
  });

  // One on-demand player, with the same order and selection as the visible grid.
  function play(card) {
    showing = card;
    const visible = cards.filter(c => !c.hidden);
    $('#film-index').textContent = (visible.indexOf(card)+1) + ' / ' + visible.length;
    const title = card.querySelector('h3');
    $('#film-name').replaceChildren(...Array.from(title.childNodes, n => n.cloneNode(true)));
    const demo = card.querySelector('.demo');
    $('.player-case').href = card.querySelector('.project-link').href;
    $('.player-demo').href = demo.href;
    $('.player-demo').textContent = demo.textContent;
    video.setAttribute('aria-label', 'Видео проекта «' + title.textContent + '»');
    video.poster = card.querySelector('img').currentSrc || card.querySelector('img').src;
    video.src = 'projects/' + card.dataset.id + '.mp4';
    video.play().catch(() => {});
  }
  function step(direction) {
    const choices = cards.filter(card => !card.hidden);
    play(choices[(choices.indexOf(showing)+direction+choices.length)%choices.length]);
  }
  $('.previous').onclick = () => step(-1);
  $('.following').onclick = () => step(1);
  let swipe;
  cinema.addEventListener('touchstart', e => {
    const onControls = e.target === video && e.touches[0].clientY > video.getBoundingClientRect().bottom-54;
    swipe = e.touches.length === 1 && !onControls ? e.touches[0] : null;
  }, {passive:true});
  cinema.addEventListener('touchend', e => {
    if (!swipe) return;
    const dx = e.changedTouches[0].clientX-swipe.clientX;
    const dy = e.changedTouches[0].clientY-swipe.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.7) step(dx > 0 ? -1 : 1);
    swipe = null;
  }, {passive:true});
  cinema.addEventListener('click', e => { if (e.target === cinema) cinema.close(); });
  cinema.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    returnTo?.focus({preventScroll:true});
  });
  function mark(card) {
    if (selected) selected.querySelector('.cover').style.viewTransitionName = '';
    selected = card;
    card.querySelector('.cover').style.viewTransitionName = 'film';
  }
  function remember(e, card) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    mark(card);
    changeHash('#case-' + card.dataset.id);
    try { sessionStorage.setItem('folio-back', JSON.stringify({id:card.dataset.id,category})); } catch {}
    if (cinema.open) cinema.close();
    if (catalogue.open) catalogue.close();
  }
  cards.forEach(card => {
    card.querySelector('.watch').onclick = e => {
      returnTo = e.currentTarget;
      cinema.showModal();
      play(card);
    };
    card.querySelector('.project-link').onclick = e => remember(e,card);
  });
  $('.player-case').onclick = e => remember(e, showing);
  $('.text-link').onclick = e => remember(e, cards.find(c => c.dataset.id === 'yulia'));

  function cancel() {
    cancelAnimationFrame(animation);
    animation = 0;
    focusOnArrival = null;
  }
  function changeHash(hash) {
    try {history.replaceState({category}, '', hash);} catch {}
  }
  function move(to, duration = 0, focus = null) {
    cancel();
    const from = scrollY;
    focusOnArrival = focus;
    if (!duration || reduce.matches || Math.abs(to-from)<2) {
      scrollTo(0,to);
      invalidate();
      return;
    }
    let start;
    function tick(now) {
      start ??= now;
      const t = cap((now-start)/duration);
      const d = t < .16 ? t*t/.32 : t > .84 ? .84-(1-t)*(1-t)/.32 : t-.08;
      scrollTo(0,from+(to-from)*d/.84);
      animation = t<1 ? requestAnimationFrame(tick) : 0;
      queue();
    }
    animation = requestAnimationFrame(tick);
  }
  function go(hash, initial = false) {
    const finale = hash === '#finale' || hash.startsWith('#finale-');
    const card = cards.find(c => hash === '#case-' + c.dataset.id);
    if (card) {
      let previous;
      try { previous = JSON.parse(sessionStorage.getItem('folio-back')); } catch {}
      const group = history.state?.category || (previous?.id === card.dataset.id && previous.category);
      filter(card.dataset.group.split(' ').includes(group) ? group : 'all');
      mark(card);
      // Offset within the grid is independent of the clip and scale of the intro.
      const where = run + card.offsetTop - head - 18;
      move(Math.max(run, where), 0, card);
    } else if (hash === '#work') {
      if (initial && history.state?.category) filter(history.state.category);
      else if (category !== 'all') filter('all');
      const duration = initial || scrollY >= run ? 0 : Math.max(280, 3250*(1-progress));
      move(run, duration, work);
    } else if (hash === '#contact' || finale) {
      if (reduce.matches || (!finale && (initial || scrollY > closeEnd))) move(closeEnd,0,end);
      else {
        if (finale || scrollY < closeStart) move(closeStart);
        const part = cap((scrollY-closeStart)/Math.max(1,closeEnd-closeStart));
        move(closeEnd, Math.max(280, 3100*(1-part)), end);
      }
    } else if (hash === '#about') move(about.offsetTop, 0, about);
    else if (['#prices','#brief','#ticket'].includes(hash)) {
      const block = $(hash);
      move(scrollY + block.getBoundingClientRect().top - head, 0, block);
    }
    else if (hash === '#top') move(0, initial || scrollY > run+120 ? 0 : 2200, $('.brand'));
    if (!initial && hash !== '#ticket') changeHash(hash);
  }
  $('.again').onclick = () => go('#finale');
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    e.preventDefault();
    if (a === skip) {changeHash('#work');move(run, 0, work);}
    else if (a === jump) {changeHash('#contact');move(closeEnd, 0, end);}
    else go(a.getAttribute('href'));
  }));
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || catalogue.open || e.target.closest('input,textarea,select')) return;
    if (cinema.open) {
      if (e.target !== video && ['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        step(e.key === 'ArrowRight' ? 1 : -1);
      }
      return;
    }
    if (['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(e.key)) cancel();
    if (e.key === 'Escape' && closing >= .172 && closing < 1) move(closeEnd,0,end);
    if (e.key === 'Escape' && progress > 0 && progress < .96) move(0,0,$('.brand'));
  });
  let interacted = false;
  for (const event of ['wheel','touchstart','pointerdown','keydown']) {
    addEventListener(event, () => {interacted = true;cancel();}, {passive:true,capture:true});
  }
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',resize,{passive:true});
  addEventListener('hashchange',() => go(location.hash,true));
  reduce.addEventListener('change', resize);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(work);
  resize();
  const route = location.hash;
  const finale = route.startsWith('#finale');
  if (route && !finale) go(route,true);
  paint();
  // Webfonts can reflow the descriptions. Re-align deep links only until
  // the visitor takes control, never when they are already browsing.
  Promise.all([document.fonts.ready, new Promise(resolve => {
    if (document.readyState === 'complete') resolve();
    else addEventListener('load', resolve, {once:true});
  })]).then(() => {
    resize();
    if (route && route === location.hash && !interacted) go(route,true);
  });
  addEventListener('pageshow', e => {
    if (e.persisted) {
      resize();
      if (location.hash.startsWith('#case-')) go(location.hash, true);
    }
  });
})();
