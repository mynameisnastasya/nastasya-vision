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

    const t=(ru,eng)=>en?eng:ru;
    const further=[
      [t('Взгляд со стороны','Ask a new visitor'),t('Попросите человека впервые выбрать услугу без подсказок. На каком шаге он остановился?', 'Ask someone new to pick a service without help. Where do they hesitate?')],
      [t('Смена выбора','Change the selection'),t('Выберите одну услугу, вернитесь назад и поменяйте её. Проверьте сумму и название в черновике.', 'Choose an offer, go back and switch. Check that both the price and the draft update.')],
      [t('Запасной способ связи','Check the fallback'),t('Откройте сайт без установленного мессенджера. Убедитесь, что контакт и текст можно скопировать.', 'Try a device without a messaging app. Check that the message and contact details can be copied.')]
    ];
    let started=false, complete=false;
    function render() {
      const selected = [...new FormData(form).values()];
      const count = selected.length;
      if(count && !started){started=true; window.nvEvent?.('check_start')}
      get('count').textContent = en ? 'Answered '+count+' of 7' : 'Отмечено '+count+' из 7';
      document.querySelector('progress').value = count;
      get('jump').hidden = count !== 7;
      if (count < 7) {
        result.textContent=t('Ответьте на семь вопросов, чтобы увидеть три следующих шага.','Answer all seven questions for three next steps.');
        return;
      }
      if(!complete){complete=true;window.nvEvent?.('check_result')}
      const missed=questions.filter((_,i)=>selected[i]==='no');
      const items=missed.concat(further).slice(0,3);
      const passed=7-missed.length;
      const score=t('Подтверждено '+passed+' из 7','Passed '+passed+' of 7');
      const project=['yulia','yulia','liza','liza','astroday','liza','yulia'][selected.indexOf('no')]||'yulia';
      result.replaceChildren();
      const put=(parent,name,txt)=>{
        const node=document.createElement(name);
        if(txt)node.textContent=txt;
        parent.append(node);
        return node;
      };
      const link=(parent,url,label)=>{
        const a=put(parent,'a',label);
        a.href=url;
        return a;
      };
      put(result,'p',score).id='score';
      put(result,'h2',missed.length?t('С чего начать','Three next steps'):t('Все семь пунктов на месте','All seven checks passed'));
      const list=put(result,'ol');
      for(const [label,detail] of items){
        const li=put(list,'li');
        put(li,'b',label);
        put(li,'p',detail);
      }
      const links=put(result,'div');links.className='links';
      link(links,(en?'./':'cases/')+project+'.html?utm_source='+tag,t('Посмотреть пример','View an example')).className='pill';
      const save=put(links,'button',t('Сохранить результат','Save results'));
      save.type='button';
      save.onclick=()=>{
        const content=[score,...items.map(([label,detail],i)=>(i+1)+'. '+label+'\n'+detail),'nastasya.space'].join('\n\n');
        const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
        const a=document.createElement('a');a.href=url;a.download='nastasya-check.txt';a.click();
        setTimeout(()=>URL.revokeObjectURL(url),3000);
      };
      const offer=put(result,'div');offer.className='quiz-audit';
      put(offer,'h3',t('Аудит + прототип','Want a second opinion?'));
      put(offer,'p',t('Разберу путь клиента, подготовлю прототип ключевого сценария и смету по этапам. Если этот этап войдёт в смету разработки, по договорённости зачту его стоимость.','I’ll record a walkthrough of your website. You’ll get a customer journey map, 3–5 recommendations and an estimate. Development is separate.'));
      link(offer,home+'&utm_source='+tag+'&goal=check#brief-audit',t('Обсудить аудит и прототип · 9 000 ₽','Discuss an audit · $100–$250'));
      put(offer,'p',t('Откроется черновик заявки. Ответы теста останутся на этой странице.','Opens an editable draft. Your answers stay on this page.')).className='quiz-safe';
    }
    form.addEventListener('change', render);
    get('reset').addEventListener('click', () => {
      started=false;complete=false;
      form.reset();
      render();
      form.querySelector('input').focus();
    });
    get('print').addEventListener('click', () => window.print());
    window.addEventListener('pageshow', render);
    render();
})();
