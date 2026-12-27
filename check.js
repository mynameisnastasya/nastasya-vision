(() => {
    const en = document.documentElement.lang === 'en';
    const get = id => document.getElementById(id);
    const form = get('checks');
    const result = get('result');
    const questions = Array.from(form.querySelectorAll('.row'),row => [
      row.querySelector('h2').textContent, row.dataset.tip
    ]);
    const entry = window.portfolioEntry?.entry;
    const tag = (entry?.source || 'check') + (entry?.code ? '&utm_content=' + entry.code : '');
    const home = en ? '../en.html?lang=en' : './?lang=ru';
    get('home').href = home + '&utm_source=' + tag;
    get('cases').href = get('home').href + '#clients';
    if (entry) get('lang').href += '?utm_source=' + tag;

    function render() {
      const selected = [...new FormData(form).values()];
      const count = selected.length;
      get('count').textContent = en ? `Answered ${count} of 7` : `Отмечено ${count} из 7`;
      document.querySelector('progress').value = count;
      get('jump').hidden = count !== 7;
      if (count < 7) {
        result.textContent = en ? 'Answer all seven questions to see your first step here.' : 'Ответьте на семь вопросов, и здесь появится первый шаг.';
        return;
      }
      const first = selected.indexOf('no');
      const passed = selected.filter(a => a === 'yes').length;
      const score = en ? `Passed ${passed} of 7` : `Подтверждено ${passed} из 7`;
      const project = ['yulia', 'yulia', 'liza', 'liza', 'astroday', 'liza', 'yulia'][first] || 'yulia';
      const heading = first >= 0 ? `${first + 1}. ${questions[first][0]}`
        : en ? 'Try it with a new visitor' : 'Теперь передайте телефон другому человеку';
      const tip = first >= 0 ? questions[first][1]
        : en ? 'Ask someone to choose a service without your help. Watch where they pause and ask what they expected to see.'
        : 'Попросите знакомого выбрать услугу без подсказок. Заметьте, где он остановился, и спросите, что он ожидал увидеть.';
      result.innerHTML = `
        <p id="score">${score}</p>
        <h2>${heading}</h2>
        <p>${tip}</p>
        <div class="links">
          <a class="pill" href="${en ? './' : 'cases/'}${project}.html?utm_source=${tag}">${en ? 'View an example' : 'Посмотреть пример'} →</a>
          <a href="${home}&amp;utm_source=${tag}#brief">${en ? 'Discuss a project' : 'Обсудить задачу'} →</a>
        </div>`;
    }
    form.addEventListener('change', render);
    get('reset').addEventListener('click', () => {
      form.reset();
      render();
      form.querySelector('input').focus();
    });
    get('print').addEventListener('click', () => window.print());
    window.addEventListener('pageshow', render);
    render();
})();
