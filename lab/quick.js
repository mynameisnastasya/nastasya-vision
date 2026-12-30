'use strict';

// Quick previews share the real markup and interactions of each case.
function createPreviews({cards, remember, reduce, request}) {
  const english = document.documentElement.lang === 'en';
  const panel = document.getElementById('tryout');
  if (!panel?.showModal || !window.fetch) return;
  const get = sel => panel.querySelector(sel);
  const slot = get('.live-stage'), full = get('.live-open'), quote = get('.live-quote');
  const eligible = cards.filter(c => c.classList.contains('concept'));
  const strip = document.querySelector('.live-start');
  const amount = strip.querySelector('sup');
  let pool = [], current, run = 0, last, pointer;
  const cache = new Map();
  function updatePicker() {
    const total = eligible.filter(c => !c.hidden).length;
    strip.hidden = !total;
    amount.textContent = total;
  }
  async function getSample(link) {
    if (cache.has(link)) return cache.get(link);
    const url = new URL(link);
    if (url.origin !== location.origin) throw new Error('External preview');
    const response = await fetch(url);
    if (!response.ok) throw new Error('Preview unavailable');
    const tree = document.createElement('template');
    tree.innerHTML = (await response.text()).replace(/^[\s\S]*?<body\b/,'<div').replace(/<\/body>[\s\S]*$/,'</div>');
    const sample = tree.content.querySelector('.device');
    if (!sample) throw new Error('Missing demo');
    // The standalone fallback may reference media relative to the case.
    sample.querySelectorAll("noscript").forEach(el => el.remove());
    sample.style.cssText = tree.content.firstElementChild.style.cssText;
    const data = {
      view: sample.cloneNode(true),
      explanation: tree.content.querySelector('.hint p').textContent,
      theme: tree.content.querySelector('.hint h2').textContent
    };
    cache.set(link,data);
    return data;
  }
  function playSample(widget) {
    if (widget.classList.contains('pelago')) return;
    if (widget.classList.contains('soku')) return window.initSoku(widget);
    if (widget.classList.contains('miette')) return window.initMiette(widget);
    const options = Array.from(widget.querySelectorAll('.answers button'));
    const panels = Array.from(widget.querySelectorAll('.result'));
    let selected = 0;
    for (const [index, b] of options.entries()) {
      b.onclick = () => {
        if (selected === index) return;
        selected = index;
        options.forEach((item,i) => item.setAttribute('aria-pressed',String(index===i)));
        panels.forEach((node,i) => node.setAttribute('aria-hidden',String(index!==i)));
        if (!reduce.matches) {
          panels[index].querySelector('.vec').animate([{opacity:0,transform:'scale(.8) translateY(12px)'},{opacity:1,transform:'none'}],{duration:390,easing:'cubic-bezier(.2,.7,.2,1)'});
          panels[index].querySelector('.txt').animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:320});
        }
      };
      b.onkeydown = e => {
        if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        const next = options[(index+(e.key==='ArrowRight'?1:options.length-1)) % options.length];
        next.click();
        next.focus();
      };
    }
  }
  async function draw(card) {
    current = card;
    const id = ++run;
    const url = card.querySelector('.project-link').href;
    const name = card.querySelector('h3').textContent;
    const hints = {noctil:"Лупой можно управлять мышью, пальцем или стрелками.",rytm:"Нажмите «Играть», чтобы включить звук.",ponzu:"Демо заказа. Данные остаются в браузере.",flux:"Демобилет без права входа.",sirra:"Расчёт для двоих. Бронирование не отправляется.",puff:"Таймер работает, пока открыто демо.",kroma:"Пример цветов обивки.",typeplay:"Сохраните свой постер в PNG.",hoyde:"Маршрут создан для демонстрации.",orfe:"Пример гравировки на обеих сторонах.",soku:"Выбор размера и корзина работают в деморежиме.",pelago:"Три короткие истории. Звук включается по нажатию.",miette:"Посмотрите, как выглядит надпись. Заказ не отправляется."};
    get(".live-label").textContent = english ? "Russian-language demo · Sample data only" : hints[card.dataset.id] || "Выберите вариант в демо. Данные условные.";
    const pos = pool.indexOf(card);
    get('.live-num').textContent = [pos+1,pool.length].map(n=>String(n).padStart(2,'0')).join(' / ');
    full.href = url;
    quote.href = card.querySelector('.project-actions [data-example]').href;
    quote.setAttribute('aria-label', english ? 'Get a quote for a project like ' + name : 'Обсудить проект по примеру «' + name + '»');
    get('.live-name').textContent = name;
    get('.live-why').textContent = '';
    get('.live-type').textContent = card.querySelector('.kind').lastChild.textContent.trim();
    const picture = card.querySelector('img');
    get('.live-art').src = picture.currentSrc || picture.src;
    get('.live-next').title = pool[(pos+1)%pool.length].querySelector('h3').textContent;
    slot.setAttribute('aria-busy','true');
    slot.textContent = (english ? "Loading demo…" : 'Загружаю демо…');
    panel.scrollTop = 0;
    try {
      const data = await getSample(card.dataset.demoSrc ? new URL(card.dataset.demoSrc,location.href).href : url);
      if (!panel.open || run !== id) return;
      const widget = data.view.cloneNode(true);
      widget.setAttribute('role','group');
      widget.setAttribute('aria-label', data.theme);
      playSample(widget);
      slot.replaceChildren(widget);
      get('.live-why').textContent = english ? card.querySelector('.description p').textContent : data.explanation;
      if (!reduce.matches) {
        widget.animate([{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
      }
    } catch {
      if (run === id) slot.textContent = (english ? "Open the case study to see this example." : 'Этот пример можно открыть на странице кейса.');
    } finally {
      if (run === id) slot.removeAttribute('aria-busy');
    }
  }
  function move(delta) {
    draw(pool[(pool.indexOf(current)+delta+pool.length)%pool.length]);
  }
  function start(card, trigger) {
    pool = eligible.filter(c => !c.hidden);
    if (!pool.length) return;
    last = trigger;
    panel.showModal();
    draw(card || pool[0]);
  }
  strip.onclick = () => start(null, strip);
  get('.live-next').onclick = () => move(1);
  get('.live-prev').onclick = () => move(-1);
  get('.live-exit').onclick = () => panel.close();
  panel.addEventListener('keydown', e=>{
    if (e.target.closest("input,textarea,select") || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
      e.preventDefault();
      move(e.key==='ArrowRight'?1:-1);
    }
  });
  panel.addEventListener('click', e => {
    if (e.target!==panel) return;
    const box=panel.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) panel.close();
  });
  panel.addEventListener('touchstart',e=>{
    pointer = e.touches.length === 1 && !e.target.closest('button,a,input,textarea,select') ? e.touches[0] : null;
  }, {passive:true});
  panel.addEventListener('touchend',e=>{
    if(!pointer) return;
    const dx=e.changedTouches[0].clientX-pointer.clientX, dy=e.changedTouches[0].clientY-pointer.clientY;
    if(Math.abs(dx)>63&&Math.abs(dx)>Math.abs(dy)*1.8) move(dx<0?1:-1);
    pointer=null;
  }, {passive:true});
  full.onclick = e => {
    if (e.ctrlKey||e.metaKey||e.altKey||e.shiftKey) return;
    panel.close();
    remember(e,current);
  };
  quote.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    // Keep focus on the draft, and only use the project as a reference.
    last = null;
    panel.close();
    request(current);
  };
  panel.addEventListener('close', () => {
    run++;
    slot.replaceChildren();
    last?.focus({preventScroll:true});
  });
  for (const card of eligible) {
    const link = card.querySelector('.demo');
    link.setAttribute('aria-haspopup','dialog');
    link.setAttribute('aria-controls','tryout');
    link.onclick = e => {
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      start(card,link);
    };
  }
  updatePicker();
  return updatePicker;
}
