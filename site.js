(() => {
  'use strict';
  const english = document.documentElement.lang === 'en';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const cap = n => Math.min(1, Math.max(0, n));
  function ease(a, b, n) {
    const x = cap((n-a)/(b-a));
    return x*x*(3-2*x);
  }
  const nav = $('.nav'), skip = $('.in-frame'), jump = $('.jump-contact');
  const intro = $('.intro'), portrait = $('.portrait'), canvas = $('#flight');
  const word = $('.word'), extras = $('.extras'), gaze = $('.gaze');
  const work = $('#work'), inner = $('.work-inner'), end = $('#contact'), outro = $('.outro');
  const about = $('#about'), catalogue = $('#works-list');
  const cards = $$('.project'), filters = $$('.filters [data-filter]');
  const categoryToggle = $('.category-toggle');
  const categories = $('#work-categories');
  const cinema = $('#cinema'), video = $('#showreel');
  const focusSpot = $('.pupil-target');
  const featureCaption = $('.work-heading');
  const archive = $('.archive-head'), toggleLayout = $('.layout-toggle');
  const flow = $('#flow');
  const offerTitle = $('.suggestion-title span');
  const filmMode = $('.switch-film');
  let galleryOpen = false;
  const navTargets = [...nav.querySelectorAll('nav a')];
  const gallery = $('.work-grid');
  let introDest = null;
  // Canvas and its two scripts are optional, even when an embedded browser
  // rejects getContext(). Keep the native, single-screen layout for that scene.
  function scene(factory, ...args) {
    if (typeof factory !== 'function') return null;
    try { return factory(...args); }
    catch (error) { console.warn('Static scene', error); return null; }
  }
  const root = document.documentElement;
  const lens = scene(window.createLens, canvas, portrait, invalidate);
  const film = scene(window.createClosing, end, invalidate);
  let stillCover = !lens || !portrait.naturalWidth;
  let stillContact = !film;
  root.classList.toggle('still-cover', stillCover);
  root.classList.toggle('still-contact', stillContact);
  if (!portrait.naturalWidth) {
    intro.classList.add('no-portrait');
    portrait.addEventListener('load', () => {
      intro.classList.remove('no-portrait');
      // Keep the same height above a visitor already reading the portfolio.
      if (!lens || root.classList.contains('plain') || scrollY > 0 || animation) return;
      stillCover = false;
      root.classList.remove('still-cover');
      resize();
    }, {once:true});
  }
  const guide = $('#guide');
  const rates = $$('.rates-list details');
  // On a wide screen the open service sits in a card beside the list. The card
  // is as tall as the longest service, so choosing never moves the page.
  const priceList = $('.rates-list'), wide = matchMedia('(min-width:1101px)');
  const priceTabs = $$('.price-tabs button');
  $('.price-tabs').hidden = false;
  let family = 'sites';
  function layoutPrices(selected) {
    const visible = rates.filter(item => item.dataset.family === family);
    const current = selected || visible.find(item => item.open);
    priceTabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.family === family)));
    for (const item of rates) {
      item.hidden = !visible.includes(item);
      if (item.hidden || selected) item.open = item === selected;
    }
    priceList.style.setProperty('--choices', visible.length);
    priceList.classList.toggle('side', wide.matches);
    priceList.style.removeProperty('--card');
    if (!wide.matches) return;
    priceList.classList.add('gauge');
    visible.forEach(item => item.open = true);
    const tallest = Math.max(...visible.map(item => item.querySelector('.rates-scope').offsetHeight));
    visible.forEach(item => item.open = item === (current || visible[0]));
    priceList.classList.remove('gauge');
    priceList.style.setProperty('--card', Math.ceil(tallest) + 'px');
  }
  priceTabs.forEach(tab => tab.addEventListener('click', () => {
    if (family === tab.dataset.family) return;
    family = tab.dataset.family;
    layoutPrices();
    invalidate();
    const opened = rates.find(item => item.open);
    if (opened) opened.dispatchEvent(new CustomEvent('service',{bubbles:true}));
    if (location.hash.startsWith('#price-')) changeHash('#prices');
  }));
  rates.forEach(item => item.querySelector('summary').addEventListener('click', e => {
    if (!wide.matches) return;
    e.preventDefault();
    if (item.open) return;
    rates.forEach(other => other.open = other === item);
    item.dispatchEvent(new CustomEvent('service', {bubbles:true}));
  }));
  // Have the screens of the other services ready before they are chosen.
  new IntersectionObserver((entries, watch) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    watch.disconnect();
    if (wide.matches) priceList.querySelectorAll('img').forEach(img => img.loading = 'eager');
  }, {rootMargin:'600px 0px'}).observe(priceList);
  const goals = $$('.goals button');
  const reasons = {
    landing: (english ? "One page brings your offer, examples and pricing together so visitors can choose a consultation and enquire." : 'На одной странице соберём предложение, примеры и цену. Клиент выберет формат консультации и оставит заявку.'),
    website: (english ? "Separate services from courses so visitors can compare options and sign up." : 'Разделим услуги и обучение. Человек сможет сравнить варианты, найти нужную программу и записаться.'),
    bot: (english ? "A few questions lead to a recommendation and a detailed enquiry." : 'Бот задаст несколько вопросов и предложит подходящий вариант. Вы получите запрос с деталями.'),
    crm: (english ? "The bot sends answers and contact details straight to a spreadsheet or CRM." : 'Бот уточнит задачу и сохранит ответы вместе с контактами в таблице или CRM. Переносить их из чата вручную не придётся.'),
    app: english ? 'Start with one task, such as choosing a date or sending a form in Telegram.' : 'Откроем в Telegram один короткий сценарий, например выбор даты и отправку формы.'
  };
  function suggest(goal) {
    const {rate,example} = goal.dataset;
    $('.suggestion [data-example-crm]').hidden = rate !== 'crm';
    const offer = document.getElementById('price-' + rate);
    goals.forEach(b => b.setAttribute('aria-pressed', String(b === goal)));
    $('.suggestion h3').textContent = offer.querySelector('.rates-ask').dataset.pick;
    offerTitle.textContent = offer.querySelector('.rates-fee').textContent;
    $('.suggestion p').textContent = reasons[rate] || offer.querySelector('.rates-lead').textContent;
    const sample = $('.sample');
    const card = cards.find(c => c.dataset.id === example);
    sample.hidden = !card;
    if (card) {
      sample.href = card.querySelector('.project-link').href;
      sample.querySelector('img').src = 'projects/small/' + example + '.webp';
      sample.querySelector('span').textContent = (english ? "Case study “" : 'Кейс «') + card.querySelector('h3').textContent + (english ? '”' : '»');
    }
    $('.guide-next .contact').href = '#brief-' + rate;
    $('.guide-next .text-link').href = '#' + offer.id;
  }
  goals.forEach(b => b.onclick = () => suggest(b));
  if (guide.showModal) {
    $$('[data-guide]').forEach(opener => {
      opener.setAttribute('aria-haspopup','dialog');
      opener.setAttribute('aria-controls','guide');
      opener.onclick = e => {
        e.preventDefault();
        const current = goals.find(b => b.getAttribute('aria-pressed') === 'true');
        suggest(current);
        guide.showModal();
        guide.scrollTop = 0;
        current.focus({preventScroll:true});
      };
    });
    guide.onclick = e => {
      if (e.target !== guide) return;
      const r = guide.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) guide.close();
    };
  }
  // Visitors can try one branch of the bot, using example data only.
  const answers = $$('.answers button');
  const output = $('.example-result');
  $$('[data-example-crm]').forEach(opener => opener.onclick = () => {
    $('.example-wait').hidden = false;
    output.hidden = true;
    answers.forEach(b => b.setAttribute('aria-pressed','false'));
    flow.showModal();
  });
  answers.forEach(btn => btn.onclick = () => {
    answers.forEach(b => b.setAttribute('aria-pressed',String(btn === b)));
    $('.example-wait').hidden = true;
    output.hidden = false;
    output.querySelector('b').textContent = btn.textContent;
    if (!reduce.matches) output.animate?.([{opacity:0, transform:'translateY(8px)'},{opacity:1,transform:'none'}], {duration:240, easing:'ease-out'});
  });
  $('.example-end button').onclick = () => flow.close();
  flow.addEventListener('click', e => {
    if(e.target !== flow) return;
    const r = flow.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) flow.close();
  });
  const questions = $('#questions');
  // Keep the native swipe gesture and offer large tap targets for each case.
  const dmList = $('.dm-list'), dmStep = $('.dm-step');
  const audiences = Array.from(dmStep.querySelectorAll('button'));
  const dmOffset = i => dmList.children[i].offsetLeft - dmList.firstElementChild.offsetLeft;
  dmStep.hidden = false;
  function showDM() {
    const step = dmOffset(1);
    const active = step ? Math.round(Math.max(0, dmList.scrollLeft) / step) : 0;
    audiences.forEach((button, i) => {
      const pressed = String(i === active);
      if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
    });
  }
  audiences.forEach((button, i) => button.onclick = () => {
    dmList.scrollTo({left:dmOffset(i), behavior:reduce.matches ? 'instant' : 'smooth'});
  });
  dmList.addEventListener('scroll', showDM, {passive:true});
  addEventListener('resize', showDM);
  // Initialise the visible step with the first gallery measurement.

  let width, height, run, closeStart, closeEnd, head, pageBottom, priceTop, solutionsTop;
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
  let priceWidth;
  function fitPrices() {
    if (priceWidth === innerWidth) return;
    priceWidth = innerWidth;
    layoutPrices();
  }
  function measure() {
    fitPrices();
    width = work.clientWidth;
    height = intro.clientHeight;
    run = work.offsetTop;
    closeStart = outro.offsetTop;
    // The sticky shot ends before the independent contact and legal footer.
    closeEnd = closeStart + Math.max(0, outro.offsetHeight - end.offsetHeight);
    head = nav.offsetHeight;
    pageBottom = about.offsetTop;
    priceTop = $('#prices').offsetTop + pageBottom;
    solutionsTop = $('#solutions').getBoundingClientRect().top + scrollY - head - 22;
    introDest = cards.find(c=>!c.hidden)?.querySelector('.project-art');
    if (introDest) {
      // Offset coordinates stay stable while the portal itself is transformed.
      let x=0,y=0;
      for(let el=introDest;el && el!==work;el=el.offsetParent){x+=el.offsetLeft;y+=el.offsetTop;}
      // On phones the cover holds two screens. Look at one, not at the gap.
      const pair=width<=740&&!introDest.closest('.concept');
      introDest.cx=x+introDest.offsetWidth*(pair?.27:.5);
      introDest.cy=y+introDest.offsetHeight/2;
    }
    end.dataset.start = closeStart;
    end.dataset.end = closeEnd;
    invalidate();
  }
  function resize() {
    const onGrid = Math.abs(scrollY - run) < 2;
    const onEnd = Math.abs(scrollY - closeEnd) < 2;
    measure();
    const scene = canvas.getBoundingClientRect(), face = portrait.getBoundingClientRect();
    focusSpot.style.left = (face.left-scene.left+face.width*704.2/1254)+'px';
    focusSpot.style.top = (face.top-scene.top+face.height*373.5/1254)+'px';
    if (!stillCover) lens.resize();
    film?.resize();
    if (!animation && (onGrid || onEnd)) scrollTo(0, onGrid ? run : closeEnd);
  }
  function opening(p) {
    const simple = reduce.matches || stillCover;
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
    work.style.opacity = simple ? 1 : ease(.678,.745,p);
    // The first viewport follows the pupil only during the approach.
    // At the exit both transforms are identity and the list scrolls natively.
    work.style.transform = revealed || p < .67 ? '' : 'translateY(' + (scrollY-run) + 'px)';
    work.style.clipPath = simple || p >= .98 ? 'none' : 'circle(' + radius.toFixed(2) + 'px at 50% 50svh)';
    // Open on a detail from the first piece, then align it with the gallery.
    const reveal = simple || p < .67 ? 1 : ease(.75,.98,p);
    if (introDest && reveal < 1) {
      const k = 1-reveal;
      const zoom = 1 + k * (width > 740 ? 1.07 : .59);
      const x = (width/2 - introDest.cx)*k*zoom;
      const y = (height/2 - introDest.cy)*k*zoom;
      inner.style.transform = 'translate3d('+x+'px,'+y+'px,0) scale('+zoom+')';
      featureCaption.style.opacity = ease(.844,.98,p);
    } else {
      inner.style.transform = '';
      featureCaption.style.opacity = '';
    }
  }
  function paint() {
    frame = 0;
    const y = Math.max(0, scrollY);
    const p = cap(y / Math.max(run, 1));
    // Bring up the logo while the final section enters view. The lid
    // itself moves only after the last card has completely passed.
    const approach = cap((y-closeStart+height)/height);
    const closingPart = cap((y-closeStart) / Math.max(1, closeEnd-closeStart));
    const q = reduce.matches || stillContact ? 1 : .067 + .105*approach + .828*closingPart;
    if (dirty || progress !== p) opening(p);
    if (dirty || closing !== q) {
      film?.render(q, reduce.matches || stillContact);
      jump.classList.toggle('active', !reduce.matches && q >= .172 && q < .84);
    }
    progress = p;
    closing = q;
    dirty = false;
    const dark = y >= run - head/2 && y < pageBottom - head/2;
    const section = dark ? (y >= Math.min(questions.offsetTop-head,solutionsTop)-2 ? '#solutions' : '#work') : y >= priceTop - head - 3 && y < closeStart - head ? '#prices' :
      y >= pageBottom - head && y < priceTop - head ? '#about' : '';
    for (const a of navTargets) {
      const active = a.hash === section;
      if (active && !a.hasAttribute('aria-current')) a.setAttribute('aria-current','location');
      if (!active && a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
    }
    nav.style.setProperty('--position', cap(y/Math.max(1,closeEnd)).toFixed(4));
    const alpha = reduce.matches ? 1 :
      (stillCover ? 1 : Math.max(1-ease(.015,.12,p),ease(.95,1,p))) *
      Math.max(1-ease(.15,.172,q),ease(.85,.98,q));
    nav.classList.toggle('over', dark);
    nav.classList.toggle('away', alpha < .05);
    nav.classList.toggle('solid', reduce.matches || stillCover ? y > 2 : y >= run - head/2);
    nav.classList.toggle('by-desk', y >= closeStart);
    nav.style.opacity = alpha;
    nav.style.transform = alpha === 1 ? '' : 'translateY(' + ((alpha-1)*12) + 'px)';
    if (focusOnArrival && !animation) {
      // A deliberate return to the top replays the opening. The scroll
      // itself, restoring history and tab focus never trigger it.
      if (focusOnArrival.matches('.brand') && !reduce.matches) {
        for (const a of word.getAnimations?.({subtree:true}) || []) {
          if (a.animationName === 'letter' || a.animationName === 'signature') a.currentTime = 0;
        }
      }
      focusOnArrival.focus({preventScroll:true});
      focusOnArrival = null;
    }
  }
  addEventListener('pointermove', e => {
    if (stillCover || progress > .12 || reduce.matches || e.pointerType !== 'mouse') return;
    word.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));
    word.style.setProperty('--my',(e.clientY/innerHeight*2-1).toFixed(3));
    const r = $('.seal').getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
    const scale = Math.max(180,Math.hypot(x,y));
    gaze.style.transform = 'translate(' + x*6/scale + 'px,' + y*3/scale + 'px)';
  }, {passive:true});

  // Use the actual pointer for depth. No timers or video downloads on hover.
  let depthFrame;
  for (const card of cards) {
    const art = card.querySelector('.cover');
    card.addEventListener('pointermove',e=>{
      if (e.pointerType!=='mouse'||reduce.matches||card.classList.contains('compact')||innerWidth<=740) return;
      cancelAnimationFrame(depthFrame);
      depthFrame = requestAnimationFrame(()=>{
        const box = art.getBoundingClientRect();
        const x = cap((e.clientX-box.left)/box.width)-.5;
        const y = cap((e.clientY-box.top)/box.height)-.5;
        art.style.setProperty('--px',x.toFixed(3));
        art.style.setProperty('--py',y.toFixed(3));
      });
    }, {passive:true});
    card.addEventListener('pointerleave',()=>{
      cancelAnimationFrame(depthFrame);
      art.style.removeProperty('--px');
      art.style.removeProperty('--py');
    });
  }
  let updatePreviews;
  const firstBatch=()=>category==="all"?3:matchMedia("(max-width:740px)").matches?7:9;
  let batch=firstBatch();
  function layoutProjects(){
    updatePreviews?.();
    const active=cards.filter(c=>!c.hidden);
    const count=Math.min(active.length,batch);
    const remaining=active.length-count;
    const firstLarge=active.length%2===1||active.length>9;
    active.forEach((c,i)=>{
      c.classList.toggle('later',i>=batch);
      c.classList.toggle('feature',(firstLarge&&i===0)||(firstLarge&&!remaining&&i===count-1&&count%2===0));
      c.querySelector('.number').textContent=String(i+1).padStart(2,'0');
    });
    const clientsOnly=category==='all'&&count===3;
    work.toggleAttribute('data-folded',clientsOnly);
    archive.hidden=!remaining;
    archive.querySelector('.shown').textContent=(english ? "Showing " : 'На экране ')+count+(english ? " of " : ' из ')+active.length;
    toggleLayout.querySelector('span').textContent=clientsOnly ? (english?'Explore concepts':'Показать концепты') : (english ? "Show more " : 'Показать ещё ')+Math.min(12,remaining);
    measure();
  }
  toggleLayout.onclick=()=>{
    const next=cards.filter(c=>!c.hidden)[batch];
    batch+=12;
    layoutProjects();
    // The old "more" button moves below the appended work. Keep the first
    // newly exposed project in view even when a browser anchors to the button.
    if(next)move(Math.max(run, scrollY + next.getBoundingClientRect().top - head - 18),0,next);
  };
  // On narrow screens the same buttons expand in the page, above the work.
  function expandCategories(open, restoreFocus = false) {
    categoryToggle.setAttribute('aria-expanded', String(open));
    if (restoreFocus) categoryToggle.focus({preventScroll:true});
    measure();
  }
  const categoriesOpen = () => categoryToggle.getAttribute('aria-expanded') === 'true';
  categoryToggle.onclick = () => expandCategories(!categoriesOpen());
  matchMedia('(max-width:1120px)').addEventListener('change', () => expandCategories(false));
  $('.filters').addEventListener('keydown', e => {
    if (e.key === 'Escape' && categoriesOpen()) {
      e.preventDefault();
      expandCategories(false, true);
    }
  });
  function filter(value) {
    category = value;
    batch=firstBatch();
    work.dataset.category = value;
    filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === value)));
    const active = categories.querySelector('[aria-pressed=true]');
    categoryToggle.querySelector('span').textContent = value === 'all'
      ? (english ? 'All work' : 'Все работы') : active.firstChild.textContent.trim();
    categoryToggle.querySelector('sup').textContent = active.querySelector('sup').textContent;
    if (categoriesOpen()) expandCategories(false, categories.contains(document.activeElement));
    for (const card of cards) card.hidden = value !== 'all' && !card.dataset.group.split(' ').includes(value);
    const offers = $('.work-offer');
    const subset = value === 'sites' ? (english ? ['landing','website','store'] : ['landing','sitebiz','website']) : value === 'telegram' ? ['bot','crm','app'] : [];
    $('.work-summary').hidden = subset.length > 0;
    offers.hidden = !subset.length;
    offers.replaceChildren();
    if (subset.length) {
      const label = document.createElement('strong');
      label.textContent = (english ? "Pricing" : 'Сколько стоит');
      offers.append(label);
    }
    for (const id of subset) {
      const service = document.getElementById('price-' + id);
      const link = document.createElement('a');
      link.href = '#' + service.id;
      link.textContent = service.querySelector('.rates-ask').dataset.pick + ' ' + service.querySelector('.rates-fee').textContent;
      link.onclick = navigate;
      offers.append(link);
    }
    $('#count').textContent = (english ? "Projects shown — " : 'Показано работ — ') + cards.filter(card => !card.hidden).length;
    layoutProjects();
  }
  filters.forEach(btn => btn.addEventListener('click', () => {
    if (btn.dataset.filter === category) {
      if (categoriesOpen()) expandCategories(false, true);
      return;
    }
    filter(btn.dataset.filter);
    // motion.js opens the covers of the new selection.
    dispatchEvent(new CustomEvent('selection',{detail:cards.filter(c=>!c.hidden&&!c.classList.contains('later'))}));
    changeHash(category === 'all' ? '#work' : '#' + category);
    // Focusing a filter from deeper in the list can scroll into the portrait.
    if (scrollY < run || scrollY > run + inner.offsetTop + $('.work-heading').offsetHeight) move(run);
  }));

  // The compact index is optional. The main list stays fully scrollable.
  const findInput=$('#works-list input');
  let currentKind='';
  findInput.addEventListener('input',()=>showKind(currentKind));
  function showKind(kind) {
    currentKind=kind;
    const query=findInput.value.trim().toLocaleLowerCase('ru').replaceAll('ё','е');
    let matches=0;
    $$('.kinds button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.show === kind)));
    $$('#works-list .directory a').forEach(a => {
      const needle=a.textContent;
      a.hidden = (!!kind && !a.dataset.kind.split(' ').includes(kind)) || !needle.toLocaleLowerCase('ru').replaceAll('ё','е').includes(query);
      if(!a.hidden)matches++;
    });
    $('#find-status').textContent=matches?(english ? "Projects found — " : 'Найдено работ — ')+matches:(english ? "No matches. Try a different topic or category." : 'Совпадений нет. Попробуйте другую тему или категорию.');
  }
  $('.open-list').onclick = () => {
    $('#works-list input').value='';
    showKind(category==='all'?'':category);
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
  video.addEventListener('error', () => {
    if (video.hasAttribute('src')) $('.film-error').hidden = false;
  });
  function play(card,vertical=false) {
    const hasFilm = card.dataset.id === 'lyub';
    filmMode.hidden = !hasFilm;
    const reel = hasFilm && vertical;
    cinema.classList.toggle('vertical',reel);
    filmMode.textContent = reel ? (english ? "Site overview · 0:12" : 'Обзор сайта · 0:12') : (english ? "Film · 0:23" : 'Фильм · 0:23');
    filmMode.setAttribute('aria-label',filmMode.textContent+(english ? " — switch video" : ' — переключить видео'));
    $('.film-error').hidden = true;
    showing = card;
    const visible = cards.filter(c => !c.hidden && !c.classList.contains('concept'));
    $('#film-index').textContent = (visible.indexOf(card)+1) + ' / ' + visible.length;
    const title = card.querySelector('h3');
    $('#film-name').replaceChildren(...Array.from(title.childNodes, n => n.cloneNode(true)));
    const demo = card.querySelector('.demo');
    $('.player-case').href = card.querySelector('.project-link').href;
    $('.player-demo').href = demo.href;
    $('.player-demo span').textContent = demo.textContent;
    video.setAttribute('aria-label', (english ? "Project video “" : 'Видео проекта «') + title.textContent + (english ? '”' : '»'));
    const poster=card.querySelector(reel?'.home-shot img':'.screen img');
    video.poster = poster.currentSrc || poster.src;
    video.src = 'projects/' + card.dataset.id + (reel ? '-film' : '') + '.mp4';
    video.muted = !reel;
    video.play().catch(() => {
      if (reel && cinema.open && showing===card && cinema.classList.contains('vertical')) {
        video.muted=true;
        video.play().catch(()=>{});
      }
    });
  }
  function step(direction) {
    const choices = cards.filter(card => !card.hidden && !card.classList.contains('concept'));
    play(choices[(choices.indexOf(showing)+direction+choices.length)%choices.length]);
  }
  filmMode.onclick = () => play(showing,!cinema.classList.contains('vertical'));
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
    if(!document.querySelector('dialog[open]'))returnTo?.focus({preventScroll:true});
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
    // Restore the chosen card by its key after font loading or a grid resize.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    try { sessionStorage.setItem('folio-back', JSON.stringify({id:card.dataset.id,category,galleryOpen})); } catch {}
    if (cinema.open) cinema.close();
    if (catalogue.open) catalogue.close();
  }
  cards.forEach(card => {
    card.querySelectorAll('.watch,.presentation').forEach(button => button.onclick = e => {
      returnTo = e.currentTarget;
      cinema.showModal();
      play(card,button.classList.contains('presentation'));
    });
    card.querySelector('.project-link').onclick = e => remember(e,card);
    if(card.classList.contains('concept'))card.querySelector('.demo').onclick=e=>remember(e,card);
  });
  $('.player-case').onclick = e => remember(e, showing);
  $$('.nv-demo-quote, .project-actions [data-example]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const brief = $('#brief');
    brief.dispatchEvent(new CustomEvent('pickexample', {detail:a.dataset.example}));
    measure();
    move(scrollY + brief.getBoundingClientRect().top - head, 0, brief);
  }));
  $$('.dm-list a:not(.dm-brief), .bio .text-link, .rates-examples a:not(.rates-ask)').forEach(a => {
    const card = cards.find(c => c.querySelector('.project-link').href === a.href);
    if (card) a.onclick = e => remember(e,card);
  });
  $('.sample').onclick = e => {
    const card = cards.find(c => c.querySelector('.project-link').href === e.currentTarget.href);
    if (card && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
      guide.close();
      remember(e,card);
    }
  };

  function cancel() {
    cancelAnimationFrame(animation);
    animation = 0;
    focusOnArrival = null;
  }
  function changeHash(hash) {
    try {history.replaceState({category,galleryOpen}, '', hash);} catch {}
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
  function go(hash, initial = false, fly = false) {
    const price = rates.find(item => '#' + item.id === hash);
    const service = rates.find(item => '#brief-' + item.id.slice(6) === hash);
    const customService = ({'#brief-dashboard':'dashboard','#brief-duo':'duo','#brief-catalog':'catalog','#brief-suite':'suite'})[hash];
    const finale = hash === '#finale' || hash.startsWith('#finale-');
    const card = cards.find(c => hash === '#case-' + c.dataset.id);
    if (card) {
      let previous;
      try { previous = JSON.parse(sessionStorage.getItem('folio-back')); } catch {}
      const group = history.state?.category || (previous?.id === card.dataset.id && previous.category);
      galleryOpen = history.state?.galleryOpen ?? (previous?.id===card.dataset.id && !!previous?.galleryOpen);
      filter(card.dataset.group.split(' ').includes(group) ? group : 'all');
      const pos=cards.filter(c=>!c.hidden).indexOf(card);
      if(pos>=batch){batch+=12*Math.ceil((pos-batch+1)/12);layoutProjects()}
      mark(card);
      // Offset within the grid is independent of the clip and scale of the intro.
      const where = run + card.offsetTop - head - 18;
      move(Math.max(run, where), 0, card);
    } else if (['#ideas','#sites','#telegram','#clients','#shop','#apps','#biz'].includes(hash)) {
      filter(hash.slice(1));
      move(run, 0, work);
    } else if (hash === '#work') {
      if (initial && ['ideas','sites','telegram','clients','shop','apps','biz'].includes(history.state?.category)) filter(history.state.category);
      else if (category !== 'all') filter('all');
      const duration = stillCover || !fly || initial || scrollY >= run ? 0 : Math.max(220, 600*(1-progress));
      move(run, duration, work);
    } else if (hash === '#contact' || finale) {
      if (stillContact || reduce.matches || (!finale && (initial || scrollY > closeEnd))) move(closeEnd,0,end);
      else {
        if (finale || scrollY < closeStart) move(closeStart);
        const part = cap((scrollY-closeStart)/Math.max(1,closeEnd-closeStart));
        move(closeEnd, Math.max(280, 1980*(1-part)), end);
      }
    } else if (hash === '#solutions' || hash === '#demo') {
      const target=$(hash);
      move(scrollY + target.getBoundingClientRect().top - head - (hash === '#solutions' ? 22 : 0), 0, target);
    } else if (hash === '#questions') {
      move(scrollY + questions.getBoundingClientRect().top - head, 0, questions);
    } else if (hash === '#about') move(about.offsetTop, 0, about);
    else if (price) {
      root.classList.add('still');
      family = price.dataset.family;
      layoutPrices(price);
      invalidate();
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('still')));
      move(scrollY + (wide.matches ? $('.price-tabs') : price).getBoundingClientRect().top - head - 8, 0, price.querySelector('summary'));
    } else if (service || customService || ['#prices','#brief','#ticket'].includes(hash) || (!english && hash === '#all-services')) {
      const block = service || customService ? $('#brief') : $(hash);
      if (service || customService) {
        block.dispatchEvent(new CustomEvent('pickservice', {detail:service?.id.slice(6) || customService}));
      }
      move(scrollY + block.getBoundingClientRect().top - head, 0, block);
    }
    else if (hash === '#top') move(0, 0, initial ? null : $('.brand'));
    if (!initial && hash !== '#ticket') changeHash(hash);
  }
  $('.again').onclick = () => go('#finale');
  function navigate(e) {
    const a = e.currentTarget;
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    e.preventDefault();
    if (flow.open) flow.close();
    if (guide.open) guide.close();
    if (a === skip) {changeHash('#work');move(run, 0, work);}
    else if (a === jump || a.matches('.talk, .bio .contact')) {changeHash('#contact');move(closeEnd, 0, end);}
    // Only the two eyes start a timed flight. Other links go straight to
    // their destination, and manual scrolling still controls the lens.
    else go(a.getAttribute('href'), false, a.matches('.pupil-target, .seal'));
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click',navigate));
  addEventListener('keydown', e => {
    if (e.defaultPrevented || $('#tryout')?.open || $('#show').open || e.ctrlKey || e.metaKey || e.altKey || catalogue.open || guide.open || flow.open || e.target.closest('input,textarea,select')) return;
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
  reduce.addEventListener('change', () => {
    resize();
    // The shorter static cover changes the destination during a flight.
    if (reduce.matches && animation && focusOnArrival === work) move(run, 0, work);
  });
  if ('ResizeObserver' in window) {
    // Do not change the measured price layout in a ResizeObserver delivery.
    let measureFrame;
    const observe = new ResizeObserver(() => {
      if (!measureFrame) measureFrame = requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
      });
    });
    observe.observe(work);
    observe.observe(about);
    observe.observe(questions);
    observe.observe($('#demo'));
  }
  if (typeof createShowcase==='function') {
    createShowcase({
      cards:cards.filter(c=>!c.classList.contains('concept')), reduce, remember,
      current:()=>showing,
      request(card){
        const brief=$('#brief');
        brief.dispatchEvent(new CustomEvent('pickexample',{detail:card.dataset.id}));
        measure();
        move(scrollY+brief.getBoundingClientRect().top-head,0,brief);
      }
    });
  }
  // Preview widgets are an enhancement. Until their styles are available,
  // gallery links go directly to the full examples, including on a failed load.
  async function loadPreviews() {
    const template = $('#preview-styles');
    if (!template) return;
    const assets = template.content;
    const pending = Array.from(assets.querySelectorAll('link,script[src]'), node =>
      new Promise(resolve => {
        const script = node.tagName === 'SCRIPT';
        const resource = script ? document.createElement('script') : node;
        resource.onload = () => resolve(true);
        resource.onerror = () => resolve(false);
        if (script) {
          resource.async = false;
          resource.src = node.src;
        }
        document.head.append(resource);
      }));
    template.remove();
    if ((await Promise.all(pending)).every(Boolean) && typeof createPreviews === 'function') {
      updatePreviews = createPreviews({cards, remember, reduce});
      measure();
    }
  }
  // Keep native case links until preview code and fonts have loaded.
  const previewWatch = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    previewWatch.disconnect();
    loadPreviews();
  }, {rootMargin:'200px 0px'});
  previewWatch.observe($('.own-ideas'));
  if (location.hash && location.hash !== '#top') loadPreviews();
  addEventListener('scroll', loadPreviews, {passive:true, once:true});
  work.addEventListener('focusin', loadPreviews, {once:true});
  for (const link of document.querySelectorAll('a[href="#work"]')) {
    link.addEventListener('pointerenter', loadPreviews, {once:true});
    link.addEventListener('focus', loadPreviews, {once:true});
  }
  // WebKit can report a failed stylesheet after deferred scripts start.
  function staticLayout() {
    stillCover = stillContact = true;
    root.classList.add('plain', 'still-cover', 'still-contact');
    if (root.classList.contains('js')) resize();
  }
  if (root.classList.contains('plain')) staticLayout();
  else $('#base-css')?.addEventListener('error', staticLayout, {once:true});
  root.classList.add('js');
  galleryOpen = !!history.state?.galleryOpen;
  work.dataset.category = category;
  layoutProjects();
  showDM();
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
    priceWidth = 0; // The fonts have changed the length of the texts.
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
