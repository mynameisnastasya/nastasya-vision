(() => {
  'use strict';

  function initMiette(root) {
    const $ = selector => root.querySelector(selector);
    const field = $('.mi-input');
    const visual = $('.mi-visual');
    const options = [...root.querySelectorAll('.answers button')];
    const lines = [...root.querySelectorAll('.mi-writer text')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let current = options[0];

    function animate(node, frames, duration = 350) {
      if (!reduce.matches && node.animate) {
        node.animate(frames, {duration, easing: 'cubic-bezier(.24,.72,.25,1)'});
      }
    }

    // Keep icing within the inner heart, including long names without spaces.
    function inscription() {
      const note = field.value.trim().replace(/\s+/g,' ');
      $('.mi-count').textContent = field.value.length + ' / 16';
      visual.setAttribute('aria-label', note ? 'Торт с надписью «' + note + '»' : 'Торт без надписи');
      const [first,last] = lines;
      first.setAttribute('y', '237');
      first.style.fontSize = '58px';
      first.textContent = note;
      last.textContent = '';
      if (first.getComputedTextLength() < 247 && note.length < 9) return;
      let size = 56;
      if (note.includes(' ')) {
        let best = Infinity, split;
        for (let i=1; i<note.length; i++) {
          if(note[i] !== ' ') continue;
          first.textContent=note.slice(0,i);
          last.textContent=note.slice(i+1);
          last.style.fontSize='58px';
          const needed = Math.max(first.getComputedTextLength()/278,last.getComputedTextLength()/232);
          if (needed<best) { best=needed; split=i; }
        }
        first.textContent=note.slice(0,split);
        last.textContent=note.slice(split+1);
        size = Math.min(size,58/best);
      }
      for (const line of lines) line.style.fontSize = size+'px';
      if (last.textContent) {
        first.setAttribute('y', String(218-size*.15));
        last.setAttribute('y', String(218+size*.78));
      }
      // Fixed SVG viewBox, so measuring works at all device pixel ratios.
      lines.forEach((line, i) => {
        const max = i ? 230 : 274;
        const width = line.getComputedTextLength();
        if (width>max) line.style.fontSize = size*max/width+'px';
      });
    }
    field.addEventListener('input', inscription);
    field.addEventListener('keydown', e => {
      if(e.key==='Enter' && !e.isComposing) field.blur();
      if(e.key==='ArrowLeft'||e.key==='ArrowRight') e.stopPropagation();
    });
    field.addEventListener('focus', () => field.select());
    field.addEventListener('touchstart', e=>e.stopPropagation(),{passive:true});
    document.fonts.ready.then(() => { if (root.isConnected) inscription(); });
    requestAnimationFrame(() => { if (root.isConnected) inscription(); });
    function choose(option) {
      if (current===option) return;
      current = option;
      options.forEach(b=>b.setAttribute('aria-pressed', String(option===b)));
      $('.mi-flavor').textContent = current.dataset.info;
      root.querySelectorAll('.mi-cost').forEach(el => el.textContent = current.dataset.price);
      animate($('.mi-flavor'), [{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}]);
      animate($('.mi-submit .mi-cost'), [{opacity:.2,transform:'translateY(-6px)'},{opacity:1,transform:'none'}]);
    }
    options.forEach((b, i)=>{
      b.addEventListener('click', ()=>choose(b));
      b.addEventListener('keydown', e=>{
        if (e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
        e.preventDefault();
        const next = options[(i+(e.key==='ArrowRight'?1:-1)+options.length)%options.length];
        next.focus();
        choose(next);
      });
    });
    function toggle(showOrder) {
      const preview = $('.mi-review'), editor = $('.mi-builder');
      const text = field.value.trim().replace(/\s+/g,' ');
      $('.mi-order-flavor').textContent = current.textContent;
      $('.mi-order-text').textContent = text ? '«'+text+'»' : 'Без надписи';
      editor.hidden = showOrder;
      preview.hidden = !showOrder;
      animate(showOrder?preview:editor, [{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}]);
      animate($('.mi-photo'), [{transform:'scale(.93) rotate(-4deg)'},{transform:'none'}],530);
      const focusTarget = showOrder ? $('.mi-review h3') : $('.mi-submit');
      focusTarget.focus({preventScroll:true});
      const box = focusTarget.getBoundingClientRect();
      if (box.top<68 || box.bottom>innerHeight-70) {
        focusTarget.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
      }
    }
    $('.mi-submit').onclick = () => toggle(true);
    $('.mi-edit').onclick = () => toggle(false);
  }

  window.initMiette = initMiette;
  if (!document.body.classList.contains('mi-page')) return;
  initMiette(document.querySelector('.device.miette'));
  const dialog=document.querySelector('dialog');
  document.getElementById('zoom').onclick=()=>{dialog.showModal(); dialog.scrollTo(0,0)};
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  document.querySelector('.back').onclick=e=>{
    if(history.length>1 && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey &&
       document.referrer.split('#')[0]===new URL('../',location.href).href) {
      e.preventDefault();
      history.back();
    }
  };
})();
