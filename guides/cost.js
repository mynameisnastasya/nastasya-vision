// All amounts come from pricing.py. Compute locally. Do not store selections.
(() => {
  const root = document.querySelector('.budget');
  const [web, chat] = root.querySelectorAll('select');
  const output = root.querySelector('output');
  const links = document.querySelectorAll('[data-quote], .bar .btn[href$="#brief"], .last .btn[href$="#brief"]');
  const destination = root.querySelector('[data-quote]').href;
  const en = document.documentElement.lang === 'en';
  const tr = (ru, english) => en ? english : ru;
  const number = new Intl.NumberFormat(en ? 'en-US' : 'ru-RU');
  const money = n => en ? '$' + number.format(n) : number.format(n) + ' ₽';

  // Returning from the editable draft only restores catalogue keys.
  const pair = new URL(location.href).searchParams.get('plan')?.split('.');
  if (pair?.length === 2 && [web,chat].every((s,i) =>
        pair[i] && [...s.options].some(o => o.value === pair[i]))) {
    [web.value,chat.value] = pair;
  }
  function calculate() {
    const options = [web,chat].map(s => s.selectedOptions[0]).filter(o => o.value);
    const quoted = options.some(o => !o.dataset.min);
    const sum = field => options.reduce((a, o) => a + Number(o.dataset[field]), 0);
    const low = sum('min');
    const plus = options.some(o => o.dataset.plus === '1') ? '+' : '';
    let type = options[0]?.value || '';
    let note = tr('Итог зависит от объёма работ. Сопровождение оплачивается отдельно.',
      'Scope affects the final quote. Maintenance is separate.');
    if (options.length === 2) {
      type = web.value === 'landing' && chat.value === 'bot' ? 'duo' :
        web.value === 'website' && chat.value === 'product' ? 'suite' : '';
      note = tr('Сумма двух позиций. Уточню, как связать сайт с Telegram и какие функции нужны только один раз.',
        'This adds two items. I’ll check integration costs and overlapping features separately.');
    }
    if (!options.length) {
      output.value = tr('Выберите услугу', 'Choose a service');
      note = tr('Можно начать с любого из двух списков.', 'Start with either menu.');
    } else if (quoted) {
      output.value = 'По смете';
      note = (low ? 'Часть в Telegram от ' + money(low) + '. ' : '') +
        'Для магазина нужно уточнить ассортимент, доставку и учёт остатков.';
    } else {
      output.value = en ? money(low) + '–' + money(sum('max')) + plus : 'от ' + money(low);
    }
    root.querySelector('[data-note]').textContent = note;
    const target = new URL(destination);
    target.hash = 'brief' + (type ? '-' + type : '');
    // Even the two named bundles need both items for the same price in the draft.
    if (options.length === 2) target.searchParams.set('plan', web.value + '.' + chat.value);
    links.forEach(a => {a.href = target.href});
  }
  root.addEventListener('change', () => {
    calculate();
    window.nvEvent?.('calculate');
  });
  root.querySelector('.reset').addEventListener('click', () => {
    web.value = 'landing';
    chat.value = 'bot';
    calculate();
  });
  addEventListener('pageshow',calculate);
  calculate();
  root.removeAttribute('inert');
})();
