/* Starts each scene once, when it comes into view. The page is complete
   without this file: nothing waits unless the browser can also reveal it. */
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const all = selector => [...document.querySelectorAll(selector)];
  const out = 'cubic-bezier(.16,.84,.24,1)', soft = 'cubic-bezier(.25,.75,.2,1)';
  const scenes = new Map();
  const play = (el, frames, duration, delay = 0, easing = out) =>
    el.animate(frames, {duration, delay, easing, fill:'backwards'});

  const kinds = {
    // Words rise from their own baseline, the italic part is written after them.
    title(el, order) {
      el.classList.remove('wait-title');
      const plain = [...el.childNodes].map(node => node.cloneNode(true));
      const words = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      for (const text of texts) {
        const parts = text.data.split(/([ \n]+)/).filter(Boolean).map(part => {
          if (!part.trim()) return part;
          const word = document.createElement('span');
          word.className = 'title-word';
          word.textContent = part;
          words.push(word);
          return word;
        });
        text.replaceWith(...parts);
      }
      const moves = words.map((word, i) => word.closest('em')
        ? play(word, [{clipPath:'inset(-.3em 110% -.4em -.2em)'}, {clipPath:'inset(-.3em -.3em -.4em -.2em)'}], 820, order*90 + 220 + i*110, 'cubic-bezier(.5,.1,.2,1)')
        : play(word, [{translate:'0 1.15em', clipPath:'inset(-.2em -.2em .9em)'}, {translate:'0 0', clipPath:'inset(-.2em -.2em -.25em)'}], 860, order*90 + i*80));
      // Give the heading its original text back for copying and screen readers.
      Promise.allSettled(moves.map(move => move.finished)).then(() => el.replaceChildren(...plain));
    },
    // The cover opens like an eye, the screens settle in behind the lids.
    lid(el, order) {
      el.classList.remove('wait-lid');
      const delay = order*110;
      play(el, [{clipPath:'ellipse(72% 0% at 50% 50%)'}, {clipPath:'ellipse(72% 72% at 50% 50%)'}], 980, delay, 'cubic-bezier(.6,.05,.15,1)');
      const concept = el.closest('.concept');
      if (concept) el.querySelectorAll('.screen img').forEach(img => play(img, [{scale:1.16}, {scale:1}], 1300, delay));
      else el.querySelectorAll('.handset').forEach((phone, i) => play(phone, [{translate:'0 22%'}, {translate:'0 0'}], 1150, delay + 140 + i*90));
    },
    line(el, order) {
      el.classList.remove('wait-line');
      play(el, [{clipPath:'inset(0 100% 0 0)'}, {clipPath:'inset(0 0 0 0)'}], 900, order*85, 'cubic-bezier(.5,.1,.15,1)');
    },
    // The four steps happen one after another.
    step(el, order) {
      el.classList.remove('wait-line');
      play(el, [{clipPath:'inset(0 100% 0 0)'}, {clipPath:'inset(0 0 0 0)'}], 700, order*300, 'cubic-bezier(.45,.1,.3,1)');
    },
    focus(el) {
      const blur = innerWidth <= 740 ? 9 : 20; // A phone pays for every blurred pixel.
      el.classList.remove('wait-focus');
      play(el.querySelector('img'), [{filter:`blur(${blur}px)`, transform:'scale(1.14)'}, {filter:`blur(${blur/4}px)`, offset:.45}, {filter:'blur(0)', transform:'scale(1)'}], 1500, 80, soft);
    },
    rise(el) {
      el.classList.remove('wait-rise');
      play(el, [{opacity:0, translate:'0 44px'}, {opacity:1, translate:'0 0'}], 900);
    },
    // Question first, then the screen that answers it.
    chat(list) {
      list.classList.remove('wait-chat');
      // On mobile the other examples must be ready as soon as a tab is tapped.
      const single = matchMedia('(max-width:740px)').matches;
      list.querySelectorAll('li').forEach((item, i) => {
        const bubble = item.querySelector('q'), screen = item.querySelector('.dm-screen');
        if (single) {
          if (i === 0) {
            play(bubble, [{opacity:0, translate:'0 9px'}, {opacity:1, translate:'0 0'}], 270);
            play(screen, [{opacity:0, translate:'0 18px'}, {opacity:1, translate:'0 0'}], 420, 70);
          }
          return;
        }
        const start = i*190, typed = start + 570;
        bubble.style.transformOrigin = '0 100%';
        bubble.classList.add('typing');
        play(bubble, [{opacity:0, scale:.55}, {opacity:1, scale:1}], 420, start, 'cubic-bezier(.3,1.35,.5,1)');
        play(screen, [{translate:'0 100%', clipPath:'inset(0 0 100% 0)'}, {translate:'0 0', clipPath:'inset(0 0 0 0)'}], 730, typed + 80);
        setTimeout(() => {
          bubble.classList.remove('typing');
          play(bubble, [{color:'transparent'}, {}], 260, 0, 'ease-out');
        }, typed);
      });
    }
  };
  const waiting = {title:'wait-title', lid:'wait-lid', line:'wait-line', step:'wait-line', focus:'wait-focus', rise:'wait-rise', chat:'wait-chat'};

  const watch = new IntersectionObserver(entries => {
    const order = {};
    entries.filter(entry => entry.isIntersecting).forEach(({target}) => {
      const kind = scenes.get(target);
      if (!kind) return;
      watch.unobserve(target);
      scenes.delete(target);
      order[kind] = (order[kind] ?? -1) + 1;
      kinds[kind](target, order[kind]);
    });
  }, {rootMargin:'0px 0px -9% 0px', threshold:.08});

  // Read bounds before setting any animation classes to avoid alternating
  // style changes and forced layouts for every portfolio card.
  let initial = [];
  function prepare(el, kind, always) {
    // Whatever is already on screen stays as it is, including a card the
    // visitor has just come back to.
    if (!always && el.getBoundingClientRect().top < innerHeight) return;
    if (initial) { initial.push([el, kind]); return; }
    observeScene(el, kind);
  }
  function observeScene(el, kind) {
    watch.unobserve(el);
    scenes.set(el, kind);
    el.classList.add(waiting[kind]);
    watch.observe(el);
  }
  const portal = document.querySelector('.project:not([hidden]) .project-art');
  all('.project .project-art').forEach(el => el !== portal && prepare(el, 'lid'));
  all('.own-ideas h3,.dm-head h2,.self-check h3,.bio h2,.rates h2,.brief-maker h2,.way h2,.faq h2,.field-notes h2').forEach(el => prepare(el, 'title'));
  all('.dm-list').forEach(el => prepare(el, 'chat'));
  all('.bio .detail').forEach(el => prepare(el, 'focus'));
  all('.rates summary,.faq details,.field-notes div>a').forEach(el => prepare(el, 'line'));
  all('.way li').forEach(el => prepare(el, 'step'));
  all('.ticket').forEach(el => prepare(el, 'rise'));

  // A filter closes every eye for a moment and opens the new selection.
  addEventListener('selection', e => {
    if (!calm.matches) e.detail.forEach(card => prepare(card.querySelector('.project-art'), 'lid', true));
  });

  // The price card opens like an eye on every new choice.
  function card(item) {
    const scope = item.querySelector('.rates-card');
    play(scope, [{clipPath:'inset(48% 0 48% 0)'}, {clipPath:'inset(0 0 0 0)'}], 620, 0, 'cubic-bezier(.6,.05,.15,1)');
    play(scope.querySelector('.rates-price'), [{translate:'0 .5em', opacity:0}, {translate:'0 0', opacity:1}], 560, 160);
    const shot = scope.querySelector('.rates-shot img,.crm-mini');
    if (shot) play(shot, [{translate:'0 26%'}, {translate:'0 0'}], 900, 120);
  }
  const priceList = document.querySelector('.rates-list');
  priceList.addEventListener('service', e => {
    if (!calm.matches) card(e.target);
  });
  if (priceList.classList.contains('side')) all('.rates details[open] .rates-card').forEach(el => prepare(el, 'rise'));

  for (const [el, kind] of initial) observeScene(el, kind);
  initial = null;

  // The estimate answers each choice.
  const fee = document.querySelector('.ticket-fee'), mark = document.querySelector('.ticket-top svg');
  let turn = 0;
  if (fee) new MutationObserver(() => {
    if (calm.matches) return;
    play(fee, [{translate:'0 1em', clipPath:'inset(-.1em -.1em .9em)'}, {translate:'0 0', clipPath:'inset(-.1em -.1em -.1em)'}], 520);
    if (mark) mark.animate([{rotate:turn*45 + 'deg'}, {rotate:++turn*45 + 'deg'}], {duration:900, easing:out, fill:'forwards'});
  }).observe(fee, {childList:true, characterData:true, subtree:true});

  // The preference can change while the page is open.
  calm.addEventListener('change', () => {
    if (!calm.matches) return;
    watch.disconnect();
    scenes.forEach((kind, el) => el.classList.remove(waiting[kind]));
    scenes.clear();
  });
})();
