'use strict';

(() => {
  const el = id => document.getElementById('m-' + id);
  const tool = document.getElementById('calculate');
  const dateField = el('date');
  const calendar = el('calendar');
  const checkout = el('checkout');
  const {calculate, parseDate} = TattiMatrix;
  const arc = number => matrixArcana[number];
  const fullName = n => n + ' · ' + arc(n).name;
  const price = '490 ₽';
  const sessionKey = 'iamtattimua:matrix:demo:v1';

  // Demo access exists only for the active date and tab. It is never proof of payment.
  const demo = {
    async purchase(date) {
      return {date, demo: true, charged: 0};
    },
    read() {
      try { return JSON.parse(sessionStorage.getItem(sessionKey)); }
      catch { return null; }
    },
    save(state) {
      try {
        if (state) sessionStorage.setItem(sessionKey, JSON.stringify(state));
        else sessionStorage.removeItem(sessionKey);
      } catch { /* Private mode: the current page still works. */ }
    }
  };

  let result = null;
  let access = null;
  let isExample = false;
  let chapters = [];

  function makeChapters({nodes:n, purpose}) {
    const main = arc(n.center);
    return [
      ['Таланты', n.b1, [arc(n.b1).talent]],
      ['Предназначение', purpose, [arc(purpose).purpose]],
      ['Деньги', n.money, [arc(n.money).money]],
      ['Отношения', n.love, [arc(n.love).love]],
      ['Сценарий для Reels', n.a, ['«' + main.hook + '»', main.script, arc(n.a).delivery]],
      ['Центр матрицы', n.center, [main.portrait]]
    ];
  }

  function showChapters() {
    const sections = chapters.map(([topic, n, paragraphs], i) => {
      const section = document.createElement('details');
      section.name = 'matrix-topic';
      section.open = i === 0;
      const title = document.createElement('summary');
      const code = document.createElement('span');
      code.textContent = fullName(n);
      title.append(topic, code);
      section.append(title);
      for (const line of paragraphs) {
        const p = document.createElement('p');
        p.textContent = line;
        section.append(p);
      }
      section.addEventListener('toggle', () => {
        if (section.open) {
          for (const other of sections) if (other !== section) other.open = false;
        }
      });
      return section;
    });
    el('chapters').replaceChildren(...sections);
  }

  // The outer medallion remains in place when the personal diagram is revealed.
  const repeat = (count, draw) => Array.from({length:count}, (_, i) =>
    '<g transform="rotate(' + i*360/count + ' 300 300)">' + draw(i) + '</g>').join('');
  const ring = r => '<circle cx="300" cy="300" r="' + r + '"/>';
  el('orbits').innerHTML = `
    <g fill="none" stroke="url(#m-gild)" stroke-width="1.25">
      ${ring(282)}${ring(275)}${ring(254)}
    </g>
    <g fill="none" stroke="#bc8149" stroke-width="1.2">
      ${repeat(144,i => '<path d="M300 28v' + (i%6 ? 5 : 15) + '"/>')}
      ${repeat(8,() => '<path d="M300 0l4 15 10 3-10 3-4 14-4-14-10-3 10-3z" fill="url(#m-gild)"/>')}
      ${repeat(8,() => '<circle cx="408" cy="39" r="4.6" fill="#ffebcd"/>')}
    </g>
    <g class="m-petals" fill="none" stroke="url(#m-gild)" stroke-width="1.25">
      ${ring(233)}${ring(212)}${ring(172)}
      ${repeat(16,() => '<path d="M300 46 Q441 187 300 300 Q159 187 300 46Z"/>')}
      ${repeat(16,() => '<path d="M300 67 Q400 179 300 300 Q200 179 300 67Z"/>')}
    </g>`;

  function drawDiagram({nodes, date}) {
    const dot = (key, x, y, radius, type='pearl') => {
      const prominent = type === 'gem';
      const size = radius < 20 ? 21 : radius < 27 ? 25 : radius < 35 ? 30 : 40;
      return `<g transform="translate(${300+x} ${300+y})">
        <circle r="${radius}" fill="url(#m-${type})" stroke="${prominent ? '#8e2b4c' : '#b47a49'}" stroke-width="1.6"/>
        ${radius >= 27 ? '<circle r="' + (radius - 4) + '" stroke="#f7d19f" stroke-width="1.3" fill="none"/>' : ''}
        <text text-anchor="middle" y="${size*.35}" font-family="Manrope,Arial,sans-serif" font-weight="700"
          font-size="${size}" fill="${prominent ? '#fff8f2' : '#49192c'}">${nodes[key]}</text>
      </g>`;
    };
    let marks = dot('center',0,0,40,'gem') + dot('family',69,0,18,'amber');
    for (const [key,x,y] of [['a',-1,0],['b',0,-1],['c',1,0],['d',0,1]]) {
      marks += dot(key,x*253,y*253,28,'gem') + dot(key+'2',x*201,y*201,18)
        + dot(key+'1',x*151,y*151,19,'amber');
      if (key+'3' in nodes) marks += dot(key+'3',x*95,y*95,18);
    }
    for (const [key,x,y] of [['nw',-1,-1],['ne',1,-1],['se',1,1],['sw',-1,1]]) {
      marks += dot(key,x*179,y*179,23,'amber') + dot(key+'2',x*143,y*143,18)
        + dot(key+'1',x*109,y*109,18);
    }
    marks += dot('balance',75.5,75.5,18) + dot('love',37.75,113.25,18,'gem') + dot('money',113.25,37.75,18,'gem');
    el('lines').innerHTML = `
      <g fill="none" stroke-width="1.9" stroke-linejoin="round">
        <path d="M47 300 300 47 553 300 300 553Z M121 121H479V479H121Z" stroke="#a76b39"/>
        <path d="M300 47 479 121 553 300 479 479 300 553 121 479 47 300 121 121Z" stroke="#bb824d" opacity=".75"/>
        <path d="M47 300H553M300 47V553" stroke="#a76b39"/>
        <path d="M121 121 479 479M121 479 479 121" stroke="#a34465"/>
        <path d="M300 451 451 300" stroke="#832044" stroke-dasharray="5 4"/>
      </g>
      <path fill="#9f2d55" d="M333 382c-4-4-17-12-12-20 3-5 9-4 12 1 3-5 9-6 12-1 5 8-8 16-12 20Z"/>
      <text x="364" y="345" font-size="25" fill="#945127" font-family="Manrope,Arial,sans-serif" font-weight="700">$</text>
      ${marks}`;
    const labels = ['Центр','Слева','Сверху','Справа','Снизу'].map((s,i) =>
      s + ' ' + nodes[['center','a','b','c','d'][i]]);
    el('drawing').setAttribute('role','img');
    el('drawing').setAttribute('aria-label','Матрица на ' + date + '. ' + labels.join(', '));
    el('drawing').removeAttribute('aria-hidden');
  }

  function explain({date, nodes:n, sky, earth, purpose}) {
    const [day,month,year] = date.split('.');
    function sum(parts, total) {
      const num = parts.reduce((acc,v) => acc + Number(v),0);
      return parts.join(' + ') + ' = ' + num + (total === num ? '' : ' → ' + total);
    }
    const rows = [
      ['День · слева', Number(day) === n.a ? n.a : day + ' → ' + n.a],
      ['Месяц · сверху', Number(month)],
      ['Год · справа', sum([...year], n.c)],
      ['Задача · снизу', sum([n.a,n.b,n.c], n.d)],
      ['Центр', sum([n.a,n.b,n.c,n.d], n.center)],
      ['Личный талант', sum([n.b,n.center],n.b1)],
      ['Небо и земля', sum([n.b,n.d],sky) + ', ' + sum([n.a,n.c],earth)],
      ['Предназначение', sum([sky,earth],purpose)],
      ['Вход в деньги', sum([n.c,n.center],n.c1)],
      ['Вход в отношения', sum([n.d,n.center],n.d1)],
      ['Баланс', sum([n.c1,n.d1],n.balance)],
      ['Деньги', sum([n.c1,n.balance],n.money)],
      ['Отношения', sum([n.d1,n.balance],n.love)]
    ];
    el('steps').replaceChildren(...rows.flatMap(([label,value]) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      return [dt,dd];
    }));
  }

  function positionAt(node) {
    node.focus({preventScroll:true});
    tool.scrollIntoView({block:'start', behavior:'instant'});
  }

  function showResult(computed, unlocked, example, restoring = false) {
    const previous = tool.dataset.stage;
    const from = tool.querySelector('.m-wheel').getBoundingClientRect();
    isExample = example;
    result = computed;
    access = unlocked ? result.date : null;
    const n = result.nodes.center;
    const center = arc(n);
    tool.dataset.stage = unlocked ? 'report' : 'preview';
    tool.setAttribute('aria-labelledby','m-headline');
    el('input').hidden = el('example').hidden = true;
    el('meta').hidden = el('math').hidden = false;
    el('math').open = false;
    el('preview').hidden = unlocked;
    el('report').hidden = !unlocked;
    el('result-date').textContent = (example ? 'Пример · ' : '') + result.date;
    el('status').textContent = unlocked ? 'Демо · деньги не списаны' : 'В центре матрицы';
    el('headline').textContent = unlocked ? 'Твой разбор' : fullName(n);
    el('portrait').textContent = center.portrait;
    el('hook').textContent = '«' + center.hook + '»';
    el('file-status').textContent = '';
    if (previous !== 'preview' || !unlocked) {
      drawDiagram(result);
      explain(result);
    }
    chapters = unlocked ? makeChapters(result) : [];
    if (unlocked) showChapters();
    else el('chapters').replaceChildren();
    dateField.value = result.date;
    demo.save({date:result.date, unlocked, example});
    if (!restoring) {
      positionAt(el('headline'));
      if (unlocked && matchMedia('(max-width: 740px)').matches) {
        el('meta').scrollIntoView({block:'start', behavior:'instant'});
      }
      tool.dispatchEvent(new CustomEvent('matrix-reveal', {detail:{from,unlocked}}));
    }
  }

  function formatInput(value) {
    if (/^\d{4}[-./]\d\d[-./]\d\d$/.test(value)) return value.split(/[-./]/).reverse().join('.');
    if (/^\d{1,2}[./ -]\d{1,2}[./ -]\d{1,4}$/.test(value)) return value.replace(/[/ -]/g,'.');
    if (/[^\d.]/.test(value) || /^\d\./.test(value)) return value;
    const numbers = value.replace(/\D/g,'');
    if (numbers.length > 8) return value;
    return [numbers.slice(0,2),numbers.slice(2,4),numbers.slice(4)].filter(Boolean).join('.');
  }

  function clearError() {
    el('error').textContent = '';
    dateField.removeAttribute('aria-invalid');
  }
  dateField.addEventListener('input', e => {
    clearError();
    if (e.isComposing || e.inputType?.startsWith('delete')) return;
    const value = dateField.value;
    if (dateField.selectionStart === value.length && !value.endsWith('.')) {
      dateField.value = formatInput(value.trim());
    }
  });
  if (typeof calendar.showPicker === 'function') {
    el('picker').hidden = false;
    el('picker').addEventListener('click', () => {
      const now = new Date();
      calendar.max = [now.getFullYear(),now.getMonth()+1,now.getDate()].map(n => String(n).padStart(2,'0')).join('-');
      try { calendar.value = parseDate(dateField.value).date.split('.').reverse().join('-'); }
      catch { calendar.value = ''; }
      try { calendar.showPicker(); } catch { dateField.focus(); }
    });
    calendar.addEventListener('change', () => {
      if (calendar.value) {
        dateField.value = formatInput(calendar.value);
        clearError();
      }
    });
  }

  el('form').addEventListener('submit', e => {
    e.preventDefault();
    let next;
    try { next = calculate(dateField.value); }
    catch (err) {
      el('error').textContent = err.message;
      dateField.setAttribute('aria-invalid','true');
      dateField.focus();
      return;
    }
    clearError();
    showResult(next, access === next.date, false);
  });
  el('example').addEventListener('click', () => {
    clearError();
    const sample = calculate('25.11.1990');
    showResult(sample, access === sample.date, true);
  });
  el('edit').addEventListener('click', () => {
    tool.dataset.stage = 'input';
    tool.setAttribute('aria-labelledby','m-title');
    for (const id of ['meta','preview','report','math']) el(id).hidden = true;
    el('input').hidden = el('example').hidden = false;
    el('lines').replaceChildren();
    el('drawing').setAttribute('aria-hidden','true');
    el('drawing').removeAttribute('aria-label');
    el('chapters').replaceChildren();
    dateField.value = '';
    calendar.value = '';
    result = null;
    chapters = [];
    demo.save(null);
    positionAt(dateField);
    if (matchMedia('(max-width: 740px)').matches) {
      dateField.scrollIntoView({block:'center',behavior:'instant'});
    }
  });

  document.querySelectorAll('[data-m-price]').forEach(label => { label.textContent = price; });
  el('buy').addEventListener('click', () => {
    if (!result || checkout.open || access === result.date) return;
    el('order-date').textContent = result.date + '  ·  ' + arc(result.nodes.center).name;
    el('order-error').textContent = '';
    checkout.showModal();
    checkout.scrollTop = 0;
  });
  checkout.querySelector('.close').addEventListener('click', () => checkout.close());
  el('cancel').addEventListener('click', () => checkout.close());
  checkout.addEventListener('click', e => { if (e.target === checkout) checkout.close(); });
  window.addEventListener('hashchange', () => { if (checkout.open) checkout.close(); });
  el('confirm').addEventListener('click', async () => {
    const button = el('confirm');
    if (!checkout.open || !result || button.disabled) return;
    const current = result;
    button.disabled = true;
    try {
      const receipt = await demo.purchase(current.date);
      if (!checkout.open || result !== current || receipt.date !== current.date) return;
      checkout.close();
      showResult(current, true, isExample);
    } catch {
      el('order-error').textContent = 'Не получилось открыть разбор. Попробуй ещё раз.';
    } finally { button.disabled = false; }
  });

  function loadLocal(file) {
    return new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = file;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  el('pdf').addEventListener('click', async () => {
    const button = el('pdf');
    if (button.disabled || !result || access !== result.date) return;
    const current = result;
    button.disabled = true;
    el('file-status').textContent = 'Готовим PDF…';
    try {
      if (!window.jspdf) await loadLocal('pdf/jspdf.umd.min.js');
      if (!window.matrixFonts) await loadLocal('pdf/fonts.js');
      if (!window.matrixProfiles) await loadLocal('pdf/reading.js?v=2');
      if (!window.saveMatrixPDF) await loadLocal('pdf/report.js?v=2');
      if (result !== current) return;
      await window.saveMatrixPDF(current, chapters, matrixArcana, el('drawing'));
      if (result === current) el('file-status').textContent = 'PDF готов. Если телефон открыл предпросмотр, выбери «Сохранить в Файлы».';
    } catch {
      if (result === current) el('file-status').textContent = 'Не удалось создать PDF. Попробуй скачать его ещё раз.';
    } finally { button.disabled = false; }
  });

  tool.dataset.stage = 'input';
  tool.hidden = false;
  document.querySelectorAll('.m-link').forEach(link => { link.hidden = false; });
  document.documentElement.classList.add('matrix-ready');
  const saved = demo.read();
  if (saved?.date) {
    try { showResult(calculate(saved.date), saved.unlocked === true, saved.example === true, true); }
    catch { demo.save(null); }
  }
  if (location.hash === '#calculate') {
    window.addEventListener('load', () => tool.scrollIntoView({behavior:'instant'}), {once:true});
  }
})();
