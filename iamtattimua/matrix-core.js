'use strict';

// Only the 22-arcana arithmetic and calendar validation live here. No DOM or storage.
const TattiMatrix = (() => {
  const digits = n => [...String(n)].reduce((a, b) => a + Number(b), 0);
  function arc(...parts) {
    let n = parts.reduce((a,b) => a+b, 0);
    while (n > 22) n = digits(n);
    return n;
  }

  function parseDate(input, today = new Date()) {
    let s = input.trim();
    if (!s) throw new Error('Введи дату рождения.');
    s = s.replace(/^(\d{4})[-./](\d{2})[-./](\d{2})$/, '$3.$2.$1')
         .replace(/^(\d{2})(\d{2})(\d{4})$/, '$1.$2.$3');
    const match = s.match(/^(\d{1,2})[./\- ](\d{1,2})[./\- ](\d{4})$/);
    if (!match) throw new Error('Укажи день, месяц и год. Например, 25.11.1990.');
    const [, day, month, year] = match.map(Number);
    if (year < 1900) throw new Error('Укажи год рождения от 1900 до ' + today.getFullYear() + '.');
    const d = new Date(year, month-1, day);
    if (d.getDate() !== day || d.getMonth() !== month-1 || d.getFullYear() !== year) {
      throw new Error('Такой даты нет. Проверь день и месяц.');
    }
    if (d > today) throw new Error('Дата рождения не может быть в будущем.');
    const date = [day, month, year].map(n => String(n).padStart(2, '0')).join('.');
    return {day, month, year, date};
  }

  function calculate(input, today) {
    const {day, month, year, date} = parseDate(input, today);
    const a = arc(day), b = month, c = arc(digits(year));
    const d = arc(a,b,c), center = arc(a,b,c,d);
    const axes = {a,b,c,d};
    const corners = {nw:arc(a,b), ne:arc(b,c), se:arc(c,d), sw:arc(d,a)};
    const family = arc(...Object.values(corners));
    const nodes = {center, ...axes, ...corners, family};
    for (const [key,n] of Object.entries({...axes, ...corners})) {
      const inner = arc(n, key in axes ? center : family);
      nodes[key+'1'] = inner;
      nodes[key+'2'] = arc(n, inner);
    }
    nodes.a3 = arc(nodes.a1, center);
    nodes.b3 = arc(nodes.b1, center);
    nodes.balance = arc(nodes.c1, nodes.d1);
    nodes.money = arc(nodes.c1, nodes.balance);
    nodes.love = arc(nodes.d1, nodes.balance);
    const sky = arc(b,d), earth = arc(a,c);
    return {date, nodes, sky, earth, purpose:arc(sky,earth)};
  }

  return {parseDate, calculate};
})();
if (typeof module !== 'undefined' && module.exports) module.exports = TattiMatrix;
