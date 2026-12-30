(() => {
  'use strict';
  const page = document.querySelector('body.edition');
  if (!page) return;
  const en = document.documentElement.lang === 'en';
  const copy = (ru, english) => en ? english : ru;

  const watch = page.querySelector('.ex-watch');
  const overview = page.querySelector('.ex-play video');
  if (watch && overview) {
    watch.addEventListener('click', event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      overview.play().catch(() => {});
    });
    if (en && 'IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) overview.pause();
      }).observe(overview);
    }
  }

  // The anchor still opens the exported file when a dialog isn't available.
  const print = page.querySelector('[data-enlarge]');
  if (print && window.HTMLDialogElement && typeof HTMLDialogElement.prototype.showModal === 'function') {
    print.addEventListener('click', event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const modal = document.createElement('dialog');
      modal.className = 'ex-zoom';
      const caption = document.createElement('div');
      caption.className = 'ex-caption';
      const show = print.querySelector('img').cloneNode();
      caption.textContent = show.alt;
      modal.setAttribute('aria-label', show.alt);
      const dismiss = document.createElement('button');
      dismiss.type = 'button';
      dismiss.setAttribute('aria-label', copy('Закрыть', 'Close'));
      dismiss.textContent = '×';
      caption.append(dismiss);
      show.removeAttribute('width');
      show.removeAttribute('height');
      const open = page.querySelector('.ex-actions .ex-use').cloneNode(true);
      modal.append(caption, show, open);
      page.append(modal);
      dismiss.addEventListener('click', () => modal.close());
      modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
      open.addEventListener('click', () => modal.close());
      modal.addEventListener('close', () => {
        modal.remove();
        print.focus({preventScroll:true});
      }, {once:true});
      modal.showModal();
    });
  }

  const guide = page.querySelector('.ring-paper');
  if (guide) {
    const measurement = guide.querySelector('input');
    const display = guide.querySelector('output');
    const button = guide.querySelector('.ring-copy');
    const status = guide.querySelector('[role="status"]');
    const format = new Intl.NumberFormat(en ? 'en' : 'ru', {
      minimumFractionDigits: 1, maximumFractionDigits: 1
    });
    let text = '';
    function update() {
      status.textContent = '';
      const mm = measurement.valueAsNumber;
      if (!Number.isFinite(mm) || !measurement.validity.valid) {
        display.textContent = copy('Укажите от 30 до 100 мм с точностью до 0,1 мм.', 'Enter 30 to 100 mm, to one decimal place.');
        measurement.setAttribute('aria-invalid', 'true');
        button.disabled = true;
        return;
      }
      const diameter = mm / Math.PI;
      guide.style.setProperty('--ring-scale', String(Math.min(1, Math.max(.45, diameter / 21))));
      measurement.removeAttribute('aria-invalid');
      const size = format.format(diameter);
      display.textContent = copy('Внутренний диаметр ≈ ' + size + ' мм', 'Inner diameter ≈ ' + size + ' mm');
      text = copy(
        'Здравствуйте! Подскажите, пожалуйста, какой размер кольца выбрать при обхвате пальца ' + format.format(mm) + ' мм? По расчёту внутренний диаметр примерно ' + size + ' мм.',
        'Hello! Which ring size would you recommend for a finger circumference of ' + format.format(mm) + ' mm? The estimated inner diameter is ' + size + ' mm.'
      );
      button.disabled = false;
    }
    guide.querySelectorAll('[data-adjust]').forEach(step => {
      step.addEventListener('click', () => {
        const now = Number.isFinite(measurement.valueAsNumber) ? measurement.valueAsNumber : 50.3;
        const next = Math.min(100, Math.max(30, now + Number(step.dataset.adjust)));
        measurement.value = next.toFixed(1);
        update();
      });
    });
    measurement.addEventListener('input', update);
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = copy('Вопрос скопирован', 'Copied your question');
      } catch {
        status.textContent = text;
        const range = document.createRange();
        range.selectNodeContents(status);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
    update();
  }

  // Use the live text, selected swatch and loaded font of the type specimen.
  const trial = page.querySelector('.trial');
  if (!trial) return;
  const action = trial.querySelector('.type-download');
  const name = trial.querySelector('input');
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d');
  if (!action || !pen || !canvas.toBlob) return;
  canvas.width = 1600;
  canvas.height = 1000;
  action.hidden = false;
  const refresh = () => {
    action.disabled = !name.value.trim();
    action.textContent = action.disabled ? 'Введите имя для обложки' : 'Сохранить обложку PNG ↓';
  };
  name.addEventListener('input', refresh);
  refresh();
  action.addEventListener('click', async () => {
    if (!name.value.trim()) return;
    if (document.fonts) await document.fonts.ready;
    const sample = getComputedStyle(name);
    const swatch = trial.querySelector('.swatches [aria-pressed="true"]') || trial;
    const colours = getComputedStyle(swatch);
    const text = sample.textTransform === 'uppercase' ? name.value.trim().toLocaleUpperCase('ru') : name.value.trim();
    const tracking = parseFloat(sample.letterSpacing) / parseFloat(sample.fontSize) || 0;
    const setSize = n => {
      pen.font = sample.fontStyle + ' ' + sample.fontWeight + ' ' + n + 'px ' + sample.fontFamily;
      if ('letterSpacing' in pen) pen.letterSpacing = (tracking * n) + 'px';
    };
    setSize(300);
    const measure = pen.measureText(text);
    const span = Math.max(measure.width, measure.actualBoundingBoxLeft + measure.actualBoundingBoxRight);
    const size = Math.min(480, 300 * 1370 / Math.max(1, span));
    setSize(size);
    pen.fillStyle = colours.backgroundColor;
    pen.fillRect(0, 0, 1600, 1000);
    pen.fillStyle = colours.color;
    pen.textAlign = 'left';
    pen.textBaseline = 'alphabetic';
    const box = pen.measureText(text);
    pen.fillText(text, 800 + (box.actualBoundingBoxLeft - box.actualBoundingBoxRight) / 2, 500 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
    canvas.toBlob(blob => {
      if (!blob) return;
      const file = document.createElement('a');
      file.href = URL.createObjectURL(blob);
      file.download = (name.value.trim().replace(/[^\p{L}\p{N}_-]+/gu, '-').slice(0,48) || 'cover') + '.png';
      file.click();
      setTimeout(() => URL.revokeObjectURL(file.href), 60000);
    }, 'image/png');
  });
})();
