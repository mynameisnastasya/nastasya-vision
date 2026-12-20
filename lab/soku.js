(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animate = (el, keys, duration = 360) => {
    if (!reduced.matches) el.animate(keys, {duration, easing:'cubic-bezier(.2,.74,.22,1)'});
  };
  window.initSoku = (shop) => {
    const get = s => shop.querySelector(s);
    const bag = get('.s-bag');
    const range = get('#s-range'), fit = get('#s-fit'), cart = get('#s-cart');
    const edit = get('#s-edit'), add = get('#s-add'), look = get('#s-look');
    const maxLengths = [230,237,244,250,257,264,270,277,284,290];
    const suggested = () => 36 + maxLengths.findIndex(x => x >= range.valueAsNumber);
    const note = document.getElementById('s-footnote');
    const info = note?.textContent;
    let selected = suggested(), inBag = null;
    const list = maxLengths.map((_,i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.eu = b.textContent = String(i+36);
      get('.s-sizes').appendChild(b);
      b.onclick = () => {
        selected = i+36;
        paint();
        animate(b,[{transform:'scale(.89)'},{transform:'none'}],250);
      };
      return b;
    });
    function paint(){
      const cm = (range.valueAsNumber/10).toFixed(1).replace('.',',') + ' см';
      range.setAttribute('aria-valuetext',cm);
      get('#s-value').value = cm;
      get('#s-less').disabled = range.value === range.min;
      get('#s-more').disabled = range.value === range.max;
      const size = suggested();
      const advice = 'Подойдёт ' + size;
      if(get('#s-advice').textContent !== advice) get('#s-advice').textContent = advice;
      list.forEach((b,i) => {
        b.setAttribute('aria-pressed', String(i+36 === selected));
        b.classList.toggle('best',i+36 === size);
        b.setAttribute('aria-label','EU ' + (i+36) + (i+36 === size ? ', рекомендуемый размер' : ''));
      });
      add.textContent = (inBag ? 'Сохранить' : 'В корзину') + ' · EU ' + selected;
      get('#s-count').textContent = inBag ? '1' : '0';
    }
    range.oninput = () => {
      const last = selected;
      selected = suggested();
      paint();
      if(selected !== last) animate(list[selected-36],[{transform:'translateY(-4px)'},{transform:'none'}],220);
    };
    for (const [key,delta] of [['less',-1],['more',1]]) {
      get('#s-'+key).onclick = () => {range.valueAsNumber += delta;range.oninput()};
    }
    range.addEventListener('keydown', e => e.stopPropagation());
    range.addEventListener('touchstart', e => e.stopPropagation(),{passive:true});
    look.onclick = () => {
      const macro = get('.s-image').classList.toggle('detail');
      get('.s-main').setAttribute('aria-hidden', String(macro));
      get('.s-macro').setAttribute('aria-hidden', String(!macro));
      look.setAttribute('aria-pressed', String(macro));
      look.querySelector('span').textContent = macro ? 'Вся модель' : 'Материал';
    };
    const reveal = (showBag, focus) => {
      paint();
      fit.hidden = showBag;
      cart.hidden = !showBag;
      bag.disabled = showBag || !inBag;
      animate(showBag ? cart : fit, [{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}]);
      focus.focus({preventScroll:true});
      const box = get('.s-options').getBoundingClientRect();
      if(box.top < 65 || box.bottom > innerHeight-50) {
        get('.s-options').scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
      }
    };
    add.onclick = () => {
      const status = get('#s-status');
      status.textContent = inBag && inBag !== selected ? 'Размер изменён' : 'Пара в корзине';
      inBag = selected;
      if (note) note.textContent = info;
      get('#s-bought-size').textContent = 'EU ' + selected;
      reveal(true,status);
      animate(get('.s-confirm span'),[{transform:'scale(.5) rotate(-20deg)'},{transform:'scale(1.1)',offset:.65},{transform:'none'}],460);
    };
    bag.onclick = () => {
      if(!inBag) return;
      selected = inBag;
      get('#s-status').textContent = 'Пара в корзине';
      reveal(true,get('#s-status'));
    };
    edit.onclick = () => reveal(false,list[selected-36]);
    get('#s-remove').onclick = () => {
      inBag = null;
      reveal(false,add);
      if(note) note.textContent = 'Пара удалена. Можно выбрать другой размер или вернуться к шкале.';
    };
    paint();
  };
  if(!document.body.classList.contains('soku-page')) return;
  window.initSoku(document.querySelector('.device.soku'));
  const board = document.querySelector('dialog');
  document.getElementById('zoom').onclick = () => {board.showModal();board.scrollTo(0,0)};
  board.querySelector('button').onclick = () => board.close();
  board.onclick = e => {if(e.target === board) board.close()};
  document.querySelector('a[href="#demo"]').addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button) return;
    e.preventDefault();
    history.replaceState(history.state,'','#demo');
    document.getElementById('demo').scrollIntoView({block:'start'});
    document.getElementById('s-look').focus({preventScroll:true});
  });
  document.querySelector('.back').onclick = e => {
    if(history.length>1&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&document.referrer.split('#')[0]===new URL('../',location.href).href){
      e.preventDefault();history.back();
    }
  };
})();
